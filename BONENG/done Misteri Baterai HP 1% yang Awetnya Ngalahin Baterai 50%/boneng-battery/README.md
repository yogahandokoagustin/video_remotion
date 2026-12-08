# Boneng — Misteri Baterai HP 1% (Remotion, 720x1280 @30fps, 1071 frame)

Node 20/22 LTS.  `npm install` lalu `npm run render` → `out/boneng-baterai.mp4`  (`npm run dev` untuk Studio).

- `public/narasi.mp3` — narasi (35,69 dtk, dari ffprobe; durasi komposisi diturunkan dari sini)
- `public/boneng-rig/` — rig 6-layer 1024x1024 (26 PNG), dibuat ulang dengan `node scripts/gen-rig.mjs`
- `public/sfx/` — pop_cute, whoosh_trans, boing_fun, sparkle_chime (`python3 scripts/make-sfx.py`)
- `src/captions.json` — Caption[] ms per kata (`python3 scripts/make-captions.py`; jangkar jeda hasil ukur audio)
- `src/data.ts` — keyframe pose/mata/alis/prop/badge + daftar SFX + layout (caption bottom 135px/38px, prop top 255px)
- `local/` — jalur render cadangan tanpa npm (Playwright+ffmpeg) yang dipakai membuat MP4 preview
