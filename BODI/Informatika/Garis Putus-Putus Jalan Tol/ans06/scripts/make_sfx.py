"""Sintesis SFX storyboard INFO-01 (numpy saja). Jalankan: python3 scripts/make_sfx.py"""
import numpy as np, wave, os
SR = 44100
rng = np.random.default_rng(1947)
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public', 'sfx')
os.makedirs(OUT, exist_ok=True)

def t_(d): return np.arange(int(SR * d)) / SR
def env(n, a=0.005, r=0.1):
    e = np.ones(n); na, nr = max(1, int(a * SR)), max(1, int(r * SR))
    e[:na] = np.linspace(0, 1, na); e[-nr:] = np.minimum(e[-nr:], np.linspace(1, 0, nr)); return e
def lp(x, k):
    y = np.zeros_like(x); s = 0.0
    kk = k if hasattr(k, '__len__') else np.full(len(x), k)
    for i in range(len(x)):
        s += kk[i] * (x[i] - s); y[i] = s
    return y
def hp(x, k): return x - lp(x, k)
def save(name, x, vol=0.9):
    x = x / (np.max(np.abs(x)) + 1e-9) * vol
    with wave.open(os.path.join(OUT, name + '.wav'), 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((x * 32767).astype('<i2').tobytes())
def place(buf, x, at):
    i = int(at * SR); n = min(len(x), len(buf) - i)
    if n > 0: buf[i:i + n] += x[:n]
def burst(f, d, decay=40, amp=1.0, f2=None):
    t = t_(d); x = np.sin(2 * np.pi * f * t) * np.exp(-decay * t)
    if f2: x += 0.6 * np.sin(2 * np.pi * f2 * t) * np.exp(-decay * 1.3 * t)
    return x * amp

def whoosh(d=1.2, up=True):
    n = int(SR * d); x = rng.standard_normal(n)
    k = np.linspace(0.02, 0.45, n) if up else np.linspace(0.45, 0.02, n)
    return lp(lp(x, k), k) * np.sin(np.linspace(0, np.pi, n)) ** 1.5
save('whoosh', whoosh(1.2)); save('whoosh_wipe', whoosh(0.9, up=False))

def relay_clicks(d=2.8):
    buf = np.zeros(int(SR * d)); t = 0.0; gap = 0.16
    while t < d - 0.05:
        c = np.zeros(int(SR * 0.05)); place(c, burst(2600 + rng.uniform(-300, 300), 0.03, 180, 1, 4100), 0); place(c, 0.5 * burst(140, 0.05, 70), 0)
        place(buf, c * rng.uniform(0.5, 1), t); t += gap; gap = max(0.045, gap * 0.93)
    return buf
save('relay_clicks', relay_clicks())

def fizzle(d=1.3):
    n = int(SR * d); t = t_(d); x = rng.standard_normal(n) * (rng.random(n) > 0.55)
    x = hp(x, 0.2) * np.exp(-2.2 * t) + 0.5 * np.sin(2 * np.pi * 100 * t) * np.exp(-6 * t)
    place(x, burst(3000, 0.05, 90), 0); return x
save('fizzle', fizzle())

def rustle(d=1.8):
    n = int(SR * d); x = hp(rng.standard_normal(n), 0.25)
    m = lp(rng.standard_normal(n), 0.0015); m = (m - m.min()) / (m.max() - m.min() + 1e-9)
    return x * m ** 2 * env(n, 0.05, 0.4)
save('paper_rustle', rustle())

def footsteps(d=9.0, gap=0.49):
    buf = np.zeros(int(SR * d)); k = 0; t = 0.05
    while t < d - 0.2:
        a = 1.0 if k % 2 == 0 else 0.8
        n = int(SR * 0.12)
        th = burst(85, 0.18, 22, a); th[:n] += lp(rng.standard_normal(n), 0.08) * np.exp(-30 * t_(0.12)) * 0.8 * a
        place(buf, th, t); t += gap; k += 1
    return buf
save('footsteps', footsteps(), 0.7)

def hum(d=9.5):
    t = t_(d); x = np.sin(2 * np.pi * 55 * t) + 0.5 * np.sin(2 * np.pi * 110.5 * t) + 0.25 * np.sin(2 * np.pi * 165 * t)
    return x * (0.7 + 0.3 * np.sin(2 * np.pi * 0.3 * t)) * env(len(t), 1.0, 1.2)
save('synth_hum', hum(), 0.6)

def latch(d=0.7):
    t = t_(d)
    x = sum(a * np.sin(2 * np.pi * f * t) * np.exp(-k * t) for a, f, k in [(1, 780, 18), (.7, 1330, 26), (.5, 2210, 40), (.4, 410, 12)])
    place(x, burst(70, 0.3, 14, 1.2), 0); return x
save('latch_clank', latch())

def flash_click():
    x = np.zeros(int(SR * 0.15)); place(x, burst(3200, 0.03, 160, 1, 1700), 0); place(x, burst(1100, 0.04, 120, .7), 0.06); return x
save('flashlight_click', flash_click())

def sting(d=1.6):
    t = t_(d); sw = 1 + 0.5 * t / d
    x = sum(np.sin(2 * np.pi * f * sw * t) + 0.4 * np.sin(2 * np.pi * 2 * f * sw * t) for f in (233, 247, 349))
    x *= (1 + 0.35 * np.sin(2 * np.pi * 9 * t)); return x * (np.minimum(1, t / 0.6) ** 2) * np.exp(-1.8 * np.maximum(0, t - 0.7))
save('suspense_sting', sting())

def pop():
    t = t_(0.12); return np.sin(2 * np.pi * (700 * np.exp(-18 * t) + 180) * t) * np.exp(-26 * t)
save('pop', pop())

def clack():
    x = np.zeros(int(SR * 0.35)); place(x, burst(1800, 0.07, 90, 1, 3100) + 0.4 * burst(420, 0.07, 60), 0)
    place(x, burst(2100, 0.06, 100, 0.8, 3500), 0.13); return x
save('clack', clack())

def door_thud():
    t = t_(0.35); return np.sin(2 * np.pi * 62 * t) * np.exp(-16 * t) + 0.7 * lp(rng.standard_normal(len(t)), 0.1) * np.exp(-40 * t)
save('door_thud', door_thud())

def buzz(d=0.35):
    t = t_(d); saw = 2 * ((120 * t) % 1) - 1; x = saw * (1 + 0.4 * np.sin(2 * np.pi * 50 * t)); x[-int(SR * 0.01):] = 0
    return lp(x, 0.3) * 0.9
save('buzz_cut', buzz())

def tape_tear(d=1.0):
    n = int(SR * d); x = hp(rng.standard_normal(n), 0.12)
    m = 0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 85 * t_(d))) * rng.random(n) ** 0.3
    return x * m * env(n, 0.02, 0.3)
save('tape_tear', tape_tear())

def shutter():
    x = np.zeros(int(SR * 0.3)); place(x, burst(2400, 0.04, 140, 1, 900), 0); place(x, burst(1500, 0.05, 110, .8, 600), 0.07)
    place(x, rng.standard_normal(int(SR * .03)) * 0.2, 0); return x
save('shutter', shutter())
print('SFX OK:', sorted(os.listdir(OUT)))

# ===================== INFO-02 tambahan =====================
def key_click(base=1800):
    x = np.zeros(int(SR * 0.09)); place(x, burst(base, 0.02, 220, 1, base * 1.9), 0); place(x, burst(base * 0.45, 0.05, 120, .6), 0.025); return x
for i, b in enumerate((1500, 1800, 2100)): save(f'key_{i}', key_click(b), 0.8)

def enter_slam():
    x = np.zeros(int(SR * 0.4)); place(x, burst(900, 0.05, 90, 1, 2400), 0); place(x, burst(110, 0.3, 14, 1.4), 0.01); place(x, burst(260, 0.1, 40, .8), 0.04); return x
save('enter_slam', enter_slam())

def alarm_blip():
    x = np.zeros(int(SR * 0.5))
    for k in range(2): place(x, np.sign(np.sin(2 * np.pi * 1400 * t_(0.1))) * 0.4 * env(int(SR * .1), .005, .03), k * 0.16)
    return x
save('alarm_blip', alarm_blip())

def mouse_click():
    x = np.zeros(int(SR * 0.12)); place(x, burst(2200, 0.012, 300, 1, 3400), 0); place(x, burst(1600, 0.012, 300, .8), 0.05); return x
save('mouse_click', mouse_click())

def bloop():
    t = t_(0.28); f0 = 900 * np.exp(-6 * t) + 280; return np.sin(2 * np.pi * np.cumsum(f0) / SR) * np.exp(-9 * t)
save('bloop', bloop())

save('whoosh_pan', whoosh(0.7) * 1.0)

def power_down(d=1.6):
    t = t_(d); f0 = 160 * np.exp(-1.4 * t) + 30; ph = 2 * np.pi * np.cumsum(f0) / SR
    x = np.sin(ph) + 0.5 * np.sin(2 * ph) + 0.2 * lp(rng.standard_normal(len(t)), 0.05); return x * np.exp(-1.1 * t)
save('power_down', power_down(), 0.8)

def error_buzzer():
    x = np.zeros(int(SR * 0.9))
    for k in range(2):
        t = t_(0.3); sq = np.sign(np.sin(2 * np.pi * 150 * t)) + 0.5 * np.sign(np.sin(2 * np.pi * 157 * t)); place(x, lp(sq, 0.35) * env(len(t), .01, .05), k * 0.4)
    return x
save('error_buzzer', error_buzzer(), 0.7)

def sub_drop(d=1.6):
    t = t_(d); f0 = 70 * np.exp(-1.2 * t) + 28; x = np.sin(2 * np.pi * np.cumsum(f0) / SR)
    place(x, burst(2400, 0.2, 18, .15), 0); return x * np.exp(-0.9 * t)
save('sub_drop', sub_drop(), 0.9)

def tick():
    x = np.zeros(int(SR * 0.2)); place(x, burst(2600, 0.015, 260, 1, 800), 0); place(x, burst(1400, 0.02, 200, .6), 0.0); return x
save('tick', tick(), 0.6)

def slide_whistle(d=1.0):
    t = t_(d); f0 = 2000 * np.exp(-2.2 * t) + 260; vib = 1 + 0.015 * np.sin(2 * np.pi * 7 * t)
    return np.sin(2 * np.pi * np.cumsum(f0 * vib) / SR) * env(len(t), .02, .15)
save('slide_whistle', slide_whistle(), 0.7)

def wood_clatter(d=0.9):
    x = np.zeros(int(SR * d)); t = 0.0
    for k in range(7):
        f = rng.uniform(300, 700); place(x, (burst(f, 0.1, 40, 1, f * 2.3) + 0.3 * lp(rng.standard_normal(int(SR * .1)), 0.2) * np.exp(-60 * t_(0.1))) * (0.9 ** k), t); t += 0.05 + 0.04 * k
    return x
save('wood_clatter', wood_clatter())

def ding(d=1.2):
    t = t_(d); return (np.sin(2 * np.pi * 1320 * t) + 0.4 * np.sin(2 * np.pi * 3300 * t)) * np.exp(-4.5 * t)
save('ding', ding(), 0.7)

def seatbelt():
    x = np.zeros(int(SR * 0.3)); place(x, burst(1300, 0.03, 120, 1, 3000), 0); place(x, burst(700, 0.06, 80, .9), 0.05); return x
save('seatbelt_click', seatbelt())

def chime_up():
    x = np.zeros(int(SR * 1.8))
    for k, f in enumerate((523, 659, 784, 1047)):
        t = t_(1.2); place(x, (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * 2 * f * t)) * np.exp(-3 * t), k * 0.14)
    return x
save('chime_up', chime_up(), 0.7)

def hdd_spin(d=2.4):
    t = t_(d); f0 = 40 + 150 * (1 - np.exp(-1.8 * t)); ph = 2 * np.pi * np.cumsum(f0) / SR
    x = np.sin(ph) + 0.3 * np.sin(3 * ph) + 0.25 * lp(rng.standard_normal(len(t)), 0.1) * np.minimum(1, t); return x * env(len(t), .1, .5)
save('hdd_spin', hdd_spin(), 0.6)
print('INFO-02 SFX OK')

# ===================== INFO-03 tambahan =====================
def jet_idle(d=8.0):
    n = int(SR * d); t = t_(d); x = lp(rng.standard_normal(n), 0.06) * 1.2
    whine = np.sin(2 * np.pi * (900 + 40 * np.sin(2 * np.pi * 0.2 * t)) * t) * 0.12 + np.sin(2 * np.pi * 1800 * t) * 0.05
    return (x + whine) * env(n, 0.8, 1.5)
save('jet_idle', jet_idle(), 0.7)

def alert_chime():
    x = np.zeros(int(SR * 1.0))
    for k, f in enumerate((988, 1319)): t = t_(0.5); place(x, (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * 2 * f * t)) * np.exp(-6 * t), k * 0.16)
    return x
save('alert_chime', alert_chime(), 0.7)

def toggle_clack():
    x = np.zeros(int(SR * 0.4)); place(x, burst(1100, 0.04, 90, 1, 2600), 0); place(x, burst(160, 0.2, 22, 1.3), 0.0); place(x, burst(2000, 0.03, 140, .7), 0.09); return x
save('toggle_clack', toggle_clack())

def reboot_chime():
    x = np.zeros(int(SR * 1.8))
    for k, f in enumerate((392, 523, 659, 784)): t = t_(1.0); place(x, np.sin(2 * np.pi * f * t) * np.exp(-3.5 * t) * 0.8, k * 0.18)
    return x
save('reboot_chime', reboot_chime(), 0.7)

def gear_click():
    x = np.zeros(int(SR * 0.15)); place(x, burst(3000, 0.012, 300, 1, 5200), 0); place(x, burst(700, 0.04, 140, .7), 0.012); return x
save('gear_click', gear_click(), 0.8)

def warn_beep():
    x = np.zeros(int(SR * 1.0))
    for k in range(3): place(x, np.sin(2 * np.pi * 1760 * t_(0.12)) * env(int(SR * .12), .004, .03), k * 0.22)
    return x
save('warn_beep', warn_beep(), 0.6)

def jet_roar(d=4.5):
    n = int(SR * d); t = t_(d); k = np.linspace(0.04, 0.25, n)
    x = lp(rng.standard_normal(n), k) * (0.2 + 1.2 * (t / d) ** 1.2)
    return x * env(n, 0.3, 0.8)
save('jet_roar', jet_roar(), 0.9)
print('INFO-03 SFX OK')

# ===================== INFO-04 tambahan =====================
def space_whoosh(d=2.0):
    n = int(SR * d); t = t_(d); k = np.linspace(0.02, 0.12, n)
    return (lp(lp(rng.standard_normal(n), k), k) * 2 + 0.5 * np.sin(2 * np.pi * (60 + 40 * t / d) * t)) * np.sin(np.linspace(0, np.pi, n)) ** 1.2
save('space_whoosh', space_whoosh(), 0.85)

def atmos_crackle(d=6.0):
    n = int(SR * d); x = rng.standard_normal(n) * (rng.random(n) > 0.93); x = hp(x, 0.3) + 0.3 * lp(rng.standard_normal(n), 0.04)
    return x * np.minimum(1, t_(d) / 1.5) * env(n, 0.2, 1.0)
save('atmos_crackle', atmos_crackle(), 0.6)

def shock_sting():
    t = t_(0.7); f0 = 880 * np.exp(-3 * t) + 440
    x = (np.sin(2 * np.pi * np.cumsum(f0) / SR) + 0.5 * np.sign(np.sin(2 * np.pi * 220 * t))) * np.exp(-6 * t)
    return x
save('shock_sting', shock_sting(), 0.75)

def boing():
    t = t_(0.55); f0 = 200 + 300 * np.abs(np.sin(2 * np.pi * 5 * t)) * np.exp(-4 * t)
    return np.sin(2 * np.pi * np.cumsum(f0) / SR) * np.exp(-5 * t)
save('boing', boing(), 0.7)

def sonar_ping(d=1.6):
    t = t_(d); return np.sin(2 * np.pi * 1150 * t) * np.exp(-3.2 * t) * (1 + 0.3 * np.sin(2 * np.pi * 3 * t))
save('sonar_ping', sonar_ping(), 0.6)

def alarm_beep3():
    x = np.zeros(int(SR * 1.0))
    for k in range(3): place(x, np.sign(np.sin(2 * np.pi * 1000 * t_(0.14))) * 0.5 * env(int(SR * .14), .004, .02), k * 0.25)
    return x
save('alarm_beep3', alarm_beep3(), 0.65)

def static_burst(d=0.9):
    n = int(SR * d); return rng.standard_normal(n) * np.exp(-3 * t_(d)) * env(n, 0.005, 0.2)
save('static_burst', static_burst(), 0.7)

def data_pop(f=900):
    t = t_(0.14); return np.sin(2 * np.pi * (f * np.exp(-14 * t) + f * 0.4) * t) * np.exp(-24 * t)
save('data_pop_a', data_pop(1100), 0.6); save('data_pop_b', data_pop(1500), 0.6)

def think_hmm(d=0.9):
    t = t_(d); f0 = 180 + 50 * t / d; x = np.sin(2 * np.pi * np.cumsum(f0) / SR) + 0.4 * np.sin(4 * np.pi * np.cumsum(f0) / SR)
    return x * env(len(t), .1, .3) * (1 + 0.1 * np.sin(2 * np.pi * 6 * t))
save('think_hmm', think_hmm(), 0.55)

def gps_chime():
    x = np.zeros(int(SR * 1.2))
    for k, f in enumerate((784, 988)): t = t_(0.6); place(x, np.sin(2 * np.pi * f * t) * np.exp(-6 * t), k * 0.2)
    return x
save('gps_chime', gps_chime(), 0.65)

def tire_screech(d=0.9):
    t = t_(d); f0 = 1400 + 500 * np.sin(2 * np.pi * 9 * t) + 600 * t
    x = np.sign(np.sin(2 * np.pi * np.cumsum(f0) / SR)) * 0.4 + 0.5 * hp(rng.standard_normal(len(t)), 0.3)
    return lp(x, 0.5) * env(len(t), .03, .3)
save('tire_screech', tire_screech(), 0.65)

def metal_thud():
    t = t_(0.6); return np.sin(2 * np.pi * 90 * t) * np.exp(-12 * t) + 0.5 * (np.sin(2 * np.pi * 640 * t) + np.sin(2 * np.pi * 1210 * t)) * np.exp(-14 * t)
save('metal_thud', metal_thud(), 0.8)

def radio_static_desc(d=1.6):
    n = int(SR * d); t = t_(d); k = np.linspace(0.6, 0.03, n); x = lp(rng.standard_normal(n), k)
    return (x + 0.15 * np.sin(2 * np.pi * (1500 * np.exp(-1.5 * t)) * t)) * np.linspace(1, 0.2, n)
save('radio_static_desc', radio_static_desc(), 0.7)

def flatline_tone(d=2.6):
    t = t_(d); return np.sin(2 * np.pi * 1000 * t) * env(len(t), 0.02, 0.05)
save('flatline_tone', flatline_tone(), 0.45)

def sad_trombone(d=1.8):
    x = np.zeros(int(SR * d)); notes = [(233, 0.0, 0.35), (220, 0.38, 0.35), (208, 0.76, 0.35), (196, 1.14, 0.6)]
    for f, s, l in notes:
        t = t_(l); vib = 1 + 0.02 * np.sin(2 * np.pi * 6 * t) if s > 1 else 1
        saw = 2 * ((f * t * vib) % 1) - 1; place(x, lp(saw, 0.12) * env(len(t), .03, .1), s)
    return x
save('sad_trombone', sad_trombone(), 0.7)

def sparkle():
    x = np.zeros(int(SR * 0.9))
    for k, f in enumerate((2093, 2637, 3136, 4186)): t = t_(0.4); place(x, np.sin(2 * np.pi * f * t) * np.exp(-9 * t), k * 0.06)
    return x
save('sparkle', sparkle(), 0.55)

def swish(d=0.35):
    n = int(SR * d); return lp(hp(rng.standard_normal(n), 0.05), 0.3) * np.sin(np.linspace(0, np.pi, n)) ** 2
save('swish', swish(), 0.6)

def steam_growl(d=1.3):
    n = int(SR * d); t = t_(d); hiss = hp(rng.standard_normal(n), 0.15) * 0.5 * env(n, .05, .5)
    growl = lp(2 * ((70 * t * (1 + 0.04 * np.sin(2 * np.pi * 25 * t))) % 1) - 1, 0.08) * env(n, .05, .4)
    return hiss + growl
save('steam_growl', steam_growl(), 0.7)
print('INFO-04 SFX OK')

# ===================== INFO-05 tambahan =====================
def master_alarm():
    x = np.zeros(int(SR * 0.5))
    for k, f in enumerate((880, 660)):
        t = t_(0.2); place(x, np.sign(np.sin(2 * np.pi * f * t)) * 0.45 * env(len(t), .005, .03), k * 0.22)
    return x
save('master_alarm', master_alarm(), 0.7)

def thruster_rumble(d=6.0):
    n = int(SR * d); x = lp(rng.standard_normal(n), 0.015) * 3 + 0.4 * np.sin(2 * np.pi * 48 * t_(d))
    return x * (1 + 0.15 * np.sin(2 * np.pi * 9 * t_(d))) * env(n, 0.4, 0.8)
save('thruster_rumble', thruster_rumble(), 0.7)

def thread_pull(d=0.9):
    t = t_(d); f0 = 2400 + 900 * t / d
    x = np.sin(2 * np.pi * np.cumsum(f0) / SR) * 0.3 + hp(rng.standard_normal(len(t)), 0.35) * 0.5
    return x * np.sin(np.linspace(0, np.pi, len(t))) ** 2
save('thread_pull', thread_pull(), 0.45)

def retro_pulse(d=1.2):
    t = t_(d); return (np.sign(np.sin(2 * np.pi * 220 * t)) * 0.3 + np.sin(2 * np.pi * 330 * t) * 0.4) * (0.5 + 0.5 * np.sin(2 * np.pi * 4 * t)) * env(len(t), .05, .4)
save('retro_pulse', retro_pulse(), 0.4)

def radar_click():
    x = np.zeros(int(SR * 0.08)); place(x, burst(3400, 0.01, 300, 1, 5200), 0); return x
save('radar_click', radar_click(), 0.6)

def calm_chime():
    x = np.zeros(int(SR * 1.6))
    for k, f in enumerate((523, 784)): t = t_(1.2); place(x, np.sin(2 * np.pi * f * t) * np.exp(-3 * t) * 0.7, k * 0.18)
    return x
save('calm_chime', calm_chime(), 0.55)

def paper_swipe(d=0.45):
    n = int(SR * d); return lp(hp(rng.standard_normal(n), 0.2), 0.4) * np.sin(np.linspace(0, np.pi, n)) ** 1.5
save('paper_swipe', paper_swipe(), 0.6)

def sizzle(d=5.0):
    n = int(SR * d); x = hp(rng.standard_normal(n), 0.2) * (0.5 + 0.5 * (rng.random(n) > 0.6)); return x * env(n, 0.2, 0.8)
save('sizzle', sizzle(), 0.45)

def flame_whoomp(d=0.9):
    n = int(SR * d); t = t_(d); return (lp(rng.standard_normal(n), 0.03) * 2 + np.sin(2 * np.pi * 55 * t)) * np.exp(-3.5 * t) * env(n, .01, .3)
save('flame_whoomp', flame_whoomp(), 0.8)

def psst(d=0.8):
    n = int(SR * d); return hp(rng.standard_normal(n), 0.3) * np.exp(-5 * t_(d)) * env(n, .003, .2)
save('psst', psst(), 0.7)

def quindar_beep():
    t = t_(0.3); return np.sin(2 * np.pi * 2525 * t) * env(len(t), .005, .02)
save('quindar_beep', quindar_beep(), 0.55)
print('INFO-05 SFX OK')

# ===================== ANS-01 tambahan =====================
def ocean_storm_whoosh(d=2.2):
    n = int(SR * d); t = t_(d); k = np.linspace(0.02, 0.2, n)
    x = lp(lp(rng.standard_normal(n), k), k) * 2.2 + 0.5 * lp(rng.standard_normal(n), 0.004) * 4
    return x * np.sin(np.linspace(0, np.pi, n)) ** 1.1
save('ocean_storm_whoosh', ocean_storm_whoosh(), 0.85)

def storm_rumble(d=8.0):
    n = int(SR * d); x = lp(rng.standard_normal(n), 0.006) * 5 * (1 + 0.4 * np.sin(2 * np.pi * 0.35 * t_(d)))
    return x * env(n, 0.8, 1.5)
save('storm_rumble', storm_rumble(), 0.6)

def shocked_gasp(d=0.6):
    n = int(SR * d); k = np.linspace(0.05, 0.3, n)
    return lp(hp(rng.standard_normal(n), 0.08), k) * (np.linspace(0.2, 1, n) ** 1.5) * env(n, .02, .12)
save('shocked_gasp', shocked_gasp(), 0.8)

def duck_squeak(d=0.35):
    t = t_(d); f0 = 1500 + 900 * np.sin(np.pi * t / d) + 300 * t / d
    x = np.sin(2 * np.pi * np.cumsum(f0) / SR) + 0.5 * np.sin(4 * np.pi * np.cumsum(f0) / SR)
    return x * env(len(t), .01, .1) * (1 + 0.3 * np.sin(2 * np.pi * 40 * t))
save('duck_squeak', duck_squeak(), 0.7)

def wave_splash(d=1.2):
    n = int(SR * d); t = t_(d); k = np.linspace(0.3, 0.05, n)
    return lp(hp(rng.standard_normal(n), 0.04), k) * np.exp(-2.2 * t) * env(n, .01, .3)
save('wave_splash', wave_splash(), 0.8)

def pen_scribble(d=1.6):
    n = int(SR * d); t = t_(d); x = hp(rng.standard_normal(n), 0.3) * 0.7
    m = 0.5 + 0.5 * np.sin(2 * np.pi * 9 * t + 3 * np.sin(2 * np.pi * 2.3 * t)); return x * m ** 2 * env(n, .03, .15)
save('pen_scribble', pen_scribble(), 0.5)

def hm_nod(d=0.5):
    t = t_(d); f0 = 160 + 40 * np.sin(np.pi * t / d); x = np.sin(2 * np.pi * np.cumsum(f0) / SR) + 0.4 * np.sin(4 * np.pi * np.cumsum(f0) / SR)
    return x * env(len(t), .04, .15)
save('hm_nod', hm_nod(), 0.6)

def eyebrow_pop():
    t = t_(0.14); return np.sin(2 * np.pi * (500 + 700 * np.exp(-30 * t)) * t) * np.exp(-24 * t)
save('eyebrow_pop', eyebrow_pop(), 0.75)

def deadpan_blink():
    x = np.zeros(int(SR * 0.2)); place(x, burst(900, 0.02, 160, 1, 1800), 0); place(x, burst(700, 0.02, 180, .6), 0.07); return x
save('deadpan_blink', deadpan_blink(), 0.6)

def glint_chime():
    x = np.zeros(int(SR * 1.2))
    for k, f in enumerate((2637, 3520, 4698)): t = t_(0.8); place(x, np.sin(2 * np.pi * f * t) * np.exp(-6 * t), k * 0.07)
    return x
save('glint_chime', glint_chime(), 0.6)

def lightbulb_ding():
    x = np.zeros(int(SR * 1.2)); place(x, burst(2200, 0.05, 90, 0.7, 4000), 0); t = t_(1.0); place(x, np.sin(2 * np.pi * 1568 * t) * np.exp(-4.5 * t), 0.04); return x
save('lightbulb_ding', lightbulb_ding(), 0.7)

def confetti_scatter(d=0.9):
    n = int(SR * d); x = hp(rng.standard_normal(n), 0.3) * (rng.random(n) > 0.9) * 2
    return x * np.exp(-3 * t_(d)) * env(n, .005, .2)
save('confetti_scatter', confetti_scatter(), 0.6)

def map_ping():
    t = t_(0.5); return (np.sin(2 * np.pi * 1760 * t) + 0.3 * np.sin(2 * np.pi * 3520 * t)) * np.exp(-9 * t)
save('map_ping', map_ping(), 0.65)

def smirk_click():
    x = np.zeros(int(SR * 0.2)); place(x, burst(2800, 0.015, 260, 1, 5200), 0); place(x, burst(1200, 0.03, 140, .5), 0.01); return x
save('smirk_click', smirk_click(), 0.8)

def laugh_haha(d=1.4):
    x = np.zeros(int(SR * d))
    for k in range(5):
        t = t_(0.16); f0 = 220 - 14 * k; saw = 2 * ((f0 * t) % 1) - 1; place(x, lp(saw, 0.1) * env(len(t), .01, .06), 0.05 + k * 0.24)
    return x
save('laugh_haha', laugh_haha(), 0.5)
print('ANS-01 SFX OK')

# ===================== ANS-02 tambahan =====================
def golf_whack():
    x = np.zeros(int(SR * 0.5)); place(x, burst(1800, 0.03, 120, 1, 3400), 0); place(x, burst(520, 0.12, 40, 1.0), 0.0)
    place(x, hp(rng.standard_normal(int(SR * .06)), 0.2) * np.exp(-60 * t_(0.06)), 0); return x
save('golf_whack', golf_whack(), 0.95)

def ball_thud():
    t = t_(0.4); return (np.sin(2 * np.pi * 110 * t) * np.exp(-16 * t) + 0.5 * lp(rng.standard_normal(len(t)), 0.1) * np.exp(-30 * t))
save('ball_thud', ball_thud(), 0.85)

def zing(d=1.0):
    t = t_(d); f0 = 700 + 2600 * (t / d) ** 1.5; x = np.sin(2 * np.pi * np.cumsum(f0) / SR) + 0.4 * np.sin(4 * np.pi * np.cumsum(f0) / SR)
    return (x + 0.4 * hp(rng.standard_normal(len(t)), 0.3)) * env(len(t), .01, .4) * np.exp(-1.2 * t)
save('zing', zing(), 0.8)

def slide_whistle_up(d=0.8):
    t = t_(d); f0 = 500 * np.exp(1.5 * t / d); return np.sin(2 * np.pi * np.cumsum(f0) / SR) * env(len(t), .02, .1) * (1 + 0.03 * np.sin(2 * np.pi * 7 * t))
save('slide_whistle_up', slide_whistle_up(), 0.65)

def scoff(d=0.5):
    n = int(SR * d); t = t_(d); return lp(hp(rng.standard_normal(n), 0.1), 0.25) * np.exp(-6 * t) * env(n, .005, .1) + 0.2 * np.sin(2 * np.pi * 140 * t) * np.exp(-9 * t)
save('scoff', scoff(), 0.6)

def wind_slice(d=0.7):
    n = int(SR * d); k = np.linspace(0.05, 0.5, n); return lp(hp(rng.standard_normal(n), 0.1), k) * np.sin(np.linspace(0, np.pi, n)) ** 1.2
save('wind_slice', wind_slice(), 0.65)

def water_ripple_whoosh(d=1.4):
    n = int(SR * d); t = t_(d); k = np.linspace(0.04, 0.3, n)
    x = lp(rng.standard_normal(n), k) * np.sin(np.linspace(0, np.pi, n)) + 0.3 * np.sin(2 * np.pi * (400 + 150 * np.sin(2 * np.pi * 5 * t)) * t) * np.exp(-3 * t)
    return x
save('water_ripple_whoosh', water_ripple_whoosh(), 0.7)
print('ANS-02 SFX OK')

# ===================== ANS-03 tambahan =====================
def jet_hum(d=10.0):
    n = int(SR * d); t = t_(d); x = lp(rng.standard_normal(n), 0.02) * 2 + 0.5 * np.sin(2 * np.pi * 92 * t) + 0.25 * np.sin(2 * np.pi * 184 * t)
    return x * (1 + 0.1 * np.sin(2 * np.pi * 0.5 * t)) * env(n, 0.8, 1.0)
save('jet_hum', jet_hum(), 0.55)

def intercom_bing():
    x = np.zeros(int(SR * 1.3))
    for k, f in enumerate((1046, 784)): t = t_(0.7); place(x, (np.sin(2 * np.pi * f * t) + 0.25 * np.sin(2 * np.pi * 2 * f * t)) * np.exp(-4.5 * t), k * 0.28)
    return x
save('intercom_bing', intercom_bing(), 0.7)

def tape_stop(d=0.5):
    t = t_(d); f0 = 1800 * np.exp(-6 * t) + 200; x = np.sign(np.sin(2 * np.pi * np.cumsum(f0) / SR)) * 0.4 + 0.5 * hp(rng.standard_normal(len(t)), 0.3)
    return lp(x, 0.5) * np.exp(-5 * t) * env(len(t), .005, .1)
save('tape_stop', tape_stop(), 0.7)

def air_pssst(d=1.4):
    n = int(SR * d); t = t_(d); return hp(rng.standard_normal(n), 0.12) * np.exp(-1.8 * t) * env(n, .03, .5) * 0.8
save('air_pssst', air_pssst(), 0.7)

def sigh(d=1.2):
    n = int(SR * d); t = t_(d); k = np.linspace(0.2, 0.04, n)
    return lp(hp(rng.standard_normal(n), 0.05), k) * np.sin(np.linspace(0, np.pi, n)) ** 1.5 * 1.2 + 0.1 * np.sin(2 * np.pi * (200 - 40 * t / d) * t) * env(n, .1, .5)
save('sigh', sigh(), 0.7)

def ding_dong():
    x = np.zeros(int(SR * 2.2))
    for k, f in enumerate((880, 659)): t = t_(1.4); place(x, (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * 2.01 * f * t)) * np.exp(-3.2 * t), k * 0.55)
    return x
save('ding_dong', ding_dong(), 0.7)
print('ANS-03 SFX OK')

# ===================== ANS-06 tambahan =====================
def saw(f, t): return 2 * ((f * t) % 1) - 1
def highway_whoosh(d=2.5):
    n = int(SR * d); t = t_(d); k = 0.03 + 0.4 * np.exp(-((t - 0.7) / 0.4) ** 2); return lp(rng.standard_normal(n), k) * 3 * np.exp(-((t - 0.7) / 0.7) ** 2) + 0.2 * np.sin(2 * np.pi * (90 - 20 * t) * t) * np.exp(-t)
save('highway_whoosh', highway_whoosh(), 0.85)

def tape_snap(d=0.5):
    x = np.zeros(int(SR * d)); t = t_(0.25); f0 = 900 + 2400 * t / 0.25
    place(x, np.sin(2 * np.pi * np.cumsum(f0) / SR) * 0.4 * env(len(t), .005, .08) + hp(rng.standard_normal(len(t)), 0.3) * 0.3 * env(len(t), .002, .1), 0)
    place(x, burst(1900, 0.03, 160, 1, 3600), 0.22); place(x, burst(600, 0.06, 70, 0.6), 0.23); return x
save('tape_snap', tape_snap(), 0.8)

def car_hum(d=6.0):
    n = int(SR * d); t = t_(d); x = (saw(48, t) + 0.5 * saw(96.3, t)) * 0.5 + lp(rng.standard_normal(n), 0.02) * 1.5
    return lp(x, 0.08) * (1 + 0.08 * np.sin(2 * np.pi * 2 * t)) * env(n, .5, .6)
save('car_hum', car_hum(), 0.55)

def brake_skrrt(d=1.0):
    n = int(SR * d); t = t_(d); f0 = 2200 - 900 * t / d + 60 * np.sin(2 * np.pi * 30 * t); x = np.sign(np.sin(2 * np.pi * np.cumsum(f0) / SR)) * 0.4 + hp(rng.standard_normal(n), 0.25) * 0.6
    return lp(x, 0.55) * np.minimum(1, t / 0.05) * np.exp(-2.2 * t) * env(n, .01, .2)
save('brake_skrrt', brake_skrrt(), 0.75)

def train_pass(d=2.4):
    n = int(SR * d); t = t_(d); k = 0.02 + 0.25 * np.exp(-((t - 0.9) / 0.4) ** 2); x = lp(rng.standard_normal(n), k) * 3 * np.exp(-((t - 0.9) / 0.6) ** 2)
    for tt in np.arange(0.2, d - 0.2, 0.09): place(x, burst(160, 0.05, 40, 0.5 * np.exp(-((tt - 0.9) / 0.7) ** 2)), tt)
    return x
save('train_pass', train_pass(), 0.8)
print('ANS-06 SFX OK')
