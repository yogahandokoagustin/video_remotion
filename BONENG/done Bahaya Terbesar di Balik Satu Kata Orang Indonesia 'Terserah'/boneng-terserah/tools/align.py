import numpy as np, json, re, math
from script import S,tokens,syl,spoken
db=np.load('db.npy'); n=len(db)
sm=np.convolve(db,np.ones(3)/3,mode='same')
thr=-38
sil=[];s=None
for i,v in enumerate(db):
    if v<thr and s is None: s=i
    if v>=thr and s is not None:
        if i-s>=6: sil.append((s/100,i/100))
        s=None
if s is not None: sil.append((s/100,n/100))
# gabungkan silence yang hanya dipisah 'blip' < 60 ms
msil=[]
for r in sil:
    if msil and r[0]-msil[-1][1]<0.06: msil[-1]=(msil[-1][0],r[1])
    else: msil.append(r)
sil=msil
first=next(i for i,v in enumerate(db) if v>thr)/100
last=(n-1-next(i for i,v in enumerate(db[::-1]) if v>thr))/100
inner=[r for r in sil if r[0]>first+0.02 and r[1]<last-0.02]
hard=[r for r in inner if r[1]-r[0]>=0.115]
soft=[r for r in inner if 0.055<=r[1]-r[0]<0.115]
runs=[];st=first
for a,b in hard: runs.append((st,a)); st=b
runs.append((st,last))
T=tokens(); words=[t for t,_ in T]; N=len(words); M=len(runs)
SPEC={'1858,','750','1854','1861:'}
def wt(w):
    sp=spoken(w); ws=sp.split()
    sy=sum(syl(x) for x in ws); L=len(re.sub(r'[^a-z]','',sp.lower()))
    return 0.75*sy+0.11*L
W=[wt(w) for w in words]; pre=[0]
for x in W: pre.append(pre[-1]+x)
speech=sum(b-a for a,b in runs); rate=pre[-1]/speech
print('runs',M,'words',N,'speech %.1f'%speech,'rate %.2f'%rate)
def ptype(w):
    if w.endswith('...') or w[-1] in '.?!': return 'end'
    if w[-1] in ',:—': return 'comma'
    return 'none'
def bcost(w,s):  # boundary cost: word w ends a run followed by silence s
    p=ptype(w)
    if p=='end': return max(0,0.35-s)*4
    if p=='comma': return max(0,0.14-s)*3+ (0.0 if s>=0.14 else 0.05)
    return 0.35+s*2.5
MAXW=22
INF=1e18
best=[[INF]*(N+1) for _ in range(M+1)]; bk=[[0]*(N+1) for _ in range(M+1)]
best[0][0]=0
cumT=[0.0]
for a,b in runs: cumT.append(cumT[-1]+(b-a))
for j in range(1,M+1):
    d=runs[j-1][1]-runs[j-1][0]
    sj=(runs[j][0]-runs[j-1][1]) if j<M else 9
    for k in range(j,N+1):
        drift=(cumT[j]/cumT[-1]-pre[k]/pre[-1])
        for p in range(max(j-1,k-MAXW),k):
            if best[j-1][p]>=INF: continue
            w=pre[k]-pre[p]
            c=300*drift*drift + 0.35*(math.log((d*rate+0.4)/(w+0.4)))**2
            c+= bcost(words[k-1],sj) if j<M else 0
            v=best[j-1][p]+c
            if v<best[j][k]: best[j][k]=v; bk[j][k]=p
k=N; assign=[]
for j in range(M,0,-1):
    p=bk[j][k]; assign.append((p,k)); k=p
assign=assign[::-1]
def valley(t,rad):
    i0=max(0,int(round((t-rad)*100))); i1=int(round((t+rad)*100))
    return (i0+int(np.argmin(sm[i0:i1+1])))/100
out=[]
for (p,k),(rs,re_) in zip(assign,runs):
    wts=[W[i]+(0.35 if i==k-1 else 0) for i in range(p,k)]
    cum=np.cumsum([0]+wts); Tt=cum[-1]
    nom=[rs+(re_-rs)*cum[i]/Tt for i in range(len(wts)+1)]
    b=[rs]
    for i in range(1,len(wts)):
        mind=min(nom[i]-nom[i-1],nom[i+1]-nom[i]); rad=min(0.05,0.3*mind)
        t=valley(nom[i],rad) if rad>0.01 else nom[i]
        b.append(max(t,b[-1]+0.06))
    b.append(re_)
    for (ss,se) in soft:
        if rs<ss and se<re_ and len(wts)>1:
            j=min(range(1,len(wts)),key=lambda q:abs(b[q]-(ss+se)/2))
            if abs(b[j]-(ss+se)/2)<0.12: b[j]=(ss+se)/2
    for q in range(1,len(b)):
        if b[q]<=b[q-1]+0.05: b[q]=b[q-1]+0.05
    for i in range(p,k): out.append([words[i],b[i-p],b[i-p+1],T[i][1]])
caps=[]
for idx,(t,a,b,si) in enumerate(out):
    caps.append({"text":("" if idx==0 else " ")+t,"startMs":round(a*1000),"endMs":round(b*1000),"timestampMs":round((a+b)/2*1000),"confidence":None,"_s":si})
for a,b in zip(caps,caps[1:]):
    if b['startMs']<a['endMs']: a['endMs']=b['startMs']
# min duration 90ms
MIN=90
for i,x in enumerate(caps):
    d=x['endMs']-x['startMs']
    if d>=MIN: continue
    need=MIN-d; prv=caps[i-1] if i>0 else None; nx=caps[i+1] if i+1<len(caps) else None
    cp=prv and prv['endMs']==x['startMs']; cn=nx and nx['startMs']==x['endMs']
    if cp and (not cn or prv['endMs']-prv['startMs']>=nx['endMs']-nx['startMs']): prv['endMs']-=need; x['startMs']-=need
    elif cn: nx['startMs']+=need; x['endMs']+=need
for x in caps: x['timestampMs']=(x['startMs']+x['endMs'])//2
assert all(a['endMs']<=b['startMs'] for a,b in zip(caps,caps[1:]))
# sentence timing
sent=[]
for si in range(len(S)):
    c=[x for x in caps if x['_s']==si]; sent.append((c[0]['startMs'],c[-1]['endMs']))
for i,(a,b) in enumerate(sent): print(i+1,round(a/1000,2),round(b/1000,2),S[i][:40])
json.dump(caps,open('caps_raw.json','w'),ensure_ascii=False)
json.dump(sent,open('sent.json','w'))
print('min dur',min(x['endMs']-x['startMs'] for x in caps))
# words with boundaries at suspicious positions: run-end words without punct and long silence
for (p,k),(rs,re_),j in zip(assign,runs,range(M)):
    if j<M-1:
        s_=runs[j+1][0]-re_
        if s_>0.3 and ptype(words[k-1])=='none': print('NOPUNCT long pause after',words[k-1],round(re_,2),round(s_,2))
