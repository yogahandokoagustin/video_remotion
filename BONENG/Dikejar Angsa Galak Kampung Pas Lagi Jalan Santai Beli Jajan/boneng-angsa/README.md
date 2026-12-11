# BONENG-26 · Dikejar Angsa Galak Kampung (Remotion, 1080×1920, 30 fps)

Node 20 / 22 LTS. Remotion dipin **4.0.242** (semua paket `@remotion/*` versi sama).

```bash
npm install
npm run dev      # Remotion Studio
npm run render   # -> out/boneng-26-dikejar-angsa.mp4
```
Composition id: `BonengDikejarAngsa`. Durasi = **36,504 dtk (1096 frame)**, diukur dari `public/narasi.mp3` asli (bukan 42 dtk di spreadsheet).

## Struktur
- `public/narasi.mp3` narasi · `public/boneng-rig/` 26 PNG rig (tidak diubah) · `public/sfx/*.wav` 12 SFX lucu
- `src/BonengRig.tsx` rig 6 lapisan (asli, tidak diubah)
- `src/data.ts` CAPTIONS (ms) + SCENES — **dihasilkan** `tools/gen_captions.py` dari audio
- `src/Video.tsx` adegan, kamera, ekspresi · `src/sfx.tsx` daftar cue SFX · `src/Captions.tsx` caption
- `tools/gen_sfx.py` sintesis SFX · `tools/gen_captions.py` alignment kata

## Pemetaan panduan → kode
| Klip | Waktu (audio asli) | Rig | Kamera | Badge (top:255) |
|---|---|---|---|---|
| C1 Hook | 0–8,3 | arms_peace (jalan) → eyes_surprised, brows_raised | Medium → Crash Zoom ke mata angsa | bos terakhir kampung |
| C2 Eskalasi | 8,3–17,4 | arms_idle → arms_cheerful*, eyes_open → surprised | Slow Zoom-In ke sayap | tatapan penuh dendam |
| C3 Klimaks | 17,4–22,85 | arms_wave lari (frame ×1,8), surprised/raised | Tracking + Handheld Shake | leher mode rudal |
| C4 Twist setup | 22,85–28,2 | arms_cheerful, eyes_closed, brows_raised | Zoom-Out lebar | aman di atas pagar |
| C5 Punchline | 28,2–36,5 | arms_thinking, eyes_half → eyes_wink, brows_cheerful | Extreme Close-Up wajah | cuma nge-prank doang |

\* `arms_surprised` tidak ada di rig; dipakai `arms_cheerful` (tangan terangkat).

Caption: lowercase, 38px, `bottom:135px`, `whiteSpace:'pre'`, `createTikTokStyleCaptions` (1200 ms), kata aktif menyala kuning. Ukuran ada di `CAPTION_FONT_SIZE` (`src/Captions.tsx`).
SFX: tiap transisi (whoosh) dan perubahan ekspresi/aksi punya cue di `src/sfx.tsx` (volume narasi 1.0, SFX 0.3–0.7).
