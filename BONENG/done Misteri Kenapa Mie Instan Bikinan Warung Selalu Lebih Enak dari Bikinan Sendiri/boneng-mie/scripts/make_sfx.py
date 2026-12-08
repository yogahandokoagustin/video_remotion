"""Sintesis SFX lucu (wav 44.1kHz mono) tanpa dependensi eksternal."""
import numpy as np, wave, os, sys
SR=44100
out=sys.argv[1]; os.makedirs(out,exist_ok=True)
rng=np.random.default_rng(7)
def t(d): return np.arange(int(SR*d))/SR
def env_ad(n,a=0.005,d=None):
    e=np.ones(n); na=max(1,int(a*SR)); e[:na]=np.linspace(0,1,na)
    nd=n-na; e[na:]=np.exp(-np.linspace(0,6 if d is None else d,nd)); return e
def sine_sweep(f0,f1,d,curve=1.0):
    tt=t(d); f=f0+(f1-f0)*(tt/d)**curve
    return np.sin(2*np.pi*np.cumsum(f)/SR)
def lp(x,k):
    return np.convolve(x,np.ones(k)/k,'same')
def save(name,x,peak=0.8):
    x=x/ (np.max(np.abs(x))+1e-9)*peak
    n=int(0.01*SR); x[-n:]*=np.linspace(1,0,n)
    w=wave.open(f"{out}/{name}.wav","wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((x*32767).astype(np.int16).tobytes()); w.close()
# pop_cute
d=0.14; x=sine_sweep(500,1500,d,0.6)*env_ad(int(SR*d),0.002,7); save("pop_cute",x)
# whoosh_trans
d=0.45; n=int(SR*d); nz=rng.standard_normal(n)
sw=np.zeros(n); 
for k,(a,b) in enumerate([(8,60)]): pass
y=lp(nz,6)-lp(nz,60); y=y*np.sin(np.pi*np.linspace(0,1,n))**1.5
save("whoosh_trans",y,0.7)
# boing_fun
d=0.6; tt=t(d); f=220+380*np.exp(-tt*5)*np.cos(2*np.pi*14*tt)*0+ (300*np.exp(-tt*4))*(1+0.45*np.sin(2*np.pi*16*tt))
x=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt*5); x+=0.3*np.sin(4*np.pi*np.cumsum(f)/SR)*np.exp(-tt*7); save("boing_fun",x)
# sparkle_chime
d=0.9; x=np.zeros(int(SR*d))
for i,f in enumerate([1318.5,1568,2093,2637]):
    s=int(i*0.07*SR); tt=np.arange(len(x)-s)/SR; x[s:]+=np.sin(2*np.pi*f*tt)*np.exp(-tt*5)*0.6+np.sin(2*np.pi*f*2*tt)*np.exp(-tt*9)*0.2
save("sparkle_chime",x,0.7)
# horn_klakson (pin pin piiin)
def honk(f,d): 
    tt=t(d); x=np.sign(np.sin(2*np.pi*f*tt))*0.5+np.sin(2*np.pi*f*1.5*tt)*0.4; x=lp(x,4); return x*np.minimum(1,tt*60)*np.minimum(1,(d-tt)*40)
x=np.concatenate([honk(430,0.16),np.zeros(int(SR*0.05)),honk(430,0.16),np.zeros(int(SR*0.05)),honk(430,0.5)]); save("horn_klakson",x,0.75)
# cricket
d=1.3; x=np.zeros(int(SR*d))
for k in range(4):
    for j in range(3):
        s=int((0.05+k*0.3+j*0.05)*SR); tt=t(0.035); x[s:s+len(tt)]+=np.sin(2*np.pi*4300*tt)*np.sin(np.pi*tt/0.035)
save("cricket",x,0.35)
# splash
d=0.7; n=int(SR*d); nz=rng.standard_normal(n); y=(nz-lp(nz,12))*np.exp(-np.linspace(0,5,n))*(0.6+0.4*np.sin(2*np.pi*30*t(d))); 
y=y*np.minimum(1,np.linspace(0,1,n)*40); save("splash",y,0.6)
# bonk
d=0.35; tt=t(d); x=np.sin(2*np.pi*np.cumsum(260*np.exp(-tt*9)+70)/SR)*np.exp(-tt*10); x[:200]+=rng.standard_normal(200)*0.4; save("bonk",x,0.85)
# sad_wah (wah wah wah waaah)
parts=[]
for f0,f1,d in [(330,300,0.28),(300,270,0.28),(270,240,0.28),(240,150,0.7)]:
    tt=t(d); ph=np.cumsum(f0+(f1-f0)*tt/d)/SR*2*np.pi
    x=sum(np.sin(h*ph)/h for h in range(1,8)); wob=0.75+0.25*np.sin(2*np.pi*(5 if d>0.5 else 0)*tt) if d>0.5 else 1
    x=lp(x,3)*np.minimum(1,tt*40)*np.minimum(1,(d-tt)*25)*wob; parts+= [x,np.zeros(int(SR*0.03))]
save("sad_wah",np.concatenate(parts),0.6)
# ding
d=0.9; tt=t(d); x=np.sin(2*np.pi*1046.5*tt)*np.exp(-tt*5)+0.4*np.sin(2*np.pi*2093*tt)*np.exp(-tt*8)+0.2*np.sin(2*np.pi*3135*tt)*np.exp(-tt*10); save("ding",x,0.7)
# gate_creak
d=0.7; tt=t(d); f=900+500*np.sin(2*np.pi*3*tt)+700*tt; x=np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*0.3+np.sin(2*np.pi*np.cumsum(f*1.01)/SR)*0.4
x=lp(x,3)*np.sin(np.pi*tt/d)**0.6*(0.6+0.4*np.sin(2*np.pi*22*tt)); save("gate_creak",x,0.5)
# zip_run (slide whistle naik)
d=0.35; x=sine_sweep(400,2200,d,1.6)*np.sin(np.pi*t(d)/d)**0.5; save("zip_run",x,0.6)
# gulp
d=0.25; tt=t(d); x=np.sin(2*np.pi*np.cumsum(700-1100*tt+0*tt)/SR)*np.exp(-tt*10)*(1+0.5*np.sin(2*np.pi*20*tt)); save("gulp",x,0.7)
# tick
d=0.06; tt=t(d); x=np.sin(2*np.pi*1800*tt)*np.exp(-tt*80)+0.5*rng.standard_normal(len(tt))*np.exp(-tt*120); save("tick",x,0.6)
# squeak (kaki/lompat)
d=0.12; x=sine_sweep(900,1800,d,0.8)*env_ad(int(SR*d),0.003,5); save("squeak",x,0.55)
# swish_small
d=0.2; n=int(SR*d); nz=rng.standard_normal(n); y=(lp(nz,4)-lp(nz,30))*np.sin(np.pi*np.linspace(0,1,n)); save("swish_small",y,0.5)
# bubble_pop
d=0.12; tt=t(d); x=np.sin(2*np.pi*np.cumsum(300+2400*np.exp(-tt*40))/SR)*np.exp(-tt*38); save("bubble_pop",x,0.7)
# scrub (gosok sampo)
d=0.5; n=int(SR*d); nz=rng.standard_normal(n); y=(lp(nz,3)-lp(nz,18))*(0.55+0.45*np.sin(2*np.pi*9*t(d)))*np.sin(np.pi*np.linspace(0,1,n))**0.5; save("scrub",y,0.55)
# gasp (tarik napas kaget)
d=0.28; n=int(SR*d); nz=rng.standard_normal(n); y=(lp(nz,2)-lp(nz,40))*np.linspace(0.2,1,n)**1.5*np.minimum(1,np.linspace(1,0,n)*14); save("gasp",y,0.7)
# slide_down (kecewa)
d=0.55; x=sine_sweep(900,200,d,0.9)*np.sin(np.pi*t(d))**0.4; save("slide_down",x,0.6)
# stomp (lompat mendarat)
d=0.2; tt=t(d); x=np.sin(2*np.pi*np.cumsum(140*np.exp(-tt*18)+45)/SR)*np.exp(-tt*16); x[:150]+=rng.standard_normal(150)*0.3; save("stomp",x,0.85)
print(os.listdir(out))
