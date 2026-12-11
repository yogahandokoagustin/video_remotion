export const W = 1080;
export const H = 1920;
export const FPS = 30;
/** Durasi asli public/narasi.mp3 = 34,032 detik -> 1021 frame. */
export const AUDIO_SECONDS = 34.032;
export const TOTAL_FRAMES = Math.ceil(AUDIO_SECONDS * FPS);

/** Posisi Boneng: tengah-bawah. Titik tengah-atas kanvas rig 1024px = (x, y), skala s. */
export const BONENG = {x: 540, y: 728, s: 0.95, feetY: 1640};
/** Panduan: prop mengambang di top:255px, caption di bottom:135px (38px). */
export const PROP_TOP = 255;
export const CAPTION_BOTTOM = 135;
export const CAPTION_FONT_PX = 38;

export const OL = '#4A2C18'; // outline utama Boneng
export const FONT = "'Baloo 2','Fredoka','Segoe UI','Arial Rounded MT Bold',system-ui,sans-serif";

export const msToFrame = (ms: number) => Math.round((ms / 1000) * FPS);
export const clamp01 = (t: number) => Math.max(0, Math.min(1, t));
export const ease = (t: number) => {
  const x = clamp01(t);
  return x * x * (3 - 2 * x);
};
export const easeOutCubic = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
export const mod = (n: number, m: number) => ((n % m) + m) % m;

/** Interpolasi halus antar keyframe: track(f, [[frame, nilai], ...]) */
export const track = (f: number, keys: [number, number][]) => {
  if (f <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) {
    if (f <= keys[i + 1][0]) {
      const [f0, v0] = keys[i];
      const [f1, v1] = keys[i + 1];
      return v0 + (v1 - v0) * ease((f - f0) / (f1 - f0));
    }
  }
  return keys[keys.length - 1][1];
};
