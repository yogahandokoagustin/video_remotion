// Konstanta layout & warna Boneng (kanvas Shorts 1080x1920, 30fps)
export const W = 1080;
export const H = 1920;
export const FPS = 30;
// durasi asli narasi.mp3 = 34.656 detik -> 1040 frame (34.667s)
export const TOTAL_FRAMES = 1040;

export const C = {
  outline: '#4A2C18',
  skin: '#E0AC84',
  hair: '#4E3426',
  hairLight: '#6B4A38',
  shirt: '#F7F3E8',
  terracotta: '#B84A39',
  blue: '#4A8B9C',
  gold: '#DAA53E',
  bag: '#D2BE9E',
  blush: '#F08B7C',
  red: '#D8342C',
  mouth: '#8B2E2E',
  pillRed: '#D63B3B',
  captionActive: '#F7B52C',
};

// Aturan panduan: caption bottom 135px, prop mengambang top 255px, Boneng tengah bawah
export const CAPTION_BOTTOM = 135;
export const CAPTION_FONT_PX = 76; // sesuai contoh gambar (tebal, rounded, lowercase)
export const PROP_TOP = 255;
export const PILL_TOP = 140;

// Rig 1024x1024 ditampilkan 980px, kaki Boneng menapak lantai y~1530
export const RIG_SIZE = 980;
export const RIG_LEFT = (W - RIG_SIZE) / 2;
export const RIG_TOP = 590;
export const FLOOR_Y = 1500;
