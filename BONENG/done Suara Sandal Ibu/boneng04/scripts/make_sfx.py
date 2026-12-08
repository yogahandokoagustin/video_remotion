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



def tone(f, d, k=5.0, harm=((1, 1.0), (2, 0.4), (3, 0.2)), a=0.004):
    tt = t(d)
    y = sum(am * np.sin(2 * np.pi * f * h * tt) for h, am in harm) * np.exp(-tt * k)
    y[: int(SR * a)] *= np.linspace(0, 1, int(SR * a))
    return y


def place(buf, x, at):
    k = int(SR * at)
    seg = x[: len(buf) - k]
    buf[k:k + len(seg)] += seg


# ---------- SFX lucu untuk Boneng ----------
def bubble(f0, d=0.12):
    tt = t(d)
    f = f0 * (1 + 2.5 * tt / d)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 28)


# pop_cute: pop imut + kilau kecil
d = 0.5
pc = np.sin(2 * np.pi * 620 * t(d) * (1 + 2.8 * np.exp(-t(d) * 45))) * np.exp(-t(d) * 16)
place(pc, tone(1568, 0.3, 9, ((1, 1), (2, 0.3))) * 0.5, 0.06)
save('pop_cute', pc)
# whoosh_trans: whoosh lucu naik (slide whistle halus + angin)
d = 0.55
tt = t(d)
sl = np.sin(2 * np.pi * np.cumsum(250 + 1300 * (tt / d) ** 1.5) / SR) * np.sin(np.pi * tt / d) ** 2 * 0.5
wh = band(noise(d), 600, 6000) * np.sin(np.pi * tt / d) ** 2 * 0.5
save('whoosh_trans', sl + wh)
# boing_fun: boing karet
d = 0.9
tt = t(d)
f = 170 + 360 * np.exp(-tt * 4.5) * (1 + 0.55 * np.cos(2 * np.pi * 14 * tt))
bo = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 3.6)
bo += 0.35 * np.sin(4 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 5.5)
save('boing_fun', bo * env(len(bo), 0.003, 0.06))
# sparkle_chime: lonceng berkilau naik
d = 1.7
sc = np.zeros(int(SR * d))
for i, f0 in enumerate([784, 988, 1175, 1568, 1976, 2349]):
    place(sc, tone(f0, 1.1, 4.2, ((1, 1), (2, 0.35), (3.01, 0.18))), i * 0.07)
for i in range(10):
    place(sc, tone(rng.uniform(3500, 7500), 0.2, 18, ((1, 1),)) * 0.3, 0.1 + i * 0.07)
save('sparkle_chime', sc)
# radar_ping: bip radar
d = 0.9
rp = np.zeros(int(SR * d))
for k, g in enumerate([1.0, 0.55, 0.3]):
    place(rp, tone(1320, 0.28, 11, ((1, 1), (2, 0.15))) * g, k * 0.28)
save('radar_ping', rp)
# scuff: srek-srek gesekan sandal jepit (noise bergelombang)
d = 1.5
sc2 = np.zeros(int(SR * d))
for k in range(6):
    seg = band(noise(0.17), 800, 5000) * np.sin(np.pi * t(0.17) / 0.17) ** 1.2
    place(sc2, seg * (0.9 if k % 2 == 0 else 0.6), k * 0.23)
save('scuff', sc2)
# squeak_surprise: cicit kaget (naik cepat)
d = 0.45
tt = t(d)
sq = np.sin(2 * np.pi * np.cumsum(700 + 1800 * tt / d + 60 * np.sin(2 * np.pi * 30 * tt)) / SR) * np.exp(-tt * 5)
save('squeak_surprise', sq * env(len(sq), 0.004, 0.08))
# tv_off: TV mati (zzzt + pop)
d = 0.7
tv = np.zeros(int(SR * d))
tt = t(0.45)
place(tv, np.sin(2 * np.pi * np.cumsum(2400 * np.exp(-tt * 7) + 120) / SR) * np.exp(-tt * 6) * 0.7, 0.0)
place(tv, hp_fast(noise(0.2), 3000) * np.exp(-t(0.2) * 25) * 0.5, 0.0)
place(tv, np.sin(2 * np.pi * 150 * t(0.12)) * np.exp(-t(0.12) * 30), 0.44)
save('tv_off', tv)
# ninja_shing: ting logam cepat
d = 0.8
ns = band(noise(d), 3000, 9000) * np.exp(-t(d) * 9) * np.minimum(1, t(d) / 0.02) * 0.6
ns += tone(3520, d, 6.0, ((1, 1), (2.01, 0.4), (3.02, 0.2))) * 0.5
save('ninja_shing', ns)
# pillow_poof: bantal (poof lembut)
d = 0.5
pp = lp_fast(noise(d), 700) * np.exp(-t(d) * 11) * np.minimum(1, t(d) / 0.01)
pp += np.sin(2 * np.pi * 110 * t(d) * np.exp(-t(d) * 2)) * np.exp(-t(d) * 9) * 0.8
save('pillow_poof', pp)
# swish: sapuan sapu (swish swish)
d = 2.0
sw = np.zeros(int(SR * d))
for k in range(5):
    seg = band(noise(0.34), 1500, 7000) * np.sin(np.pi * t(0.34) / 0.34) ** 1.5
    place(sw, seg * (0.8 if k % 2 == 0 else 0.55), k * 0.4)
save('swish', sw)
# door_creak: pintu berderit lucu
d = 1.1
tt = t(d)
f = 330 + 140 * np.sin(2 * np.pi * 3.2 * tt) + 120 * tt
dc = (np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.5 * np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR))) * 0.5
dc = lp_fast(dc, 2600) * np.sin(np.pi * tt / d) ** 0.8
save('door_creak', dc)
# meow: miau kucing (formant glide)
d = 0.9
tt = t(d)
f0 = 420 + 260 * np.sin(np.pi * np.minimum(1, tt / 0.55)) - 120 * np.maximum(0, tt - 0.55)
ph = np.cumsum(f0) / SR
ms = sum(a * np.sin(2 * np.pi * h * ph) for h, a in [(1, 1), (2, 0.6), (3, 0.5), (4, 0.3), (5, 0.2)])
form = 0.5 + 0.5 * np.sin(2 * np.pi * 2.2 * tt + 1.0)
ms = lp_fast(ms, 1800 + 1600 * form.mean())
save('meow', ms * np.sin(np.pi * np.minimum(1, tt / d)) ** 0.7 * env(len(ms), 0.02, 0.15))
# wah_wah: trombone sedih "wah-wah-wah-waaah" (twist gagal)
d = 2.0
wh = np.zeros(int(SR * d))
for i, (f0, dd, at) in enumerate([(311, 0.3, 0.0), (294, 0.3, 0.36), (277, 0.3, 0.72), (262, 0.9, 1.08)]):
    tt = t(dd)
    fr = f0 * (1 + 0.012 * np.sin(2 * np.pi * 5.5 * tt)) * (1 - (0.06 if i == 3 else 0) * tt / dd)
    w = np.sin(2 * np.pi * np.cumsum(fr) / SR)
    w = w + 0.5 * np.sin(4 * np.pi * np.cumsum(fr) / SR) + 0.3 * np.sin(6 * np.pi * np.cumsum(fr) / SR)
    w *= np.exp(-tt * 1.5) * env(len(w), 0.03, 0.08, 1.0)
    place(wh, w * (0.45 + 0.08 * (np.sin(2 * np.pi * 9 * tt) > 0)), at)
save('wah_wah', lp_fast(wh, 3000))
# ding_bulb: ding kecil
d = 0.7
save('ding_cute', (np.sin(2 * np.pi * 1760 * t(d)) + 0.4 * np.sin(2 * np.pi * 2640 * t(d))) * np.exp(-t(d) * 6))
print('sfx ok')
