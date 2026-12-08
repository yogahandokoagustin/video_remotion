# Terowongan Seikan (Bodi, Style A8 Ricks Clips 2.5D, 16:9, video long)

Video Remotion 1920x1080 @30fps, 5143 frame (171,4 detik): narasi `narasi_long.mp3` 169,94 detik + 1,5 detik ekor agar musik outro memudar.

## Menjalankan
Node 20 atau 22 LTS, lalu:

```
npm install
npm run dev      # Remotion Studio
npm run render   # hasil: out/terowongan-seikan.mp4
```
`remotion.config.ts` otomatis memakai Google Chrome yang terpasang (atau set `CHROME_PATH`).

## Struktur
- `public/narasi_long.mp3` : narasi (`<Audio>` di `src/Video.tsx`)
- `public/sfx/*.wav` : 67 efek suara hasil sintesis (`tools/synth_base.py`, `tools/synth_tambahan.py`)
- `src/Sfx.tsx` : timeline efek suara per klip (transisi + ekspresi Bodi), mengikuti kolom "SFX & Audio Cue". Ubah `EVENTS` untuk mengganti waktu, file, atau volume
- `src/captions.json` : `Caption[]` (ms) per kata, 371 kata, huruf normal
- `src/Captions.tsx` : `createTikTokStyleCaptions()`, kata aktif emas + pop spring, kata lampau putih
- `src/data.ts` : batas 12 klip (frame) dari jeda kalimat audio, teks on-screen tiap klip, dan `cue(kata, klip)` yang mengaitkan visual dan SFX ke kata yang diucapkan
- `src/ScenesA.tsx` (C1-C4), `ScenesB.tsx` (C5-C8), `ScenesC.tsx` (C9-C12)
- `src/Stickman.tsx`, `poses.ts` : rig Bodi dari skill

## Catatan timing caption
Waktu kata diperoleh dari analisis audio (jeda + energi suara + bobot suku kata) yang dicocokkan ke teks narasi di tabel,
bukan ASR. Akurasi kira-kira 100-200 ms per kata. Untuk presisi frame-by-frame, transkripsi ulang dengan
`@remotion/install-whisper-cpp` (`tokenLevelTimestamps: true`), ubah dengan `toCaptions()`, lalu timpa `src/captions.json`.
Visual dan efek suara memakai `cue()`, jadi mengikuti otomatis.
