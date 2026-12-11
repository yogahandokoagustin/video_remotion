"""
Sintesis SFX lucu (tanpa lisensi, 100% dibuat dari gelombang matematis) -> public/sfx/*.wav
dan src/sfxLib.ts (durasi tiap efek). Jalankan: python3 tools/gen_sfx.py
"""
import numpy as np, wave, os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR=44100
def t_(d): return np.linspace(0,d,int(SR*d),endpoint=False)
def env(n,a=0.005,r=0.1):
    e=np.ones(n);na=max(1,int(a*SR));nr=max(1,int(r*SR))
    e[:na]=np.linspace(0,1,na);e[-nr:]*=np.linspace(1,0,nr);return e
def expd(t,k): return np.exp(-t*k)
def sweep(t,f0,f1):  # sinus dengan frekuensi meluncur f0->f1
    f=f0+(f1-f0)*(t/t[-1]);return np.sin(2*np.pi*np.cumsum(f)/SR)
def saw(ph): return 2*(ph%1)-1
def lp(x,fc):
    a=np.exp(-2*np.pi*fc/SR);y=np.zeros_like(x);p=0
    for i,v in enumerate(x): p=(1-a)*v+a*p;y[i]=p
    return y
def bp_noise(t,f0,f1,q=0.12,seed=1):
    rng=np.random.default_rng(seed);n=rng.standard_normal(len(t))
    f=f0+(f1-f0)*(t/t[-1]);out=np.zeros_like(n);lo=0;bp=0
    for i in range(len(t)):
        g=2*np.sin(np.pi*f[i]/SR);hi=n[i]-lo-q*bp;bp+=g*hi;lo+=g*bp;out[i]=bp
    return out/ (np.max(np.abs(out))+1e-9)
fx={}
# pop imut
t=t_(0.16);fx['pop_cute']=sweep(t,500,1500)*expd(t,22)*env(len(t),0.001,0.05)
# sting dramatis (akor minor + pukulan rendah)
t=t_(1.0);ch=sum(saw(f*t)*0.18 for f in (220,261.6,329.6,415.3));
fx['dramatic_sting']=lp(ch,2500)*expd(t,3.2)+0.6*np.sin(2*np.pi*70*t)*expd(t,9)
# pemicu ketegangan (riser)
t=t_(2.0);f=150*(1+3.5*(t/2)**2);ph=np.cumsum(f)/SR
fx['tension_riser']=(0.35*saw(ph)+0.5*bp_noise(t,300,4000,0.2,3))*(t/2)**1.5*env(len(t),0.05,0.08)
# klakson angsa HONK HONK
def honk(d=0.34,f0=330,f1=460):
    t=t_(d);fr=f0+(f1-f0)*np.sin(np.pi*np.minimum(1,t/d*1.2))*1.0
    fr=fr*(1+0.02*np.sin(2*np.pi*28*t));ph=np.cumsum(fr)/SR
    s=sum(np.sin(2*np.pi*k*ph)/k**0.6*(1.4 if k in (3,4,5) else 1) for k in range(1,16))
    s+= 0.25*np.random.default_rng(5).standard_normal(len(t))*np.sin(np.pi*t/d)
    return s/np.max(np.abs(s))*env(len(t),0.012,0.07)
h1=honk(0.30,340,470);gap=np.zeros(int(SR*0.07));h2=honk(0.36,320,500)
fx['honk_goose']=np.concatenate([h1,gap,h2])
# whoosh transisi
t=t_(0.55);fx['whoosh_trans']=bp_noise(t,250,3800,0.25,7)*np.sin(np.pi*t/0.55)**1.5
# boing
t=t_(0.7);fr=420*np.exp(-t*2.2)+90;fr=fr*(1+0.35*np.sin(2*np.pi*(9-6*t)*t)*expd(t,2.5));ph=np.cumsum(fr)/SR
fx['boing_fun']=np.sin(2*np.pi*ph)*expd(t,3.5)*env(len(t),0.003,0.05)
# kilau chime (arpeggio)
out=np.zeros(int(SR*1.2))
for i,f in enumerate((1046.5,1318.5,1568,2093)):
    t=t_(0.7);n=np.sin(2*np.pi*f*t)+0.3*np.sin(2*np.pi*2*f*t);n*=expd(t,5.5)
    o=int(SR*0.08*i);out[o:o+len(n)]+=n*0.5
fx['sparkle_chime']=out
# siul geser (kaget)
t=t_(0.45);fx['slide_whistle']=sweep(t,380,1900)*np.sin(np.pi*t/0.45)**0.5*(1+0.05*np.sin(2*np.pi*30*t))
# bonk (mendarat)
t=t_(0.3);fx['bonk']=(sweep(t,260,70)*expd(t,14)+0.4*bp_noise(t,800,300,0.3,2)*expd(t,40))*env(len(t),0.001,0.05)
# tetes keringat
t=t_(0.28);fx['sweat_drop']=sweep(t,1100,260)*expd(t,12)*env(len(t),0.001,0.04)
# renyah kerupuk
rng=np.random.default_rng(9);out=np.zeros(int(SR*0.4))
for o in (0.0,0.07,0.15,0.22):
    n=int(SR*0.05);b=rng.standard_normal(n);b=b-lp(b,1500);b*=expd(np.arange(n)/SR,70);i=int(o*SR);out[i:i+n]+=b*0.8
fx['crunch']=out
# ba-dum-tss
t1=t_(0.18);k=sweep(t1,200,60)*expd(t1,12);t2=t_(0.2);k2=sweep(t2,180,55)*expd(t2,12)
t3=t_(0.9);c=bp_noise(t3,6000,9000,0.4,4)*expd(t3,5)
out=np.zeros(int(SR*1.5));out[:len(k)]+=k;i=int(SR*0.22);out[i:i+len(k2)]+=k2;i=int(SR*0.5);out[i:i+len(c)]+=c*0.55
fx['ba_dum_tss']=out
os.makedirs(os.path.join(ROOT,'public','sfx'),exist_ok=True)
lib=[]
for name,x in fx.items():
    x=x/ (np.max(np.abs(x))+1e-9)*0.85
    pcm=(np.clip(x,-1,1)*32767).astype(np.int16)
    with wave.open(os.path.join(ROOT,'public','sfx',name+'.wav'),'wb') as w:
        w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes(pcm.tobytes())
    lib.append((name,len(x)/SR))
ts="// DIHASILKAN OTOMATIS oleh tools/gen_sfx.py\nexport const SFX_LIB = {\n"+"".join(f"  {n}: {d:.3f},\n" for n,d in lib)+"} as const;\nexport type SfxName = keyof typeof SFX_LIB;\n"
open(os.path.join(ROOT,'src','sfxLib.ts'),'w').write(ts)
print(ts)
