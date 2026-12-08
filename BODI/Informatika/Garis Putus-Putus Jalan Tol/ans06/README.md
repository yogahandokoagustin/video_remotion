# ANS-06: Garis Jalan Tol 3 Meter — Remotion

9:16 (1080×1920, 30 fps, 52.5 dtk) · Style A8 Ricks Clips 2.5D · Tokoh utama: Bodi · 6 klip sesuai storyboard.

```bash
npm install
npm run dev      # Remotion Studio, komposisi: Ans06GarisTol
npm run render   # -> out/ans06-garis-tol.mp4
```
- `public/narasi_9.mp3` — narasi (52.3 dtk). Batas klip dipotong di jeda antar-kalimat (`src/timing.ts`).
- **Caption (skill `remotion-captions`)**: `src/captionData.ts` berisi `Caption[]` tingkat kata (ms, teks diawali spasi) dari audio:
  `python3 scripts/align_captions.py . public/narasi_9.mp3 /tmp/align`. `src/Video.tsx` memakai `createTikTokStyleCaptions` dari
  `@remotion/captions` (4.0.242), tampil dengan huruf biasa (bukan kapital); kata yang sedang diucapkan disorot kuning, sedikit membesar, dan bercahaya.
- `src/timing.ts` — SUMBER TUNGGAL waktu pemicu: animasi dan SFX memakai konstanta yang sama.
- `ASSET_PROMPTS.md` — sudut kamera, hook, dan prompt asset per klip.
- `public/sfx/*.wav` — SFX sintesis (`npm run sfx`); bisa diganti dengan nama berkas sama.

## Cue sheet SFX (setiap transisi dan setiap ekspresi/pose memiliki SFX)
| Waktu (dtk) | Jenis | Pemicu | SFX | Vol |
| :-- | :-- | :-- | :-- | :-- |
| 0.00 | Transisi | C1 masuk: whoosh jalan tol | highway_whoosh | 0.8 |
| 4.10 | Visual | meteran ditarik di samping garis | tape_snap | 0.5 |
| 6.11 | Ekspresi | C1 Bodi menjepret meteran 3 m + kedip percaya diri | tape_snap | 0.85 |
| 6.23 | Ekspresi | C1 Bodi menjepret meteran 3 m + kedip percaya diri | sparkle | 0.5 |
| 7.52 | Transisi | C2 masuk: dengung mesin mobil | car_hum | 0.45 |
| 7.52 | Transisi | C2 masuk: cut | whoosh | 0.4 |
| 9.00 | Visual | garis putih berkelebat cepat | swish | 0.35 |
| 9.30 | Ekspresi | C2 Bodi menyipitkan mata bingung | think_hmm | 0.6 |
| 10.00 | Visual | garis putih berkelebat cepat | swish | 0.35 |
| 11.00 | Visual | garis putih berkelebat cepat | swish | 0.35 |
| 11.90 | Visual | penggaris sekolah muncul sebagai pembanding | tick | 0.5 |
| 13.41 | Transisi | C3 masuk: whip-pan | whoosh_pan | 0.7 |
| 15.92 | Ekspresi | C3 Bodi membentangkan meteran 3 m | tape_snap | 0.7 |
| 16.40 | Visual | Bodi menandai 3 m dengan kapur | pen_scribble | 0.5 |
| 19.33 | Visual | mandor tertawa keras | laugh_haha | 0.55 |
| 20.00 | Ekspresi | C3 Bodi kedip datar (deadpan) mengetuk clipboard | deadpan_blink | 0.7 |
| 20.10 | Ekspresi | C3 Bodi kedip datar (deadpan) mengetuk clipboard | tick | 0.5 |
| 23.83 | Transisi | C4 masuk: hening 0,3 dtk lalu bass drop | sub_drop | 0.85 |
| 25.40 | Ekspresi | C4 Kilau kacamata Bodi #1 | glint_chime | 0.6 |
| 26.60 | Visual | panah kompresi memendekkan garis | swish | 0.5 |
| 27.30 | Ekspresi | C4 Kilau kacamata Bodi #2 (jarak memendek) | glint_chime | 0.6 |
| 29.49 | Transisi | C5 masuk: kereta lewat 'Whoosh!' | train_pass | 0.8 |
| 31.20 | Ekspresi | C5 Bodi menunjuk tiang listrik | swish | 0.5 |
| 31.32 | Ekspresi | C5 Bodi menunjuk tiang listrik | tick | 0.4 |
| 33.60 | Visual | tiang listrik berkelebat | swish | 0.4 |
| 38.53 | Ekspresi | C5 Bodi mendapat ide (lampu menyala) | lightbulb_ding | 0.75 |
| 41.30 | Visual | garis 30 cm mengabur | swish | 0.5 |
| 43.35 | Visual | garis 30 cm hilang, garis 3 m tetap tajam | sparkle | 0.4 |
| 44.70 | Transisi | C6 masuk: cut | whoosh | 0.4 |
| 45.85 | Transisi | C6: rem berdecit 'Skrrt!' | brake_skrrt | 0.8 |
| 48.56 | Ekspresi | C6 Bodi melipat tangan tersenyum | swish | 0.45 |
| 50.26 | Ekspresi | C6 Rahang mandor jatuh melongo | boing | 0.7 |
| 50.31 | Ekspresi | C6 Rahang mandor jatuh melongo | shocked_gasp | 0.5 |

Total cue: 33 (transisi 8, ekspresi 14, visual 11). Klik radar berulang disingkat dari tabel.
