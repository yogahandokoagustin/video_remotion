# INFO-02: Toy Story 2 Hampir Terhapus (1998) — Remotion

9:16 (1080×1920, 30 fps, 57 dtk) · Style A8 Ricks Clips 2.5D · Tokoh utama: Bodi · 6 klip sesuai storyboard.

```bash
npm install
npm run dev      # Remotion Studio, komposisi: Info02ToyStory2
npm run render   # -> out/info02-toy-story-2.mp4
```
- `public/narasi_1.mp3` — voice over (56.6 dtk). Batas klip dipotong di jeda napas (`src/timing.ts`).
- `public/sfx/*.wav` — SFX sintesis (`npm run sfx`), dijadwalkan per transisi di `src/Video.tsx`; bisa diganti dengan nama file yang sama.
- `src/captions.ts` — caption 1-3 kata (waktu diperkirakan dari jeda narasi).
