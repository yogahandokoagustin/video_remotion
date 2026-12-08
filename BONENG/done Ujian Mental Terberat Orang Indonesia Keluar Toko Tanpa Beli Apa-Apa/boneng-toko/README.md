# Boneng — Keluar Toko Tanpa Beli (Remotion, 720x1280 @30fps, 1102 frame)

Node 20/22 LTS.  `npm install` lalu `npm run render` → `out/boneng-keluar-toko.mp4`  (`npm run dev` untuk Studio).

- `public/narasi.mp3` — narasi (36,744 dtk; durasi komposisi diturunkan dari sini)
- `public/boneng-rig/` — rig 6-layer 1024x1024 (34 PNG) termasuk siklus jalan manusiawi (`node scripts/gen-rig.mjs`)
- `public/sfx/` — pop_cute, whoosh_trans, boing_fun, sparkle_chime
- `src/captions.json` — Caption[] ms per kata (`python3 scripts/make-captions.py`)
- `src/data.ts` — keyframe, SFX, gulir latar toko (`worldX`) & penggerak langkah (`pathLen`/`STRIDE`)
- `local/` — jalur render cadangan tanpa npm (Playwright+ffmpeg)
