# BONENG-27 — Tragedi Es Batu Plastik Pecah di Jalan (YouTube Shorts 9:16)

Proyek Remotion siap render (1080x1920, 30 fps, 1021 frame = 34,03 detik, mengikuti `public/narasi.mp3`).

## Menjalankan
Butuh **Node 20 atau 22 LTS** dan Google Chrome terpasang (otomatis terdeteksi oleh `remotion.config.ts`; bisa diganti lewat variabel `CHROME_PATH`).

```bash
npm install
npm run dev      # pratinjau di Remotion Studio
npm run render   # hasil: out/boneng-27-es-batu.mp4
```
Versi `remotion`, `@remotion/cli`, dan `@remotion/captions` dikunci di 4.0.242 (sama persis).

## Isi proyek
- `public/boneng-rig/` — 26 PNG rig 6-lapisan Boneng (tidak diubah). `src/BonengRig.tsx` — komponen rig asli (tidak diubah).
- `public/narasi.mp3` — narasi. `public/sfx/*.wav` — 14 efek suara lucu (dibuat sintetis, bebas hak cipta).
- `src/data.ts` — `CAPTIONS` per kata (ms), juga dipakai untuk lip-sync vokal Indonesia.
- `src/timeline.ts` — SATU tempat mengatur: awal adegan, pose/ekspresi, **cue SFX**, teks pill, gerak kamera.
- `src/Backgrounds.tsx` (latar kampung/teras tanpa karakter), `src/Props.tsx` (plastik es, balok es, ayam, "BRET!"), `src/Captions.tsx`, `src/Main.tsx`.

## Struktur adegan (disesuaikan ke durasi audio asli)
| Klip | Waktu | Isi | Kamera |
|---|---|---|---|
| B27-C1 Hook | 0–6,6 dtk | "bom waktu", plastik meneteskan air | Medium shot, Zoom-In ke tetesan (±3 dtk) |
| B27-C2 Eskalasi | 6,6–13,4 | jalan, plastik melar | Close-Up wajah + Zoom-In ke plastik |
| B27-C3 Klimaks | 13,4–19,6 | jalan jinjit, kerikil, ayam lewat | Low-Angle Wide |
| B27-C4 Twist setup | 19,6–26,6 | "bret!" plastik jebol | Crash Zoom-In saat robek |
| B27-C5 Punchline & loop | 26,6–34,0 | es meluncur ke kolong kursi, pertanyaan penutup | Zoom-Out cepat |

Kalimat terakhir (pertanyaan) menyambung ke kalimat pembuka sehingga loop terasa mulus.

## Aturan panduan yang diterapkan
Caption huruf kecil 38 px di `bottom: 135px` (tanpa kotak, outline tebal); prop plastik mengambang di `top: 255px`; Boneng tengah-bawah; hook berupa pikiran utuh di awal; teks pill `[ON SCREEN]` tidak meluber (`nowrap`); SFX di setiap transisi adegan dan setiap pergantian ekspresi/pose.
Ukuran caption bisa diubah di `src/utils.ts` (`CAPTION_FONT_PX`).

## Catatan penting
1. **Caption**: tidak ada transkripsi otomatis di lingkungan pembuatan, jadi teks diambil dari naskah voiceover lalu dipetakan ke segmen suara hasil ukur jeda `narasi.mp3` (ffmpeg `silencedetect`) dan dibobot suku kata. Pas di tiap jeda kalimat, tetapi waktu antar-kata di dalam satu klausa adalah perkiraan (selisih bisa sekitar 0,1–0,2 dtk). Kalau ingin akurat per kata, ganti isi `CAPTIONS` di `src/data.ts` dengan hasil Whisper (format `Caption[]`).
2. Panduan menyebut `arms_surprised`, tetapi rig hanya punya 6 pose lengan. Di momen "bret!" dipakai `arms_cheerful` (kedua tangan terangkat) + `eyes_surprised` + `brows_raised`, tanpa mengubah aset rig.
3. Durasi target panduan 41 dtk, namun `narasi.mp3` hanya 34,03 dtk, jadi seluruh adegan mengikuti audio.
4. Ukuran/volume SFX diatur di `SFX` pada `src/timeline.ts` (`vol`, default 0,55; narasi 1,0).
