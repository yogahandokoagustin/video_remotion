"""SFX tambahan BONENG-12: heartbeat, horror_sting, call_ring, blip, slip_zip, flip_click, tut, beep, poof, meow."""
import numpy as np, wave, sys
SR=44100; out=sys.argv[1]; rng=np.random.default_rng(5)
def t(d): return np.arange(int(SR*d))/SR
def lp(x,k): return np.convolve(x,np.ones(k)/k,'same')
def save(name,x,peak=0.8):
    x=x/(np.max(np.abs(x))+1e-9)*peak; n=int(0.01*SR); x[-n:]*=np.linspace(1,0,n)
    w=wave.open(f"{out}/{name}.wav","wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((x*32767).astype(np.int16).tobytes()); w.close()
def thump(d=0.16,f=62):
    tt=t(d); return np.sin(2*np.pi*(f+40*np.exp(-tt*30))*tt)*np.exp(-tt*22)
x=np.zeros(int(SR*0.55)); a=thump(); x[:len(a)]+=a; b=thump(0.14,55)*0.8; i=int(0.2*SR); x[i:i+len(b)]+=b; save("heartbeat",x,0.9)
d=0.9; tt=t(d); f=np.linspace(520,980,len(tt)); x=sum(np.sign(np.sin(2*np.pi*np.cumsum(f*r)/SR)) for r in (1,1.06,1.5))*0.15; x=lp(x,3)*np.minimum(1,tt*30)*np.exp(-tt*2.6)*(1+0.3*np.sin(2*np.pi*7*tt)); save("horror_sting",x,0.75)
def ring(d=0.9):
    tt=t(d); g=((np.sin(2*np.pi*3.5*tt)>0)*1.0); y=(np.sin(2*np.pi*880*tt)+np.sin(2*np.pi*1100*tt))*g*0.5; return y*np.minimum(1,(d-tt)*30)
save("call_ring",ring(),0.55)
d=0.14; tt=t(d); save("blip",np.sin(2*np.pi*1500*tt)*np.exp(-tt*28)+0.4*np.sin(2*np.pi*2250*tt)*np.exp(-tt*35),0.6)
d=0.35; tt=t(d); f=2200-1800*(tt/d); save("slip_zip",np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt*5)*0.7+lp(rng.standard_normal(len(tt)),3)*0.2*np.exp(-tt*8),0.6)
d=0.12; tt=t(d); save("flip_click",(rng.standard_normal(len(tt))-lp(rng.standard_normal(len(tt)),6))*np.exp(-tt*45)+np.sin(2*np.pi*800*tt)*np.exp(-tt*50),0.6)
d=0.7; tt=t(d); g=(np.sin(2*np.pi*2.2*tt)>0.2)*1.0; save("tut",np.sin(2*np.pi*425*tt)*g*0.7*np.minimum(1,(d-tt)*40),0.5)
d=0.3; tt=t(d); save("beep",np.sin(2*np.pi*1200*tt)*np.minimum(1,(d-tt)*50)*np.minimum(1,tt*80),0.6)
d=0.45; tt=t(d); n=lp(rng.standard_normal(len(tt)),18)*np.exp(-tt*9); save("poof",n+np.sin(2*np.pi*(150-60*tt/d)*tt)*np.exp(-tt*9)*0.8,0.8)
d=0.6; tt=t(d); f=520+420*np.sin(np.pi*np.minimum(1,tt/d)**0.8)+60*np.sin(2*np.pi*30*tt); y=np.sin(2*np.pi*np.cumsum(f)/SR); y=(y+0.5*np.sin(4*np.pi*np.cumsum(f)/SR)+0.25*np.sin(6*np.pi*np.cumsum(f)/SR)); save("meow",y*np.sin(np.pi*tt/d)**0.6,0.65)
