"""Sintesis semua sound effect (tanpa sample eksternal) -> public/sfx/*.wav (mono, 44.1 kHz, 16-bit)."""
import wave, os
import numpy as np

SR = 44100
rng = np.random.default_rng(7)
OUT = 'public/sfx'
os.makedirs(OUT, exist_ok=True)


def t(d):
    return np.arange(int(SR * d)) / SR


def env(n, a=0.005, r=0.1, curve=2.0):
    e = np.ones(n)
    na, nr = int(SR * a), int(SR * r)
    if na:
        e[:na] = np.linspace(0, 1, na)
    if nr:
        e[-nr:] *= np.linspace(1, 0, nr) ** curve
    return e


def noise(d):
    return rng.standard_normal(int(SR * d))


def lp(x, fc):
    a = np.exp(-2 * np.pi * fc / SR)
    y = np.zeros_like(x)
    p = 0.0
    for i in range(len(x)):  # one-pole low-pass
        p = (1 - a) * x[i] + a * p
        y[i] = p
    return y


def lp_fast(x, fc):
    # FFT low-pass (fast)
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / SR)
    X[f > fc] = 0
    return np.fft.irfft(X, len(x))


def hp_fast(x, fc):
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / SR)
    X[f < fc] = 0
    return np.fft.irfft(X, len(x))


def band(x, lo, hi):
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / SR)
    X[(f < lo) | (f > hi)] = 0
    return np.fft.irfft(X, len(x))


def sweep(f0, f1, d, shape='exp'):
    tt = t(d)
    if shape == 'exp':
        f = f0 * (f1 / f0) ** (tt / d)
    else:
        f = f0 + (f1 - f0) * tt / d
    return np.sin(2 * np.pi * np.cumsum(f) / SR)


def save(name, x, gain=0.9):
    x = x / (np.max(np.abs(x)) + 1e-9) * gain
    with wave.open(f'{OUT}/{name}.wav', 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((x * 32767).astype(np.int16).tobytes())


def pad(x, d):
    y = np.zeros(int(SR * d))
    y[:len(x)] = x[:len(y)]
    return y


# --- transisi: whoosh + hantaman rendah (dipakai di setiap pergantian klip)
d = 0.7
n = noise(d)
w = band(n, 300, 5000) * np.sin(np.pi * t(d) / d) ** 2
thump = np.sin(2 * np.pi * 70 * t(d) * np.exp(-t(d) * 4)) * np.exp(-t(d) * 9)
save('whoosh_hit', w * 0.8 + thump * 1.1)

# --- ekspresi: terkejut (stinger turun) / pop / ding
d = 0.9
st = sweep(900, 220, d) * env(int(SR * d), 0.005, 0.5) + 0.4 * (noise(d) * np.exp(-t(d) * 12))
save('stinger_shock', st)
save('pop', np.sin(2 * np.pi * 520 * t(0.18) * (1 + 3 * np.exp(-t(0.18) * 40))) * np.exp(-t(0.18) * 22))
d = 0.8
save('ding', (np.sin(2 * np.pi * 1320 * t(d)) + 0.5 * np.sin(2 * np.pi * 1980 * t(d))) * np.exp(-t(d) * 6))
d = 1.2
chime = sum(a * np.sin(2 * np.pi * f * t(d)) * np.exp(-t(d) * k) for f, a, k in [(988, 1, 4), (1319, 0.7, 5), (1760, 0.5, 6)])
save('chime', chime)
d = 0.45
save('holo_beep', (np.sin(2 * np.pi * 1200 * t(d)) * (t(d) < 0.12) + np.sin(2 * np.pi * 1800 * t(d)) * ((t(d) >= 0.16) & (t(d) < 0.32))) * 0.9)

# --- batu retak / beton retak / hancur
d = 0.9
cr = np.zeros(int(SR * d))
for pos, amp in [(0.0, 1.0), (0.07, 0.7), (0.15, 0.9), (0.28, 0.5), (0.42, 0.4)]:
    k = int(SR * pos)
    seg = hp_fast(noise(0.12), 800) * np.exp(-t(0.12) * 45) * amp
    cr[k:k + len(seg)] += seg
cr += np.sin(2 * np.pi * 55 * t(d)) * np.exp(-t(d) * 6) * 0.9
save('rock_crack', cr)
d = 0.7
cc = np.zeros(int(SR * d))
for pos, amp in [(0.0, 1.0), (0.09, 0.6), (0.2, 0.7), (0.33, 0.4)]:
    k = int(SR * pos)
    seg = band(noise(0.09), 1500, 6000) * np.exp(-t(0.09) * 55) * amp
    cc[k:k + len(seg)] += seg
save('concrete_crack', cc)
d = 1.6
cr2 = lp_fast(noise(d), 1500) * np.exp(-t(d) * 2.2) * 0.9
for pos in np.arange(0, 1.2, 0.11):
    k = int(SR * pos)
    seg = band(noise(0.08), 600, 4000) * np.exp(-t(0.08) * 40) * rng.uniform(0.4, 1)
    cr2[k:k + len(seg)] += seg
cr2 += np.sin(2 * np.pi * 48 * t(d)) * np.exp(-t(d) * 3)
save('crush', cr2)

# --- gemuruh bawah laut / semburan / air deras / desis tekanan
d = 9.2
rum = lp_fast(noise(d), 120) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.7 * t(d)))
save('rumble', rum * env(len(rum), 0.4, 1.2, 1.0))
d = 1.8
wb = lp_fast(noise(d), 4500) * (1 - np.exp(-t(d) * 14)) * np.exp(-t(d) * 1.3)
wb += lp_fast(noise(d), 200) * 1.2 * np.exp(-t(d) * 2)
save('water_burst', wb)
d = 4.0
wr = band(noise(d), 200, 6000) * (0.75 + 0.25 * np.sin(2 * np.pi * 3 * t(d)))
wr[:int(SR * 0.1)] *= np.linspace(0, 1, int(SR * 0.1))
wr[-int(SR * 0.1):] *= np.linspace(1, 0, int(SR * 0.1))
save('water_rush', wr)
d = 3.0
hs = hp_fast(noise(d), 3000) * (0.8 + 0.2 * np.sin(2 * np.pi * 9 * t(d)))
hs[:int(SR * 0.05)] *= np.linspace(0, 1, int(SR * 0.05))
hs[-int(SR * 0.05):] *= np.linspace(1, 0, int(SR * 0.05))
save('hiss', hs)

# --- sirene industri (jauh)
d = 6.0
f = 700 + 260 * np.sign(np.sin(2 * np.pi * 0.9 * t(d)))
sir = np.sin(2 * np.pi * np.cumsum(f) / SR)
sir = lp_fast(sir + 0.3 * np.sin(4 * np.pi * np.cumsum(f) / SR), 2500)
save('siren', sir * env(len(sir), 0.2, 0.6, 1.0))

# --- terpental lucu (slide whistle + whoosh) dan dentang logam
d = 0.8
sl = sweep(300, 1500, 0.55, 'lin') * env(int(SR * 0.55), 0.01, 0.05)
sl = pad(sl, d) * 0.7 + band(noise(d), 400, 3500) * np.sin(np.pi * t(d) / d) ** 2 * 0.6
save('slip_whoosh', sl)
d = 1.4
cl = np.zeros(int(SR * d))
for pos, base in [(0.0, 420), (0.12, 610), (0.27, 380), (0.45, 530), (0.7, 450)]:
    k = int(SR * pos)
    seg = sum(np.sin(2 * np.pi * base * m * t(0.7)) * a for m, a in [(1, 1), (2.76, 0.6), (5.4, 0.35), (8.9, 0.2)]) * np.exp(-t(0.7) * 8)
    seg = seg[:len(cl) - k]
    cl[k:k + len(seg)] += seg * (1.0 - pos * 0.5)
save('clatter', cl)

# --- pompa hidrolik (ritmis), kristalisasi (fizz), dentang kemenangan
d = 3.0
pm = np.zeros(int(SR * d))
for pos in np.arange(0, d, 0.5):
    k = int(SR * pos)
    seg = np.sin(2 * np.pi * 62 * t(0.3) * np.exp(-t(0.3) * 2)) * np.exp(-t(0.3) * 11)
    seg += band(noise(0.3), 200, 1500) * np.exp(-t(0.3) * 14) * 0.6
    seg = seg[:len(pm) - k]
    pm[k:k + len(seg)] += seg
save('pump', pm)
d = 3.0
fz = hp_fast(noise(d), 2500) * (rng.random(int(SR * d)) > 0.93) * 1.0
fz = lp_fast(fz, 9000) + 0.15 * hp_fast(noise(d), 5000) * 0.3
fz[:int(SR * 0.1)] *= np.linspace(0, 1, int(SR * 0.1))
fz[-int(SR * 0.3):] *= np.linspace(1, 0, int(SR * 0.3))
save('fizz', fz)
d = 1.6
kl = sum(np.sin(2 * np.pi * 300 * m * t(d)) * a * np.exp(-t(d) * 7) for m, a in [(1, 1), (2.76, 0.7), (5.4, 0.4)])
tri = sum(np.sin(2 * np.pi * f0 * t(d)) * np.exp(-t(d) * 3.5) * (t(d) > o) for f0, o in [(523, 0.12), (659, 0.2), (784, 0.28)])
save('clank_win', kl * 0.9 + tri * 0.7)

# --- penunjuk layar (shorts) + perhatian
d = 0.55
pw = band(noise(d), 800, 7000) * (np.sin(np.pi * t(d) / d) ** 3)
save('pointer_whoosh', pw + 0.4 * sweep(400, 1800, d) * np.sin(np.pi * t(d) / d))
print('sfx ok')
