# Bodi: Beton Romawi Penyembuh Otomatis (Remotion, Style A8, 9:16)

Video stickman 2.5D 1080x1920, 30 fps, 58,6 detik. Suara `public/narasi.mp3` sudah terpasang, subtitle mengikuti `src/srtData.ts`.

## Menjalankan
```
npm install
npm run render     # hasil: out/bodi-beton-romawi.mp4  (atau: npm run build)
npm run dev        # pratinjau di Remotion Studio
```
Perlu Node.js 20 atau 22 LTS dan Google Chrome terpasang (terdeteksi otomatis oleh `remotion.config.ts`; atau set `CHROME_PATH`).

## Berkas penting
- `STORYBOARD.md` peta klip terhadap SRT dan tabel Anda
- `src/config.ts` durasi adegan, caption, transisi
- `src/scenes/Scene1-6.tsx` adegan
- `src/Beton.tsx` beton Romawi dan modern, pinset, mesin uji tekan, layar LCD; `src/Env.tsx` laboratorium
- `src/Stickman.tsx` rig Bodi dan tokoh pendukung (pengawas berjas lab); `src/poses.ts` gerak jalan realistis (`ANIMATION_RULES.md`)
