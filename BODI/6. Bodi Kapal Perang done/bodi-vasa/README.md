# Bodi: Kapal Vasa 1628 (Remotion, Style A8, 9:16)

Video stickman 2.5D 1080x1920, 30 fps, 67,5 detik. Suara `public/narasi.mp3` sudah terpasang, subtitle mengikuti `src/srtData.ts` (disejajarkan dengan audio, lihat `STORYBOARD.md`).

## Menjalankan
```
npm install
npm run render     # hasil: out/bodi-vasa-1628.mp4  (atau: npm run build)
npm run dev        # pratinjau di Remotion Studio
```
Perlu Node.js 20 atau 22 LTS dan Google Chrome terpasang (terdeteksi otomatis oleh `remotion.config.ts`; atau set `CHROME_PATH`).

## Berkas penting
- `STORYBOARD.md` peta klip terhadap SRT dan tabel Anda
- `src/config.ts` durasi adegan, caption, transisi
- `src/scenes/Scene1-6.tsx` adegan
- `src/Vasa.tsx` kapal Vasa, warga pelabuhan, pelaut; `src/Env.tsx` pelabuhan Stockholm, dermaga
- `src/Stickman.tsx` rig Bodi dan tokoh pendukung (Laksamana); `src/poses.ts` gerak jalan realistis (`ANIMATION_RULES.md`)
