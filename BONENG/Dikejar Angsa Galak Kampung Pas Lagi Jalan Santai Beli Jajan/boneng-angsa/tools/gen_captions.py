"""
Menghasilkan src/data.ts (CAPTIONS milidetik + SCENES) dari narasi.mp3 ASLI.
Langkah: (1) ukur durasi & segmen suara dari envelope audio, (2) kunci tiap kalimat
naskah ke jendela bicara hasil pengukuran, (3) bagi waktu kata menurut bobot suku kata
hanya pada interval yang benar-benar ada suaranya (jeda tidak ikut terhitung).
Jalankan: python3 tools/gen_captions.py
"""
import re, subprocess, json, numpy as np, os, sys
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MP3=os.path.join(ROOT,'public','narasi.mp3')
raw='/tmp/narasi.raw'
subprocess.run(['ffmpeg','-v','error','-y','-i',MP3,'-ac','1','-ar','8000','-f','s16le',raw],check=True)
x=np.fromfile(raw,dtype=np.int16).astype(float)/32768
dur=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',MP3]))
sr=8000;hop=int(sr*0.01);n=len(x)//hop
env=np.array([np.sqrt(np.mean(x[i*hop:(i+1)*hop]**2)) for i in range(n)])
act=env>0.012
segs=[];s=None
for i,a in enumerate(act):
    t=i*0.01
    if a and s is None: s=t
    if (not a) and s is not None:
        if segs and s-segs[-1][1]<0.09: segs[-1][1]=t
        else: segs.append([s,t])
        s=None
if s is not None: segs.append([s,n*0.01])
segs=[g for g in segs if g[1]-g[0]>=0.05]

# Jendela bicara tiap kalimat (detik), terukur dari jeda panjang pada audio.
SENT=[
 ("hook",  0.00, 8.10, "Harimau di hutan memang serem—tapi di kampung Indonesia ada bos terakhir yang bikin siapa pun auto lari terbirit-birit: angsa galak!"),
 ("eskalasi", 8.40,17.10, "Lagi asyik jalan santai sambil makan kerupuk, tiba-tiba dari ujung gang muncul angsa putih menatap penuh dendam."),
 ("klimaks",17.60,22.85, "Tanpa aba-aba, lehernya memanjang lurus kayak rudal dan langsung ngejar Boneng secepat kilat!"),
 ("twist", 22.85,28.20, "Boneng lari pontang-panting sampai melompat naik ke atas pagar tembok rumah tetangga!"),
 ("punchline",28.30,36.50,"Eh, begitu Boneng aman di atas pagar, angsanya malah jalan santai pergi kayak nggak terjadi apa-apa! Pernah dikejar angsa kayak gini juga?"),
]
def syl(w):
    w=re.sub(r'[^a-z]','',w.lower())
    w=w.replace('ai','a').replace('au','a')   # diftong = 1 suku
    return max(1,len(re.findall(r'[aiueo]',w)))

caps=[];scenes=[]
for sid,a,b,text in SENT:
    toks=re.findall(r"[^\s—]+|—",text)
    words=[];flag=[]
    for t in toks:
        if t=='—':
            if flag: flag[-1]=True
            continue
        words.append(re.sub(r'[,.:!?]','',t)); flag.append(bool(re.search(r'[,.:!?]$',t)))
    iv=[[max(a,g[0]),min(b,g[1])] for g in segs if g[1]>a and g[0]<b]
    iv=[g for g in iv if g[1]-g[0]>0.03]
    total=sum(g[1]-g[0] for g in iv)
    wts=[syl(w)+0.35 for w in words]
    tw=sum(wts)
    cum=[0]
    for w in wts: cum.append(cum[-1]+w)          # cum[k] = batas setelah kata ke-k
    # jangkar: jeda terukur -> batas kata terdekat (diutamakan setelah tanda baca)
    anchors=[(0.0,0.0)];u=0.0;lastk=0
    for i in range(len(iv)-1):
        u+=iv[i][1]-iv[i][0]
        gap=iv[i+1][0]-iv[i][1]
        wg=u/total*tw
        best=None
        for k in range(lastk+1,len(words)):
            d=abs(cum[k]-wg)
            if flag[k-1] and gap>=0.12 and d<=4.5: sc=d-2.5
            elif gap>=0.25 and d<=2.0: sc=d
            else: continue
            if best is None or sc<best[0]: best=(sc,k)
        if best:
            anchors.append((u,cum[best[1]]));lastk=best[1]
    anchors.append((total,tw))
    def w2u(w):
        for (u0,w0),(u1,w1) in zip(anchors,anchors[1:]):
            if w<=w1+1e-9: return u0+(u1-u0)*(w-w0)/max(1e-9,(w1-w0))
        return total
    def at(u,start=False):
        for g in iv:
            L=g[1]-g[0]
            if (u<L-1e-9) if start else (u<=L+1e-9): return g[0]+u
            u-=L
        return iv[-1][1]
    first=len(caps)
    for k,w in enumerate(words):
        caps.append((w,at(w2u(cum[k]),True),at(w2u(cum[k+1]))))
    scenes.append((sid,a,b,first,len(caps)-1))
# rapikan: kata tidak tumpang tindih
for i in range(len(caps)-1):
    w,s0,s1=caps[i];nw,n0,n1=caps[i+1]
    if s1>n0: caps[i]=(w,s0,n0)
out=[]
out.append("// DIHASILKAN OTOMATIS oleh tools/gen_captions.py dari public/narasi.mp3 — jangan hitung durasi manual.")
out.append("import type {Caption} from '@remotion/captions';\n")
out.append(f"export const AUDIO_SECONDS = {dur:.3f};")
out.append("export const FPS_DATA = 30;")
out.append(f"export const TOTAL_FRAMES = {int(np.ceil(dur*30))};\n")
out.append("export const CAPTIONS: Caption[] = [")
for i,(w,s0,s1) in enumerate(caps):
    t=(' ' if i>0 else '')+w
    out.append(f"  {{text: {json.dumps(t)}, startMs: {round(s0*1000)}, endMs: {round(s1*1000)}, timestampMs: {round((s0+s1)*500)}, confidence: null}},")
out.append("];\n")
out.append("/** Jendela adegan (ms) = jendela kalimat naskah pada audio asli; first/last = indeks kata di CAPTIONS. */")
out.append("export const SCENES = [")
for k,(sid,a,b,f,l) in enumerate(scenes):
    out.append(f"  {{id: {json.dumps(sid)}, clip: 'B26-C{k+1}', startMs: {round(a*1000)}, endMs: {round(b*1000)}, firstWord: {f}, lastWord: {l}}},")
out.append("] as const;")
open(os.path.join(ROOT,'src','data.ts'),'w').write("\n".join(out)+"\n")
print("durasi",dur,"segmen",len(segs))
for i,(w,s0,s1) in enumerate(caps): print(i,f"{s0:6.2f}-{s1:6.2f}",w)
