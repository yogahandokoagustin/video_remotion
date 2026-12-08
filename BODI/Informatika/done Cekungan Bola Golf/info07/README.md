# ANS-02: 336 Cekungan Bola Golf — Remotion

9:16 (1080×1920, 30 fps, 56.5 dtk) · Style A8 Ricks Clips 2.5D · Tokoh utama: Bodi · 6 klip sesuai storyboard (kolom Pose & Ekspresi Bodi dipatuhi per klip).

```bash
npm install
npm run dev      # Remotion Studio, komposisi: Ans02BolaGolf
npm run render   # -> out/ans02-bola-golf.mp4
```
- `public/narasi_7.mp3` — narasi (56.4 dtk). Batas klip dipotong di jeda antar-kalimat (`src/timing.ts`).
- `src/timing.ts` — SUMBER TUNGGAL waktu pemicu: animasi dan SFX memakai konstanta yang sama.
- `src/Stickman.tsx` — rig Bodi + alis fokus/terangkat, kedip datar, senyum miring, kilau lensa, eye-roll.
- `public/sfx/*.wav` — SFX sintesis (`npm run sfx`); bisa diganti dengan nama berkas sama.
- `src/captionData.ts` — dibuat dari audio: `python3 scripts/align_captions.py . public/narasi_7.mp3 /tmp/align`.

## Cue sheet SFX (setiap transisi dan setiap ekspresi/pose Bodi memiliki SFX)
| Waktu (dtk) | Jenis | Pemicu | SFX | Vol |
| :-- | :-- | :-- | :-- | :-- |
| 0.00 | Transisi | C1 masuk: push-in cepat | whoosh | 0.45 |
| 0.40 | Transisi | C1 masuk: Whack! pukulan golf | golf_whack | 0.9 |
| 2.80 | Visual | bola mulus mendarat di 50% | ball_thud | 0.7 |
| 3.90 | Visual | bola bercekungan mendarat di 100% | ball_thud | 0.7 |
| 3.95 | Visual | tag 50% | tick | 0.45 |
| 5.10 | Ekspresi | Bodi menunjuk percaya diri (lintasan pendek) | eyebrow_pop | 0.75 |
| 5.10 | Ekspresi | Bodi menunjuk percaya diri (lintasan pendek) | swish | 0.4 |
| 8.09 | Transisi | C2 masuk: whoosh lembut | whoosh | 0.3 |
| 8.50 | Visual | tag 1848 | tick | 0.4 |
| 11.20 | Ekspresi | Bodi penasaran, mengintip lewat kaca pembesar | slide_whistle_up | 0.6 |
| 17.33 | Transisi | C3 masuk: whip-pan | whoosh_pan | 0.7 |
| 18.50 | Ekspresi | Bodi memegang bola bercekungan | swish | 0.5 |
| 18.60 | Visual | tag 336 cekungan | tick | 0.4 |
| 18.62 | Ekspresi | Bodi memegang bola bercekungan | tick | 0.4 |
| 22.60 | Visual | pengrajin tertawa keras | laugh_haha | 0.55 |
| 22.70 | Ekspresi | Bodi melipat tangan tenang | swish | 0.45 |
| 23.70 | Ekspresi | Bodi memutar mata tenang (eye-roll) | tick | 0.7 |
| 24.90 | Visual | pengrajin mendengus mengejek | scoff | 0.55 |
| 28.45 | Transisi | C4 masuk: hening 0,3 dtk lalu bass drop | sub_drop | 0.85 |
| 29.95 | Ekspresi | Kilau kacamata Bodi #1 (pusaran merah) | glint_chime | 0.6 |
| 34.10 | Visual | tag ruang hisap | alert_chime | 0.5 |
| 34.10 | Ekspresi | Kilau kacamata Bodi #2 | glint_chime | 0.6 |
| 37.12 | Transisi | C5 masuk: riak air whoosh | water_ripple_whoosh | 0.6 |
| 37.60 | Ekspresi | Bodi menunjuk papan diagram | swish | 0.5 |
| 37.72 | Ekspresi | Bodi menunjuk papan diagram | tick | 0.4 |
| 44.10 | Ekspresi | Bodi mendapat ide (lampu menyala) | lightbulb_ding | 0.7 |
| 44.22 | Ekspresi | Bodi mendapat ide (lampu menyala) | wind_slice | 0.6 |
| 44.50 | Visual | pusaran mengecil setengah | swish | 0.5 |
| 47.82 | Transisi | C6 masuk: whoosh | whoosh | 0.4 |
| 49.90 | Transisi | C6: Thud! bola mulus jatuh di 100 yard | ball_thud | 0.85 |
| 52.10 | Ekspresi | Bodi tersenyum santai | sparkle | 0.4 |
| 52.20 | Transisi | C6: Zing! bola bercekungan melesat ke 200 yard | zing | 0.85 |

Total cue: 32 (transisi 9, ekspresi 14, visual 9). Klik radar berulang disingkat dari tabel.
