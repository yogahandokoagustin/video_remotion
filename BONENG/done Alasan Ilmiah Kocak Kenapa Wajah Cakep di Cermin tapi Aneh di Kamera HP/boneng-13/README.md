# BONENG-13 — Kenapa Cakep di Cermin tapi Aneh di Kamera HP (YouTube Shorts 9:16)

Video animasi Remotion: karakter **Boneng** (Chibi 2D Vector, rig 6-layer), narasi `public/narasi.mp3` (34,656 detik),
caption kata-per-kata (lowercase), dan SFX lucu di setiap transisi & ekspresi.

## Menjalankan
Butuh **Node.js 20 atau 22 LTS** dan Google Chrome terpasang (otomatis terdeteksi oleh `remotion.config.ts`; atau set `CHROME_PATH`).

```bash
npm install
npm run dev      # pratinjau di Remotion Studio
npm run render   # hasil: out/boneng-13.mp4  (1080x1920, 30fps, 1040 frame)
```

## Struktur
- `src/Composition.tsx` — komposisi `Boneng13` (latar → Boneng → prop → pill → caption → audio+SFX)
- `src/timeline.ts` — 6 klip BN13-C1..C6 (pose/mata/alis per klip) + daftar 20 cue SFX
- `src/rig/layers.tsx` — 6 layer rig (tubuh+kaki, lengan 7 pose, kepala, mata 6, alis 3, mulut 7 viseme bergigi kelinci)
- `src/rig/BonengRig.tsx` — napas, miring kepala, kedip tiap 105 frame, lip-sync vokal Indonesia, boing tiap ganti ekspresi
- `src/scenes/` — latar vektor tanpa karakter per klip + prop (cermin, HP, otak berkacamata, diagram flip, bintang)
- `src/Captions.tsx` — `@remotion/captions` (`createTikTokStyleCaptions`), kata aktif berwarna emas
- `public/sfx/*.wav` — 13 efek suara hasil sintesis (tools/make_sfx.py)

## Timing caption (PENTING)
`src/captions.json` saat ini adalah **perkiraan**: naskah BONENG-13 diselaraskan ke jeda yang terdeteksi di `narasi.mp3`
(dibuat dengan `tools/make_estimated_captions.py`). Untuk timing kata yang presisi, jalankan sekali:

```bash
npm run transcribe   # Whisper (butuh internet, ffmpeg, dan toolchain C/C++) -> menimpa src/captions.json
```
Jika isi narasi.mp3 berbeda dari naskah di spreadsheet, jalankan perintah di atas agar caption mengikuti audio sebenarnya.
Batas klip & cue SFX ada di `src/timeline.ts` (detik) dan bisa digeser manual.

## Penyesuaian cepat
- Ukuran caption: `CAPTION_FONT_PX` di `src/theme.ts` (default 76px agar mirip gambar contoh; `bottom: 135px` sesuai panduan).
- Posisi prop `top: 255px`, pill badge `top: 140px` juga di `src/theme.ts`.
