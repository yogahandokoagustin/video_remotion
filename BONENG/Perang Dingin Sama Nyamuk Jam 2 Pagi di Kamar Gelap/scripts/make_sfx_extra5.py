"""SFX BONENG-23: mosquito_buzz, mosquito_zip, racket_swish, zap_crackle, poof, air_clap, eye_snap, blanket_flump, music_note."""
import numpy as np, wave, sys
SR=44100; out=sys.argv[1]; rng=np.random.default_rng(23)
def t(d): return np.arange(int(SR*d))/SR
def lp(x,k): return np.convolve(x,np.ones(k)/k,'same')
def save(name,x,peak=0.8):
    x=x/(np.max(np.abs(x))+1e-9)*peak; n=int(0.01*SR); x[-n:]*=np.linspace(1,0,n); x[:n//2]*=np.linspace(0,1,n//2)
    w=wave.open(f"{out}/{name}.wav","wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((x*32767).astype(np.int16).tobytes()); w.close()
# mosquito_buzz: nada tinggi bergetar, mendekat-menjauh (ngiiiuuung)
d=2.4; tt=t(d); f=520+140*np.sin(2*np.pi*0.9*tt)+30*np.sin(2*np.pi*7*tt)
ph=2*np.pi*np.cumsum(f)/SR; y=np.sin(ph)+0.5*np.sin(2*ph)+0.25*np.sin(3*ph)
env=np.sin(np.pi*tt/d)**0.7*(0.75+0.25*np.sin(2*np.pi*46*tt)); save("mosquito_buzz",y*env+0.05*rng.standard_normal(len(tt)),0.55)
# mosquito_zip: lari cepat naik
d=0.45; tt=t(d); f=500+1800*(tt/d)**2; y=np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*tt/d); save("mosquito_zip",y,0.6)
# racket_swish
d=0.35; tt=t(d); n=lp(rng.standard_normal(len(tt)),6)-lp(rng.standard_normal(len(tt)),40); save("racket_swish",n*np.sin(np.pi*tt/d)**2*(1+tt*3),0.7)
# zap_crackle (raket listrik)
d=0.5; tt=t(d); n=rng.standard_normal(len(tt)); g=(rng.random(len(tt)//200+1)>0.45).repeat(200)[:len(tt)]; y=n*g*np.exp(-tt*5)+np.sin(2*np.pi*3000*tt)*0.2*g; save("zap_crackle",y,0.6)
# poof
d=0.5; tt=t(d); y=lp(rng.standard_normal(len(tt)),25)*np.exp(-tt*9)+np.sin(2*np.pi*140*np.exp(-tt*4)*tt)*np.exp(-tt*10); save("poof",y,0.7)
# air_clap: dua tepukan ringan
x=np.zeros(int(SR*0.5))
for s in (0,0.22):
    tt=t(0.08); c=lp(rng.standard_normal(len(tt)),3)*np.exp(-tt*60); i=int(s*SR); x[i:i+len(c)]+=c
save("air_clap",x,0.7)
# eye_snap: pip tajam
d=0.2; tt=t(d); y=np.sin(2*np.pi*(900+2500*tt/d)*tt)*np.exp(-tt*22); save("eye_snap",y,0.6)
# blanket_flump
d=0.5; tt=t(d); y=lp(rng.standard_normal(len(tt)),60)*np.exp(-tt*10)+np.sin(2*np.pi*90*tt)*np.exp(-tt*12); save("blanket_flump",y,0.8)
# music_note (nada konser kecil)
d=0.6; tt=t(d); y=sum(np.sin(2*np.pi*f*tt)*np.exp(-tt*5) for f in (880,1175,1480)); save("music_note",y,0.45)
