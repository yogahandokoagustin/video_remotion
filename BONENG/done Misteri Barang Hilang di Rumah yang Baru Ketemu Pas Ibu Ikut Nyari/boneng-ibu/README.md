# Boneng — Misteri Barang Hilang (Remotion, 720x1280 @30fps, 1168 frame)

Node 20/22 LTS.  `npm install` lalu `npm run render` → `out/boneng-barang-hilang.mp4`  (`npm run dev` untuk Studio).

- `public/narasi.mp3` — narasi (38,928 dtk; durasi komposisi diturunkan dari sini)
- `public/boneng-rig/` — rig 6-layer 1024x1024 (34 PNG) dengan siklus jalan manusiawi (`node scripts/gen-rig.mjs`)
- `public/sfx/` — pop_cute, whoosh_trans, boing_fun, sparkle_chime
- `src/captions.json` — Caption[] ms per kata (`python3 scripts/make-captions.py`)
- `src/data.ts` — keyframe, SFX, gulir kamar (`worldX`), gerak Ibu & gunting
- `local/` — jalur render cadangan tanpa npm (Playwright+ffmpeg)
