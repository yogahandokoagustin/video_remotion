"""Selaraskan naskah ke narasi.mp3 -> src/captions.json (Caption[] @remotion/captions, milidetik).
Langkah: (1) ukur envelope audio asli, (2) jangkar klausa pada jeda terukur, (3) bobot suku kata,
(4) snap batas kata ke lembah energi terdekat."""
import json, re, subprocess, numpy as np

SR = 16000
raw = subprocess.run(['ffmpeg','-v','error','-i','public/narasi.mp3','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
x = np.frombuffer(raw, dtype=np.float32)
dur = len(x)/SR
hop = int(SR*0.005)
n = len(x)//hop
env = np.sqrt(np.convolve(x[:n*hop].reshape(n,hop).__pow__(2).mean(1), np.ones(4)/4, mode='same'))
env_db = 20*np.log10(env+1e-6)

# valley = minimum lokal pada envelope halus 
sm = np.convolve(env_db, np.ones(5)/5, mode='same')
valleys = []
for i in range(6, n-6):
    w = sm[i-6:i+7]
    if sm[i] == w.min() and (w.max()-sm[i]) > 3.0:
        valleys.append(i*0.005)
valleys = np.array(valleys)

# klausa + jangkar jeda (hasil silencedetect noise=-35dB d=0.12) 
clauses = [
 (0.050, 3.400, "Ujian mental terberat orang Indonesia itu bukan ujian sekolah—"),
 (3.796, 6.139, "tapi keluar dari toko tanpa beli apa-apa!"),
 (6.776, 9.664, "Niat awalnya Boneng cuma mau ngecek barang,"),
 (10.068, 12.369, "eh pas masuk ternyata barangnya lagi kosong."),
 (12.961, 16.535, "Begitu mau jalan keluar melewati kasir yang udah senyum ramah,"),
 (17.018, 18.966, "tubuh Boneng mendadak kaku kayak robot—"),
 (19.633, 20.775, "tangan masuk saku"),
 (20.955, 22.954, "dan mata pura-pura sibuk ngecek HP!"),
 (23.722, 25.005, "Rasanya canggung banget"),
 (25.221, 28.403, "kayak habis ngambil sesuatu padahal kantong kosong melompong."),
 (29.255, 31.272, "Ujung-ujungnya Boneng malah putar balik"),
 (31.453, 32.666, "dan beli permen sebiji"),
 (33.010, 34.305, "biar bisa pulang dengan tenang!"),
 (35.025, 36.282, "Siapa yang sering kayak gini juga?"),
]

def syl(w):
    w0 = re.sub(r'[^a-z]', '', w.lower())
    if w0 in ('hp','hpnya'): return 2 if w0=='hp' else 3
    s = w0.replace('ua','u a').replace('ai','1').replace('au','1').replace('oi','1')
    return max(1, len(re.findall(r'[aeiou1]+', s)) + s.count(' '))

caps = []
for (t0, t1, txt) in clauses:
    words = txt.split()
    wts = np.array([syl(w) + 0.45 for w in words], float)
    cum = np.concatenate([[0], np.cumsum(wts)])/wts.sum()
    bounds = t0 + cum*(t1-t0)
    # snap batas dalam ke lembah terdekat (toleransi 90 ms, urutan menjaga monoton)
    for k in range(1, len(words)):
        cand = valleys[(valleys > bounds[k]-0.09) & (valleys < bounds[k]+0.09)]
        if len(cand):
            bounds[k] = cand[np.argmin(abs(cand-bounds[k]))]
    for k in range(1, len(words)):
        bounds[k] = max(bounds[k], bounds[k-1] + 0.08)
    for k, w in enumerate(words):
        a, b = bounds[k], bounds[k+1]
        caps.append({'text': ('' if not caps else ' ') + w, 'startMs': round(a*1000), 'endMs': round(b*1000), 'timestampMs': round((a+b)*500), 'confidence': None})
# tutup celah kecil antar-kata dalam klausa yg sama dibiarkan; tulis hasil
json.dump(caps, open('src/captions.json','w'), ensure_ascii=False, indent=1)
print('dur', round(dur,3), 'kata', len(caps))
for c in caps: print(f"{c['startMs']/1000:6.2f}-{c['endMs']/1000:6.2f} {c['text']}")
