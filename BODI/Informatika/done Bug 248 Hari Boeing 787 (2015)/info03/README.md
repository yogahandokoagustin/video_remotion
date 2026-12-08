# INFO-03: Bug 248 Hari Boeing 787 (2015) — Remotion

9:16 (1080×1920, 30 fps, 59.2 dtk) · Style A8 Ricks Clips 2.5D · Tokoh utama: Bodi · 6 klip sesuai storyboard.

```bash
npm install
npm run dev      # Remotion Studio, komposisi: Info03Boeing787
npm run render   # -> out/info03-boeing-787.mp4
```
- `public/narasi_3.mp3` — narasi (59.1 dtk). Batas klip dipotong di jeda napas (`src/timing.ts`).
- `public/sfx/*.wav` — SFX sintesis (`npm run sfx`), dijadwalkan per transisi di `src/Video.tsx`; bisa diganti dengan nama file yang sama.
- `src/captions.ts` — caption 1-3 kata (waktu diperkirakan dari jeda narasi).

## Sinkronisasi caption
`src/captionData.ts` dihasilkan otomatis dari audio: `python3 scripts/align_captions.py . public/narasi_3.mp3 /tmp/align` (butuh numpy, scipy, matplotlib, ffmpeg). Skrip mencocokkan teks (urutan segmen di `src/captions.ts`) dengan jeda napas pada audio secara global, lalu memasang batas caption di lembah energi suara. Jika Anda mengganti narasi, ubah teks di `src/captions.ts` lalu jalankan ulang perintah itu.
