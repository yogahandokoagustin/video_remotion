"""Hitung timing kata (alignment skrip -> segmen suara asli narasi.mp3) + envelope amplitudo per frame."""
import json, re, subprocess, sys
import numpy as np

FPS = 30
SEGS=[(0.01,6.46),(6.85,7.91),(8.18,9.04),(9.5,10.75),(11.1,11.97),(12.21,12.84),(13.65,15.39),(15.72,16.8),(17.06,18.56),(18.99,20.67),(21.29,23.05),(23.37,25.49),(25.87,30.32),(30.74,31.43),(32.25,32.81),(33.11,34.34)]
FIXED=[14,2,2,5,3,3,6,3,6,5,4,7,14,3,1,6]
AUDIO = sys.argv[1]
OUT = sys.argv[2]

LINES = [
 "Kenapa mie instan bikinan orang lain baunya selalu sepuluh kali lebih enak daripada bikinan kita sendiri?",
 "Padahal merek mienya sama, bumbunya sama persis, dan direbusnya juga cuma tiga menit!",
 "Tapi giliran kita yang masak sendiri rasanya biasa aja, sedangkan pas orang lain yang masak, wanginya langsung bikin perut keroncongan!",
 "Menurut penelitian kocak Boneng, bukan panci warkopnya yang punya sihir rahasia.",
 "Tapi memang mie instan paling nikmat di dunia adalah mie yang dimakan pakai kalimat: minta dikit dong! Ngaku, kamu tim minta dikit juga kan?",
]

# --- PCM
pcm = subprocess.run(["ffmpeg","-v","error","-i",AUDIO,"-ac","1","-ar","16000","-f","f32le","-"],capture_output=True).stdout
x = np.frombuffer(pcm, dtype=np.float32)
sr = 16000
dur = len(x)/sr

# --- segmen suara via RMS 10ms
hop = int(sr*0.01)
rms = np.sqrt(np.convolve(x**2, np.ones(hop)/hop, 'same')[::hop])
db = 20*np.log10(rms+1e-9)
thr = -34
speech = db > thr
# bersihkan: tutup celah < 0.18s
segs=[]; i=0; n=len(speech)
while i<n:
    if speech[i]:
        j=i
        while j<n and speech[j]: j+=1
        segs.append([i*0.01, j*0.01]); i=j
    else: i+=1
merged=[]
for s in segs:
    if merged and s[0]-merged[-1][1] < 0.18: merged[-1][1]=s[1]
    else: merged.append(s)
merged=[s for s in merged if s[1]-s[0]>0.12]
merged=[[a,b] for a,b in SEGS]
print("segments", len(merged), [(round(a,2),round(b,2)) for a,b in merged], file=sys.stderr)

# --- tokens
def syll(w):
    w=re.sub(r'[^a-z]','',w.lower())
    if w=='cod': return 3
    w=re.sub(r'(ai|au|oi|ei)', lambda m: m.group(1)[0], w)
    k=len(re.findall(r'[aeiou]',w))
    if w.startswith('pakeee'): k=5
    return max(1,k)
words=[]
for li,line in enumerate(LINES):
    for tok in line.split():
        words.append({"raw":tok,"line":li,"syl":syll(tok),
                      "punct": tok[-1] if tok[-1] in ".,:!?" else ""})
N=len(words)
wt=np.array([w["syl"]+0.35 for w in words],float)
cum=np.cumsum(wt)
total=cum[-1]
durs=[b-a for a,b in merged]; D=sum(durs)

M=len(merged)
punct=[1.0 if w["punct"] else 0.0 for w in words]
r=D/total
import functools
@functools.lru_cache(None)
def best(i,k):
    # partisi kata i.. ke k segmen terakhir; kembalikan (biaya, ukuran pertama)
    if k==1:
        wsum=wt[i:].sum(); return ((durs[M-1]/wsum-r)**2*wsum, N-i)
    res=(1e18,0)
    for n in range(1,N-i-(k-1)+1):
        k0=M-k; wsum=wt[i:i+n].sum()
        c=(durs[k0]/wsum-r)**2*wsum
        c+= 0 if (punct[i+n-1] or True) else 0
        c+= 0.0 if punct[i+n-1] else 0.02
        rest=best(i+n,k-1)[0]
        if c+rest<res[0]: res=(c+rest,n)
    return res
GROUP_SIZES=FIXED
print("GROUP_SIZES",GROUP_SIZES,file=sys.stderr)
bounds=[]; acc=0
for g in GROUP_SIZES[:-1]:
    acc+=g; bounds.append(acc-1)
# bagi kata ke segmen
groups=[]; s=0
for b in bounds:
    groups.append(list(range(s,b+1))); s=b+1
groups.append(list(range(s,N)))
for g,(a,bb) in zip(groups,merged):
    tot=sum(wt[i] for i in g); t=a
    for i in g:
        d=(bb-a)*wt[i]/tot
        words[i]["start"]=round(t,3); words[i]["end"]=round(t+d,3); t+=d
        words[i]["seg"]=merged.index([a,bb])

# --- envelope per frame (0..1)
nf=int(np.ceil(dur*FPS))
env=[]
for f in range(nf):
    a=int(f/FPS*sr); b=int((f+1)/FPS*sr)
    seg=x[a:b]
    env.append(float(np.sqrt(np.mean(seg**2))) if len(seg) else 0.0)
env=np.array(env); env=env/ (np.percentile(env,95)+1e-9); env=np.clip(env,0,1.15)
out={"fps":FPS,"duration":round(dur,3),"frames":nf,"segments":merged,
     "words":[{k:w[k] for k in ("raw","line","start","end","punct")} for w in words],
     "env":[round(float(e),3) for e in env]}
json.dump(out,open(OUT,"w"),ensure_ascii=False)
for w in words: print(f'{w["start"]:6.2f}-{w["end"]:6.2f} L{w["line"]} {w["raw"]}',file=sys.stderr)
