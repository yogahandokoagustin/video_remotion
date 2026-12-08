# Remotion 3D Chibi-Voxel Video — IDE DOSEN-01

Proyek video animasi **Remotion (React + TypeScript)** untuk ide **DOSEN-01: Jebakan 24 Tahun Menuju Profesor vs Jalur Prestasi**, tersinkronisasi 1:1 dengan `public/narasi.mp3` (durasi tepat `58752 ms` / `1763 frame` pada 30 FPS).

## Fitur Utama
- **Sinkronisasi Audio & `@remotion/captions`**: Menggunakan `Caption[]` dengan *leading space* resmi dan `createTikTokStyleCaptions()` disertai penekanan warna kuning emas/hijau & animasi pop pada kata kunci di setiap kalimat.
- **Storyboard 6 Beat (`D01-C1` s.d. `D01-C6`)**: Mengikuti sheet *Storyboard & Remotion Beats* dengan dua mode kamera (*Diorama* & *Presenter*), latar studio voxel dinamis, *pop-out bubble pill* anti-meluber, dan *hard cut* hitam di akhir tanpa CTA.
- **7-Layer Canonical Voxel Rig "Bodi" (`public/bodi-rig/`)**: 26 aset PNG transparan `1024x1024` (tubuh, 6 pose tangan, kepala polos, 6 ekspresi mata, kacamata di atas mata, 3 alis, dan 7 mulut viseme fonetik bahasa Indonesia `A/I/U/E/O/MBP/Smile`).
- **Audio Lengkap**: Narasi asli `narasi.mp3` + BGM marimba ringan (`bgm_campus_voxel.wav`) + 5 efek suara taktil (`sfx_pop`, `sfx_whoosh`, `sfx_sparkle`, `sfx_boing`, `sfx_tumble`).

## Cara Menjalankan & Render MP4
```bash
npm install
npm start          # Buka Remotion Studio untuk preview interaktif
npm run build      # Render video final ke out/dosen-01-voxel.mp4
```
