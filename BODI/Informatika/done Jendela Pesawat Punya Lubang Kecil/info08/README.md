# ANS-03: Lubang Jarum Jendela Pesawat — Remotion

9:16 (1080×1920, 30 fps, 52 dtk) · Style A8 Ricks Clips 2.5D · Tokoh utama: Bodi · 6 klip sesuai storyboard.

```bash
npm install
npm run dev      # Remotion Studio, komposisi: Ans03JendelaPesawat
npm run render   # -> out/ans03-jendela-pesawat.mp4
```
- `public/narasi_8.mp3` — narasi (51.7 dtk). Batas klip dipotong di jeda antar-kalimat (`src/timing.ts`).
- **Caption (skill `remotion-captions`)**: `src/captionData.ts` berisi `Caption[]` tingkat kata (ms, teks diawali spasi), dibuat dari audio:
  `python3 scripts/align_captions.py . public/narasi_8.mp3 /tmp/align`. `src/Video.tsx` memakai `createTikTokStyleCaptions` dari `@remotion/captions`
  (versi 4.0.242, sama dengan paket Remotion lain) lalu menyorot kata yang sedang diucapkan: kuning, membesar, bercahaya; kata lain putih.
- `src/timing.ts` — SUMBER TUNGGAL waktu pemicu: animasi dan SFX memakai konstanta yang sama.
- `ASSET_PROMPTS.md` — sudut kamera, hook, dan prompt asset per klip sesuai storyboard.
- `public/sfx/*.wav` — SFX sintesis (`npm run sfx`); bisa diganti dengan nama berkas sama.

## Cue sheet SFX (setiap transisi dan setiap ekspresi/pose Bodi memiliki SFX)
| Waktu (dtk) | Jenis | Pemicu | SFX | Vol |
| :-- | :-- | :-- | :-- | :-- |
| 0.00 | Transisi | C1 masuk: dengung mesin jet kabin | jet_hum | 0.4 |
| 0.00 | Transisi | C1 masuk: zoom whoosh | whoosh | 0.6 |
| 0.80 | Visual | tag 11 KM | tick | 0.45 |
| 4.80 | Ekspresi | Bodi menunjuk serius ke lubang jarum | eyebrow_pop | 0.8 |
| 4.80 | Ekspresi | Bodi menunjuk serius ke lubang jarum | swish | 0.4 |
| 9.63 | Transisi | C2 masuk: interkom kabin 'Bing!' | intercom_bing | 0.7 |
| 12.76 | Visual | penumpang panik menunjuk jendela | shock_sting | 0.55 |
| 12.80 | Ekspresi | Bodi menoleh tenang, alis terangkat | tick | 0.7 |
| 18.08 | Transisi | C3 masuk: whip-pan | whoosh_pan | 0.7 |
| 20.30 | Visual | tangan petugas membawa selotip mendekat | swish | 0.45 |
| 22.26 | Ekspresi | Bodi melompat kaget menghentikan petugas | shocked_gasp | 0.85 |
| 22.46 | Ekspresi | Bodi melompat kaget menghentikan petugas | tape_stop | 0.7 |
| 22.75 | Ekspresi | Bodi menahan pergelangan tangan petugas | swish | 0.5 |
| 22.87 | Ekspresi | Bodi menahan pergelangan tangan petugas | door_thud | 0.5 |
| 24.60 | Visual | penumpang terkekeh | laugh_haha | 0.4 |
| 26.63 | Transisi | C4 masuk: hening 0,3 dtk lalu sub-bass drop | sub_drop | 0.85 |
| 28.50 | Ekspresi | Kilau kacamata Bodi #1 | glint_chime | 0.6 |
| 31.00 | Visual | lapisan 1: panel luar tebal | tick | 0.5 |
| 31.00 | Ekspresi | Kilau kacamata Bodi #2 (3 lapis) | glint_chime | 0.6 |
| 31.80 | Visual | lapisan 2: panel tengah berlubang | tick | 0.5 |
| 32.50 | Visual | lapisan 3: panel dalam | tick | 0.5 |
| 35.01 | Transisi | C5 masuk: desis udara lembut 'Pssst!' | air_pssst | 0.6 |
| 37.45 | Ekspresi | Bodi menunjuk panah tekanan & uap | swish | 0.5 |
| 37.57 | Ekspresi | Bodi menunjuk panah tekanan & uap | tick | 0.4 |
| 40.90 | Visual | uap air keluar lewat lubang | air_pssst | 0.35 |
| 43.00 | Visual | embun di kaca hilang | sparkle | 0.4 |
| 43.20 | Ekspresi | Bodi mengangguk lega | ding | 0.6 |
| 43.95 | Transisi | C6 masuk: chime kabin 'Ding-Dong!' | ding_dong | 0.7 |
| 47.40 | Ekspresi | Bodi bersandar santai menatap awan | sigh | 0.7 |

Total cue: 29 (transisi 7, ekspresi 13, visual 9). Klik radar berulang disingkat dari tabel.
