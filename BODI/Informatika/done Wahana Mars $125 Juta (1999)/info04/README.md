# INFO-04: Wahana Mars $125 Juta (1999) — Remotion

9:16 (1080×1920, 30 fps, 55.2 dtk) · Style A8 Ricks Clips 2.5D · Tokoh utama: Bodi · 6 klip sesuai storyboard.

```bash
npm install
npm run dev      # Remotion Studio, komposisi: Info04MarsOrbiter
npm run render   # -> out/info04-mars-orbiter.mp4
```
- `public/narasi_4.mp3` — narasi (55.0 dtk). Batas klip dipotong di jeda napas antar-kalimat (`src/timing.ts`).
- `public/sfx/*.wav` — SFX sintesis (`npm run sfx`), dijadwalkan di `src/Video.tsx` lewat `SfxLayer`; bisa diganti dengan nama berkas sama.
- `src/captionData.ts` — dihasilkan dari audio: `python3 scripts/align_captions.py . public/narasi_4.mp3 /tmp/align`.

## Cue sheet SFX (aturan skill: setiap transisi dan setiap ekspresi/pose Bodi memiliki SFX)
| Waktu (dtk) | Jenis | Pemicu | SFX | Vol |
| :-- | :-- | :-- | :-- | :-- |
| 0.00 | Transisi | C1 masuk: whoosh ruang angkasa | space_whoosh | 0.7 |
| 0.40 | Ekspresi | Bodi muncul (pop-in porthole) | pop | 0.5 |
| 1.00 | Visual | gesekan atmosfer, percikan | atmos_crackle | 0.4 |
| 6.20 | Visual | angka $125 juta muncul | alert_chime | 0.55 |
| 7.90 | Ekspresi | Bodi Surprised | shock_sting | 0.7 |
| 7.95 | Ekspresi | Bodi Surprised (boing) | boing | 0.5 |
| 12.87 | Transisi | cut ke C2 | whoosh | 0.55 |
| 13.07 | Visual | sonar ping lintasan | sonar_ping | 0.5 |
| 15.07 | Visual | sonar ping lintasan | sonar_ping | 0.46 |
| 17.07 | Visual | sonar ping lintasan | sonar_ping | 0.42 |
| 18.07 | Ekspresi | Bodi Pointing | swish | 0.6 |
| 18.22 | Ekspresi | Pointing penegas | tick | 0.4 |
| 18.97 | Ekspresi | Bodi Happy/Wink | sparkle | 0.5 |
| 19.07 | Visual | sonar ping lintasan | sonar_ping | 0.38 |
| 21.07 | Visual | sonar ping lintasan | sonar_ping | 0.33999999999999997 |
| 22.82 | Transisi | zoom-in ke layar telemetri | whoosh | 0.55 |
| 25.02 | Visual | kurva melewati garis 80 km | alarm_beep3 | 0.65 |
| 25.02 | Ekspresi | Bodi Surprised | shock_sting | 0.6 |
| 27.42 | Visual | sinyal flatline: statik | static_burst | 0.7 |
| 27.52 | Ekspresi | Bodi Angry (uap telinga) | steam_growl | 0.65 |
| 30.17 | Transisi | masuk C4 (X-ray) | whoosh_pan | 0.5 |
| 30.47 | Visual | angka melewati pipa tanpa label | data_pop_a | 0.5 |
| 30.97 | Visual | angka melewati pipa tanpa label | data_pop_b | 0.5 |
| 31.07 | Ekspresi | Bodi Thinking | think_hmm | 0.5 |
| 31.47 | Visual | angka melewati pipa tanpa label | data_pop_a | 0.5 |
| 31.97 | Visual | angka melewati pipa tanpa label | data_pop_b | 0.5 |
| 32.47 | Visual | angka melewati pipa tanpa label | data_pop_a | 0.5 |
| 32.97 | Visual | angka melewati pipa tanpa label | data_pop_b | 0.5 |
| 33.47 | Visual | angka melewati pipa tanpa label | data_pop_a | 0.5 |
| 33.97 | Visual | angka melewati pipa tanpa label | data_pop_b | 0.5 |
| 34.47 | Visual | angka melewati pipa tanpa label | data_pop_a | 0.5 |
| 34.97 | Visual | angka melewati pipa tanpa label | data_pop_b | 0.5 |
| 35.47 | Visual | angka melewati pipa tanpa label | data_pop_a | 0.5 |
| 36.59 | Transisi | masuk C5 + chime GPS | gps_chime | 0.6 |
| 43.49 | Ekspresi | Bodi baca "100 cm" (mata melebar) | shock_sting | 0.55 |
| 43.54 | Ekspresi | melebar (boing) | boing | 0.45 |
| 45.89 | Visual | mobil belok terlalu cepat | tire_screech | 0.65 |
| 46.34 | Visual | benturan logam | metal_thud | 0.75 |
| 47.47 | Transisi | masuk C6 | whoosh_wipe | 0.5 |
| 51.27 | Visual | gelombang radio mengecil | sonar_ping | 0.35 |
| 51.97 | Visual | gelombang radio mengecil | sonar_ping | 0.25 |
| 52.57 | Visual | sinyal radio menurun | radio_static_desc | 0.7 |
| 52.97 | Ekspresi | Bodi sedih | sad_trombone | 0.55 |
| 53.47 | Visual | nada flatline (LOSS OF SIGNAL) | flatline_tone | 0.4 |

Total cue: 70 (transisi 6, ekspresi 12, visual 52).
