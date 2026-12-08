# Proyek Remotion 3D Chibi-Voxel: ANS-02 — 336 Cekungan Bola Golf (v6 — Presisi @remotion/captions)

Versi **v6** menambahkan standar resmi **`@remotion/captions`** (`remotion-dev/skills`) agar caption dan gerak bibir Bodi tersinkronisasi **1:1 dalam milidetik** dengan `public/narasi.mp3`:

- **Durasi Otomatis Anti-Drift (`calculateMetadata`)**: `src/Root.tsx` otomatis membaca durasi asli `public/narasi.mp3` menggunakan `getAudioDurationInSeconds`.
- **`@remotion/captions` (`createTikTokStyleCaptions`)**: `src/components/TikTokCaptions.tsx` memecah token per halaman secara presisi dengan `whiteSpace: "pre"`, font `Montserrat Black 900`, pop-scale elastis, dan perubahan warna penegasan.
- **Skrip Auto-Sync Audio 1 Klik (`npm run sync:captions`)**: Menjalankan `scripts/sync_captions_from_audio.py` untuk memindai jeda suara asli dari `public/narasi.mp3` dan memperbarui `public/captions.json` + `public/narasi.srt` secara otomatis.

## Cara Menjalankan
1. Ekstrak ZIP ini lalu salin file `narasi.mp3` Anda ke `public/narasi.mp3`.
2. Jalankan perintah berikut di terminal folder proyek:
   ```bash
   npm install
   npm run sync:captions
   npm start
   ```
3. Untuk merender video MP4 final:
   ```bash
   npm run build
   ```
