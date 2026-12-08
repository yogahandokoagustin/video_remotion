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


# ---------- SFX tema kolam ----------
def bubble(f0, d=0.12):
    tt = t(d)
    f = f0 * (1 + 2.5 * tt / d)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 28)


# Water dive 'Splash!'
d = 1.4
sp = lp_fast(noise(d), 6000) * np.exp(-t(d) * 5) * (1 - np.exp(-t(d) * 60))
sp += lp_fast(noise(d), 300) * 1.2 * np.exp(-t(d) * 6)
for i in range(18):
    place(sp, bubble(rng.uniform(500, 1400)) * rng.uniform(0.2, 0.5), 0.12 + rng.uniform(0, 1.0))
save('splash', sp)
# Energetic point 'Pop!'
d = 0.2
save('pop_energetic', np.sin(2 * np.pi * 700 * t(d) * (1 + 2.2 * np.exp(-t(d) * 50))) * np.exp(-t(d) * 20))
# Construction clink
d = 0.9
cl = np.zeros(int(SR * d))
for pos, base in [(0.0, 1150), (0.16, 1520)]:
    seg = sum(np.sin(2 * np.pi * base * m * t(0.6)) * a for m, a in [(1, 1), (2.76, 0.6), (5.4, 0.35), (8.9, 0.18)]) * np.exp(-t(0.6) * 11)
    place(cl, seg, pos)
save('clink', cl)
# Worried 'Uh-oh' (dua nada turun)
d = 0.7
uh = np.zeros(int(SR * d))
place(uh, tone(392, 0.26, 7, ((1, 1), (2, 0.5), (3, 0.2))), 0.0)
place(uh, tone(294, 0.4, 6, ((1, 1), (2, 0.5), (3, 0.2))), 0.24)
save('uhoh', uh)
# Whip-pan
d = 0.45
wp = band(noise(d), 500, 7000) * (np.sin(np.pi * t(d) / d) ** 1.4)
wp = wp * (0.3 + 0.7 * (t(d) / d))
save('whip_pan', wp)
# Calm blink 'Tick'
d = 0.1
save('tick', (hp_fast(noise(d), 2000) * np.exp(-t(d) * 90) + np.sin(2 * np.pi * 1800 * t(d)) * np.exp(-t(d) * 70) * 0.6))
# 0.3 s silence + sub-bass drop
d = 2.2
bd = np.zeros(int(SR * d))
tt = t(1.9)
fr = 110 * (35 / 110) ** (tt / 1.9)
sub = np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-tt * 1.6)
sub[: int(SR * 0.004)] *= np.linspace(0, 1, int(SR * 0.004))
place(bd, sub * 1.1, 0.3)
place(bd, lp_fast(noise(0.5), 400) * np.exp(-t(0.5) * 9) * 0.8, 0.3)
save('bass_drop', bd)
# Glasses glint 'Chime!'
d = 1.2
gc = np.zeros(int(SR * d))
for i, f0 in enumerate([1568, 2093, 2637]):
    place(gc, tone(f0, 1.0, 5.0, ((1, 1), (2.01, 0.3))), i * 0.05)
save('glint_chime', gc)
# Sonar 'Bloop!'
d = 1.6
tt = t(d)
f = 820 * np.exp(-tt * 2.2) + 260
bl = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 3.4)
bl2 = np.zeros(len(bl))
place(bl2, bl, 0.0)
place(bl2, bl * 0.5, 0.35)
place(bl2, bl * 0.25, 0.7)
save('sonar_bloop', bl2)
# Lightbulb 'Ding!'
d = 0.9
save('ding', (np.sin(2 * np.pi * 1568 * t(d)) + 0.5 * np.sin(2 * np.pi * 2350 * t(d))) * np.exp(-t(d) * 5.5))
# Gelombang memantul (bwoop naik)
d = 0.6
tt = t(d)
wb = np.sin(2 * np.pi * np.cumsum(180 + 520 * tt / d) / SR) * np.exp(-tt * 5) * np.sin(np.pi * np.minimum(1, tt / 0.1) / 2)
save('wave_bounce', wb)
# Dentuman gelombang ke dasar
d = 0.5
save('floor_thud', np.sin(2 * np.pi * 70 * t(d) * np.exp(-t(d) * 3)) * np.exp(-t(d) * 9) + lp_fast(noise(d), 800) * np.exp(-t(d) * 18) * 0.5)
# Stopwatch beep + crowd cheer
d = 0.8
sb = np.zeros(int(SR * d))
for pos in [0.0, 0.18]:
    place(sb, np.sin(2 * np.pi * 2400 * t(0.1)) * env(int(SR * 0.1), 0.003, 0.02, 1.0), pos)
save('stopwatch_beep', sb)
d = 3.4
cr = band(noise(d), 300, 3800) * (np.minimum(1, t(d) / 0.35) * np.exp(-np.maximum(0, t(d) - 1.2) * 1.0))
cr *= 0.7 + 0.3 * np.sin(2 * np.pi * 7 * t(d))
for i in range(60):
    place(cr, hp_fast(noise(0.03), 1500) * np.exp(-t(0.03) * 70) * rng.uniform(0.4, 1.0) * 0.9, rng.uniform(0.2, 2.2))
save('crowd_cheer', cr)
# Proud smirk 'ting'
d = 0.8
save('smirk_ting', tone(1760, d, 6.0, ((1, 1), (2.01, 0.35), (3.02, 0.15))))
# Scoreboard WORLD RECORD flash
d = 1.8
rf = np.zeros(int(SR * d))
for i, f0 in enumerate([523, 659, 784, 1047, 1319, 1568, 2093]):
    place(rf, tone(f0, 1.2, 3.4, ((1, 1), (2, 0.4), (3, 0.2))), i * 0.07)
save('record_flash', rf)
# Ambience bawah air (loop 6 s)
d = 6.0
am = lp_fast(noise(d), 450) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.33 * t(d)))
am += lp_fast(noise(d), 120) * 0.8
for i in range(12):
    place(am, bubble(rng.uniform(300, 900), 0.15) * rng.uniform(0.05, 0.15), rng.uniform(0, d - 0.2))
am[:int(SR * 0.05)] *= np.linspace(0, 1, int(SR * 0.05))
am[-int(SR * 0.05):] *= np.linspace(1, 0, int(SR * 0.05))
save('water_amb', am, 0.8)
print('sfx ok')
