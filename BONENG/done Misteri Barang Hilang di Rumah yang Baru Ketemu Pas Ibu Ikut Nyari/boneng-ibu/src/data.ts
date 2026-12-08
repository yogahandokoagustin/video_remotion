import type {Caption} from '@remotion/captions';
import captionsJson from './captions.json';

// ---- Komposisi (9:16, layout mengikuti panduan: caption bottom 135px / 38px, prop top 255px)
export const FPS = 30;
export const WIDTH = 720;
export const HEIGHT = 1280;
export const AUDIO_SECONDS = 38.928; // diukur dari narasi.mp3 (ffprobe) — JANGAN diubah tanpa ukur ulang
export const TOTAL_FRAMES = Math.round(AUDIO_SECONDS * FPS); // 1168

export const CAPTION_BOTTOM = 135;
export const CAPTION_FONT = 38;
export const PROP_TOP = 255;

export const captions = captionsJson as Caption[];

// ---- Keyframe ekspresi (bertahan sampai keyframe berikutnya). Frame pertama == frame terakhir => loop mulus.
export type Arms = 'idle' | 'wave' | 'peace' | 'point' | 'cheerful' | 'thinking';
export type Eyes = 'open' | 'half' | 'closed' | 'happy_arc' | 'surprised' | 'wink';
export type Brows = 'neutral' | 'raised' | 'cheerful';
export type Gait = 'normal' | 'robot' | 'peace';
export type PropKind =
  | 'laser' | 'scissors' | 'timer' | 'search' | 'nihil' | 'ibu' | 'phrase' | 'spot' | 'magnify' | 'invisible';

export type Key = {
  t: number;
  arms: Arms; // dipakai saat berdiri; saat berjalan lengan otomatis memakai arms_walk_* (siku selalu ditekuk)
  eyes: Eyes;
  brows: Brows;
  gait: Gait;
  prop: PropKind;
  badge: string;
};

const K = (t: number, arms: Arms, eyes: Eyes, brows: Brows, gait: Gait, prop: PropKind, badge: string): Key => ({t, arms, eyes, brows, gait, prop, badge});
export const keys: Key[] = [
  // HOOK (0–7s) — berdiri, peace -> kaget
  K(0.0, 'peace', 'open', 'raised', 'normal', 'laser', 'mata laser ibu'),
  K(1.99, 'point', 'surprised', 'raised', 'normal', 'laser', 'mata laser ibu'),
  K(3.61, 'thinking', 'open', 'neutral', 'normal', 'scissors', 'barang hilang'),
  K(5.84, 'wave', 'surprised', 'raised', 'normal', 'timer', 'dua detik!'),
  // KONFLIK: Boneng ubek-ubek kamar sambil berjalan (7.9–16s)
  K(7.92, 'idle', 'open', 'neutral', 'normal', 'search', 'ubek-ubek kamar'),
  K(9.4, 'idle', 'surprised', 'raised', 'normal', 'search', 'kolong & lemari'),
  K(12.18, 'idle', 'open', 'neutral', 'normal', 'search', 'bongkar tas'),
  K(13.76, 'thinking', 'half', 'neutral', 'normal', 'nihil', 'nihil total'),
  // IBU DATANG (16.5–25s)
  K(16.55, 'idle', 'half', 'neutral', 'normal', 'ibu', 'ibu datang'),
  K(20.14, 'thinking', 'surprised', 'raised', 'normal', 'phrase', 'kalimat keramat'),
  K(22.23, 'wave', 'surprised', 'raised', 'normal', 'spot', 'tiba-tiba ada!'),
  // FLASHBACK (26–31s)
  K(26.15, 'point', 'surprised', 'raised', 'normal', 'magnify', 'udah dipelototin'),
  K(28.49, 'thinking', 'half', 'neutral', 'normal', 'magnify', 'udah dipelototin'),
  K(29.31, 'wave', 'surprised', 'raised', 'normal', 'magnify', 'udah dipelototin'),
  // TWIST (31–36.9s): konspirasi mode invisible, jalan balik ke posisi awal
  K(31.01, 'point', 'open', 'raised', 'normal', 'invisible', 'mode invisible!'),
  K(31.61, 'idle', 'happy_arc', 'cheerful', 'normal', 'invisible', 'mode invisible!'),
  K(34.63, 'idle', 'open', 'cheerful', 'normal', 'ibu', 'cuma bisa Ibu'),
  // LOOP: sama persis dengan frame pertama
  K(36.99, 'peace', 'open', 'raised', 'normal', 'laser', 'mata laser ibu'),
  K(37.9, 'peace', 'wink', 'raised', 'normal', 'laser', 'mata laser ibu'),
  K(38.4, 'peace', 'open', 'raised', 'normal', 'laser', 'mata laser ibu'),
];

// ---- Dunia kamar: posisi gulir latar & jarak langkah (kaki menapak sinkron dengan latar, tanpa meluncur)
export const WORLD_D = 520; // jarak dari tempat tidur ke meja belajar
export const STRIDE = 30; // px dunia per fase langkah (4 fase = 1 siklus 2 langkah)
const ease = (s: number) => s * s * (3 - 2 * s);
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const seg = (t: number, a: number, b: number, v0: number, v1: number) => v0 + (v1 - v0) * ease(clamp01((t - a) / (b - a)));
export const worldX = (t: number): number => {
  if (t < 7.92) return 0;
  if (t < 12.0) return seg(t, 7.92, 11.84, 0, 380);
  if (t < 12.18) return 380;
  if (t < 13.4) return seg(t, 12.18, 13.21, 380, WORLD_D);
  if (t < 31.61) return WORLD_D;
  if (t < 36.25) return seg(t, 31.61, 36.25, WORLD_D, 0);
  return 0;
};
/** panjang lintasan kumulatif (maju lalu mundur) — penggerak siklus langkah */
export const pathLen = (t: number): number => (t < 31.61 ? worldX(t) : WORLD_D + (WORLD_D - worldX(t)));

// ---- Ibu (latar): posisi dunia, menunjuk, bobbing saat berjalan
export const IBU_OFF = 1500;
export const IBU_DOOR = 1185;
export const ibuWorldX = (t: number): number => {
  if (t < 16.55) return IBU_OFF;
  if (t < 18.4) return seg(t, 16.55, 18.4, IBU_OFF, IBU_DOOR);
  if (t < 30.95) return IBU_DOOR;
  if (t < 32.4) return seg(t, 30.95, 32.4, IBU_DOOR, IBU_OFF);
  return IBU_OFF;
};
export const ibuPointing = (t: number) => t >= 20.14 && t < 22.9;
/** gunting di meja belajar: 0 = tak ada, 1 = nyata. Berkedip (mode invisible) lalu hilang agar loop konsisten */
export const scissorsAlpha = (t: number): number => {
  if (t < 22.23) return 0;
  if (t < 33) return clamp01((t - 22.23) / 0.25);
  if (t < 36.99) return Math.sin(t * 9) > 0 ? 1 : 0.15;
  if (t < 37.5) return 1 - clamp01((t - 36.99) / 0.5);
  return 0;
};
export const spotAlpha = (t: number): number => (t < 22.23 ? 0 : t < 31 ? clamp01((t - 22.23) / 0.3) : t < 32 ? 1 - (t - 31) : 0);

// ---- Sound effect lucu (4 jenis dari panduan: pop_cute, whoosh_trans, boing_fun, sparkle_chime)
export type Sfx = {t: number; file: 'pop_cute' | 'whoosh_trans' | 'boing_fun' | 'sparkle_chime'; vol: number; rate?: number};
export const sfx: Sfx[] = [
  {t: 0.1, file: 'pop_cute', vol: 0.5},
  {t: 1.9, file: 'whoosh_trans', vol: 0.4},
  {t: 2.0, file: 'boing_fun', vol: 0.5, rate: 1.15},
  {t: 3.52, file: 'whoosh_trans', vol: 0.35},
  {t: 3.64, file: 'pop_cute', vol: 0.45, rate: 0.9},
  {t: 5.74, file: 'whoosh_trans', vol: 0.4},
  {t: 5.88, file: 'boing_fun', vol: 0.5, rate: 1.25},
  {t: 7.82, file: 'whoosh_trans', vol: 0.4},
  {t: 7.95, file: 'pop_cute', vol: 0.4, rate: 1.1},
  {t: 9.4, file: 'boing_fun', vol: 0.45, rate: 1.4},
  {t: 11.2, file: 'pop_cute', vol: 0.35, rate: 1.25},
  {t: 12.08, file: 'whoosh_trans', vol: 0.35},
  {t: 12.2, file: 'pop_cute', vol: 0.4, rate: 0.9},
  {t: 13.66, file: 'whoosh_trans', vol: 0.3},
  {t: 13.8, file: 'boing_fun', vol: 0.5, rate: 0.7},
  {t: 16.44, file: 'whoosh_trans', vol: 0.4},
  {t: 16.58, file: 'pop_cute', vol: 0.4, rate: 0.75},
  {t: 18.4, file: 'sparkle_chime', vol: 0.35, rate: 0.85},
  {t: 20.04, file: 'whoosh_trans', vol: 0.4},
  {t: 20.16, file: 'boing_fun', vol: 0.5, rate: 1.1},
  {t: 22.12, file: 'whoosh_trans', vol: 0.4},
  {t: 22.25, file: 'sparkle_chime', vol: 0.5},
  {t: 23.4, file: 'boing_fun', vol: 0.55, rate: 1.3},
  {t: 26.04, file: 'whoosh_trans', vol: 0.4},
  {t: 26.17, file: 'pop_cute', vol: 0.45, rate: 0.8},
  {t: 28.49, file: 'pop_cute', vol: 0.4, rate: 0.7},
  {t: 29.31, file: 'boing_fun', vol: 0.5, rate: 1.2},
  {t: 30.92, file: 'whoosh_trans', vol: 0.4},
  {t: 31.03, file: 'pop_cute', vol: 0.45, rate: 1.4},
  {t: 31.65, file: 'sparkle_chime', vol: 0.4, rate: 1.1},
  {t: 34.63, file: 'sparkle_chime', vol: 0.4, rate: 0.9},
  {t: 36.9, file: 'whoosh_trans', vol: 0.35},
  {t: 36.99, file: 'pop_cute', vol: 0.45},
  {t: 37.9, file: 'sparkle_chime', vol: 0.4, rate: 1.3},
];
