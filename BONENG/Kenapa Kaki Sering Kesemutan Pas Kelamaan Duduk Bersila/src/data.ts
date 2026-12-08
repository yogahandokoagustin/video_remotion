import type {Caption} from '@remotion/captions';
import captionsJson from './captions.json';

// ---- Komposisi (9:16, layout mengikuti panduan: caption bottom 135px / 38px, prop top 255px)
export const FPS = 30;
export const WIDTH = 720;
export const HEIGHT = 1280;
export const AUDIO_SECONDS = 37.488; // diukur dari narasi.mp3 (ffprobe) — JANGAN diubah tanpa ukur ulang
export const TOTAL_FRAMES = Math.round(AUDIO_SECONDS * FPS); // 1125

export const CAPTION_BOTTOM = 135;
export const CAPTION_FONT = 38;
export const PROP_TOP = 255;

export const captions = captionsJson as Caption[];

// ---- Keyframe ekspresi (bertahan sampai keyframe berikutnya). Frame pertama == frame terakhir => loop mulus.
export type Arms = 'idle' | 'wave' | 'peace' | 'point' | 'cheerful' | 'thinking';
export type Eyes = 'open' | 'half' | 'closed' | 'happy_arc' | 'surprised' | 'wink';
export type Brows = 'neutral' | 'raised' | 'cheerful';
export type Gait = 'normal' | 'robot' | 'peace';
export type PropKind = 'legs' | 'cards' | 'plug' | 'ants' | 'nerve' | 'free' | 'halo' | 'freeze' | 'vs';

export type Key = {t: number; arms: Arms; eyes: Eyes; brows: Brows; gait: Gait; prop: PropKind; badge: string};
const K = (t: number, arms: Arms, eyes: Eyes, brows: Brows, prop: PropKind, badge: string): Key => ({t, arms, eyes, brows, gait: 'normal', prop, badge});
export const keys: Key[] = [
  // HOOK (0–5.4s): duduk bersila, lalu berdiri -> kaki disetrum semut
  K(0.0, 'idle', 'open', 'neutral', 'legs', 'duduk sepuluh menit'),
  K(2.05, 'wave', 'surprised', 'raised', 'legs', 'disetrum semut!'),
  K(4.0, 'cheerful', 'closed', 'raised', 'legs', 'ribuan semut kecil'),
  // KONFLIK 1: asyik main tebak gambar, lalu berdiri -> korslet (5.9–12.5s)
  K(5.93, 'cheerful', 'happy_arc', 'cheerful', 'cards', 'main tebak gambar'),
  K(7.2, 'point', 'open', 'cheerful', 'cards', 'asyik banget!'),
  K(8.29, 'wave', 'surprised', 'raised', 'plug', 'Boneng berdiri'),
  K(9.63, 'wave', 'closed', 'raised', 'plug', 'kaki korslet!'),
  // KONFLIK 2: saraf terjepit (13.2–20s)
  K(13.2, 'point', 'open', 'neutral', 'ants', 'nggak ada semut'),
  K(15.87, 'point', 'open', 'raised', 'nerve', 'saraf terjepit'),
  // KONFLIK 3: sinyal halo-halo ke otak (20.3–29s)
  K(20.36, 'cheerful', 'happy_arc', 'cheerful', 'free', 'kaki diluruskan'),
  K(25.98, 'cheerful', 'surprised', 'raised', 'halo', 'halo-halo!'),
  K(27.5, 'wave', 'closed', 'raised', 'halo', 'geli nyetrum'),
  // TWIST: membeku seperti patung (29.3–32s)
  K(29.36, 'idle', 'closed', 'cheerful', 'freeze', 'diam membeku'),
  // CTA + LOOP
  K(32.6, 'point', 'wink', 'cheerful', 'vs', 'kesemutan vs kepentok'),
  K(36.49, 'peace', 'wink', 'cheerful', 'vs', 'pilih di komentar!'),
  K(37.0, 'idle', 'open', 'neutral', 'legs', 'duduk sepuluh menit'),
];

// kelas statis (tanpa gulir) — kompatibel dengan komposisi
export const STRIDE = 30;
export const worldX = (_t: number): number => 0;
export const pathLen = (_t: number): number => 0;

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const ease = (s: number) => s * s * (3 - 2 * s);
export const ramp = (t: number, a: number, b: number) => ease(clamp01((t - a) / (b - a)));

/** 1 = duduk bersila (badan turun di balik meja), 0 = berdiri */
export const seat = (t: number): number => {
  if (t < 2.05) return 1;
  if (t < 2.5) return 1 - ramp(t, 2.05, 2.5);
  if (t < 5.5) return 0;
  if (t < 5.93) return ramp(t, 5.5, 5.93);
  if (t < 8.29) return 1;
  if (t < 8.8) return 1 - ramp(t, 8.29, 8.8);
  if (t < 36.6) return 0;
  return ramp(t, 36.6, 37.0);
};
/** getaran kesemutan: 1 = kuat, ~0.45 = denyut lemah, 0 = diam */
export const buzz = (t: number): number => {
  if (t >= 2.5 && t < 5.4) return 1;
  if (t >= 9.0 && t < 12.5) return 1;
  if (t >= 20.4 && t < 25.75) return 0.45 + 0.25 * Math.sin(t * 3);
  if (t >= 26.0 && t < 28.9) return 0.9;
  return 0;
};
/** hitung mundur 10 detik saat membeku (29.36–32.07) */
export const freezeCount = (t: number): number => Math.max(0, Math.ceil(10 - ((t - 29.36) / (32.07 - 29.36)) * 10));

// ---- Sound effect lucu (4 jenis dari panduan: pop_cute, whoosh_trans, boing_fun, sparkle_chime)
export type Sfx = {t: number; file: 'pop_cute' | 'whoosh_trans' | 'boing_fun' | 'sparkle_chime'; vol: number; rate?: number};
export const sfx: Sfx[] = [
  {t: 0.08, file: 'pop_cute', vol: 0.4, rate: 1.2},
  {t: 1.9, file: 'whoosh_trans', vol: 0.35},
  {t: 2.07, file: 'boing_fun', vol: 0.55, rate: 1.3},
  {t: 2.6, file: 'sparkle_chime', vol: 0.3, rate: 2.0},
  {t: 3.0, file: 'pop_cute', vol: 0.3, rate: 1.8},
  {t: 3.5, file: 'sparkle_chime', vol: 0.3, rate: 1.9},
  {t: 3.95, file: 'whoosh_trans', vol: 0.3, rate: 1.2},
  {t: 4.02, file: 'boing_fun', vol: 0.45, rate: 0.8},
  {t: 4.5, file: 'pop_cute', vol: 0.3, rate: 1.7},
  {t: 5.0, file: 'sparkle_chime', vol: 0.3, rate: 2.0},
  {t: 5.55, file: 'whoosh_trans', vol: 0.35, rate: 0.9},
  {t: 5.95, file: 'sparkle_chime', vol: 0.45, rate: 1.1},
  {t: 6.6, file: 'pop_cute', vol: 0.3, rate: 1.2},
  {t: 7.15, file: 'whoosh_trans', vol: 0.3},
  {t: 7.22, file: 'pop_cute', vol: 0.45, rate: 1.4},
  {t: 8.15, file: 'whoosh_trans', vol: 0.4},
  {t: 8.31, file: 'boing_fun', vol: 0.55, rate: 1.2},
  {t: 9.1, file: 'sparkle_chime', vol: 0.3, rate: 2.0},
  {t: 9.55, file: 'whoosh_trans', vol: 0.3, rate: 1.2},
  {t: 9.65, file: 'boing_fun', vol: 0.5, rate: 1.5},
  {t: 10.2, file: 'pop_cute', vol: 0.3, rate: 1.8},
  {t: 10.9, file: 'sparkle_chime', vol: 0.3, rate: 1.9},
  {t: 11.6, file: 'pop_cute', vol: 0.3, rate: 1.6},
  {t: 12.1, file: 'sparkle_chime', vol: 0.3, rate: 2.0},
  {t: 13.1, file: 'whoosh_trans', vol: 0.4},
  {t: 13.22, file: 'pop_cute', vol: 0.45, rate: 0.8},
  {t: 14.3, file: 'boing_fun', vol: 0.35, rate: 1.5},
  {t: 15.78, file: 'whoosh_trans', vol: 0.35},
  {t: 15.9, file: 'sparkle_chime', vol: 0.45, rate: 0.9},
  {t: 17.2, file: 'pop_cute', vol: 0.3, rate: 0.7},
  {t: 18.5, file: 'boing_fun', vol: 0.3, rate: 0.8},
  {t: 20.27, file: 'whoosh_trans', vol: 0.4},
  {t: 20.38, file: 'sparkle_chime', vol: 0.45, rate: 1.2},
  {t: 21.5, file: 'pop_cute', vol: 0.3, rate: 1.8},
  {t: 22.6, file: 'pop_cute', vol: 0.3, rate: 1.9},
  {t: 23.6, file: 'pop_cute', vol: 0.3, rate: 2.0},
  {t: 24.6, file: 'pop_cute', vol: 0.3, rate: 1.7},
  {t: 25.9, file: 'whoosh_trans', vol: 0.4, rate: 1.2},
  {t: 26.0, file: 'boing_fun', vol: 0.5, rate: 1.4},
  {t: 26.5, file: 'pop_cute', vol: 0.35, rate: 1.6},
  {t: 27.0, file: 'pop_cute', vol: 0.35, rate: 1.9},
  {t: 27.42, file: 'whoosh_trans', vol: 0.3, rate: 1.1},
  {t: 27.52, file: 'boing_fun', vol: 0.5},
  {t: 28.3, file: 'sparkle_chime', vol: 0.35, rate: 1.9},
  {t: 29.25, file: 'whoosh_trans', vol: 0.4, rate: 0.8},
  {t: 29.38, file: 'pop_cute', vol: 0.5, rate: 0.7},
  {t: 30.5, file: 'pop_cute', vol: 0.3},
  {t: 31.5, file: 'pop_cute', vol: 0.3, rate: 1.1},
  {t: 32.0, file: 'sparkle_chime', vol: 0.35, rate: 1.4},
  {t: 32.5, file: 'whoosh_trans', vol: 0.4},
  {t: 32.62, file: 'sparkle_chime', vol: 0.5, rate: 1.2},
  {t: 34.0, file: 'pop_cute', vol: 0.35, rate: 1.4},
  {t: 35.3, file: 'boing_fun', vol: 0.35, rate: 1.3},
  {t: 36.4, file: 'whoosh_trans', vol: 0.35},
  {t: 36.5, file: 'sparkle_chime', vol: 0.5, rate: 1.5},
  {t: 36.75, file: 'pop_cute', vol: 0.4, rate: 0.9},
  {t: 36.97, file: 'whoosh_trans', vol: 0.3, rate: 1.1},
  {t: 37.02, file: 'pop_cute', vol: 0.4, rate: 1.2},
];
