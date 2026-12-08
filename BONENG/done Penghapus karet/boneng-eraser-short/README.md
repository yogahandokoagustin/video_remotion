# BONENG-05 · Misteri Penghapus Karet yang Selalu Hilang (YouTube Shorts 9:16)

Video Remotion 1080×1920, 30 fps, **39,816 detik** (durasi nyata `narasi.mp3`, bukan angka tebakan).

## Menjalankan (Node 20 / 22 LTS)
```bash
npm install
npm run dev      # pratinjau di Remotion Studio
npm run render   # hasil: out/boneng-penghapus-hilang.mp4
```
Remotion dipin ke **4.0.242** (semua paket `@remotion/*` versi sama). `remotion.config.ts` otomatis memakai Google Chrome yang terpasang (atau set `CHROME_PATH`).

## Struktur
| Berkas | Isi |
|---|---|
| `public/narasi.mp3` | narasi (dipasang dengan `<Audio>`) |
| `public/boneng-rig/*.png` | rig 6 lapis 1024×1024 transparan (26 PNG) |
| `public/sfx/*.wav` | 12 efek suara lucu |
| `src/captionData.ts` | `Caption[]` per kata (ms) |
| `src/timeline.ts` | adegan, pose tangan/mata/alis, prop, jadwal SFX, lip-sync |
| `src/BonengRig.tsx` | penumpukan 6 lapis + pivot kepala |
| `src/Captions.tsx` | caption `createTikTokStyleCaptions()` |

## Aturan panduan yang dikunci
- Hook 3 detik = kalimat pembuka narasi (pikiran utuh), badge + prop "?" langsung muncul.
- Eskalasi pose/mata/SFX tiap ±7–8 dtk: 0 → 7,95 → 14,95 → 23,2 → 29,5.
- Pose: `arms_peace → arms_thinking → arms_point (isWalking keliling) → arms_cheerful`; mata: `eyes_open → eyes_surprised → eyes_happy_arc`.
- Twist di 29,5 dtk; frame terakhir identik dengan frame pertama (seamless loop).
- Caption: huruf kecil, **38px**, **bottom 135px**, tanpa kotak, kata aktif disorot. Prop melayang di **top 255px**. Boneng di tengah-bawah. Badge pill `nowrap`.
- Kedip 4 frame tiap 105 frame, napas ±1,2%, kepala ±2,2°, pantulan saat berjalan.
- Semua tata letak ditulis di ruang 540×960 lalu diskalakan 2×, sehingga angka panduan dipakai persis.

## Catatan penting
1. **Teks caption berasal dari naskah BONENG-05**, bukan hasil transkripsi otomatis. Cocok dengan audio (lima kalimat, jeda tiap klausa, dan laju bicara konsisten), tetapi timing per kata diperkirakan dari jeda yang diukur + bobot suku kata. Untuk presisi Whisper, ganti isi `captionData.ts` dengan `toCaptions()`/`@remotion/install-whisper-cpp` (format sama).
2. Rig PNG di `public/boneng-rig/` digambar ulang dari gambar referensi. Jika Anda punya rig asli, timpa file dengan nama yang sama (kanvas 1024×1024), kode tidak perlu diubah.
3. Font memakai tumpukan `Baloo 2 → Fredoka → Arial Rounded`; pasang Baloo 2 di sistem agar sama persis dengan contoh.
