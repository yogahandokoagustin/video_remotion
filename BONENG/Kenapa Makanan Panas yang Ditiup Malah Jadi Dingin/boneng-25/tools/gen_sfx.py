import numpy as np, wave, os
SR=44100; rng=np.random.default_rng(7)
def t(d): return np.linspace(0,d,int(SR*d),False)
def env(x,a=0.005,k=8): n=t(len(x)/SR); return x*np.minimum(1,n/a)*np.exp(-k*n)
def sweep(f0,f1,d): f=f0*(f1/f0)**(t(d)/d); return np.sin(2*np.pi*np.cumsum(f)/SR)
def noise(d,lo,hi):
    x=rng.standard_normal(int(SR*d)); F=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); F[(f<lo)|(f>hi)]=0
    y=np.fft.irfft(F,len(x)); return y/np.abs(y).max()
def mix(d,*parts):
    out=np.zeros(int(SR*d))
    for off,x in parts:
        i=int(off*SR); n=min(len(x),len(out)-i); out[i:i+n]+=x[:n]
    return out
def bell(f,d=0.6,k=7): return env(np.sin(2*np.pi*f*t(d))+0.35*np.sin(2*np.pi*f*2.76*t(d)),k=k)
def hump(x): return x*np.sin(np.pi*np.linspace(0,1,len(x)))**1.5
S={
'soup_bubble':mix(0.8,*[(i*0.1,env(sweep(220+40*(i%3),700,0.09),k=18)) for i in range(7)]),
'pop_cute':env(sweep(300,1200,0.14),k=14),
'whoosh_trans':hump(noise(0.45,500,5000)),
'thermometer_ding':mix(0.7,(0,bell(1320)),(0.09,bell(1760))),
'lightbulb_ding':mix(0.8,(0,bell(988,0.7,5)),(0.12,bell(1480,0.65,5))),
'warm_hum':hump(np.sin(2*np.pi*196*t(1.1))+0.5*np.sin(2*np.pi*294*t(1.1))),
'blow_whoosh':hump(noise(0.8,200,2200)),
'steam_sweep':hump(noise(0.9,2500,9000)),
'sparkle_chime':mix(1.0,*[(i*0.07,bell(f,0.6,8)) for i,f in enumerate([1568,1976,2349,3136,3951])]),
'boing_fun':env(np.sin(2*np.pi*np.cumsum(260+180*np.sin(2*np.pi*11*t(0.5))*np.exp(-4*t(0.5)))/SR),k=6),
'subscribe_ding':mix(0.7,(0,env(noise(0.03,1000,6000),k=90)),(0.06,bell(1568)),(0.18,bell(2093,0.5))),
'wink_ting':bell(2637,0.45,9),
'loop_whoosh':hump(sweep(200,900,0.6)*0.4+noise(0.6,600,6000)),
'squeak':env(sweep(900,1900,0.16)*1.0,k=10),
'slide_down':env(sweep(900,220,0.35),k=5),
}
os.makedirs('public/sfx',exist_ok=True)
for n,x in S.items():
    x=x/np.abs(x).max()*0.8
    with wave.open(f'public/sfx/{n}.wav','wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x*32767).astype('<i2').tobytes())
