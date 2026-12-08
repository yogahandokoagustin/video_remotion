"""Perkiraan timing kata dari jeda (silence) narasi.mp3 + naskah BONENG-13.
Hanya cadangan. Untuk timing akurat jalankan: npm run transcribe"""
import json, re
SENT = [
 ("Kenapa wajah kita kelihatan cakep banget di cermin kamar, tapi pas buka kamera depan HP langsung kelihatan aneh?", 0.21, 7.17, [(3.81,4.07),(5.59,6.06)]),
 ("Padahal udah dandan maksimal di depan kaca, tapi begitu buka kamera selfie rasanya pengen langsung nutup layar!", 7.76, 14.17, [(12.25,12.55)]),
 ("Tenang, bukan kameranya yang rusak, tapi otak kita memang kena jebakan efek cermin setiap hari!", 14.82, 20.75, []),
 ("Cermin memantulkan wajah secara terbalik, sedangkan kamera menampilkan posisi wajah asli yang biasa dilihat teman-temanmu.", 21.34, 28.19, [(23.47,23.80)]),
 ("Jadi aslinya kamu tetap cakep kok, cuma otakmu aja yang belum terbiasa!", 28.80, 32.27, []),
 ("Setuju nggak sama teori Boneng ini?", 32.79, 34.31, []),
]
def syl(w):
    w=re.sub(r"[^a-z]","",w.lower())
    if w=="hp": return 2
    return max(1,len(re.findall(r"[aiueo]+",w)))
out=[]
for si,(txt,a,b,sils) in enumerate(SENT):
    words=txt.split()
    sy=[syl(w) for w in words]; tot=sum(sy)
    spans=[]; cur=a
    for (s0,s1) in sils: spans.append((cur,s0)); cur=s1
    spans.append((cur,b))
    voiced=sum(e-s for s,e in spans)
    cum=[0]
    for s in sy: cum.append(cum[-1]+s)
    cuts=[0]; acc=0
    for s,e in spans[:-1]:
        acc+=(e-s)/voiced*tot
        k=min(range(1,len(words)),key=lambda i:abs(cum[i]-acc)); cuts.append(k)
    cuts.append(len(words))
    for ci,(s,e) in enumerate(spans):
        i0,i1=cuts[ci],cuts[ci+1]
        w_sy=sum(sy[i0:i1]); t=s
        for i in range(i0,i1):
            d=(e-s)*sy[i]/w_sy
            clean=re.sub(r"[,—]","",words[i]).lower()
            out.append(dict(text=("" if not out else " ")+clean,startMs=round(t*1000),endMs=round((t+d)*1000-30),timestampMs=round((t+d/2)*1000),confidence=None,s=si))
            t+=d
json.dump([{k:v for k,v in o.items() if k!='s'} for o in out],open("src/captions.json","w"),ensure_ascii=False,indent=1)
for o in out: print(o['s'],f"{o['startMs']/1000:6.2f}-{o['endMs']/1000:6.2f}",o['text'])
