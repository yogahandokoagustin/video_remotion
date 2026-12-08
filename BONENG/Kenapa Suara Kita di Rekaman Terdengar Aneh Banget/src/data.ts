import type {Caption} from '@remotion/captions';
import captionsJson from './captions.json';

// ---- Komposisi (9:16, layout mengikuti panduan: caption bottom 135px / 38px, prop top 255px)
export const FPS = 30;
export const WIDTH = 720;
export const HEIGHT = 1280;
export const AUDIO_SECONDS = 35.472; // diukur dari narasi.mp3 (ffprobe) — JANGAN diubah tanpa ukur ulang
export const TOTAL_FRAMES = Math.round(AUDIO_SECONDS * FPS); // 1064

export const CAPTION_BOTTOM = 135;
export const CAPTION_FONT = 38;
export const PROP_TOP = 255;

export const captions = captionsJson as Caption[];

// ---- Keyframe ekspresi (bertahan sampai keyframe berikutnya). Frame pertama == frame terakhir => loop mulus.
export type Arms = 'idle' | 'wave' | 'peace' | 'point' | 'cheerful' | 'thinking';
export type Eyes = 'open' | 'half' | 'closed' | 'happy_arc' | 'surprised' | 'wink';
export type Brows = 'neutral' | 'raised' | 'cheerful';
export type Gait = 'normal' | 'robot' | 'peace';
export type PropKind = 'vn' | 'mic' | 'shake' | 'ears' | 'bone' | 'bass' | 'aironly' | 'real' | 'proud' | 'sub';

export type Key = {t: number; arms: Arms; eyes: Eyes; brows: Brows; gait: Gait; prop: PropKind; badge: string};
const K = (t: number, arms: Arms, eyes: Eyes, brows: Brows, prop: PropKind, badge: string): Key => ({t, arms, eyes, brows, gait: 'normal', prop, badge});
export const keys: Key[] = [
  // HOOK (0–7s): rekaman suara sendiri terdengar asing
  K(0.0, 'cheerful', 'surprised', 'raised', 'vn', 'suara siapa nih?'),
  K(1.2, 'point', 'open', 'raised', 'vn', 'rekaman suaramu'),
  K(3.3, 'thinking', 'half', 'raised', 'vn', 'kok aneh?'),
  K(5.12, 'wave', 'surprised', 'raised', 'vn', 'ini suara siapa?!'),
  // KONFLIK 1: mikrofon HP dikira rusak (7–13.9s)
  K(7.06, 'thinking', 'half', 'neutral', 'mic', 'mikrofon rusak?'),
  K(9.4, 'wave', 'surprised', 'raised', 'shake', 'cempreng banget!'),
  K(11.6, 'thinking', 'half', 'raised', 'shake', 'ditiup-tiup'),
  // KONFLIK 2: dua jalur suara (13.9–24s)
  K(13.9, 'point', 'open', 'cheerful', 'ears', 'dua jalur suara'),
  K(16.5, 'point', 'happy_arc', 'cheerful', 'ears', 'lewat udara'),
  K(18.99, 'cheerful', 'surprised', 'raised', 'bone', 'getaran tulang'),
  K(21.92, 'cheerful', 'happy_arc', 'cheerful', 'bass', 'nge-bass!'),
  // TWIST: mikrofon hanya merekam udara (24–33.5s)
  K(24.13, 'point', 'open', 'neutral', 'aironly', 'mic cuma dengar udara'),
  K(28.48, 'point', 'wink', 'cheerful', 'real', 'suara aslimu!'),
  K(30.7, 'cheerful', 'happy_arc', 'cheerful', 'proud', 'tetap keren!'),
  // CTA + LOOP
  K(33.56, 'peace', 'wink', 'cheerful', 'sub', 'subscribe ya!'),
  K(35.0, 'cheerful', 'surprised', 'raised', 'vn', 'suara siapa nih?'),
];

// kelas statis (tanpa gulir) — kompatibel dengan komposisi
export const STRIDE = 30;
export const worldX = (_t: number): number => 0;
export const pathLen = (_t: number): number => 0;

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const ease = (s: number) => s * s * (3 - 2 * s);
export const ramp = (t: number, a: number, b: number) => ease(clamp01((t - a) / (b - a)));

/** layar HP di meja menyala saat voice note diputar (0–7s) */
export const phoneGlow = (t: number): number => (t < 7.06 || t >= 35.0 ? 1 : 0);

// ---- Sound effect lucu (4 jenis dari panduan: pop_cute, whoosh_trans, boing_fun, sparkle_chime)
export type Sfx = {t: number; file: 'pop_cute' | 'whoosh_trans' | 'boing_fun' | 'sparkle_chime'; vol: number; rate?: number};
export const sfx: Sfx[] = [
  {t: 0.05, file: 'pop_cute', vol: 0.4, rate: 1.4},
  {t: 0.1, file: 'sparkle_chime', vol: 0.45, rate: 1.2},
  {t: 1.12, file: 'whoosh_trans', vol: 0.35},
  {t: 1.22, file: 'pop_cute', vol: 0.45},
  {t: 2.87, file: 'boing_fun', vol: 0.35, rate: 1.5},
  {t: 3.2, file: 'whoosh_trans', vol: 0.35},
  {t: 3.32, file: 'pop_cute', vol: 0.4, rate: 0.8},
  {t: 4.19, file: 'pop_cute', vol: 0.3, rate: 1.3},
  {t: 5.02, file: 'whoosh_trans', vol: 0.4},
  {t: 5.14, file: 'boing_fun', vol: 0.55, rate: 1.3},
  {t: 6.9, file: 'whoosh_trans', vol: 0.35},
  {t: 7.08, file: 'pop_cute', vol: 0.45, rate: 0.7},
  {t: 8.3, file: 'boing_fun', vol: 0.3, rate: 0.8},
  {t: 9.3, file: 'whoosh_trans', vol: 0.4},
  {t: 9.42, file: 'boing_fun', vol: 0.5, rate: 1.4},
  {t: 10.4, file: 'pop_cute', vol: 0.3, rate: 1.5},
  {t: 11.5, file: 'whoosh_trans', vol: 0.3, rate: 1.2},
  {t: 11.62, file: 'pop_cute', vol: 0.4, rate: 1.1},
  {t: 12.6, file: 'boing_fun', vol: 0.3, rate: 1.6},
  {t: 13.8, file: 'whoosh_trans', vol: 0.4},
  {t: 13.92, file: 'sparkle_chime', vol: 0.45},
  {t: 15.2, file: 'pop_cute', vol: 0.35, rate: 1.2},
  {t: 16.42, file: 'whoosh_trans', vol: 0.3},
  {t: 16.52, file: 'pop_cute', vol: 0.4, rate: 1.3},
  {t: 18.0, file: 'sparkle_chime', vol: 0.3, rate: 1.5},
  {t: 18.88, file: 'whoosh_trans', vol: 0.4},
  {t: 19.0, file: 'boing_fun', vol: 0.55, rate: 0.9},
  {t: 20.4, file: 'sparkle_chime', vol: 0.35, rate: 1.2},
  {t: 21.82, file: 'whoosh_trans', vol: 0.4, rate: 0.9},
  {t: 21.94, file: 'boing_fun', vol: 0.6, rate: 0.6},
  {t: 22.9, file: 'pop_cute', vol: 0.4, rate: 0.6},
  {t: 24.02, file: 'whoosh_trans', vol: 0.4},
  {t: 24.15, file: 'pop_cute', vol: 0.45},
  {t: 26.0, file: 'sparkle_chime', vol: 0.3, rate: 1.1},
  {t: 27.3, file: 'pop_cute', vol: 0.3, rate: 1.4},
  {t: 28.38, file: 'whoosh_trans', vol: 0.4},
  {t: 28.5, file: 'sparkle_chime', vol: 0.45, rate: 1.2},
  {t: 30.6, file: 'whoosh_trans', vol: 0.35, rate: 1.2},
  {t: 30.72, file: 'boing_fun', vol: 0.5, rate: 1.2},
  {t: 31.9, file: 'sparkle_chime', vol: 0.4, rate: 1.4},
  {t: 33.46, file: 'whoosh_trans', vol: 0.35},
  {t: 33.58, file: 'pop_cute', vol: 0.45, rate: 1.2},
  {t: 34.4, file: 'sparkle_chime', vol: 0.45, rate: 1.5},
  {t: 34.92, file: 'whoosh_trans', vol: 0.3, rate: 1.1},
  {t: 35.0, file: 'pop_cute', vol: 0.4, rate: 1.1},
];
