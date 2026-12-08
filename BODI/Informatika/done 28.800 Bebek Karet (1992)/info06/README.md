# ANS-01: 28.800 Bebek Karet (1992) — Remotion

9:16 (1080×1920, 30 fps, 55.5 dtk) · Style A8 Ricks Clips 2.5D · Tokoh utama: Bodi · 6 klip sesuai storyboard (kolom Pose & Ekspresi Bodi dipatuhi per klip).

```bash
npm install
npm run dev      # Remotion Studio, komposisi: Ans01BebekKaret
npm run render   # -> out/ans01-bebek-karet.mp4
```
- `public/narasi_6.mp3` — narasi (55.2 dtk). Batas klip dipotong di jeda antar-kalimat (`src/timing.ts`).
- `src/timing.ts` — SUMBER TUNGGAL waktu pemicu: animasi dan SFX memakai konstanta yang sama.
- `src/Stickman.tsx` — rig Bodi + alis fokus/terangkat, kedip datar, senyum miring, kilau lensa.
- `public/sfx/*.wav` — SFX sintesis (`npm run sfx`); bisa diganti dengan nama berkas sama.
- `src/captionData.ts` — dibuat dari audio: `python3 scripts/align_captions.py . public/narasi_6.mp3 /tmp/align`.

## Cue sheet SFX (setiap transisi dan setiap ekspresi/pose Bodi memiliki SFX)
| Waktu (dtk) | Jenis | Pemicu | SFX | Vol |
| :-- | :-- | :-- | :-- | :-- |
| 0.00 | Transisi | C1 masuk: whoosh badai laut | ocean_storm_whoosh | 0.85 |
| 0.00 | Visual | badai bergemuruh | storm_rumble | 0.35 |
| 3.08 | Visual | tag 28.800 | tick | 0.45 |
| 3.10 | Ekspresi | Bodi melotot kaget (28.800 bebek) | shocked_gasp | 0.8 |
| 3.15 | Ekspresi | Bodi menunjuk peti kemas | swish | 0.5 |
| 3.42 | Ekspresi | Bodi melotot kaget (28.800 bebek) | duck_squeak | 0.7 |
| 12.14 | Transisi | C2 masuk: percikan ombak (pan) | wave_splash | 0.8 |
| 12.95 | Ekspresi | Bodi alis fokus + mencatat 28.800 | pen_scribble | 0.5 |
| 13.60 | Visual | angka 28.800 tertulis di clipboard | tick | 0.4 |
| 15.70 | Ekspresi | Bodi mengangguk "Hm!" | hm_nod | 0.6 |
| 17.00 | Ekspresi | Bodi mencatat lagi (ribuan bebek) | pen_scribble | 0.5 |
| 19.10 | Ekspresi | Bodi mengangguk "Hm!" (ke lautan) | hm_nod | 0.6 |
| 19.94 | Transisi | C3 masuk: whip-pan | whoosh_pan | 0.7 |
| 19.99 | Transisi | C3 masuk: whip-pan | whoosh | 0.4 |
| 20.50 | Ekspresi | Bodi mengangkat bebek | swish | 0.5 |
| 20.68 | Ekspresi | Bodi mengangkat bebek | duck_squeak | 0.45 |
| 23.00 | Visual | pengawas tertawa | laugh_haha | 0.5 |
| 24.00 | Ekspresi | Bodi satu alis terangkat | eyebrow_pop | 0.75 |
| 24.70 | Ekspresi | Bodi kedip datar (deadpan) | deadpan_blink | 0.6 |
| 28.33 | Transisi | C4 masuk: hening 0,3 dtk lalu sub-bass drop | sub_drop | 0.85 |
| 29.50 | Ekspresi | Kilau kacamata Bodi #1 | glint_chime | 0.6 |
| 33.45 | Visual | tiga pelampung riset berkedip | tick | 0.3 |
| 33.50 | Ekspresi | Kilau kacamata Bodi #2 | glint_chime | 0.6 |
| 33.75 | Visual | tiga pelampung riset berkedip | tick | 0.3 |
| 34.05 | Visual | tiga pelampung riset berkedip | tick | 0.3 |
| 36.23 | Transisi | C5 masuk: swoosh wipe | whoosh_wipe | 0.6 |
| 36.28 | Transisi | C5 masuk: swoosh wipe | swish | 0.5 |
| 37.50 | Ekspresi | Bodi melempar satu daun | swish | 0.5 |
| 39.60 | Ekspresi | Bodi menebar konfeti (ide menyala) | lightbulb_ding | 0.7 |
| 39.66 | Ekspresi | Bodi menebar konfeti (ide menyala) | confetti_scatter | 0.6 |
| 43.40 | Visual | panah arus cyan muncul | calm_chime | 0.5 |
| 46.75 | Transisi | C6 masuk: ping-ping-ping peta | map_ping | 0.7 |
| 46.90 | Transisi | C6 masuk: ping-ping-ping peta | map_ping | 0.62 |
| 47.05 | Transisi | C6 masuk: ping-ping-ping peta | map_ping | 0.5399999999999999 |
| 47.40 | Visual | pin bebek ke-1 muncul | map_ping | 0.6 |
| 48.85 | Visual | pin bebek ke-2 muncul | map_ping | 0.6 |
| 50.20 | Visual | pin bebek ke-3 muncul | map_ping | 0.6 |
| 52.20 | Visual | pin bebek ke-4 muncul | map_ping | 0.6 |
| 52.50 | Ekspresi | Bodi melipat tangan bangga | swish | 0.45 |
| 54.50 | Ekspresi | Bodi senyum miring percaya diri | smirk_click | 0.8 |

Total cue: 40 (transisi 10, ekspresi 18, visual 12). Klik radar berulang disingkat dari tabel.
