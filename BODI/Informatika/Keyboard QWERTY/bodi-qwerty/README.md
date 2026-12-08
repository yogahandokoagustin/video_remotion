# ANS-09: Keyboard QWERTY 1873 (Bodi, Style A8 Ricks Clips 2.5D, 9:16)

Video Remotion 1080x1920 @30fps, 1583 frame (52,78 detik = durasi asli `narasi_563ce9.mp3`).

## Menjalankan
Node 20 atau 22 LTS, lalu:

```
npm install
npm run dev      # Remotion Studio
npm run render   # hasil: out/keyboard-qwerty.mp4
```
`remotion.config.ts` otomatis memakai Google Chrome yang terpasang (atau set `CHROME_PATH`).

## Struktur
- `public/narasi_563ce9.mp3` : narasi (`<Audio>` di `src/Video.tsx`)
- `public/sfx/*.wav` : efek suara hasil sintesis (`tools/synth_*.py`)
- `src/Sfx.tsx` : timeline efek suara (SFX IN, transisi, ekspresi Bodi) sesuai tabel. Ubah `EVENTS` untuk mengganti waktu, file, atau volume
- `src/captions.json` : `Caption[]` (ms) per kata, 111 kata, huruf kecil
- `src/Captions.tsx` : `createTikTokStyleCaptions()`, kata aktif emas + pop spring, kata lampau putih
- `src/data.ts` : batas klip C1-C6 (frame) dari jeda kalimat audio, plus `cue(kata, klip)` untuk mengaitkan visual dan SFX ke kata yang diucapkan
- `src/Scenes.tsx` : adegan C1-C6 (mesin ketik, keranjang tuas besi, split-screen, morph ke ponsel)
- `src/Stickman.tsx`, `poses.ts` : rig Bodi dari skill

## Catatan timing caption
Waktu kata diperoleh dari analisis audio (jeda + energi suara + bobot suku kata) yang dicocokkan ke teks di tabel,
bukan ASR. Akurasi kira-kira 100-200 ms per kata. Untuk presisi frame-by-frame, transkripsi ulang dengan
`@remotion/install-whisper-cpp` (`tokenLevelTimestamps: true`), ubah dengan `toCaptions()`, lalu timpa `src/captions.json`.
Visual dan efek suara memakai `cue()`, jadi mengikuti otomatis.
