S=[
"Pada tahun 1858, dua ratus pekerja menyelinap ke ruang bawah tanah sebuah gedung bata empat lantai seberat 750 ton di Chicago— lalu mengangkat seluruh bangunan itu setinggi hampir dua meter sementara orang-orang di dalamnya masih beraktivitas seperti biasa.",
"Kisah gila ini bermula dari masalah kotoran.",
"Kota Chicago dibangun tepat di atas rawa datar yang hanya sedikit lebih tinggi dari Danau Michigan.",
"Setiap kali hujan turun, jalanan berubah menjadi lautan lumpur yang merendam kereta kuda dan menjebak air limbah.",
"Wabah tifus dan kolera pun meledak hebat pada tahun 1854 hingga menewaskan enam persen penduduk kota.",
"Insinyur Ellis Chesbrough mengusulkan solusi ekstrem: karena pipa pembuangan tidak bisa ditanam ke tanah rawa, seluruh permukaan jalanan kota harus ditimbun naik setinggi satu hingga tiga meter!",
"Namun masalahnya... menimbun jalanan berarti seluruh lantai dasar toko dan hotel akan terkubur di bawah trotoar!",
"Para pemilik gedung menolak merobohkan bangunan mereka.",
"Maka Bodi dan tim insinyur memilih langkah yang dianggap mustahil: mengangkat gedung-gedungnya bersama jalanan.",
"Ratusan pekerja merangkak ke kolong fondasi, memasang hingga ribuan dongkrak sekrup besi secara berjajar— bahkan mencapai enam ribu dongkrak untuk satu blok toko di Lake Street!",
"Setiap kali mandor meniup peluit, setiap pekerja memutar tuas dongkraknya seperempat putaran secara serentak.",
"Gedung perlahan naik milimeter demi milimeter tanpa menggetarkan gelas kopi di atas meja restoran.",
"Puncaknya terjadi di Hotel Tremont pada 1861: lima ratus pekerja mengangkat hotel mewah enam lantai menggunakan seribu dongkrak sementara tamu masih menginap di kamar.",
"Seorang tamu bahkan heran melihat anak tangga pintu masuk makin curam setiap pagi!",
"Gedung-gedung kayu yang lebih ringan malah ditaruh di atas rol kayu dan digelindingkan menyusuri jalanan seperti lalu lintas biasa.",
"Hari ini, di beberapa sudut tua Chicago, kamu masih bisa melihat rumah-rumah lama yang pintunya berada di bawah level trotoar.",
"Kalau kamu menginap di hotel yang sedang diangkat seperti itu, apakah kamu bakal kabur atau tetap tidur nyenyak?",
]
SPOKEN={'1858,':'seribu delapan ratus lima puluh delapan','750':'tujuh ratus lima puluh','1854':'seribu delapan ratus lima puluh empat','1861:':'seribu delapan ratus enam puluh satu'}
import re
def syl(w):
    w=re.sub(r'[^a-z]','',w.lower())
    w=w.replace('ng','n').replace('ny','n').replace('kh','k').replace('sy','s')
    g=re.findall(r'[aeiou]+',w)
    n=0
    for i,x in enumerate(g):
        if len(x)==1: n+=1
        else:
            # diphthong at word end (ai, au, oi) counts as one; otherwise each vowel
            n+= 1 if (w.endswith(x) and x in('ai','au','oi')) else len(x)
    return max(1,n)
def spoken(tok):
    return SPOKEN.get(tok,tok)
def tokens():
    out=[]
    for si,s in enumerate(S):
        s=s.replace('— ','— ').replace('—',' — ')
        parts=s.split()
        merged=[]
        for p in parts:
            if p=='—': merged[-1]+='—'
            else: merged.append(p)
        for t in merged: out.append((t,si))
    return out
if __name__=='__main__':
    T=tokens(); print(len(T)); print([t for t,_ in T][:30])
    print(sum(sum(syl(w) for w in spoken(t).split()) for t,_ in T))
