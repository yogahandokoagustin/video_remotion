"""Align known narration words to the real audio (narasi.mp3).
Method: measure speech runs (silence detect), assign words to runs by syllable-proportional
fit, weight words by syllables inside each run, then snap interior word boundaries to the
nearest energy dip. Output: src/data/captions.json (Caption[] in ms, leading spaces)."""
import json, re, subprocess, sys
import numpy as np

AUDIO = 'public/narasi.mp3'
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', AUDIO, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'],
                     capture_output=True).stdout
x = np.frombuffer(raw, dtype=np.float32)
sr = 16000
dur = float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',AUDIO],capture_output=True,text=True).stdout)  # durasi header = durasi putar penuh
hop = int(sr * 0.005)
n = len(x) // hop
rms = np.sqrt((x[:n * hop].reshape(n, hop) ** 2).mean(1) + 1e-12)
db = 20 * np.log10(rms)
sm = np.convolve(db, np.ones(5) / 5, mode='same')
thr = np.percentile(db, 98) - 32
speech = sm > thr

runs = []
i = 0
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


def syl(w):
    ov = {'100': 3, 'kg': 3, '1,4': 6, 'ATM': 3}
    if w in ov:
        return ov[w]
    s = w.lower().strip('.,')
    c = len(re.findall(r'[aeiou]', s))
    c -= len(re.findall(r'(au|ai|oi)(?![a-z]*[aeiou])', s))
    return max(1, c)


sent = [
    "Jika kota mengganti penutup lubang got menjadi persegi, lempengan besi 100 kg bisa jatuh menghantam pekerja di bawah tanah.",
    "Demi menghemat biaya cetakan, kontraktor merancang ribuan penutup saluran air berbentuk persegi empat.",
    "Ketika Bodi mengganti cetak biru menjadi lingkaran, sang kontraktor tertawa keras dan menuduh Bodi membuang potongan besi.",
    "Namun masalahnya, panjang diagonal persegi selalu 1,4 kali lebih panjang daripada sisi-sisinya.",
    "Coba miringkan kartu ATM ke kotak yang ukurannya sama. Pasti lolos masuk.",
    "Lingkaran berdiameter sama persis ke segala arah, mustahil jatuh ke lubangnya sendiri dan mudah digelindingkan.",
    "Tutup persegi terjun ke dasar lubang uji, sementara tutup bulat Bodi terkunci aman dari sudut manapun.",
]
words = [w for s in sent for w in s.split()]
W = [0.45 + syl(w) for w in words]
# Word counts per detected speech run. Verified by hand: every run then comes out at
# ~5-8 syllables/second, and every pause lands on a comma / sentence end of the script.
# The 0.08 s blip at 28.82 s is breath noise, so it is dropped (merged into the next run).
runs = [r for r in runs if not (28.7 < r[0] < 28.95 and r[1] - r[0] < 0.15)]
COUNTS = [6, 2, 11, 4, 9, 2, 5, 10, 2, 5, 5, 9, 3, 7, 5, 3, 7, 4, 4, 1]
assert len(runs) == len(COUNTS), (len(runs), len(COUNTS))
assert sum(COUNTS) == len(words), (sum(COUNTS), len(words))
bounds = [0]
for c in COUNTS:
    bounds.append(bounds[-1] + c)
for ri, (a, b) in enumerate(runs):
    ws = range(bounds[ri], bounds[ri + 1])
    sy = sum(syl(words[k]) for k in ws)
    print(f'run {ri:2d} {a:6.2f}-{b:6.2f} {sy/(b-a):4.1f} syl/s', ' '.join(words[k] for k in ws), file=sys.stderr)
print('runs', [(round(a, 2), round(b, 2)) for a, b in runs], file=sys.stderr)
print('words per run', [bounds[i + 1] - bounds[i] for i in range(len(runs))], file=sys.stderr)

caps = []
for ri, (a, b) in enumerate(runs):
    ws = list(range(bounds[ri], bounds[ri + 1]))
    if not ws:
        continue
    wt = np.array([W[k] for k in ws])
    edges = a + (b - a) * np.concatenate([[0], np.cumsum(wt) / wt.sum()])
    for e in range(1, len(edges) - 1):
        c = int(edges[e] / 0.005)
        lo, hi = max(1, c - 14), min(n - 1, c + 14)
        m = lo + int(np.argmin(sm[lo:hi + 1]))
        edges[e] = min(max(m * 0.005, edges[e - 1] + 0.09), edges[e + 1] - 0.09)
    for q, k in enumerate(ws):
        caps.append(dict(
            text=('' if not caps else ' ') + words[k],
            startMs=int(round(edges[q] * 1000)),
            endMs=int(round(edges[q + 1] * 1000)),
            timestampMs=int(round((edges[q] + edges[q + 1]) / 2 * 1000)),
            confidence=None))

json.dump(dict(durationSec=dur, captions=caps, runs=[[round(a, 3), round(b, 3)] for a, b in runs]),
          open('src/data/captions.json', 'w'), ensure_ascii=False, indent=1)
for c in caps:
    print(f"{c['startMs']/1000:7.3f} {c['endMs']/1000:7.3f} {c['text']}")
