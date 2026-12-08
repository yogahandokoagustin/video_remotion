# Bodi: Karakter Utama (Canonical Main Character)

Bodi adalah protagonis default di SEMUA style skill ini (A1-A8, B1-B6, dan proyek Remotion). Sumber desain: `assets/bodi-reference.jpg` (karakter voxel Bodi dengan pose Talking, Pointing, Cheerful) yang diubah menjadi stickman.
Jangan tanya karakter di Setup Gate. Ganti hanya jika pengguna menyebut karakter lain secara eksplisit; tokoh lain boleh jadi pemeran pendukung, Bodi tetap tokoh utama.

## Identity Lock (tidak boleh berubah di style apa pun)
1. Nama: **Bodi**, pria dewasa ramah, gaya presenter/guru yang hangat dan ekspresif.
2. Kepala: besar, bulat, berwarna kulit sawo/tan hangat, garis tepi tebal gelap, telinga bulat kecil di kedua sisi.
3. Rambut: **jambul hitam tinggi tersisir ke atas** berbentuk blok (pompadour) dengan belahan samping. Ini penanda utama siluet Bodi.
4. Kacamata: **bingkai tebal abu-gelap berbentuk persegi membulat**, mata bulat kecil cokelat di dalamnya, senyum kecil ramah.
5. Tubuh stickman: badan blok ramping, lengan dan kaki tipis seperti mi (noodle), tangan kartun kecil berwarna tan.

## Wardrobe Lock (boleh diganti hanya jika style menuntut kostum khusus: A3, A5, A6; Identity Lock tetap)
- Blazer cokelat karat (rust-brown), kemeja putih berkerah, **dasi emas mustard**, lencana nama emas kecil persegi di dada kiri (di prompt video AI: "tanpa teks terbaca").
- Celana panjang biru-hitam gelap (navy), sepatu kulit cokelat tua.
- Lengan = warna blazer, kaki = warna celana. Bayangan kontak lembut di lantai.

## Palet (hanya untuk Remotion/kode; di prompt video AI pakai kata deskriptif)
| Bagian | Hex |
| :-- | :-- |
| Rambut | #1d2027 |
| Kulit/kepala | #e0a066 |
| Blazer | #b5601f (bayangan #8a4616) |
| Kemeja | #f4f4f4 |
| Dasi | #cfa42a |
| Lencana | #d9c27c |
| Celana | #161b24 |
| Sepatu | #3a2418 |
| Bingkai kacamata | #3a3e47 |

## Frozen Character Anchor (salin utuh di setiap prompt klip)
**Bodi Core Anchor (default, dipakai bila style tidak punya aturan sendiri):**
```text
Bodi, a friendly 2D stickman man with a large round warm-tan head with a thick dark outline and small round ears, a tall swept-up black quiff hairstyle, thick dark rounded-rectangular glasses over small brown dot eyes and a small friendly smile, wearing a rust-brown blazer over a white collared shirt with a mustard-gold necktie and a small gold name badge on the chest (no readable text), with thin rust-brown noodle arms and small tan cartoon hands, thin dark-navy noodle legs and dark-brown leather shoes, casting a soft contact shadow on the floor
```

**Adaptasi per style** (Identity Lock selalu dipertahankan):
- **A1 Classic Minimalist**: versi garis. Light: kepala bulat berongga dengan garis hitam, jambul hitam solid, kacamata tebal, tubuh garis hitam seragam; satu aksen warna emas untuk dasi. Dark: garis putih bercahaya, jambul putih solid, kacamata, dasi emas.
- **A2.1 Modern Studio Tech** / **A2.2 Colorful Story**: Bodi Core Anchor persis, di studio putih bergrid abu-abu dengan UI kaca holografik cyan (A2.1) atau latar naratif berwarna penuh (A2.2). Beanie merah Zeke tidak dipakai.
- **A3 Prehistoric**: kepala tan, jambul hitam dan kacamata tetap, tunik kulit binatang menggantikan blazer; dasi emas boleh jadi kalung gigi emas.
- **A4 Cozy Storytelling**: Bodi Core Anchor dalam latar kartun hangat berwarna penuh.
- **A5 Historical Cartoon**: jambul dan kacamata tetap; kostum sesuai era menggantikan blazer; mata oval hitam sederhana tetap diizinkan di balik kacamata.
- **A6 Amber Noir**: mantel berkerudung cokelat karat-oranye menggantikan blazer, jambul tampak menyembul, kacamata memantulkan cahaya amber.
- **A7 Rubber Hose**: garis halus 1930-an, anggota badan elastis, tangan bersarung putih diperbolehkan, jambul dan kacamata tetap, blazer dan dasi disederhanakan.
- **A8 Ricks Clips 2.5D**: `2D flat-shaded cutout stickman man named Bodi (large warm-tan circular head with thick dark outline and subtle bottom rim shadow, tall swept-up black quiff, thick dark rounded-rectangular glasses, small brown dot eyes, rust-brown blazer over white shirt with mustard-gold tie, thin noodle limbs with small tan hands, dark-navy trousers and dark-brown shoes, casting a sharp contact shadow on the 3D ground)`. Reaksi marah: wajah memerah dengan uap di telinga.
- **B1-B5**: Bodi Core Anchor, digambar mengikuti gaya masing-masing (garis minimal, goresan tangan berwarna, retro TV, thriller, explainer).
- **B6 Dynamic Meme Animation**: full-body Bodi 20-30% tinggi frame berdiri di lantai, tiga perempat/samping, pipi bersemu merah muda, blazer cokelat karat dan dasi emas sebagai "tailored coat".

## Pustaka ekspresi dan pose (dari gambar referensi)
| Nama | Deskripsi |
| :-- | :-- |
| Talking | mulut terbuka, satu tangan terangkat melambai menjelaskan, alis naik |
| Pointing | satu lengan lurus ke samping dengan jari menunjuk, senyum lebar terbuka |
| Cheerful | kedua lengan terbuka lebar telapak ke atas, senyum lebar |
| Idle | senyum kecil, lengan santai sedikit menekuk |
| Surprised | mata membesar di balik kacamata, mulut bulat, tangan dilebarkan |
| Angry (A8) | wajah memerah, alis menukik, uap putih di telinga |
| Thinking | satu tangan di dagu, kepala miring |
| Happy / Wink | mata melengkung ^ ^, atau satu mata menutup |

## Aturan produksi
- Selalu ikuti `references/animation-rules.md` (gerak jalan realistis: lutut dan siku menekuk, lengan berlawanan kaki, tidak meluncur).
- Skala dan lantai: Bodi berpijak di bidang lantai dengan bayangan kontak, proporsi sesuai lingkungan.
- Remotion: salin `assets/remotion/Stickman.tsx`, `assets/remotion/poses.ts`, dan `assets/remotion/utils.ts` ke `src/` proyek (menggantikan rig lama). API sama: `Stickman`, `Actor`, `handOf`, `walkPose`, `walkY`, `runPose`, `runY`.
