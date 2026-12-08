# BONENG-10: Perjuangan Nahan Ketawa Pas Kelas Hening Total (Boneng, 9:16 Shorts)

Video Remotion 1080x1920 @30fps, 1159 frame (38,62 detik = durasi asli `narasi_6ff36e.mp3`).

## Menjalankan
Node 20 atau 22 LTS, lalu:

```
npm install
npm run dev      # Remotion Studio
npm run render   # hasil: out/boneng-tahan-tawa.mp4
```
`remotion.config.ts` otomatis memakai Google Chrome yang terpasang (atau set `CHROME_PATH`).

## Konfigurasi per klip (tabel BN10-C1..C6)
| Klip | Lengan | Mata | Alis | Mulut | Catatan |
|---|---|---|---|---|---|
| C1 | idle | surprised | raised | mbp | push-in, teks "HENING TOTAL!" |
| C2 | thinking | open | neutral | smile | guru menulis, gelembung "kruk..." / "pfft..." |
| C3 | wave (getar) | closed | raised | mbp | latar komedi pastel, zoom berdenyut |
| C4 | point | closed | neutral | u | menunduk, sepatu + tali, keringat |
| C5 | cheerful | happy_arc | cheerful | a | tatap-tatapan, "GAGAL TOTAL!", speedlines |
| C6 | peace (isSwaying) | wink | cheerful | smile | kembali ke frame awal (loop) |

Mulut Boneng mengikuti konfigurasi klip (narasi dibacakan narator, bukan Boneng), jadi tidak ada lip-sync; getaran menahan tawa memakai `tremble` dan pipi memerah memakai `flush` di `src/BonengRig.tsx`.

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
