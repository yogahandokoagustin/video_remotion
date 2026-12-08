# BONENG-19: Mandi Kilat 2 Menit Ala Pembalap F1 (Boneng, 9:16 Shorts)

Video Remotion 1080x1920 @30fps, 1179 frame (39,29 detik = durasi asli `narasi_ee6515.mp3`).

## Menjalankan
Node 20 atau 22 LTS, lalu:

```
npm install
npm run dev      # Remotion Studio
npm run render   # hasil: out/boneng-mandi-kilat.mp4
```
`remotion.config.ts` otomatis memakai Google Chrome yang terpasang (atau set `CHROME_PATH`).

## Konfigurasi per klip (tabel BN19-C1..C6)
| Klip | Tubuh | Lengan | Mata | Alis | Mulut | Catatan |
|---|---|---|---|---|---|---|
| C1 | base | surprised | surprised | raised | o | jam weker 06:50, lompat dari kasur, "MODE KILAT!" |
| C2 | walk (lari cepat) | wave | open | raised | a | lorong, aura api turbo, speedlines |
| C3 | walk | cheerful | happy_arc | cheerful | mbp | montase: 3 gayung, seragam, roti |
| C4 | walk lalu berhenti | thinking | closed | neutral | o | gerbang sekolah, debu, terengah |
| C5 | base | surprised | surprised | raised | e | gembok + kalender MINGGU |
| C6 | base (isSwaying) | peace | wink | cheerful | smile | stopwatch, "REKOR BERAPA MENIT?" |

`arms_surprised` adalah pose baru yang saya tambahkan ke rig (`tools/gen_rig.py`). Mulut mengikuti konfigurasi klip (narasi dibacakan narator), jadi tanpa lip-sync.

## Layout (pilar 5) dan caption
- Prop mengambang mulai `top: 255px`; Boneng di tengah bawah; caption huruf kecil di `bottom: 135px`
- Caption statis bergaya contoh: kata lain putih, kata yang diucapkan emas + bold + lebih besar (x1,22). Ukuran dasar 80-104px (`sizeFor` di `src/Captions.tsx`)

## Struktur
- `public/boneng-rig/*.png` : rig 6 lapisan Boneng (27 PNG)
- `src/BonengRig.tsx` : rig dengan `cadence` (lari), `pant`, `outfit="uniform"`, `mouthOverride`, `tremble`, `flush`
- `src/Scenes.tsx` : adegan C1-C6; `src/Sfx.tsx` : timeline efek suara (ubah `EVENTS`)
- `src/data.ts` : batas klip dari jeda kalimat audio + `cue(kata, klip, ke-n)`
- `public/sfx/*.wav` : efek suara hasil sintesis (`tools/synth_*.py`)

## Catatan timing caption
Waktu kata diperoleh dari analisis audio (jeda + energi suara + bobot suku kata) yang dicocokkan ke naskah,
bukan ASR. Akurasi kira-kira 100-200 ms per kata. Untuk presisi frame-by-frame, transkripsi ulang dengan
`@remotion/install-whisper-cpp` (`tokenLevelTimestamps: true`), ubah dengan `toCaptions()`, lalu timpa `src/captions.json`.
