# Bodi: Jembatan Broughton 1831 (Remotion, Style A8, 9:16)

Video stickman 2.5D 1080x1920, 30 fps, 56,3 detik. Suara `public/narasi.mp3` sudah terpasang, subtitle mengikuti `src/srtData.ts` (waktu disejajarkan dengan audio, lihat `STORYBOARD.md`).

## Menjalankan
```
npm install
npm run render     # hasil: out/bodi-broughton-1831.mp4  (atau: npm run build)
npm run dev        # pratinjau di Remotion Studio
```
Perlu Node.js 20 atau 22 LTS dan Google Chrome terpasang (terdeteksi otomatis oleh `remotion.config.ts`; atau set `CHROME_PATH`).

## Berkas penting
- `src/config.ts` durasi adegan, caption, transisi
- `src/srtData.ts` cue subtitle (detik)
- `src/scenes/Scene1-6.tsx` adegan
- `src/Broughton.tsx` jembatan gantung, 74 prajurit, kereta meriam, ayunan, papan perintah; `src/Env.tsx` tepi sungai, taman
- `src/Stickman.tsx` rig Bodi dan komandan berseragam merah; `src/poses.ts` gerak jalan realistis (`ANIMATION_RULES.md`)
