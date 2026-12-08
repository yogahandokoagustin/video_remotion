# INFO-01: Bug Komputer Mark II (1947) — Remotion

9:16 (1080×1920, 30 fps, 66 dtk) · Style A8 Ricks Clips 2.5D · Tokoh utama: Bodi · 6 klip sesuai storyboard.

## Menjalankan
```bash
npm install
npm run dev      # Remotion Studio, komposisi: Info01BugMarkII
npm run render   # -> out/info01-bug-mark-ii.mp4
```
Butuh Google Chrome terpasang (atau set `CHROME_PATH`).

## Isi
- `public/narasi.mp3` — narasi Anda (65.7 dtk). Batas klip dipotong di jeda napas narasi (`src/timing.ts`), jadi durasi klip tidak persis 10 dtk: 14.3 / 9.5 / 9.9 / 9.0 / 11.8 / 11.5 dtk.
- `public/sfx/*.wav` — 16 SFX hasil sintesis (`npm run sfx`), dijadwalkan per transisi di `src/Video.tsx`. Bisa diganti dengan SFX asli dengan nama file yang sama.
- `src/captions.ts` — caption 1-3 kata, waktunya dibagi dari jeda narasi (perkiraan; sesuaikan bila perlu).
- `src/scenes/Scene1-6.tsx` — satu file per klip.
- Tidak ada musik latar (storyboard menyebut "music drops"); tambahkan sendiri bila perlu.
