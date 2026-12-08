import re
S=[
"Pada tahun 1868, keyboard pertama disusun rapi A-B-C-D— lalu kenapa seluruh dunia malah memakai susunan acak QWERTY?",
"Penemu mesin ketik Christopher Sholes awalnya menyusun huruf sesuai abjad agar langsung bisa dipakai siapa saja.",
"Namun setiap kali orang mengetik cepat, batang huruf besi langsung bertabrakan di udara.",
"Saat Bodi mengusulkan susunan acak QWERTY, seluruh juru ketik menertawakannya.",
"Namun masalahnya... setiap tombol mengayunkan palu besi menuju satu titik lubang yang sama di atas kertas.",
"Bayangkan dua orang berlari masuk lewat satu pintu sempit bersamaan— pasti macet!",
"Dengan memisahkan pasangan huruf populer ke kiri dan kanan, palu besi tak pernah bertabrakan.",
"Susunan anti-macet tahun 1873 itu bertahan hingga ke layar sentuh ponselmu hari ini.",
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
OVR={'A-B-C-D':'a be ce de','QWERTY':'kuwerti','Christopher':'kristofer','Sholes':'sholes'}
def spoken(tok):
    k=re.sub(r'[^A-Za-z0-9-]','',tok)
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
