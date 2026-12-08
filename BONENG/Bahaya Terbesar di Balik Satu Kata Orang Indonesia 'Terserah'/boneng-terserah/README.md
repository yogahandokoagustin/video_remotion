# BONENG-14: Bahaya Terbesar di Balik Satu Kata "Terserah" (Boneng, 9:16 Shorts)

Video Remotion 1080x1920 @30fps, 1106 frame (36,86 detik = durasi asli `narasi_03c13e.mp3`).

## Menjalankan
Node 20 atau 22 LTS, lalu:

```
npm install
npm run dev      # Remotion Studio
npm run render   # hasil: out/boneng-terserah.mp4
```
`remotion.config.ts` otomatis memakai Google Chrome yang terpasang (atau set `CHROME_PATH`).

## Konfigurasi per klip (tabel BN14-C1..C6)
| Klip | Lengan | Mata | Alis | Mulut | Catatan |
|---|---|---|---|---|---|
| C1 | point | surprised | raised | o | push-in, "TERSERAH!" merah, gelombang bahaya |
| C2 | thinking | open | raised | e | teman "terserah~", roda gigi otak + tanda tanya |
| C3 | point | open | neutral | a | 3 gelembung menu (Bakso, Mie Ayam, Nasi Goreng) dicoret X |
| C4 | wave (isSwaying pusing) | closed | raised | u | jam berputar, spiral di mata |
| C5 | cheerful | happy_arc | cheerful | a | bohlam, kamus, "TEBAK SENDIRI!", zoom-out |
| C6 | peace (isSwaying) | wink | cheerful | smile | kembali ke frame awal (loop) |

Mulut Boneng mengikuti konfigurasi klip (narasi dibacakan narator, bukan Boneng), jadi tanpa lip-sync.

## Layout (pilar 5) dan caption
- Prop mengambang mulai `top: 255px`; Boneng di tengah bawah; caption huruf kecil di `bottom: 135px`
- Caption statis bergaya contoh: kata lain putih, kata yang diucapkan emas + bold + lebih besar (x1,22). Ukuran dasar 80-104px (`sizeFor` di `src/Captions.tsx`)

## Struktur
- `public/boneng-rig/*.png` : rig 6 lapisan Boneng (26 PNG), digambar lewat `tools/gen_rig.py`
- `src/Scenes.tsx` : adegan C1-C6; `src/Sfx.tsx` : timeline efek suara (ubah `EVENTS`)
- `src/data.ts` : batas klip dari jeda kalimat audio + `cue(kata, klip, ke-n)`
- `public/sfx/*.wav` : efek suara hasil sintesis (`tools/synth_*.py`)

## Catatan timing caption
Waktu kata diperoleh dari analisis audio (jeda + energi suara + bobot suku kata) yang dicocokkan ke naskah,
bukan ASR. Akurasi kira-kira 100-200 ms per kata. Untuk presisi frame-by-frame, transkripsi ulang dengan
`@remotion/install-whisper-cpp` (`tokenLevelTimestamps: true`), ubah dengan `toCaptions()`, lalu timpa `src/captions.json`.
