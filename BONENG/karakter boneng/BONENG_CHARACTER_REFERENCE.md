# Referensi Karakter Resmi: BONENG

Gunakan dokumen ini sebagai **satu-satunya sumber kebenaran (Single Source of Truth)** setiap kali membuat video, adegan, atau proyek Remotion baru yang menampilkan karakter **Boneng**.

> [!IMPORTANT]
> **Aturan Wajib untuk Agent:**
> 1. **JANGAN menggambar ulang, mendesain ulang, atau mengubah gaya visual Boneng** berdasarkan ingatan atau interpretasi bebas.
> 2. **Gunakan langsung aset rig siap pakai** dari folder referensi (`public/boneng-rig/`) dan komponen `BonengRigCharacter` (`src/BonengRig.tsx`).
> 3. Jika proyek baru belum memiliki rig Boneng, **salin (copy)** folder `public/boneng-rig/` dan file `src/BonengRig.tsx` (atau generate ulang menggunakan `tools/gen_rig.py` + `tools/conv.js`) dari proyek referensi di bawah ini.

---

## 1. Lokasi File & Folder Referensi

- **Gambar Referensi Visual:** `D:\remotion\BONENG\Boneng.png`
- **Proyek Referensi Lengkap:** `D:\remotion\BONENG\done Drama Perang Batin Pas Disuruh Ibu Beli Garam ke Warung\boneng-warung`
  - **Aset Rig PNG (26 file, `1024x1024` transparan):** `public\boneng-rig\`
  - **Komponen Remotion:** `src\BonengRig.tsx`
  - **Generator SVG Rig:** `tools\gen_rig.py`
  - **Konverter SVG ke PNG (`sharp`, density 72):** `tools\conv.js`

---

## 2. Spesifikasi Visual & Palet Warna Eksak

Setiap elemen Boneng memiliki proporsi kanvas `1024 x 1024` px dan garis tepi (outline) kartun tebal berwarna cokelat tua.

| Elemen | Kode Warna / Detail |
| :--- | :--- |
| **Outline Utama (`OL`)** | `#4A2C18` (ketebalan stroke `7`–`11` px) |
| **Kulit (`SKIN` / `SKIN2`)** | `#E0AC84` / bayangan `#C98E66`, pipi merona `#F0877A` (opacity `0.6`), hidung lengkung `#A8693F` |
| **Rambut (`HAIR`)** | `#4E3426` (highlight `#6B4A38`), kuncir dua kiri-kanan (pigtail), poni bergelombang, dan 1 jambul melengkung di puncak kepala |
| **Ikat Rambut** | Pita elips merah-putih (`#D0212A` & `#FFFFFF`) di pangkal kuncir kiri dan kanan |
| **Mata** | Bola mata gelap `#2D1A10` dengan 2 highlight putih |
| **Kaos (`TEE`)** | `#F7F3E8` dengan motif lingkaran di dada (`#FFFDF4`, stroke `#DCC995`) berisi titik-titik `#E3D2A4` |
| **Rok (`TERRA`)** | Terakota `#B84A39`, ban pinggang emas `GOLD = #DAA53E`, motif awan pelangi lengkung (`#4A8B9C`, `#DAA53E`, `#F7F3E8`) |
| **Tas Selempang (`BAG`)** | `#D2BE9E` (tutup tas `#C4AD86`) dengan pin bulat merah-putih (`#D0212A` & `#FFFFFF`) di bagian depan |
| **Gelang Manik** | 3 manik warna di pergelangan tangan: Pink `#F277A8`, Kuning `#F4D03F`, Biru `#4A8BD6` |
| **Kaus Kaki & Sepatu** | Kaus kaki putih (`#FFFFFF`, garis `#D9D2C4`). Sepatu asimetris: kiri dominan biru `#4A8BD6` (ujung `#F277A8`, tali `#F4D03F`), kanan dominan pink `#F277A8` (ujung `#F4D03F`, tali `#4A8BD6`) |
| **Mulut & Gigi** | **Gigi kelinci** (2 gigi depan putih kotak membulat), rongga mulut `#8A2E2E`, lidah `#E8767A` |

---

## 3. Arsitektur Rig 6 Lapisan (`public/boneng-rig/`)

Semua layer berukuran `1024 x 1024` px dan ditumpuk dari belakang ke depan pada koordinat `(0, 0)`:

1. **Lapisan 1 — Tubuh & Kaki (`body_*`)**
   - `body_base.png` (berdiri normal)
   - `body_walk_left.png` (langkah kaki kiri)
   - `body_walk_right.png` (langkah kaki kanan)
2. **Lapisan 2 — Lengan & Tangan (`arms_*`, tipe `ArmPose`)**
   - `arms_idle.png`
   - `arms_wave.png` (melambai)
   - `arms_peace.png` (pose jari V / peace)
   - `arms_point.png` (menunjuk ke kanan)
   - `arms_cheerful.png` (kedua tangan terangkat ceria)
   - `arms_thinking.png` (tangan di dagu / berpikir)
3. **Lapisan 3 — Kepala Polos (`head_base.png`)**
   - Kepala, telinga, rambut, kuncir dua, pipi merona, dan hidung.
4. **Lapisan 4 — Mata (`eyes_*`, tipe `EyeKind`)**
   - `eyes_open.png`
   - `eyes_half.png` (setengah terbuka / malas / curiga)
   - `eyes_closed.png` (tertutup / berkedip)
   - `eyes_happy_arc.png` (melengkung senang `^ ^`)
   - `eyes_surprised.png` (melotot / kaget)
   - `eyes_wink.png` (kedip satu mata)
5. **Lapisan 5 — Alis (`brows_*`, tipe `BrowKind`)**
   - `brows_neutral.png`
   - `brows_raised.png` (terangkat / kaget / bertanya)
   - `brows_cheerful.png` (ceria)
6. **Lapisan 6 — Mulut Viseme (`mouth_*`, tipe `Viseme`)**
   - `mouth_smile.png` (senyum gigi kelinci — default saat diam/jeda)
   - `mouth_a.png`
   - `mouth_i.png`
   - `mouth_u.png`
   - `mouth_e.png`
   - `mouth_o.png`
   - `mouth_mbp.png` (bibir tertutup untuk huruf `m`, `b`, `p`)

---

## 4. Cara Menggunakan Komponen `BonengRigCharacter`

Impor dari `./BonengRig`:

```tsx
import {BonengRigCharacter, ArmPose, EyeKind, BrowKind} from './BonengRig';
```

### Props yang Tersedia
- `x: number`, `y: number`: Titik **tengah-atas** kanvas `1024x1024` pada layar (`left: x - 512 * s + shake`, `top: y`).
- `s?: number` (default `1`): Skala karakter.
- `frame: number`: Frame lokal scene.
- `globalFrame: number`: Frame global komposisi (dipakai untuk sinkronisasi bibir dengan `CAPTIONS`).
- `arms?: ArmPose` (default `'idle'`)
- `eyes?: EyeKind` (default `'open'`)
- `brows?: BrowKind` (default `'neutral'`)
- `isWalking?: boolean` (default `false`): Mengaktifkan siklus 4-frame (`body_walk_left` -> `body_base` -> `body_walk_right` -> `body_base`) dan pantulan vertikal.
- `flip?: number` (default `1`): Gunakan `-1` untuk membalik arah hadap horizontal.
- `shake?: number` (default `0`): Offset getaran horizontal dalam px.
- `talking?: boolean` (default `true`): Mengaktifkan lip-sync otomatis Bahasa Indonesia (`wordToIndonesianVisemes` + `visemeAt`) berdasarkan `CAPTIONS` di `./data`. Jika `false`, mulut tetap `mouth_smile.png`.

### Animasi Bawaan Otomatis
- **Kedip mata:** Otomatis berkedip ke `eyes_closed` setiap `105` frame (`frame % 105 >= 100 && frame % 105 < 104`) saat `eyes` bernilai `'open'` atau `'half'`.
- **Napas & gerak halus:** Tubuh bernapas (`scaleY`), kepala miring lembut (`tilt`), dan lengan berayun (`sway`, ditambah rotasi melambai saat `arms === 'wave'`).

---

## 5. Template Instruksi untuk Agent

Salin instruksi ini saat meminta agent membuat video baru dengan Boneng:

> "Gunakan referensi karakter Boneng di `D:\remotion\BONENG\BONENG_CHARACTER_REFERENCE.md`. Salin folder `public/boneng-rig/` dan `src/BonengRig.tsx` dari proyek referensi (`D:\remotion\BONENG\done Drama Perang Batin Pas Disuruh Ibu Beli Garam ke Warung\boneng-warung`) ke proyek ini, dan gunakan komponen `BonengRigCharacter` tanpa mengubah desain atau aset rig Boneng."
