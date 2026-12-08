// Komposisi dirender 1080x1920 (9:16). Seluruh tata letak ditulis di ruang 540x960
// lalu diskalakan 2x, sehingga angka dari panduan (caption 38px, bottom 135px,
// prop top 255px) dipakai persis apa adanya.
export const FPS = 30;
export const OUT_W = 1080;
export const OUT_H = 1920;
export const W = 540;
export const H = 960;
export const SCALE = OUT_W / W;

// Durasi nyata narasi.mp3 (ffprobe: 39.816 s) -> TOTAL_FRAMES diturunkan dari audio, bukan angka tebakan.
export const AUDIO_SECONDS = 39.816;
export const TOTAL_FRAMES = Math.ceil(AUDIO_SECONDS * FPS);

// Aturan tata letak ketat (panduan @boneng-character)
export const CAPTION_FONT_PX = 38;
export const CAPTION_BOTTOM_PX = 135;
export const PROP_TOP_PX = 255;

export const GROUND_Y = 640; // garis pijak kaki Boneng
export const RIG_SIZE = 471; // kanvas rig 1024x1024 ditampilkan 471px
export const CHAR_CX = 225; // pusat horizontal Boneng (tengah-bawah, menyisakan ruang prop di kanan)

export const OUTLINE = '#4A2C18';
