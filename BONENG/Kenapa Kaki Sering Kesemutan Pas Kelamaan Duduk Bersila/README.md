# Boneng — Kaki Kesemutan Seperti Disetrum (Remotion, 720x1280 @30fps, 1125 frame)

Node 20/22 LTS.  `npm install` lalu `npm run render` → `out/boneng-kesemutan.mp4`  (`npm run dev` untuk Studio).

- `public/narasi.mp3` — narasi (37,488 dtk; durasi komposisi diturunkan dari sini)
- `public/boneng-rig/` — rig resmi Boneng 6-layer (26 PNG dari boneng-rig.zip, tidak diubah)
- `public/sfx/` — pop_cute, whoosh_trans, boing_fun, sparkle_chime
- `src/captions.json` — Caption[] ms per kata (`python3 scripts/make-captions.py`)
- `src/data.ts` — keyframe, SFX, duduk/berdiri (`seat`), getaran (`buzz`)
- `local/` — jalur render cadangan tanpa npm (Playwright+ffmpeg)
