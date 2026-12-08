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
 (0.046, 1.013, "Pernah sadar nggak sih,"),
 (1.332, 5.011, "baterai HP sisa satu persen itu jauh lebih kuat daripada baterai penuh?"),
 (5.581, 9.168, "Dari seratus persen turun ke sepuluh persen rasanya cuma kedip mata,"),
 (9.738, 9.906, "tapi"),
 (10.069, 11.490, "pas tinggal satu persen"),
 (11.631, 13.745, "malah berubah jadi mode bertahan hidup!"),
 (14.459, 15.493, "Boneng langsung panik"),
 (15.767, 17.907, "nurunin cahaya layar sampai gelap gulita,"),
 (18.429, 19.555, "dan jalan pelan-pelan"),
 (19.874, 20.873, "biar HP-nya nggak kaget"),
 (21.074, 21.833, "terus pingsan."),
 (22.279, 23.008, "Anehnya,"),
 (23.236, 27.150, "nyawa satu persen ini sanggup nemenin Boneng sampai rumah dengan gagah berani."),
 (27.831, 28.013, "Eh,"),
 (28.456, 31.107, "tapi begitu ujung charger tinggal satu senti lagi mau masuk,"),
 (31.352, 32.894, "layarnya langsung hitam total!"),
 (33.543, 35.040, "Pernah kena prank baterai kayak gini juga?"),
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
