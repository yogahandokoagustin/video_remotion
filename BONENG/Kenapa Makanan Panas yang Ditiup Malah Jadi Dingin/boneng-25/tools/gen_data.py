import re,json
# (mulai, selesai) diukur dari narasi.mp3 (jeda hening), teks mengikuti ucapan
S=[(0.02,1.12,"aneh banget gak sih?"),(1.57,3.42,"udara dari mulut kita itu anget,"),
(3.83,7.40,"tapi kenapa pas meniup bakso panas, baksonya malah cepet dingin?"),
(7.86,11.16,"padahal suhu napas kita sekitar tiga puluh tujuh derajat,"),(11.35,13.00,"bukan sedingin angin kulkas!"),
(13.61,14.60,"rahasianya,"),(14.84,19.01,"di atas bakso panas ada selimut uap tebal yang memerangkap panas di kuahnya."),
(19.29,20.48,"saat kamu meniup"),(20.74,21.37,"fuuuh!"),
(21.59,27.03,"aliran udara itu mengusir selimut uap panas tadi dan menggantinya dengan udara ruangan yang lebih dingin"),
(27.25,28.21,"terus-menerus."),(28.86,32.76,"jadi tiupanmu bukan membekukan bakso, tapi mengusir uap panasnya!"),
(33.07,37.45,"klik subscribe biar boneng terus bongkar rahasia sains kocak di sekitar kita tiap minggu!")]
out=[]
for s,e,t in S:
    ws=t.split()
    w=[max(1,len(re.findall(r'[aiueo]+',x)))+(0.8 if x[-1] in ',.?!' and i<len(ws)-1 else 0)+0.15 for i,x in enumerate(ws)]
    acc=s
    for x,k in zip(ws,w):
        d=(e-s)*k/sum(w)
        out.append(dict(text=(" " if out else "")+x,startMs=round(acc*1000),endMs=round((acc+d)*1000),timestampMs=None,confidence=None)); acc+=d
open('src/data.ts','w').write("import type {Caption} from '@remotion/captions';\nexport const CAPTIONS: Caption[] = "+json.dumps(out,indent=1)+";\n")
