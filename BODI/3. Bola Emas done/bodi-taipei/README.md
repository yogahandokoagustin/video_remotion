# Bodi: Bola Emas Taipei 101 (Remotion, Style A8, 9:16)

Video stickman 2.5D 1080x1920, 30 fps, 62,4 detik. Suara `public/narasi.mp3` sudah terpasang, subtitle mengikuti SRT persis (`src/srtData.ts`).

## Menjalankan
```
npm install
npm run render     # hasil: out/bodi-taipei-101.mp4  (atau: npm run build)
npm run dev        # pratinjau di Remotion Studio
```
Perlu Node.js 20 atau 22 LTS dan Google Chrome terpasang (terdeteksi otomatis oleh `remotion.config.ts`; atau set `CHROME_PATH`).

## Berkas penting
- `STORYBOARD.md` peta klip terhadap SRT dan tabel Anda
- `src/config.ts` durasi adegan, caption, transisi
- `src/scenes/Scene1-6.tsx` adegan
- `src/Taipei.tsx` menara, bola emas, panah, lempengan baja, pengukur; `src/Env.tsx` ruang peredam, langit topan, lantai konstruksi
- `src/Stickman.tsx` rig Bodi dan kontraktor; `src/poses.ts` gerak jalan realistis (`ANIMATION_RULES.md`)
