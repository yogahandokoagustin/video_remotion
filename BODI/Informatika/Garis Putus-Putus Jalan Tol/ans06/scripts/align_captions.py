"""Penyejajaran global teks<->suara tanpa ASR.
1) 'pulau ucapan' dari amplop energi (dipisah jeda). 2) DP menugaskan rentang kata berurutan ke tiap pulau:
laju bicara (suku kata/detik) harus seragam + jeda sebaiknya jatuh di tanda baca. 3) di dalam pulau, batas chunk
dipasang di lembah energi terdekat posisi suku-kata-proporsional (dengan peta inti suku kata lokal).
Pemakaian: python3 align2.py <proyek_dir> <audio> <prefix_plot>"""
import re, sys, json, subprocess, numpy as np
from scipy.signal import find_peaks
from scipy.ndimage import gaussian_filter1d
proj, audio, plotp = sys.argv[1:4]
SR = 16000; HOP = 160
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', audio, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout
x = np.frombuffer(raw, dtype='<f4'); n = len(x) // HOP
db = 20 * np.log10(np.sqrt((x[:n * HOP].reshape(n, HOP) ** 2).mean(1) + 1e-12))
env = gaussian_filter1d(db, 2.5); env_syl = gaussian_filter1d(db, 3.0)

# ---- teks penuh (urutan segmen dari captions.ts) ----
src = open(f'{proj}/src/captions.ts').read()
texts = [(t1 or t2) for a, b, t1, t2 in re.findall(r"\{a:\s*([\d.]+),\s*b:\s*([\d.]+),\s*text:\s*(?:'((?:[^'\\]|\\.)*)'|\"([^\"]*)\")\}", src)]
toks = [t for t in re.sub('—', '— ', ' '.join(texts)).split() if t]

ONES = ['nol', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan']
def terb(k):
    if k < 10: return ONES[k]
    if k == 10: return 'sepuluh'
    if k == 11: return 'sebelas'
    if k < 20: return ONES[k - 10] + ' belas'
    if k < 100: return ONES[k // 10] + ' puluh' + (' ' + ONES[k % 10] if k % 10 else '')
    if k < 200: return 'seratus' + (' ' + terb(k - 100) if k % 100 else '')
    if k < 1000: return ONES[k // 100] + ' ratus' + (' ' + terb(k % 100) if k % 100 else '')
    if k < 2000: return 'seribu' + (' ' + terb(k - 1000) if k % 1000 else '')
    if k < 10 ** 6: return terb(k // 1000) + ' ribu' + (' ' + terb(k % 1000) if k % 1000 else '')
    return ' '.join(ONES[int(c)] for c in str(k))
def spell(tok):
    t = tok.strip(".,:;!?'\"—…").lower()
    if t == '787': return 'tujuh delapan tujuh'
    if t == '3d': return 'tiga de'
    if t == 'gps': return 'ji pi es'
    if t == 'cm': return 'sentimeter'
    if t == 'km/jam': return 'kilometer per jam'
    if t == 'tol': return 'tol'
    if t == 'nasa': return 'na sa'
    m = re.fullmatch(r'(\d+),(\d+)', t)
    if m: return terb(int(m.group(1))) + ' koma ' + ' '.join(ONES[int(c)] for c in m.group(2))
    m = re.fullmatch(r'ke-(\d+)', t)
    if m: return 'ke ' + terb(int(m.group(1)))
    m = re.fullmatch(r'(\d+)-bit', t)
    if m: return terb(int(m.group(1))) + ' bit'
    if re.fullmatch(r'\d{1,3}(\.\d{3})+', t): return terb(int(t.replace('.', '')))
    if re.fullmatch(r'\d+\.\d+', t): return ' '.join(terb(int(p)) for p in t.split('.'))
    if re.fullmatch(r'\d+', t): return terb(int(t))
    return t
def syl(w):
    c = 0
    for run in re.findall(r'[aeiouy]+', w):
        c += 1 if len(run) == 1 else (1 if (len(run) == 2 and run in ('ai', 'au', 'oi', 'ou', 'ee', 'ea', 'oo', 'ie')) else 2)
    return max(1, c)
wsyl = lambda tok: sum(syl(w) for w in spell(tok).split())
S_ = np.array([wsyl(t) for t in toks], float)
P_ = [bool(re.search(r"[.,:;!?…—]['\"]?$", t)) for t in toks]   # token diakhiri tanda baca -> jeda wajar
W = len(toks)
F_ = [bool(re.search(r"[.:!?]['\"]?$", t)) or t.endswith('...') for t in toks]   # akhir kalimat/klausa besar
C_ = [bool(re.search(r"[,—;]['\"]?$", t)) for t in toks]
cF = np.concatenate([[0], np.cumsum(F_)]); cC = np.concatenate([[0], np.cumsum(C_)])

# ---- pulau ucapan ----
thr = np.median(env[env > -45]) - 28          # ambang relatif terhadap level ucapan
sp = env > thr
isl, st = [], None
for i, v in enumerate(sp):
    if v and st is None: st = i
    if (not v) and st is not None: isl.append([st, i]); st = None
if st is not None: isl.append([st, n])
mer = []
for a, b in isl:
    if mer and (a - mer[-1][1]) < 12: mer[-1][1] = b
    else: mer.append([a, b])
mer = [[a, b] for a, b in mer if b - a > 8]
K = len(mer); D = np.array([(b - a) / 100 for a, b in mer])
G = [((mer[k + 1][0] - mer[k][1]) / 100 if k + 1 < K else 9.9) for k in range(K)]   # jeda sesudah pulau k
R = S_.sum() / D.sum()

# ---- DP: kata -> pulau ----
INF = 1e18
cum = np.concatenate([[0], np.cumsum(S_)])
best = np.full((K + 1, W + 1), INF); arg = np.zeros((K + 1, W + 1), int); best[0, 0] = 0
for k in range(1, K + 1):
    for j in range(0, W + 1):
        for i in range(0, j + 1):
            if best[k - 1, i] >= INF: continue
            if j == i:  # pulau tanpa kata (napas/derau)
                c = 0.0 if D[k - 1] < 0.35 else 60 * D[k - 1]
            else:
                rate = (cum[j] - cum[i]) / D[k - 1]
                c = D[k - 1] * (rate - R) ** 2
                c += 8.0 * (cF[j - 1] - cF[i]) + 1.0 * (cC[j - 1] - cC[i])      # tanda baca di tengah pulau (tanpa jeda) -> mahal
                if j < W:                                                   # jeda sesudah pulau ini jatuh setelah kata ke-j
                    g = G[k - 1]
                    if P_[j - 1]: c -= 2.0
                    else: c += 3.0 + 20.0 * max(0.0, g - 0.2)
                    if F_[j - 1] and g < 0.25: c += 4.0
            v = best[k - 1, i] + c
            if v < best[k, j]: best[k, j] = v; arg[k, j] = i
assign = []; j = W
for k in range(K, 0, -1):
    i = arg[k, j]; assign.append((i, j)); j = i
assign = assign[::-1]

# ---- di dalam pulau: chunk + batas di lembah ----
def chunk(words):
    return [[w] for w in words]   # satu kata per token (Caption[] tingkat kata)
rows, report = [], []
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
fig, axes = plt.subplots(K, 1, figsize=(16, 2.2 * K)); axes = np.atleast_1d(axes)
LEAD = 0.05
for k, ((i, j), (ia, ib)) in enumerate(zip(assign, mer)):
    a, b = ia / 100, ib / 100
    ax = axes[k]; tt = np.arange(ia, ib + 1) / 100; seg = env[ia:ib + 1]
    ax.plot(tt, seg, lw=1)
    if j == i:
        ax.set_title(f'pulau {k} {a:.2f}-{b:.2f}: (tanpa kata)', fontsize=7); continue
    ws = toks[i:j]; chs = chunk(ws)
    cs = [sum(wsyl(w) for w in c) for c in chs]; Sx = sum(cs); cc = np.cumsum(cs)
    lo, hi = np.percentile(seg, 5), np.percentile(seg, 92)
    pk, _ = find_peaks(env_syl[ia:ib + 1], prominence=1.6, distance=6); nuc = pk + ia; N = len(nuc)
    E = []
    for q in range(len(chs) - 1):
        if N >= 4 and N >= 0.6 * Sx:
            p = cc[q] / Sx * N; ii = int(np.floor(p)); fr_ = p - ii
            tl = a if ii <= 0 else nuc[min(ii, N) - 1] / 100; th = b if ii >= N else nuc[ii] / 100
            E.append(tl + (th - tl) * fr_)
        else: E.append(a + (b - a) * cc[q] / Sx)
    mins, _ = find_peaks(-seg, prominence=1.2)
    cand = [(m + ia) / 100 for m in mins if 0.06 < m / 100 < (b - a) - 0.06]
    rate_isl = Sx / max(0.3, (b - a)); WD = float(__import__('os').environ.get('WD', '1.2'))
    def pen(d, q):
        e_ = cs[q] / rate_isl
        return WD * ((d - e_) / (0.4 * e_ + 0.06)) ** 2
    SIG = float(__import__("os").environ.get("SIG", "0.16"))
    def cost(t, e):
        ii = min(max(int(round(t * 100)), 0), n - 1)
        return ((t - e) / SIG) ** 2 + float(__import__("os").environ.get("VW", "2.5")) * min(1, max(0, (env[ii] - lo) / (hi - lo + 1e-9)))
    bounds = []
    if len(chs) > 1:
        layers = [sorted(set([c for c in cand if abs(c - E[q]) < 0.7] + [E[q]])) for q in range(len(chs) - 1)]
        bs = [[cost(c, E[0]) + pen(c - a, 0) for c in layers[0]]]; bk = [[-1] * len(layers[0])]
        for q in range(1, len(chs) - 1):
            row, br = [], []
            for c in layers[q]:
                opts = [(bs[q - 1][pi] + pen(c - p, q), pi) for pi, p in enumerate(layers[q - 1]) if c >= p + 0.07]
                if not opts: row.append(1e9); br.append(0); continue
                v, pi = min(opts); row.append(v + cost(c, E[q])); br.append(pi)
            bs.append(row); bk.append(br)
        last = len(chs) - 2
        bs[last] = [v_ + pen(b - layers[last][k_], last + 1) for k_, v_ in enumerate(bs[last])]
        q = len(chs) - 2; ix = int(np.argmin(bs[q])); ch_ = []
        while q >= 0: ch_.append(layers[q][ix]); ix = bk[q][ix] if bk[q][ix] >= 0 else 0; q -= 1
        bounds = ch_[::-1]
    edges = [a] + bounds + [b]
    for q, c in enumerate(chs):
        t0 = edges[q]; t1 = edges[q + 1] if q < len(chs) - 1 else b + 0.12
        rows.append((max(0, t0 - LEAD), (t1 - LEAD) if q < len(chs) - 1 else t1, ' '.join(c)))
        ax.axvline(edges[q], color='r', lw=.8); ax.text((edges[q] + edges[q + 1]) / 2, hi + 4 + 5 * (q % 2), ' '.join(c), ha='center', fontsize=7)
    rate = sum(S_[i:j]) / (b - a)
    report.append((k, round(a, 2), round(b, 2), j - i, round(rate, 1)))
    ax.set_title(f'pulau {k} {a:.2f}-{b:.2f}  {j-i} kata  {rate:.1f} suku kata/dtk', fontsize=7)
    ax.set_xlim(a - .1, b + .1); ax.set_ylim(lo - 3, hi + 18); ax.set_yticks([])
plt.tight_layout(); plt.savefig(plotp + '_align2.png', dpi=60)
print('laju global %.1f suku kata/dtk; laju per pulau:' % R, [r[4] for r in report])
caps = []
for k, (f_, t_, tx) in enumerate(rows):
    start = f_ + LEAD            # waktu kata sebenarnya (LEAD dibuang)
    end = t_ + LEAD if k + 1 < len(rows) and abs((rows[k + 1][0] + LEAD) - (t_ + LEAD)) < 1e-6 else t_
    caps.append({'text': ('' if k == 0 else ' ') + tx, 'startMs': int(round(start * 1000)), 'endMs': int(round(end * 1000))})
for c in caps: c['timestampMs'] = (c['startMs'] + c['endMs']) // 2; c['confidence'] = None
with open(f'{proj}/src/captionData.ts', 'w') as fh:
    fh.write('// DIHASILKAN oleh scripts/align_captions.py (penyejajaran kata<->suara). Jangan edit manual.\n')
    fh.write("import type {Caption} from '@remotion/captions';\n")
    fh.write('/** Caption[] tingkat kata, milidetik, teks diawali spasi (aturan skill remotion-captions) */\n')
    fh.write('export const CAPTIONS: Caption[] = [\n')
    for c in caps: fh.write('  {text: %s, startMs: %d, endMs: %d, timestampMs: %d, confidence: null},\n' % (json.dumps(c['text'], ensure_ascii=False), c['startMs'], c['endMs'], c['timestampMs']))
    fh.write('];\n/** rentang ucapan nyata (amplop energi) untuk gerak mulut Bodi */\n')
    fh.write('export const SPEECH: [number, number][] = %s;\n' % json.dumps([[round(a / 100, 2), round(b / 100, 2)] for a, b in mer]))
json.dump({'assign': [(int(i), int(j)) for i, j in assign], 'islands': [[int(a), int(b)] for a, b in mer], 'report': [[float(v) for v in r] for r in report]}, open(plotp + '_a2.json', 'w'))
