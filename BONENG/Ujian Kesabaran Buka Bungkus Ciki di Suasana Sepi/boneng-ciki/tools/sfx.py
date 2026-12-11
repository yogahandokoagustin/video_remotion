import numpy as np, wave
SR=44100
rng=np.random.default_rng(7)
def t(d): return np.linspace(0,d,int(SR*d),endpoint=False)
def env(n,a=0.005,r=0.1):
    e=np.ones(n); na=int(a*SR); nr=int(r*SR)
    e[:na]=np.linspace(0,1,na); e[-nr:]=np.linspace(1,0,nr) if nr<=n else e[-nr:]
    return e
def save(name,x,vol=0.8):
    x=x/ (np.max(np.abs(x))+1e-9)*vol
    with wave.open(f'public/sfx/{name}.wav','w') as w:
        w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype(np.int16).tobytes())
def noise(d): return rng.standard_normal(int(SR*d))
def hp(x,a=0.95):
    y=np.zeros_like(x);p=0;q=0
    for i in range(len(x)):
        y[i]=a*(y[i-1] + x[i]-(x[i-1] if i else 0))
    return y
def lp(x,k=8): return np.convolve(x,np.ones(k)/k,mode='same')
def sweep(f0,f1,d):
    tt=t(d);f=f0*(f1/f0)**(tt/d);return np.sin(2*np.pi*np.cumsum(f)/SR)
def crinkle(d,dens=60,loud=1.0):
    x=np.zeros(int(SR*d))
    for _ in range(int(dens*d)):
        i=rng.integers(0,len(x)-800);L=rng.integers(80,700)
        x[i:i+L]+=hp(rng.standard_normal(L),0.9)*np.exp(-np.linspace(0,6,L))*rng.uniform(.3,1)
    return x*loud
# pop_cute
tt=t(.18);save('pop_cute',sweep(500,1400,.18)*np.exp(-tt*22))
save('plastic_crinkle_loud',crinkle(.7,170)*env(int(SR*.7),.003,.2))
save('slow_crinkle_stretch',lp(crinkle(1.4,35),3)*env(int(SR*1.4),.05,.4)*0.7)
tt=t(1.2);tick=np.zeros_like(tt)
for k in range(5): 
    i=int(k*.22*SR);tick[i:i+900]+=np.sin(2*np.pi*1800*tt[:900])*np.exp(-tt[:900]*70)
save('tension_tick',tick*.5)
# firecracker
fc=np.zeros(int(SR*.9))
for k,tm in enumerate([0,.09,.17,.30,.42,.47]):
    i=int(tm*SR);L=int(.12*SR);fc[i:i+L]+=noise(.12)*np.exp(-np.linspace(0,9,L))*(1-k*.06)
save('firecracker_crinkle',fc+crinkle(.9,120)*.3)
tt=t(.5);save('boing_fun',sweep(180,420,.5)*np.sin(2*np.pi*14*tt)*0+np.sin(2*np.pi*np.cumsum(260+180*np.sin(2*np.pi*9*tt)*np.exp(-tt*5)+60*np.exp(-tt*4))/SR)*np.exp(-tt*5))
tt=t(.9);save('charge_up_whoosh',(sweep(150,1800,.9)*.6+lp(noise(.9),12)*.8*(tt/.9))*env(len(tt),.05,.1))
tt=t(.25);save('fast_rip',hp(noise(.25),.8)*np.exp(-tt*10)*(1+np.sin(2*np.pi*90*tt)))
tt=t(.6);cp=noise(.6)*np.exp(-tt*8)*.8
for f in [880,1320,1760]: cp+=np.sin(2*np.pi*f*tt)*np.exp(-tt*5)*.4
save('confetti_pop',cp)
tt=t(1.5);chip=np.zeros_like(tt)
for _ in range(45):
    i=rng.integers(0,len(tt)-600);L=500;chip[i:i+L]+=np.sin(2*np.pi*rng.uniform(1500,3500)*np.arange(L)/SR)*np.exp(-np.linspace(0,10,L))*rng.uniform(.2,.8)
save('chip_rain',chip+crinkle(1.5,40)*.3)
tt=t(.7);sp=sum(np.sin(2*np.pi*f*tt)*np.exp(-(tt-i*.07).clip(0)*7)*(tt>=i*.07) for i,f in enumerate([1047,1319,1568,2093]))
save('sparkle_chime',sp)
# fake cough "uhuk": two low noisy bursts with formant
def cough(d):
    tt=t(d);return lp(noise(d),6)*np.sin(2*np.pi*170*tt+3*np.sin(2*np.pi*40*tt))*np.exp(-tt*12)*env(len(tt),.01,.03)
fk=np.zeros(int(SR*.7));a=cough(.2);b=cough(.3)
fk[:len(a)]+=a;fk[int(.25*SR):int(.25*SR)+len(b)]+=b*1.2
save('fake_cough',fk)
tt=t(.9);save('subscribe_ding',(np.sin(2*np.pi*988*tt)*np.exp(-tt*4)+np.sin(2*np.pi*1319*(tt-.12).clip(0))*np.exp(-(tt-.12).clip(0)*4)*(tt>.12)))
tt=t(.35);save('whoosh_trans',lp(noise(.35),14)*np.sin(np.pi*tt/.35)**2+sweep(300,900,.35)*.2*np.sin(np.pi*tt/.35))
tt=t(.4);save('gasp_wow',sweep(300,900,.4)*np.exp(-tt*5)*.8)
tt=t(.3);save('bonk',sweep(300,120,.3)*np.exp(-tt*12))
