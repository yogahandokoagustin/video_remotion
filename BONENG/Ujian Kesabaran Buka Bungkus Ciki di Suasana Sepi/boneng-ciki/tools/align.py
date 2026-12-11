import re, json, subprocess
# Silences (fine, -32dB/0.07s) measured from narasi.mp3
sil_raw = subprocess.run(['ffmpeg','-hide_banner','-i','public/narasi.mp3','-af','silencedetect=noise=-32dB:d=0.07','-f','null','-'],capture_output=True,text=True).stderr
st=[float(x) for x in re.findall(r'silence_start: ([0-9.]+)',sil_raw)]
en=[float(x) for x in re.findall(r'silence_end: ([0-9.]+)',sil_raw)]
sil=list(zip(st,en))
DUR=41.21
# sentence speech spans (from pauses between sentences)
S=[
 ("Bungkus camilan itu punya kutukan aneh: makin pelan kamu membukanya, makin keras suara kreseknya!",0.05,7.12),
 ("Di ruangan yang super sepi, Boneng mencoba membuka bungkus keripik dengan gerakan paling lembut di dunia.",8.056,14.9255),
 ("Tapi plastik itu tetap berteriak 'KRESEK!' sekeras suara petasan tiap kali ditarik pelan!",15.397,22.2997),
 ("Putus asa, Boneng memakai jurus terakhir: menarik bungkusnya sekaligus dalam satu detik biar cepat selesai.",22.9873,30.1312),
 ("Hasilnya? Bungkusnya kebuka sih, tapi semua keripiknya ikut terbang kayak kembang api!",30.4729,36.213),
 ("Subscribe kalau kamu pernah pura-pura batuk cuma buat nutupin suara bungkus makanan!",36.8879,40.969),
]
def syl(w):
    w=re.sub(r'[^a-z]','',w.lower())
    if w=='subscribe': return 2.6
    n=len(re.findall(r'ai|au|oi|[aiueo]',w))
    return max(1,n)+ (0.3 if len(w)>8 else 0)
caps=[];scene=[]
for text,a,b in S:
    words=text.split()
    wts=[syl(w)+(0.0) for w in words]
    inner=[(s,e) for s,e in sil if s>a+0.1 and e<b-0.05 and e-s>=0.07]
    # active-time mapping
    segs=[];cur=a
    for s,e in inner: segs.append((cur,s)); cur=e
    segs.append((cur,b))
    total=sum(y-x for x,y in segs)
    def real(t):  # active offset -> real time
        for x,y in segs:
            if t<=y-x+1e-9: return x+t
            t-=y-x
        return b
    cum=[0]; 
    for w in wts: cum.append(cum[-1]+w)
    bounds=[real(c/cum[-1]*total) for c in cum]
    # snap boundaries to inner silences
    for s,e in inner:
        i=min(range(1,len(words)),key=lambda k:abs(bounds[k]-(s+e)/2))
        if abs(bounds[i]-(s+e)/2)<0.5: bounds[i]=(s+e)/2
    scene.append((a,b))
    for i,w in enumerate(words):
        caps.append(dict(text=(' ' if caps else '')+w,startMs=round(bounds[i]*1000),endMs=round(bounds[i+1]*1000),timestampMs=round((bounds[i]+bounds[i+1])/2*1000),confidence=None))
print(len(caps),'words')
with open('src/data.ts','w') as f:
    f.write("import type {Caption} from '@remotion/captions';\n\n")
    f.write("export const AUDIO_DURATION_SEC = %s;\n"%DUR)
    f.write("/** Batas adegan (detik) hasil pengukuran jeda antar kalimat di narasi.mp3: [mulai, selesai] */\n")
    bs=[0,7.6,15.2,22.65,30.3,36.55,DUR]
    f.write("export const SCENE_BOUNDS = %s;\n\n"%json.dumps(bs))
    f.write("export const CAPTIONS: Caption[] = %s;\n"%json.dumps(caps,ensure_ascii=False,indent=1))
for c in caps[:6]+caps[-4:]: print(c['text'],c['startMs'],c['endMs'])
