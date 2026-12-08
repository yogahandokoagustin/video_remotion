# Aturan Animasi Proyek Bodi

## Gerak berjalan (wajib untuk semua adegan)
1. Berjalan seperti orang pada umumnya: kaki bergantian, **lutut menekuk** saat kaki diayun ke depan dan hampir lurus saat menapak.
2. **Lengan berayun berlawanan dengan kaki** (kaki kiri depan, lengan kanan depan), **siku menekuk** alami, lebih tekuk saat lengan di depan.
3. Badan sedikit condong ke depan; pinggul turun saat kedua kaki terentang (`walkY`).
4. Kecepatan geser karakter harus sama dengan panjang langkah dibagi waktu siklus (tidak boleh kaki meluncur). Lantai grid ikut bergeser lewat parameter `scroll`.
5. Berlari memakai `runPose` (lutut tekuk dalam, siku ~90 derajat, badan condong). Berjalan pelan/mengendap cukup memperkecil `amp` dan `speed`.

Kode: `src/poses.ts` (`walkPose`, `walkY`, `runPose`, `runY`). Selalu pasang pose dan offset y dengan parameter yang sama, dan gunakan `lin()` (bukan `lerp()`) untuk posisi saat berjalan.
