# Boneng Remotion Project (Style 1: Chibi 2D Vector)

## Cara Menjalankan di Windows:
1. Ekstrak file ZIP ini.
2. Buka terminal di dalam folder `boneng_remotion_project`.
3. Jalankan:
   ```bash
   npm install
   npm run dev
   ```
   *(atau `npm start`)*
4. Untuk merender video MP4 (`out/boneng-intro.mp4`):
   ```bash
   npm run render
   ```
   *(atau `npm run build`)*
   *(Jika muncul error `spawn EFTYPE` di Node.js v26+, aktifkan baris `Config.setBrowserExecutable` di `remotion.config.ts`).*
