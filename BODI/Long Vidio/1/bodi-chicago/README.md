# Chicago Mengangkat Kota (Bodi, Style A8 Ricks Clips 2.5D, 16:9)

Video Remotion 1920x1080 @30fps, 4104 frame (136,8 detik): narasi `narasi_1.mp3` 126,79 detik + end screen 10 detik.

## Menjalankan
Node 20 atau 22 LTS, lalu:

```
npm install
npm run dev      # Remotion Studio
npm run render   # hasil: out/chicago-mengangkat-kota.mp4
```
`remotion.config.ts` otomatis memakai Google Chrome yang terpasang (atau set `CHROME_PATH`).

## Struktur
- `public/narasi_1.mp3` : narasi, dipasang dengan `<Audio>` di `src/Video.tsx`
- `public/sfx/*.wav` : 36 efek suara hasil sintesis (`tools/synth.py`)
- `src/Sfx.tsx` : timeline efek suara (transisi dan ekspresi Bodi). Ubah `EVENTS` untuk mengganti waktu, file, atau volume
- `src/captions.json` : `Caption[]` (ms) per kata, 306 kata, huruf normal
- `src/Captions.tsx` : `createTikTokStyleCaptions()`, kata aktif emas + pop spring, kata lampau putih
- `src/data.ts` : batas 16 klip (frame) mengikuti jeda kalimat audio, plus `cue(kata, klip)` untuk mengaitkan visual ke kata yang diucapkan
- `src/ScenesA.tsx`, `ScenesB.tsx`, `ScenesC.tsx` : adegan C01-C16
- `src/Stickman.tsx`, `poses.ts` : rig Bodi dari skill

## Catatan timing caption
Waktu kata diperoleh dari analisis audio (jeda + energi suara + bobot suku kata) yang dicocokkan ke teks narasi,
bukan ASR. Akurasi kira-kira 100-200 ms per kata. Untuk presisi frame-by-frame, transkripsi ulang dengan
`@remotion/install-whisper-cpp` (`tokenLevelTimestamps: true`), ubah dengan `toCaptions()`, lalu timpa `src/captions.json`.
Visual dan efek suara memakai `cue()`, jadi mengikuti otomatis.
