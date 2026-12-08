import re
S=[
"Anak Indonesia nggak butuh pit stop F1— kalau udah bangun telat jam enam lebih lima puluh, kita bisa mandi dan sarapan dalam dua menit!",
"Begitu lihat jam dinding udah hampir jam tujuh, tubuh Boneng langsung masuk mode turbo pembalap!",
"Mandi cukup tiga gayung secepat kilat, pakai seragam sambil lompat, dan mengunyah roti tepat di depan pintu rumah.",
"Boneng lari sekencang angin sampai di depan gerbang sekolah dengan napas ngos-ngosan.",
"Eh, pas lihat papan pengumuman, gerbangnya masih digembok karena ternyata hari ini hari Minggu!",
"Rekor tercepatmu siap-siap sekolah berapa menit? Pamer di kolom komentar ya!",
]
SATU=['nol','satu','dua','tiga','empat','lima','enam','tujuh','delapan','sembilan']
def num2id(n):
    if n<10: return SATU[n]
    if n==10: return 'sepuluh'
    if n==11: return 'sebelas'
    if n<20: return SATU[n-10]+' belas'
    if n<100: return (SATU[n//10]+' puluh'+(' '+SATU[n%10] if n%10 else ''))
    if n<200: return 'seratus'+(' '+num2id(n-100) if n>100 else '')
    if n<1000: return SATU[n//100]+' ratus'+(' '+num2id(n%100) if n%100 else '')
    if n<2000: return 'seribu'+(' '+num2id(n-1000) if n>1000 else '')
    return str(n)
OVR={'F1':'ef satu'}
def spoken(tok):
    k=re.sub(r'[^A-Za-z0-9]','',tok)
    if k in OVR: return OVR[k]
    t=re.sub(r'[^0-9,]','',tok).strip(',')
    if not re.search(r'\d',tok): return tok
    if ',' in t:
        a,b=t.split(',')
        return num2id(int(a))+' koma '+num2id(int(b))
    return num2id(int(t))
def syl(w):
    w=re.sub(r'[^a-z]','',w.lower())
    w=w.replace('ng','n').replace('ny','n').replace('kh','k').replace('sy','s')
    g=re.findall(r'[aeiou]+',w); n=0
    for x in g:
        if len(x)==1: n+=1
        else: n+= 1 if (w.endswith(x) and x in('ai','au','oi')) else len(x)
    return max(1,n)
def tokens():
    out=[]
    for si,s in enumerate(S):
        s=s.replace('—',' — '); merged=[]
        for p in s.split():
            if p=='—': merged[-1]+='—'
            else: merged.append(p)
        for t in merged: out.append((t,si))
    return out
if __name__=='__main__':
    T=tokens(); print(len(T),sum(sum(syl(x) for x in spoken(t).split()) for t,_ in T))
    print([ (t,spoken(t)) for t,_ in T if re.search(r'\d',t)])
