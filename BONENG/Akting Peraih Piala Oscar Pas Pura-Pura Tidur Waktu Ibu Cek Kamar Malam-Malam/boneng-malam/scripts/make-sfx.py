import numpy as np, wave
SR = 44100
def save(name, y, gain=0.9):
    y = y/ max(1e-9, np.abs(y).max()) * gain
    with wave.open(f'public/sfx/{name}.wav','wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((y*32767).astype('<i2').tobytes())
t = lambda d: np.arange(int(SR*d))/SR
rng = np.random.default_rng(7)

# pop_cute: "plop" imut, nada naik cepat lalu turun
d=0.16; x=t(d); f=900*np.exp(-x*22)+420
ph=2*np.pi*np.cumsum(f)/SR
y=np.sin(ph)*np.exp(-x*26) + 0.35*np.sin(2*ph)*np.exp(-x*40)
y[:60]*=np.linspace(0,1,60)
save('pop_cute', y)

# whoosh_trans: desis noise dengan filter bergerak naik-turun
d=0.42; x=t(d); n=rng.standard_normal(len(x))
fc=300+2600*np.sin(np.pi*x/d)**1.5
# band-pass sederhana lewat resonator IIR berubah-ubah
y=np.zeros_like(n); z1=z2=0.0
for i in range(len(x)):
    w=2*np.pi*fc[i]/SR; r=0.93
    a1=-2*r*np.cos(w); a2=r*r
    out=n[i]-a1*z1-a2*z2; y[i]=out; z2=z1; z1=out
env=np.sin(np.pi*x/d)**2
save('whoosh_trans', y*env)

# boing_fun: pegas — nada bergetar turun-naik
d=0.62; x=t(d)
f=260+ 380*np.exp(-x*5)*np.sin(2*np.pi*9*x+0.6) + 140*np.exp(-x*3)
f=np.abs(f)+80
ph=2*np.pi*np.cumsum(f)/SR
y=(np.sin(ph)+0.45*np.sin(2*ph)+0.2*np.sin(3*ph))*np.exp(-x*4.8)
y[:80]*=np.linspace(0,1,80)
save('boing_fun', y)

# sparkle_chime: arpeggio lonceng naik
y=np.zeros(int(SR*0.85))
for k,(f0,st) in enumerate([(1318.5,0.0),(1568.0,0.07),(1975.5,0.14),(2637.0,0.21),(3136.0,0.30)]):
    x=t(0.55); s=(np.sin(2*np.pi*f0*x)+0.3*np.sin(2*np.pi*f0*2.01*x))*np.exp(-x*7)
    i=int(st*SR); y[i:i+len(s)]+=s*(1-0.1*k)
save('sparkle_chime', y)
print('ok')
