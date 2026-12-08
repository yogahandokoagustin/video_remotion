# BONENG-01: Misteri Tutup Tupperware Ibu yang Hilang (Boneng, 9:16 Shorts)

Video Remotion 1080x1920 @30fps, 1207 frame (40,22 detik = durasi asli `narasi_7a00ee.mp3`).

## Menjalankan
Node 20 atau 22 LTS, lalu:

```
npm install
npm run dev      # Remotion Studio
npm run render   # hasil: out/boneng-tupperware.mp4
```
`remotion.config.ts` otomatis memakai Google Chrome yang terpasang (atau set `CHROME_PATH`).

## Struktur
- `public/boneng-rig/*.png` : rig 6 lapisan Boneng, 26 PNG transparan 1024x1024 (tubuh+kaki jalan, 6 pose lengan, kepala polos, 6 mata, 3 alis, 7 mulut viseme). Digambar vektor lewat `tools/gen_rig.py` lalu diekspor dengan `tools/conv.js`
- `src/BonengRig.tsx` : `BonengRigCharacter` (menumpuk 6 lapisan), `wordToIndonesianVisemes`, kedip tiap 105 frame, napas mikro, kemiringan kepala, siklus jalan
- `src/Scenes.tsx` : 5 segmen naskah (hook, kotak bekal, detektif, pulang, twist & loop)
- `src/Sfx.tsx` : timeline efek suara (pop_cute, dramatic_boing, whoosh, sparkle_chime, dan efek ekspresi). Ubah `EVENTS` untuk mengganti waktu, file, atau volume
- `src/captions.json` : `Caption[]` (ms) per kata, 93 kata; `src/Captions.tsx` memakai `createTikTokStyleCaptions()` dengan penekanan per kata
- `src/data.ts` : batas segmen (frame) dari jeda kalimat audio, plus `cue(kata, segmen)` untuk mengaitkan visual dan SFX ke kata yang diucapkan
- `public/sfx/*.wav` : efek suara hasil sintesis (`tools/synth_*.py`)

## Catatan timing caption
Waktu kata diperoleh dari analisis audio (jeda + energi suara + bobot suku kata) yang dicocokkan ke naskah,
bukan ASR. Akurasi kira-kira 100-200 ms per kata. Untuk presisi frame-by-frame, transkripsi ulang dengan
`@remotion/install-whisper-cpp` (`tokenLevelTimestamps: true`), ubah dengan `toCaptions()`, lalu timpa `src/captions.json`.
Visual, bentuk mulut, dan efek suara memakai data yang sama, jadi mengikuti otomatis.
