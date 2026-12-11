import type {Caption} from '@remotion/captions';
import captionsJson from './captions.json';

// ---- Komposisi (9:16, layout mengikuti panduan: caption bottom 135px / 38px, prop top 255px)
export const FPS = 30;
export const WIDTH = 720;
export const HEIGHT = 1280;
export const AUDIO_SECONDS = 37.824; // diukur dari narasi.mp3 (ffprobe) — JANGAN diubah tanpa ukur ulang
export const TOTAL_FRAMES = Math.round(AUDIO_SECONDS * FPS); // 1135

export const CAPTION_BOTTOM = 135;
export const CAPTION_FONT = 38;
export const PROP_TOP = 255;

export const captions = captionsJson as Caption[];

// ---- Keyframe ekspresi (bertahan sampai keyframe berikutnya). Frame pertama == frame terakhir => loop mulus.
export type Arms = 'idle' | 'wave' | 'peace' | 'point' | 'cheerful' | 'thinking';
export type Eyes = 'open' | 'half' | 'closed' | 'happy_arc' | 'surprised' | 'wink';
export type Brows = 'neutral' | 'raised' | 'cheerful';
export type Gait = 'normal' | 'robot' | 'peace';
export type PropKind = 'rocket' | 'vinyl' | 'wavehand' | 'globe' | 'greet' | 'smooth' | 'cool' | 'vs' | 'comment';

export type Key = {t: number; arms: Arms; eyes: Eyes; brows: Brows; gait: Gait; prop: PropKind; badge: string};
const K = (t: number, arms: Arms, eyes: Eyes, brows: Brows, prop: PropKind, badge: string): Key => ({t, arms, eyes, brows, gait: 'normal', prop, badge});
export const keys: Key[] = [
  // HOOK (0–8.7s): dadah-dadah ceria lalu membeku (salah orang!)
  K(0.0, 'wave', 'happy_arc', 'cheerful', 'rocket', 'dadah-dadah ceria'),
  K(3.97, 'wave', 'happy_arc', 'cheerful', 'rocket', 'senyum & dadah balik'),
  K(5.76, 'wave', 'surprised', 'raised', 'vinyl', 'dia nyapa siapa?'),
  K(7.09, 'wave', 'half', 'raised', 'vinyl', 'di belakangmu!'),
  // KONFLIK 1: ada yang melambai dari seberang lapangan (8.7–14.5s)
  K(8.69, 'idle', 'open', 'raised', 'wavehand', 'ada yang melambai'),
  K(9.66, 'point', 'open', 'raised', 'wavehand', 'seberang lapangan'),
  K(11.29, 'idle', 'happy_arc', 'cheerful', 'wavehand', 'melambai ke Boneng?'),
  // KONFLIK 2: balasan paling semangat sedunia (14.5–19.5s)
  K(14.54, 'cheerful', 'happy_arc', 'cheerful', 'globe', 'senyum paling manis'),
  K(16.9, 'wave', 'happy_arc', 'cheerful', 'globe', 'semangat sedunia!'),
  // KONFLIK 3: ternyata dia lewat begitu saja (19.5–26.9s)
  K(20.23, 'wave', 'surprised', 'raised', 'vinyl', 'eh, ternyata...'),
  K(23.75, 'wave', 'half', 'raised', 'greet', 'nyapa teman di belakang'),
  // TWIST: tangan belok jadi benerin rambut (26.9–32.5s)
  K(26.98, 'thinking', 'wink', 'cheerful', 'smooth', 'jurus benerin rambut'),
  K(30.96, 'thinking', 'wink', 'cheerful', 'cool', 'biar kelihatan keren!'),
  // CTA + LOOP
  K(32.55, 'point', 'open', 'cheerful', 'vs', 'jurus penyelamatmu?'),
  K(34.07, 'peace', 'wink', 'cheerful', 'vs', 'rambut atau garuk?'),
  K(36.77, 'peace', 'wink', 'cheerful', 'comment', 'tulis di komentar!'),
  K(37.55, 'wave', 'happy_arc', 'cheerful', 'rocket', 'dadah-dadah ceria'),
];

// kelas statis (tanpa gulir) — kompatibel dengan komposisi
export const STRIDE = 30;
export const worldX = (_t: number): number => 0;
export const pathLen = (_t: number): number => 0;

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const ease = (s: number) => s * s * (3 - 2 * s);
export const ramp = (t: number, a: number, b: number) => ease(clamp01((t - a) / (b - a)));

/** lambaian Boneng membeku kaku saat sadar salah orang (0 = tangan kaku) */
export const waveAmp = (t: number): number => ((t >= 5.76 && t < 8.69) || (t >= 20.23 && t < 26.98) ? 0 : 1);
/** pipi merah padam karena malu (0..1) */
export const blush = (t: number): number => {
  if (t < 6.0) return 0;
  if (t < 8.69) return ramp(t, 6.0, 7.0);
  if (t < 20.3) return 0;
  if (t < 33) return ramp(t, 20.3, 21.5) * (1 - ramp(t, 31, 32.5));
  return 0;
};
/** teman yang melambai & lalu lewat: x(px), terlihat?, langkah, mode */
export const friendA = (t: number) => {
  const vis = ramp(t, 8.4, 8.9) * (1 - ramp(t, 29.5, 30.3));
  let x = 96;
  if (t >= 21.0) x = 96 + (480 - 96) * ramp(t, 21.0, 24.3);
  const walking = t >= 21.0 && t < 24.3;
  return {x, vis, walking, waving: t < 21.0 || t >= 24.6};
};
export const friendB = (t: number) => ({vis: ramp(t, 8.6, 9.2) * (1 - ramp(t, 29.5, 30.3)), greet: t >= 24.3});

// ---- Sound effect lucu (4 jenis dari panduan: pop_cute, whoosh_trans, boing_fun, sparkle_chime)
export type Sfx = {t: number; file: 'pop_cute' | 'whoosh_trans' | 'boing_fun' | 'sparkle_chime'; vol: number; rate?: number};
export const sfx: Sfx[] = [
  {t: 0.08, file: 'pop_cute', vol: 0.45, rate: 1.3},
  {t: 0.9, file: 'sparkle_chime', vol: 0.3, rate: 1.6},
  {t: 2.2, file: 'pop_cute', vol: 0.3, rate: 1.5},
  {t: 3.3, file: 'whoosh_trans', vol: 0.3, rate: 1.1},
  {t: 3.99, file: 'sparkle_chime', vol: 0.4, rate: 1.3},
  {t: 5.0, file: 'pop_cute', vol: 0.3, rate: 1.7},
  {t: 5.66, file: 'whoosh_trans', vol: 0.4},
  {t: 5.78, file: 'boing_fun', vol: 0.6, rate: 0.7},
  {t: 6.1, file: 'pop_cute', vol: 0.3, rate: 0.7},
  {t: 7.0, file: 'whoosh_trans', vol: 0.3, rate: 0.9},
  {t: 7.1, file: 'pop_cute', vol: 0.4, rate: 0.6},
  {t: 8.6, file: 'whoosh_trans', vol: 0.35},
  {t: 8.71, file: 'pop_cute', vol: 0.45, rate: 1.2},
  {t: 9.58, file: 'whoosh_trans', vol: 0.3, rate: 1.2},
  {t: 9.68, file: 'sparkle_chime', vol: 0.35, rate: 1.2},
  {t: 11.2, file: 'whoosh_trans', vol: 0.3},
  {t: 11.31, file: 'boing_fun', vol: 0.4, rate: 1.3},
  {t: 12.6, file: 'pop_cute', vol: 0.3, rate: 1.5},
  {t: 14.4, file: 'whoosh_trans', vol: 0.4},
  {t: 14.56, file: 'boing_fun', vol: 0.5, rate: 1.5},
  {t: 15.4, file: 'sparkle_chime', vol: 0.4, rate: 1.8},
  {t: 16.1, file: 'pop_cute', vol: 0.35, rate: 1.8},
  {t: 16.82, file: 'whoosh_trans', vol: 0.35, rate: 1.2},
  {t: 16.92, file: 'boing_fun', vol: 0.5, rate: 1.7},
  {t: 17.9, file: 'sparkle_chime', vol: 0.4, rate: 1.5},
  {t: 18.7, file: 'pop_cute', vol: 0.35, rate: 1.9},
  {t: 20.1, file: 'whoosh_trans', vol: 0.4, rate: 0.9},
  {t: 20.25, file: 'boing_fun', vol: 0.6, rate: 0.6},
  {t: 21.0, file: 'pop_cute', vol: 0.3, rate: 0.7},
  {t: 21.9, file: 'pop_cute', vol: 0.3, rate: 0.6},
  {t: 22.8, file: 'pop_cute', vol: 0.3, rate: 0.55},
  {t: 23.65, file: 'whoosh_trans', vol: 0.35, rate: 0.9},
  {t: 23.77, file: 'pop_cute', vol: 0.5, rate: 0.8},
  {t: 24.7, file: 'sparkle_chime', vol: 0.3, rate: 1.2},
  {t: 25.5, file: 'boing_fun', vol: 0.35, rate: 0.7},
  {t: 26.9, file: 'whoosh_trans', vol: 0.45, rate: 1.3},
  {t: 27.0, file: 'sparkle_chime', vol: 0.5},
  {t: 28.5, file: 'sparkle_chime', vol: 0.35, rate: 1.6},
  {t: 29.5, file: 'pop_cute', vol: 0.3, rate: 1.5},
  {t: 30.88, file: 'whoosh_trans', vol: 0.35, rate: 1.4},
  {t: 30.98, file: 'sparkle_chime', vol: 0.55, rate: 1.5},
  {t: 31.6, file: 'boing_fun', vol: 0.35, rate: 1.6},
  {t: 32.47, file: 'whoosh_trans', vol: 0.4},
  {t: 32.57, file: 'pop_cute', vol: 0.45, rate: 1.3},
  {t: 33.6, file: 'boing_fun', vol: 0.35, rate: 1.1},
  {t: 33.99, file: 'whoosh_trans', vol: 0.3, rate: 1.1},
  {t: 34.09, file: 'sparkle_chime', vol: 0.5, rate: 1.2},
  {t: 35.3, file: 'pop_cute', vol: 0.35, rate: 1.4},
  {t: 36.69, file: 'whoosh_trans', vol: 0.35},
  {t: 36.79, file: 'sparkle_chime', vol: 0.55, rate: 1.5},
  {t: 37.2, file: 'pop_cute', vol: 0.35, rate: 1.6},
  {t: 37.47, file: 'whoosh_trans', vol: 0.3, rate: 1.1},
  {t: 37.56, file: 'boing_fun', vol: 0.45, rate: 1.3},
];
