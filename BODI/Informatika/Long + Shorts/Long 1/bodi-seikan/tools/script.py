import re
S=[
"Bayangkan menggali jalan sepanjang 53 kilometer tepat di bawah dasar samudra yang penuh retakan gempa— tanpa memakai mesin bor modern!",
"Pada 26 September 1954, topan ganas menenggelamkan lima kapal feri di Selat Tsugaru Jepang, termasuk kapal Toya Maru yang menewaskan lebih dari seribu penumpang.",
"Tragedi itu memaksa Jepang mencari cara menghubungkan Pulau Honshu dan Hokkaido tanpa bergantung pada cuaca laut.",
"Solusinya terdengar gila: membangun Terowongan Seikan sepanjang 53,85 kilometer di kedalaman 240 meter di bawah permukaan laut.",
"Namun masalahnya, dasar Selat Tsugaru tersusun dari batuan vulkanik lunak yang penuh patahan aktif.",
"Saat insinyur mencoba memakai mesin bor terowongan raksasa atau TBM, kepala bornya justru terjepit dan macet oleh runtuhan batu basah.",
"Bodi, dan tim teknik akhirnya kembali ke metode klasik namun presisi: pengeboran dan peledakan terkendali meter demi meter, sambil menggali tiga terowongan paralel sekaligus— satu terowongan utama untuk kereta, satu terowongan servis, dan satu terowongan perintis di bagian paling bawah untuk memetakan bahaya di depan.",
"Namun bahaya sesungguhnya bukan batu runtuh, melainkan tekanan air laut sebesar 24 atmosfer.",
"Menggali di sana persis seperti membuat lubang di dalam spons basah yang ditekan beban lautan di atasnya.",
"Setiap kali bor mendekati celah batuan, tim harus lebih dulu menyuntikkan cairan semen dan kaca cair bertekanan tinggi sejauh puluhan meter ke depan untuk membekukan dan memadatkan tanah sebelum digali.",
"Meski begitu, bencana tetap menghantam pada tahun 1976 ketika dinding batu jebol dan menyemburkan 70 ton air laut per menit.",
"Ratusan pekerja nyaris tenggelam, memaksa tim membangun bendungan beton darurat dan memompa jutaan ton air keluar selama berbulan-bulan.",
"Empat kali terowongan ini kebanjiran hebat sebelum kedua ujung dari utara dan selatan akhirnya bertemu di tengah selat pada 1985.",
"Setelah 24 tahun pembangunan, Terowongan Seikan resmi dibuka pada 1988 dan hingga kini masih menyandang rekor terowongan bawah laut terpanjang di dunia berdasarkan panjang totalnya.",
"Bahkan sampai detik ini, pompa raksasa di dalamnya terus bekerja 24 jam membuang sekitar 20 ton air rembesan setiap menit agar jalur kereta peluru Shinkansen tetap kering.",
"Kalau kamu berkesempatan naik kereta melintasi jalur 240 meter di bawah dasar laut ini, apakah kamu bakal menikmati pemandangannya atau justru deg-degan membayangkan jutaan ton air di atas kepalamu?",
"Tulis jawabanmu di komentar dan klik subscribe agar tidak ketinggalan kisah rekayasa mustahil berikutnya bersama Bodi!",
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
def spoken(tok):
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
