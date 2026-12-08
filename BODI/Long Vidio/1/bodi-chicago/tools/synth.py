import numpy as np, wave, os
from scipy import signal
sr=44100; rng=np.random.default_rng(7)
def T(d): return np.arange(int(sr*d))/sr
def fade(x,a=0.004,r=0.02):
    n=len(x); na=int(sr*a); nr=int(sr*r)
    x=x.copy()
    if na>0: x[:na]*=np.linspace(0,1,na)
    if nr>0: x[-nr:]*=np.linspace(1,0,nr)
    return x
def ad(d,a=0.01,k=5): # attack-decay envelope
    t=T(d); e=np.exp(-k*t/d); na=int(sr*a); e[:na]*=np.linspace(0,1,na); return e
def noise(d): return rng.standard_normal(int(sr*d))
def lp(x,fc,o=4): b,a=signal.butter(o,fc/(sr/2),'low'); return signal.lfilter(b,a,x)
def hp(x,fc,o=4): b,a=signal.butter(o,fc/(sr/2),'high'); return signal.lfilter(b,a,x)
def bp(x,f1,f2,o=3): b,a=signal.butter(o,[f1/(sr/2),f2/(sr/2)],'band'); return signal.lfilter(b,a,x)
def sine(f,d,ph=0): t=T(d); return np.sin(2*np.pi*f*t+ph)
def sweep(f0,f1,d,exp=True):
    t=T(d); 
    f=f0*(f1/f0)**(t/d) if exp else f0+(f1-f0)*t/d
    return np.sin(2*np.pi*np.cumsum(f)/sr)
def mix(*xs):
    n=max(len(x) for x in xs); y=np.zeros(n)
    for x in xs: y[:len(x)]+=x
    return y
def at(x,t0,n): y=np.zeros(n); i=int(sr*t0); y[i:i+len(x)]+=x[:max(0,n-i)]; return y
def save(name,x,peak=0.9):
    x=np.asarray(x); x=x/ (np.max(np.abs(x))+1e-9)*peak
    x=fade(x,0.003,0.03)
    w=wave.open(f'sfx/{name}.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
    w.writeframes((x*32767).astype(np.int16).tobytes()); w.close()
def bell(f,d,k=6,parts=(1,2.76,5.4)):
    return sum((0.6**i)*sine(f*p,d)*ad(d,0.002,k+i*2) for i,p in enumerate(parts))
# ── efek ──
save('impact', mix(sweep(90,28,1.0)*ad(1.0,0.003,4)*1.0, lp(noise(0.5),600)*ad(0.5,0.001,9)*0.7))
d=0.7; e=np.sin(np.pi*T(d)/d)**2; save('whoosh', 0.8*lp(noise(d),3500)*e*(0.4+0.6*T(d)/d)+0.25*bp(noise(d),500,2500)*e)
d=0.35; e=np.sin(np.pi*T(d)/d)**1.5; save('swish', hp(lp(noise(d),6000),800)*e)
d=3.0; t=T(d); save('riser', (0.5*sweep(120,1400,d)*(t/d)**2 + 0.5*bp(noise(d),400,5000)*(t/d)**2.5))
b=sine(880,0.12)*fade(np.ones(int(sr*0.12)),0.005,0.01); save('beep', mix(b,at(b,0.22,int(sr*0.4)),np.zeros(int(sr*0.4))),0.6)
d=6.0; t=T(d); save('amb_waves', lp(noise(d),700)*(0.5+0.5*np.sin(2*np.pi*t/3.0))*np.minimum(1,np.minimum(t,d-t)))
d=1.6; t=T(d); save('wheel_creak', lp(sweep(220,420,d,False)*(1+0.5*np.sin(2*np.pi*13*t))*np.sin(np.pi*t/d),1800)*0.7)
d=1.6; t=T(d); f=700+300*np.sin(2*np.pi*1.4*t); save('alarm', np.sign(np.sin(2*np.pi*np.cumsum(f)/sr))*0.5*np.minimum(1,np.minimum(t*20,(d-t)*10)),0.55)
save('heavy', mix(sweep(70,25,1.2)*ad(1.2,0.003,3), lp(noise(0.6),900)*ad(0.6,0.001,6)*0.8, hp(bell(420,0.6,9,(1,1.47,2.09)),200)*0.25))
d=0.55; t=T(d); save('buzzer', np.tanh(3*(np.sign(np.sin(2*np.pi*140*t))+0.5*np.sign(np.sin(2*np.pi*147*t))))*fade(np.ones(len(t)),0.01,0.05)*0.6,0.7)
save('chime', 0.9*bell(2093,1.2,4)+0.6*at(bell(2794,1.0,4),0.09,int(sr*1.2)))
d=1.0; save('drop', mix(sweep(130,38,d)*ad(d,0.002,4), lp(noise(0.15),500)*ad(0.15,0.001,18)*0.6))
d=2.0; tk=hp(noise(0.02),2000)*ad(0.02,0.0005,12); y=np.zeros(int(sr*d))
for i in range(4): y=y+at(tk*(1.0 if i%2==0 else 0.7),i*0.5,len(y))
save('tick', y,0.6)
d=0.18; save('mpop', mix(sweep(300,900,d)*ad(d,0.002,8), hp(noise(0.03),1500)*ad(0.03,0.0005,15)*0.5))
y=np.zeros(int(sr*1.6)); 
for i in range(12): y=y+at(hp(noise(0.02),1500)*ad(0.02,0.0003,10)*(0.7+0.3*(i%2)),0.1+i*0.12,len(y))
save('ratchet', y,0.65)
d=2.2; t=T(d); save('creak', lp(sweep(95,160,d,False)*(1+0.8*np.sin(2*np.pi*7*t))*np.sin(np.pi*t/d)**2+0.3*bp(noise(d),200,900)*np.sin(np.pi*t/d)**2*(0.5+0.5*np.sin(2*np.pi*11*t)),1500)*0.8)
d=0.55; t=T(d); f=2900+120*np.sin(2*np.pi*38*t); w=np.sin(2*np.pi*np.cumsum(f)/sr)*(0.7+0.3*np.sign(np.sin(2*np.pi*38*t)))*fade(np.ones(len(t)),0.02,0.08)
save('tweet', mix(w, 0.2*bp(noise(d),2500,3500)*fade(np.ones(len(t)),0.02,0.08)),0.6)
d=1.6; save('hiss', hp(noise(d),2500)*ad(d,0.03,3)*0.8,0.6)
d=3.2; t=T(d); ch=sum(sine(f,d)*(1+0.3*np.sin(2*np.pi*5*t)) for f in (130.8,196,261.6,329.6,392,523.2)); save('chord', ch*np.sin(np.pi*np.minimum(t/d*1.0,1))**0.7*np.minimum(1,(d-t)*1.2))
save('clink', bell(3135,0.6,8,(1,2.32,4.16)))
d=0.9; t=T(d); save('exhale', lp(noise(d),1800)*np.sin(np.pi*t/d)**2*0.7,0.5)
save('shutter', mix(hp(noise(0.03),1200)*ad(0.03,0.0005,10), at(hp(noise(0.035),900)*ad(0.035,0.0005,8)*0.8,0.09,int(sr*0.2))),0.7)
def marimba(f,d=0.5): return (sine(f,d)+0.3*sine(f*4,d)*ad(d,0.001,25))*ad(d,0.002,7)
y=np.zeros(int(sr*1.4)); 
for i,f in enumerate((523.25,659.25,783.99)): y=y+at(marimba(f),i*0.22,len(y))
save('marimba', y,0.7)
y=np.zeros(int(sr*4.2))
for i,f in enumerate((392,523.25,659.25,783.99,1046.5)): y=y+at(bell(f,2.2,2.8,(1,2,3)),i*0.18,len(y))
y=y*np.minimum(1,np.maximum(0,(4.2-T(4.2))/1.8)); save('jingle', y,0.7)
d=0.14; save('pop', sweep(220,640,d)*ad(d,0.002,9),0.8)
save('ding', bell(1568,0.8,5),0.8)
d=0.22; t=T(d); save('gasp', hp(lp(noise(d),3500),500)*np.sin(np.pi*t/d)*0.8,0.5)
d=0.2; save('gulp', sweep(260,110,d)*ad(d,0.003,6),0.7)
d=1.0; t=T(d); save('groan', lp(sweep(210,95,d,False)*(1+0.3*np.sin(2*np.pi*6*t))*np.sin(np.pi*t/d)**1.2,900),0.6)
d=0.45; t=T(d); save('boing', np.sin(2*np.pi*np.cumsum(300+260*np.sin(2*np.pi*9*t)*np.exp(-5*t))/sr)*np.exp(-4*t),0.7)
d=0.5; t=T(d); save('sip', lp(noise(d),1200)*np.sin(np.pi*t/d)**3*(0.6+0.4*np.sin(2*np.pi*18*t)),0.5)
d=3.0; t=T(d); save('rumble', lp(noise(d),120,4)*np.minimum(1,np.minimum(t*2,(d-t)*2))*(0.7+0.3*np.sin(2*np.pi*3*t)),0.9)
y=np.zeros(int(sr*1.8)); h=bp(noise(0.05),400,1800)*ad(0.05,0.001,14)
for i,tt in enumerate((0.1,0.3,0.55,0.75,1.0,1.2,1.45)): y=y+at(h*(0.9 if i%2==0 else 0.6),tt,len(y))
save('clop', y,0.6)
save('bulb', mix(bell(1976,0.9,4), at(bell(2637,0.8,4),0.12,int(sr*0.9))),0.8)
save('squelch', lp(noise(0.45),600)*np.sin(np.pi*T(0.45)/0.45)**2*(0.6+0.4*np.sin(2*np.pi*14*T(0.45))),0.7)
save('thud', mix(sweep(120,45,0.35)*ad(0.35,0.002,8), lp(noise(0.1),500)*ad(0.1,0.001,15)*0.4),0.9)
print(sorted(os.listdir('sfx')), len(os.listdir('sfx')))
