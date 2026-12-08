# BONENG-03: Kenapa Buka Buku Pelajaran Bikin Ngantuk (Boneng, 9:16 Shorts)

Video Remotion 1080x1920 @30fps, 1269 frame (42,29 detik = durasi asli `narasi_91cbd3.mp3`).

## Menjalankan
Node 20 atau 22 LTS, lalu:

```
npm install
npm run dev      # Remotion Studio
npm run render   # hasil: out/boneng-kipas.mp4
```
`remotion.config.ts` otomatis memakai Google Chrome yang terpasang (atau set `CHROME_PATH`).

## Layout (sesuai pilar 5 dokumen strategi)
- Caption huruf kecil 38px di `bottom: 135px`, statis. Penekanan hanya bold + perbesar (x1,3) pada kata yang diucapkan
- Prop mengambang mulai `top: 255px` (`PROP_TOP` di `src/Scenes.tsx`)
- Boneng di tengah bawah (kanvas rig y=696, duduk di balik meja)

## Struktur
- `public/boneng-rig/*.png` : rig 6 lapisan Boneng (26 PNG transparan 1024x1024), digambar lewat `tools/gen_rig.py`
- `src/BonengRig.tsx` : `BonengRigCharacter` dengan viseme fonetik Indonesia, kedip, napas, siklus jalan, dan `isSwaying` (ngantuk)
- `src/Scenes.tsx` : 5 segmen naskah (hook, kipas, kasur, hemat baterai, twist & loop)
- `src/Captions.tsx` : `createTikTokStyleCaptions()` dengan lebar slot kata terkunci (tidak ada gerak atau tumpang tindih)
- `src/Sfx.tsx` : timeline efek suara. Ubah `EVENTS` untuk mengganti waktu, file, atau volume
- `src/data.ts` : batas segmen dari jeda kalimat audio, plus `cue(kata, segmen, ke-n)`
- `public/sfx/*.wav` : efek suara hasil sintesis (`tools/synth_*.py`)

## Catatan timing caption
Waktu kata diperoleh dari analisis audio (jeda + energi suara + bobot suku kata) yang dicocokkan ke naskah,
bukan ASR. Akurasi kira-kira 100-200 ms per kata. Untuk presisi frame-by-frame, transkripsi ulang dengan
`@remotion/install-whisper-cpp` (`tokenLevelTimestamps: true`), ubah dengan `toCaptions()`, lalu timpa `src/captions.json`.
