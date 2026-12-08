# ANS-05: Shinkansen Paruh Kingfisher (Bodi, Style A8, 9:16)

Video Remotion 1080x1920 @30fps, 1493 frame (49,75 detik = durasi asli `narasi.mp3`).

## Menjalankan
Node 20 atau 22 LTS, lalu:

```
npm install
npm run dev      # Remotion Studio
npm run render   # hasil: out/shinkansen-kingfisher.mp4
```
`remotion.config.ts` otomatis memakai Google Chrome yang terpasang (atau set `CHROME_PATH`).

## Struktur
- `public/narasi.mp3` : narasi, dipasang dengan `<Audio>` di `src/Video.tsx`
- `src/captions.json` : `Caption[]` (ms) per kata, 126 kata, teks diawali spasi
- `src/Captions.tsx` : `createTikTokStyleCaptions()` (halaman 2-3 kata), kata aktif emas + pop spring, kata lampau putih
- `src/data.ts` : batas klip C1-C6 (frame) yang mengikuti jeda kalimat pada audio
- `src/ScenesA.tsx` (C1-C3), `src/ScenesB.tsx` (C4-C6) : adegan Bodi 2D di dunia bergaya 2.5D
- `src/Stickman.tsx`, `poses.ts`, `utils.ts` : rig Bodi dari skill

## Catatan timing caption
Waktu kata diperoleh dari analisis audio (deteksi jeda + energi suara + bobot suku kata), bukan ASR,
karena tidak ada Whisper di lingkungan pembuatan. Akurasi kira-kira 100-200 ms per kata.
Untuk presisi frame-by-frame, transkripsi ulang dengan `@remotion/install-whisper-cpp`
(`tokenLevelTimestamps: true`), ubah hasilnya dengan `toCaptions()` dan timpa `src/captions.json`.
Semua komponen lain akan mengikuti otomatis.
