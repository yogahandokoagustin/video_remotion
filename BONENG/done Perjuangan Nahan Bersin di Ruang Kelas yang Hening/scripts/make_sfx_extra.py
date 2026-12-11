"""SFX tambahan (wav 44.1kHz mono): slurp, kruyuk, sniff, sizzle, clink, ting_bell."""
import numpy as np, wave, os, sys
SR=44100; out=sys.argv[1]; rng=np.random.default_rng(11)
def t(d): return np.arange(int(SR*d))/SR
def lp(x,k): return np.convolve(x,np.ones(k)/k,'same')
def save(name,x,peak=0.8):
    x=x/(np.max(np.abs(x))+1e-9)*peak; n=int(0.01*SR); x[-n:]*=np.linspace(1,0,n)
    w=wave.open(f"{out}/{name}.wav","wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((x*32767).astype(np.int16).tobytes()); w.close()
# slurp: noise + pitch glide naik
d=0.7; tt=t(d); f=300+900*(tt/d)**2; x=np.sin(2*np.pi*np.cumsum(f)/SR)*0.5+lp(rng.standard_normal(len(tt)),5)*0.6
x*=np.sin(np.pi*tt/d)**0.7*(1+0.4*np.sin(2*np.pi*28*tt)); save("slurp",x)
# kruyuk: gemuruh perut
d=0.9; tt=t(d); f=70+50*np.sin(2*np.pi*3*tt)+30*np.sin(2*np.pi*7*tt); x=np.sin(2*np.pi*np.cumsum(f)/SR)+0.6*lp(rng.standard_normal(len(tt)),40)*8
x*=np.sin(np.pi*tt/d)**0.6*(0.6+0.4*np.sin(2*np.pi*11*tt)); save("kruyuk",x,0.85)
# sniff: dua hirupan pendek
x=np.zeros(int(SR*0.55))
for s in (0.0,0.24):
    tt=t(0.2); y=(lp(rng.standard_normal(len(tt)),3)-lp(rng.standard_normal(len(tt)),30))*np.sin(np.pi*tt/0.2)**1.5; i=int(s*SR); x[i:i+len(y)]+=y
save("sniff",x,0.6)
# sizzle
d=0.8; tt=t(d); x=(rng.standard_normal(len(tt))-lp(rng.standard_normal(len(tt)),4))*np.minimum(1,tt*20)*np.exp(-tt*2.2)*(0.7+0.3*rng.random(len(tt))); save("sizzle",x,0.5)
# clink sendok
d=0.5; tt=t(d); x=sum(np.sin(2*np.pi*f*tt)*np.exp(-tt*k) for f,k in [(2400,14),(3600,18),(5200,25)]); save("clink",x,0.6)
# ting bell timer
d=1.0; tt=t(d); x=np.sin(2*np.pi*1760*tt)*np.exp(-tt*4)+0.4*np.sin(2*np.pi*3520*tt)*np.exp(-tt*7); save("ting_bell",x,0.7)
