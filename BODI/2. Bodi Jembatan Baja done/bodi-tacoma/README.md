# Bodi: Jembatan Tacoma Narrows 1940 (Remotion, Style A8, 9:16)

Video stickman 2.5D 1080x1920, 30 fps, 59,3 detik. Suara `public/narasi.mp3` sudah terpasang, subtitle mengikuti `src/srtData.ts` (disejajarkan dengan audio, lihat `STORYBOARD.md`).

## Menjalankan
```
npm install
npm run render     # hasil: out/bodi-tacoma-narrows.mp4  (atau: npm run build)
npm run dev        # pratinjau di Remotion Studio
```
Perlu Node.js 20 atau 22 LTS dan Google Chrome terpasang (terdeteksi otomatis oleh `remotion.config.ts`; atau set `CHROME_PATH`).

## Berkas penting
- `STORYBOARD.md` peta klip terhadap SRT dan tabel Anda
- `src/config.ts` durasi adegan, caption, transisi
- `src/scenes/Scene1-6.tsx` adegan
- `src/Tacoma.tsx` jembatan gantung, dek memelintir, pelat baja, rangka, pusaran, kipas, jam; `src/Env.tsx` Selat Puget dan ruang dewan
- `src/Stickman.tsx` rig Bodi dan tokoh pendukung (kepala insinyur, dewan); `src/poses.ts` gerak jalan realistis (`ANIMATION_RULES.md`)
