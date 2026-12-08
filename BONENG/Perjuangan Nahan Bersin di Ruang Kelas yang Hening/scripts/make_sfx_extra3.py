"""SFX tambahan BONENG-17: tension_tick, breath_hold, feather_tickle, pencil_scratch, balloon_stretch, sigh, squeak_toy, record_scratch, clock_tick."""
import numpy as np, wave, sys
SR=44100; out=sys.argv[1]; rng=np.random.default_rng(9)
def t(d): return np.arange(int(SR*d))/SR
def lp(x,k): return np.convolve(x,np.ones(k)/k,'same')
def save(name,x,peak=0.8):
    x=x/(np.max(np.abs(x))+1e-9)*peak; n=int(0.01*SR); x[-n:]*=np.linspace(1,0,n)
    w=wave.open(f"{out}/{name}.wav","wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((x*32767).astype(np.int16).tobytes()); w.close()
# tension_tick: tik-tok rendah
x=np.zeros(int(SR*0.5))
for s,f in ((0,900),(0.25,700)):
    tt=t(0.06); y=np.sin(2*np.pi*f*tt)*np.exp(-tt*70); i=int(s*SR); x[i:i+len(y)]+=y
save("tension_tick",x,0.55)
d=0.9; tt=t(d); n=(lp(rng.standard_normal(len(tt)),4)-lp(rng.standard_normal(len(tt)),40))*np.sin(np.pi*np.minimum(1,tt/d)**0.8)**1.2; save("breath_hold",n,0.55)
d=0.7; tt=t(d); f=3000+900*np.sin(2*np.pi*14*tt); y=np.sin(2*np.pi*np.cumsum(f)/SR)*0.25+(rng.standard_normal(len(tt))-lp(rng.standard_normal(len(tt)),6))*0.35; save("feather_tickle",y*np.sin(np.pi*tt/d)**0.8*(0.6+0.4*np.sin(2*np.pi*9*tt)),0.45)
d=0.9; tt=t(d); y=np.zeros(len(tt))
for k in range(6):
    s=int((0.05+k*0.14)*SR); m=int(0.1*SR); seg=(rng.standard_normal(m)-lp(rng.standard_normal(m),10))*np.hanning(m); y[s:s+m]+=seg
save("pencil_scratch",y,0.5)
d=1.0; tt=t(d); f=180+700*(tt/d)**1.6; y=np.sin(2*np.pi*np.cumsum(f)/SR)+0.4*np.sin(4*np.pi*np.cumsum(f)/SR); save("balloon_stretch",y*np.minimum(1,tt*8)*(0.5+0.5*tt/d)*(1+0.12*np.sin(2*np.pi*22*tt)),0.55)
d=1.1; tt=t(d); n=(lp(rng.standard_normal(len(tt)),8))*np.sin(np.pi*tt/d)**0.7*np.exp(-tt*0.8)+np.sin(2*np.pi*np.cumsum(420-200*tt/d)/SR)*0.1; save("sigh",n,0.6)
d=0.45; tt=t(d); f=1500+1900*np.sin(np.pi*np.minimum(1,tt/d)**0.7)+250*np.sin(2*np.pi*20*tt); y=np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*0.5+np.sin(2*np.pi*np.cumsum(f)/SR); save("squeak_toy",lp(y,2)*np.sin(np.pi*tt/d)**0.4,0.7)
d=0.55; tt=t(d); y=(rng.standard_normal(len(tt))-lp(rng.standard_normal(len(tt)),5))*(0.7+0.3*np.sin(2*np.pi*55*tt)); y*=np.exp(-tt*2.5)*np.minimum(1,tt*60); save("record_scratch",y*(1-0.0*tt),0.65)
d=0.1; tt=t(d); save("clock_tick",np.sin(2*np.pi*1400*tt)*np.exp(-tt*60)+0.5*np.sin(2*np.pi*2100*tt)*np.exp(-tt*80),0.6)
