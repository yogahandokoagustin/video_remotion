"""SFX BONENG-20: tiny_ting, metal_clang (gema), light_switch, sandal_slap, tiptoe, slow_whoosh, boom_shock, fridge_hum."""
import numpy as np, wave, sys
SR=44100; out=sys.argv[1]; rng=np.random.default_rng(21)
def t(d): return np.arange(int(SR*d))/SR
def lp(x,k): return np.convolve(x,np.ones(k)/k,'same')
def save(name,x,peak=0.8):
    x=x/(np.max(np.abs(x))+1e-9)*peak; n=int(0.01*SR); x[-n:]*=np.linspace(1,0,n)
    w=wave.open(f"{out}/{name}.wav","wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((x*32767).astype(np.int16).tobytes()); w.close()
def metal(d,fs,decay):
    tt=t(d); y=sum(np.sin(2*np.pi*f*tt+i)*np.exp(-tt*decay*(1+0.15*i))/(1+0.3*i) for i,f in enumerate(fs)); return y
# tiny_ting
y=metal(0.7,[3520,5300,7900],9); y[:60]+=rng.standard_normal(60)*0.6; save("tiny_ting",y,0.5)
# metal_clang + gema
d=2.0; y=metal(d,[310,527,812,1130,1760,2500],3.2); tt=t(d); y+=rng.standard_normal(len(tt))*np.exp(-tt*40)*1.2
out_y=y.copy()
for k,(dl,g) in enumerate(((0.19,0.55),(0.38,0.38),(0.57,0.26),(0.8,0.17),(1.05,0.1))):
    s=int(dl*SR); out_y[s:]+=lp(y,3)[:len(y)-s]*g
save("metal_clang",out_y,0.9)
# light_switch: klik-klak
x=np.zeros(int(SR*0.35))
for s,f in ((0,2600),(0.09,1500)):
    tt=t(0.05); c=(np.sin(2*np.pi*f*tt)+rng.standard_normal(len(tt))*0.8)*np.exp(-tt*110); i=int(s*SR); x[i:i+len(c)]+=c
save("light_switch",x,0.8)
# sandal_slap: plak plak (2 langkah)
x=np.zeros(int(SR*0.6))
for s in (0.0,0.3):
    tt=t(0.12); c=(lp(rng.standard_normal(len(tt)),5)*1.6+np.sin(2*np.pi*190*tt))*np.exp(-tt*38); i=int(s*SR); x[i:i+len(c)]+=c
save("sandal_slap",x,0.85)
# tiptoe: tak-tak pelan
x=np.zeros(int(SR*0.5))
for s in (0,0.24):
    tt=t(0.04); c=np.sin(2*np.pi*1100*tt)*np.exp(-tt*120)+lp(rng.standard_normal(len(tt)),3)*0.4*np.exp(-tt*80); i=int(s*SR); x[i:i+len(c)]+=c
save("tiptoe",x,0.35)
# slow_whoosh
d=1.0; tt=t(d); n=lp(rng.standard_normal(len(tt)),30)-lp(rng.standard_normal(len(tt)),200); save("slow_whoosh",n*np.sin(np.pi*tt/d)**2,0.6)
# boom_shock
d=1.0; tt=t(d); y=np.sin(2*np.pi*np.cumsum(120*np.exp(-tt*3))/SR)*np.exp(-tt*4)+lp(rng.standard_normal(len(tt)),20)*np.exp(-tt*8); save("boom_shock",y,0.9)
# fridge_hum
d=1.4; tt=t(d); y=np.sin(2*np.pi*100*tt)+0.5*np.sin(2*np.pi*200*tt)+0.2*lp(rng.standard_normal(len(tt)),10); save("fridge_hum",y*np.sin(np.pi*tt/d)**0.5,0.3)
