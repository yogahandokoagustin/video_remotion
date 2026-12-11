# BONENG-21 — Buka Bungkus Ciki Tanpa Suara (Remotion, 9:16)
Node 20/22 LTS, lalu: `npm install` → `npm run render` (hasil: out/BONENG-21-Buka-Bungkus-Ciki.mp4).
- Audio: public/narasi.mp3 (41,21 dtk) · SFX: public/sfx/*.wav (disintesis lewat tools/sfx.py)
- Caption per kata: src/data.ts (hasil tools/align.py dari jeda audio asli) · Timeline pose/SFX: src/BonengCiki.tsx
