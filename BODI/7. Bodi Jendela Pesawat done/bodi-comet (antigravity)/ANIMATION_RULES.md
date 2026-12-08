# Aturan Animasi Proyek Bodi

## Gerak Berjalan & Berlari
1. Berjalan seperti manusia normal: kaki melangkah bergantian, lutut menekuk saat diayun ke depan dan hampir lurus saat menapak tanah.
2. Lengan berayun BERLAWANAN dengan langkah kaki (kaki kiri depan = lengan kanan depan). Siku menekuk alami, lebih ditekuk saat tangan di depan.
3. Badan sedikit condong ke depan; pinggul turun secara alami saat kedua kaki terentang lebar (`walkY`).
4. Kecepatan geser karakter harus cocok dengan panjang langkah dibagi waktu siklus (menghindari kaki meluncur di lantai).
5. Berlari menggunakan `runPose` (lutut ditekuk dalam, siku ~90°, badan condong maju). Berjalan santai menggunakan `walkPose`.

Implementasi: `src/poses.ts` (`walkPose`, `walkY`, `runPose`, `runY`).
