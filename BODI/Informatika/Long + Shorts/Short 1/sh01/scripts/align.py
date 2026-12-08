"""Align the known narration words to the real audio (public/narasi.mp3).

1. Measure speech runs (energy gate, gaps < 90 ms merged).
2. Assign words to runs with dynamic programming: choose the monotone partition that keeps
   the syllables/second as even as possible across runs, and that puts pauses >= 0.3 s on
   punctuation. (Greedy proportional assignment drifts; DP does not.)
3. Inside each run, split time by syllable weight and snap interior edges to the nearest energy dip.
Output: src/data/captions.json  (Caption[] in ms, text with leading space) + durationSec.
"""
import json, re, subprocess, sys
import numpy as np

AUDIO = 'public/narasi.mp3'
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', AUDIO, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'],
                     capture_output=True).stdout
x = np.frombuffer(raw, dtype=np.float32)
sr = 16000
dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', AUDIO],
                           capture_output=True, text=True).stdout)
hop = int(sr * 0.005)
n = len(x) // hop
db = 20 * np.log10(np.sqrt((x[:n * hop].reshape(n, hop) ** 2).mean(1) + 1e-12))
sm = np.convolve(db, np.ones(5) / 5, mode='same')
speech = sm > np.percentile(db, 98) - 32

runs, i = [], 0
while i < n:
    if speech[i]:
        j = i
        while j < n and speech[j]:
            j += 1
        runs.append([i * 0.005, j * 0.005])
        i = j
    else:
        i += 1
merged = [runs[0]]
for r in runs[1:]:
    if r[0] - merged[-1][1] < 0.09:
        merged[-1][1] = r[1]
    else:
        merged.append(r)
runs = merged

SENT = [
    "300 pekerja terjebak 240 meter di bawah dasar laut, saat dinding batu mendadak jebol dan menyemburkan air samudra!",
    "Tahun 1976, tim penggali Terowongan Seikan di Jepang tidak sengaja menembus patahan batu lunak di bawah Selat Tsugaru, membuat 70 ton air laut menyembur masuk setiap menit.",
    "Bodi, mencatat bahwa pada kedalaman itu, tekanan air laut mencapai 24 kali lipat tekanan atmosfer yang sanggup menghancurkan dinding beton biasa.",
    "Mencoba menutupnya dari dalam, sama saja seperti menahan semburan selang pemadam kebakaran hanya dengan tutup panci.",
    "Para insinyur akhirnya mundur ratusan meter, membangun dinding penyekat raksasa, lalu menyuntikkan ribuan ton campuran semen kimia bertekanan tinggi untuk membekukan celah batu karang.",
    "Banjir maut itu berhasil dikalahkan, tapi di video lengkap di bawah, lihat bagaimana mereka membangun terowongan sepanjang 53 kilometer di bawah palung laut aktif tanpa mesin bor raksasa!",
]
words = [w for s in SENT for w in s.split()]


def syl(w):
    ov = {'300': 4, '240': 8, '1976': 14, '70': 4, '24': 6, '53': 6, 'air': 2, 'Tsugaru': 3, 'km': 4}
    k = w.strip('.,!')
    if k in ov:
        return ov[k]
    s = k.lower()
    c = len(re.findall(r'[aeiou]', s))
    c -= len(re.findall(r'(au|ai|oi)(?![a-z]*[aeiou])', s))
    return max(1, c)


W = np.array([0.45 + syl(w) for w in words])
cum = np.concatenate([[0], np.cumsum(W)])
N, R = len(words), len(runs)
d = np.array([b - a for a, b in runs])
rate = cum[-1] / d.sum()
punct = [bool(re.search(r'[.,!]$', w)) for w in words]
gap_before = [0] + [runs[r][0] - runs[r - 1][1] for r in range(1, R)]

SE = [i for i, w in enumerate(words) if re.search(r'[.!]$', w)]  # akhir kalimat: harus jatuh di akhir run
INF = 1e18
dp = np.full((R + 1, N + 1), INF)
bp = np.zeros((R + 1, N + 1), dtype=int)
dp[0][0] = 0
for r in range(R):
    for i0 in range(N + 1):
        if dp[r][i0] >= INF:
            continue
        for i1 in range(i0, N + 1):
            k = i1 - i0
            if k == 0:
                cost = 0.0 if d[r] < 0.2 else 400.0
            else:
                cost = d[r] * ((cum[i1] - cum[i0]) / d[r] - rate) ** 2
                if k > 24:
                    break
            # a long pause (>= 0.3 s) AFTER this run should sit on punctuation, and vice versa
            if r + 1 < R and gap_before[r + 1] >= 0.3 and 0 < i1 < N and not punct[i1 - 1]:
                cost += 18.0 + (1000.0 if gap_before[r + 1] >= 0.49 else 0.0)
            if r + 1 < R and gap_before[r + 1] >= 0.7 and 0 < i1 < N and (i1 - 1) not in SE:
                cost += 1000.0  # jeda >= 0,7 dtk = akhir kalimat
            if k and (i1 - 1) in SE and r + 1 < R and gap_before[r + 1] < 0.3:
                cost += 300.0  # akhir kalimat harus diikuti jeda nyata
            if k and punct[i1 - 1] and r + 1 < R and gap_before[r + 1] < 0.12 and i1 < N:
                cost += 6.0
            if any(i0 <= e <= i1 - 2 for e in SE):
                continue  # kalimat tidak boleh berlanjut melewati jeda kalimat
            v = dp[r][i0] + cost
            if v < dp[r + 1][i1]:
                dp[r + 1][i1] = v
                bp[r + 1][i1] = i0
counts = []
i = N
for r in range(R, 0, -1):
    i0 = bp[r][i]
    counts.append(i - i0)
    i = i0
counts = counts[::-1]
pos = 0
for r, c in enumerate(counts):
    ws = ' '.join(words[pos:pos + c])
    sy = sum(W[pos:pos + c])
    print(f'run {r:2d} {runs[r][0]:6.2f}-{runs[r][1]:6.2f} {sy / d[r]:4.1f}/s  {ws}', file=sys.stderr)
    pos += c

caps = []
pos = 0
for r, (a, b) in enumerate(runs):
    ws = list(range(pos, pos + counts[r]))
    pos += counts[r]
    if not ws:
        continue
    wt = W[ws]
    edges = a + (b - a) * np.concatenate([[0], np.cumsum(wt) / wt.sum()])
    for e in range(1, len(edges) - 1):
        c = int(edges[e] / 0.005)
        lo, hi = max(1, c - 14), min(n - 1, c + 14)
        m = lo + int(np.argmin(sm[lo:hi + 1]))
        edges[e] = min(max(m * 0.005, edges[e - 1] + 0.09), edges[e + 1] - 0.09)
    for q, k in enumerate(ws):
        caps.append(dict(text=('' if not caps else ' ') + words[k],
                         startMs=int(round(edges[q] * 1000)), endMs=int(round(edges[q + 1] * 1000)),
                         timestampMs=int(round((edges[q] + edges[q + 1]) / 2 * 1000)), confidence=None))
json.dump(dict(durationSec=dur, captions=caps), open('src/data/captions.json', 'w'), ensure_ascii=False, indent=1)
