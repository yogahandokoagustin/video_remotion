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


# ---------- SFX ----------
# Warm Bell Chime + Pop (beat 1)
d = 2.2
b = np.zeros(int(SR * d))
place(b, tone(784, 2.0, 2.4, ((1, 1), (2, 0.5), (3.01, 0.25))), 0.06)
place(b, tone(1175, 1.8, 2.8, ((1, 1), (2, 0.4))) * 0.7, 0.10)
place(b, tone(1568, 1.6, 3.2) * 0.5, 0.14)
pop = np.sin(2 * np.pi * 480 * t(0.16) * (1 + 2.5 * np.exp(-t(0.16) * 45))) * np.exp(-t(0.16) * 24)
place(b, pop * 1.4, 0.0)
save('warm_bell_pop', b)
save('pop_soft', np.sin(2 * np.pi * 420 * t(0.14) * (1 + 2 * np.exp(-t(0.14) * 40))) * np.exp(-t(0.14) * 26))
# Sparkle Whoosh (beat 2 transisi)
d = 1.1
sw = band(noise(d), 1500, 9000) * np.sin(np.pi * t(d) / d) ** 2 * 0.5
for i in range(14):
    f0 = rng.uniform(2800, 7000)
    place(sw, tone(f0, 0.25, 14, ((1, 1),)) * rng.uniform(0.3, 0.7), 0.08 + i * 0.06)
save('sparkle_whoosh', sw)
# Cheerful Boing
d = 0.8
tt = t(d)
f = 190 + 330 * np.exp(-tt * 5) * (1 + 0.5 * np.cos(2 * np.pi * 15 * tt))
bo = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 4.2)
bo += 0.4 * np.sin(4 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 6)
save('boing', bo * env(len(bo), 0.003, 0.05))
# Cheerful chime (naik)
d = 1.6
ch = np.zeros(int(SR * d))
for i, f0 in enumerate([659, 784, 988, 1319]):
    place(ch, tone(f0, 1.2, 3.6, ((1, 1), (2, 0.35))), i * 0.09)
save('chime_cheer', ch)
# Gentle Harp Gliss
d = 2.6
hp = np.zeros(int(SR * d))
for i, f0 in enumerate([262, 330, 392, 440, 523, 659, 784, 880, 1047]):
    pl = tone(f0, 1.6, 2.6, ((1, 1), (2, 0.3), (3, 0.12), (4, 0.06)), 0.002) * (1 - 0.04 * i)
    place(hp, pl, i * 0.07)
save('harp_gliss', hp)
# Transition Whoosh lembut
d = 0.7
ws = band(noise(d), 250, 3500) * np.sin(np.pi * t(d) / d) ** 2
save('whoosh_soft', lp_fast(ws, 3500))
# Candle Sparkle
d = 2.4
cs = np.zeros(int(SR * d))
for i in range(26):
    place(cs, tone(rng.uniform(3200, 8200), 0.18, 22, ((1, 1),)) * rng.uniform(0.15, 0.5), rng.uniform(0, 2.0))
for i in range(30):
    place(cs, hp_fast(noise(0.02), 4000) * np.exp(-t(0.02) * 120) * rng.uniform(0.1, 0.4), rng.uniform(0, 2.2))
save('candle_sparkle', cs)
# Warm Swell (pad)
d = 3.6
sp = sum(a * np.sin(2 * np.pi * f0 * t(d)) for f0, a in [(131, 1), (165, 0.8), (196, 0.7), (262, 0.5), (330, 0.3)])
sp *= np.sin(np.pi * t(d) / d) ** 1.5
save('warm_swell', sp, 0.7)
# Party Confetti Pop
d = 1.4
cf = np.zeros(int(SR * d))
place(cf, np.sin(2 * np.pi * 180 * t(0.25) * np.exp(-t(0.25) * 8)) * np.exp(-t(0.25) * 14) * 1.2, 0.0)
place(cf, hp_fast(noise(0.12), 1500) * np.exp(-t(0.12) * 35) * 1.2, 0.0)
for i in range(40):
    place(cf, hp_fast(noise(0.03), 3000) * np.exp(-t(0.03) * 90) * rng.uniform(0.1, 0.45), 0.05 + rng.uniform(0, 1.2) ** 1.4 * 1.0)
save('confetti_pop', cf)
# Celebratory Chime
d = 2.4
cc = np.zeros(int(SR * d))
for i, f0 in enumerate([523, 659, 784, 1047, 1319, 1568]):
    place(cc, tone(f0, 1.5, 3.0, ((1, 1), (2, 0.4), (3, 0.2))), i * 0.1)
place(cc, tone(1047, 1.6, 2.4) * 0.8, 0.7)
save('celebration_chime', cc)

# ---------- BGM piano akustik hangat (arpeggio, 84 bpm, C - Am - F - G) ----------
BPM = 84
beat = 60 / BPM
bars = 21
dur = bars * 4 * beat + 3.0
bgm = np.zeros(int(SR * dur))
CH = [([48, 55, 64], [60, 64, 67, 71]), ([45, 52, 60], [57, 60, 64, 67]), ([41, 48, 57], [53, 57, 60, 65]), ([43, 50, 59], [55, 59, 62, 67])]
mid = lambda m: 440 * 2 ** ((m - 69) / 12)
piano = lambda m, d_, k: tone(mid(m), d_, k, ((1, 1), (2, 0.45), (3, 0.22), (4, 0.1), (5, 0.05)), 0.006)
for bar in range(bars):
    bass, arp = CH[bar % 4]
    t0 = bar * 4 * beat
    place(bgm, piano(bass[0], 2.6, 1.7) * 0.9, t0)
    place(bgm, piano(bass[1], 1.8, 2.2) * 0.45, t0 + 2 * beat)
    for i in range(8):
        n_ = arp[[0, 1, 2, 3, 2, 1, 2, 1][i]]
        place(bgm, piano(n_ + 12, 1.4, 3.0) * (0.5 + 0.1 * (i % 2 == 0)), t0 + i * beat / 2)
# reverb ringan: beberapa pantulan
rev = bgm.copy()
for dly, g in [(0.11, 0.35), (0.23, 0.25), (0.37, 0.18), (0.53, 0.1)]:
    k = int(SR * dly)
    rev[k:] += bgm[:-k] * g
rev = lp_fast(rev, 7000)
fade_in = np.minimum(1, t(dur) / 3.0)
fade_out = np.minimum(1, (dur - t(dur)) / 2.5)
save('bgm_piano', rev * fade_in * fade_out, 0.8)
print('sfx ok')
