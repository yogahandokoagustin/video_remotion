# BONENG-02: Drama Perang Batin Pas Disuruh Ibu Beli Garam ke Warung (Boneng, 9:16 Shorts)

Video Remotion 1080x1920 @30fps, 1161 frame (38,69 detik = durasi asli `narasi_3bc9b2.mp3`).

## Menjalankan
Node 20 atau 22 LTS, lalu:

```
npm install
npm run dev      # Remotion Studio
npm run render   # hasil: out/boneng-warung.mp4
```
`remotion.config.ts` otomatis memakai Google Chrome yang terpasang (atau set `CHROME_PATH`).

## Struktur
- `public/boneng-rig/*.png` : rig 6 lapisan Boneng (26 PNG transparan 1024x1024), digambar lewat `tools/gen_rig.py`
- `src/BonengRig.tsx` : `BonengRigCharacter` (menumpuk 6 lapisan) dengan viseme fonetik Indonesia, kedip, napas, siklus jalan
- `src/Scenes.tsx` : 5 segmen naskah (hook, mantra, godaan, layar biru, twist & loop)
- `src/Sfx.tsx` : timeline efek suara (boing_fun, pop_cute, whoosh, sparkle_chime, meong, layar biru error, dan lainnya). Ubah `EVENTS` untuk mengganti waktu, file, atau volume
- `src/captions.json` : `Caption[]` (ms) per kata, 93 kata; `src/Captions.tsx` memakai `createTikTokStyleCaptions()` dengan penekanan per kata
- `src/data.ts` : batas segmen (frame) dari jeda kalimat audio, plus `cue(kata, segmen, ke-n)` untuk mengaitkan visual dan SFX ke kata yang diucapkan
- `public/sfx/*.wav` : efek suara hasil sintesis (`tools/synth_*.py`)

## Catatan timing caption
Waktu kata diperoleh dari analisis audio (jeda + energi suara + bobot suku kata) yang dicocokkan ke naskah,
bukan ASR. Akurasi kira-kira 100-200 ms per kata. Untuk presisi frame-by-frame, transkripsi ulang dengan
`@remotion/install-whisper-cpp` (`tokenLevelTimestamps: true`), ubah dengan `toCaptions()`, lalu timpa `src/captions.json`.
Visual, bentuk mulut, dan efek suara memakai data yang sama, jadi mengikuti otomatis.
