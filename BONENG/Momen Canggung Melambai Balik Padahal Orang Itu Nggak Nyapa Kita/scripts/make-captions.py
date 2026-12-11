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
 (0.050, 1.706, "Satu kejadian tiga detik"),
 (1.868, 3.369, "yang bikin pengen pindah planet:"),
 (3.968, 5.763, "udah senyum dan dadah-dadah balik,"),
 (6.098, 6.488, "ternyata dia"),
 (6.622, 6.884, "nyapa"),
 (7.088, 8.686, "orang di belakangmu!"),
 (9.660, 10.992, "Dari seberang lapangan,"),
 (11.292, 14.026, "ada yang melambaikan tangan ceria lurus ke arah Boneng."),
 (14.538, 19.501, "Boneng langsung membalas dengan senyum paling manis dan lambaian tangan paling semangat sedunia!"),
 (20.233, 20.488, "Eh,"),
 (21.023, 21.448, "ternyata"),
 (21.614, 21.861, "dia"),
 (21.997, 23.493, "berjalan melewati Boneng"),
 (23.746, 24.902, "dan menyapa temannya"),
 (25.029, 26.288, "tepat di belakang punggung Boneng!"),
 (26.978, 27.500, "Seketika"),
 (27.627, 27.873, "tangan"),
 (28.119, 30.825, "Boneng langsung belok jadi gerakan benerin rambut"),
 (30.956, 31.932, "biar kelihatan keren!"),
 (32.545, 33.748, "Jurus penyelamatmu apa"),
 (34.067, 36.258, "benerin rambut atau garuk kepala?"),
 (36.773, 37.544, "Tulis di komentar!"),
]

def syl(w):
    w0 = re.sub(r'[^a-z]', '', w.lower())
    if w0 in ('hp','hpnya'): return 4 if w0=='hp' else 5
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
