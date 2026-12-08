import numpy as np
from scipy.io import wavfile
SR=44100
rng=np.random.default_rng(7)
def t(d): return np.arange(int(SR*d))/SR
def env(n,a=0.005,r=0.1):
    e=np.ones(n); na=max(1,int(a*SR)); nr=max(1,int(r*SR))
    e[:na]=np.linspace(0,1,na); e[-nr:]=np.minimum(e[-nr:],np.linspace(1,0,nr)); return e
def expdec(x,k): return np.exp(-k*x)
def norm(x,peak=0.8): return x/ (np.max(np.abs(x))+1e-9)*peak
def sweep(f0,f1,d,shape="exp"):
    x=t(d); f=f0*(f1/f0)**(x/d) if shape=="exp" else f0+(f1-f0)*x/d
    return np.sin(2*np.pi*np.cumsum(f)/SR)
def bell(f,d,k=7,parts=(1,2.76,5.4),amps=(1,.4,.15)):
    x=t(d); y=sum(a*np.sin(2*np.pi*f*p*x)*expdec(x,k*(1+0.3*i)) for i,(p,a) in enumerate(zip(parts,amps)))
    return y*env(len(x),0.002,0.02)
def pop(f0=420,f1=1000,d=0.13):
    x=t(d); return sweep(f0,f1,d)*expdec(x,18)*env(len(x),0.002,0.02)
def noise_sweep(f0,f1,d,peak_at=0.5,q=0.9):
    n=int(SR*d); x=rng.standard_normal(n); out=np.zeros(n); lp=0.0; hp_in=0.0; hp=0.0
    for i in range(n):
        p=i/n; fc=f0*(f1/f0)**p
        a=1-np.exp(-2*np.pi*fc/SR); lp+=a*(x[i]-lp)
        h=lp-hp_in; hp_in+= (1-np.exp(-2*np.pi*200/SR))*(lp-hp_in); out[i]=lp-hp_in
    e=np.sin(np.pi*np.linspace(0,1,n)**(np.log(0.5)/np.log(peak_at)))**1.5
    return out*e
def place(parts,total):
    y=np.zeros(int(SR*total))
    for off,s in parts:
        i=int(off*SR); y[i:i+len(s)]+=s[:len(y)-i]
    return y
S={}
S["pop_cute"]=pop()
S["double_pop"]=place([(0,pop(380,900,.11)),(0.14,pop(520,1300,.11))],0.4)
S["whoosh_trans"]=noise_sweep(300,5000,0.42,0.6)
S["flip_swoosh"]=noise_sweep(4500,500,0.3,0.4)*0.9+0.0
S["loop_whoosh"]=noise_sweep(400,6500,0.45,0.75)
x=t(0.9); S["sparkle_shimmer"]=sum(bell(f,0.5,k=9,parts=(1,),amps=(1,))[:int(SR*0.5)] if False else np.pad(bell(f,0.35,k=10,parts=(1,2),amps=(1,.3)),(0,int(SR*0.9)-int(SR*0.35))) for f in [])  if False else None
parts=[(0.0+i*0.065,bell(f,0.35,k=10,parts=(1,2),amps=(1,.3))*(0.9**i)) for i,f in enumerate([2349,3136,2794,3951,3520,4699,4186,5274])]
S["sparkle_shimmer"]=place(parts,0.95)
S["sparkle_chime"]=place([(i*0.09,bell(f,0.6,k=6)) for i,f in enumerate([1047,1319,1568,2093])],0.9)
S["lightbulb_ding"]=bell(1760,0.7,k=5,parts=(1,2,3),amps=(1,.35,.15))
S["cheerful_ting"]=bell(2093,0.55,k=7,parts=(1,1.5,2.01),amps=(1,.5,.3))
S["wink_ting"]=place([(0,sweep(1500,3200,0.1)*expdec(t(0.1),12)),(0.08,bell(2637,0.28,k=12,parts=(1,2),amps=(1,.3)))],0.4)
# record scratch: noise + saw turun-naik
n=int(SR*0.45); xx=t(0.45)
f=np.concatenate([np.linspace(900,120,int(n*0.6)),np.linspace(120,300,n-int(n*0.6))])
saw=2*((np.cumsum(f)/SR)%1)-1
S["record_scratch"]=(0.6*saw+0.5*rng.standard_normal(n)*0.4)*np.sin(np.pi*np.linspace(0,1,n)**0.7)
# camera shutter
def click(d=0.035): 
    n=int(SR*d); return rng.standard_normal(n)*expdec(np.arange(n)/SR,90)
S["camera_shutter"]=place([(0,click()),(0.06,click(0.05)*0.8),(0,pop(160,70,0.12)*0.8)],0.2)
# boing: pegas
d=0.7; x=t(d); f=250+380*expdec(x,3.5)*np.abs(np.cos(2*np.pi*3.2*x))+0*x
S["boing_fun"]=np.sin(2*np.pi*np.cumsum(f)/SR+2.0*np.sin(2*np.pi*22*x)*expdec(x,4))*expdec(x,3.2)*env(len(x),0.003,0.05)
for k,v in S.items():
    wavfile.write(f"public/sfx/{k}.wav",SR,(norm(v)*32767).astype(np.int16))
    print(k,round(len(v)/SR,2))
