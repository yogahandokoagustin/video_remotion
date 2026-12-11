import type {Caption} from '@remotion/captions';
import captionsJson from './captions.json';

// ---- Komposisi (9:16, layout mengikuti panduan: caption bottom 135px / 38px, prop top 255px)
export const FPS = 30;
export const WIDTH = 720;
export const HEIGHT = 1280;
export const AUDIO_SECONDS = 38.472; // diukur dari narasi.mp3 (ffprobe) — JANGAN diubah tanpa ukur ulang
export const TOTAL_FRAMES = Math.round(AUDIO_SECONDS * FPS); // 1154

export const CAPTION_BOTTOM = 135;
export const CAPTION_FONT = 38;
export const PROP_TOP = 255;

export const captions = captionsJson as Caption[];

// ---- Keyframe ekspresi (bertahan sampai keyframe berikutnya). Frame pertama == frame terakhir => loop mulus.
export type Arms = 'idle' | 'wave' | 'peace' | 'point' | 'cheerful' | 'thinking';
export type Eyes = 'open' | 'half' | 'closed' | 'happy_arc' | 'surprised' | 'wink';
export type Brows = 'neutral' | 'raised' | 'cheerful';
export type Gait = 'normal' | 'robot' | 'peace';
export type PropKind = 'trophy' | 'door' | 'clock' | 'phone' | 'steps' | 'timer' | 'pillow' | 'zzz' | 'glow' | 'shh';

export type Key = {t: number; arms: Arms; eyes: Eyes; brows: Brows; gait: Gait; prop: PropKind; badge: string};
const K = (t: number, arms: Arms, eyes: Eyes, brows: Brows, prop: PropKind, badge: string): Key => ({t, arms, eyes, brows, gait: 'normal', prop, badge});
export const keys: Key[] = [
  // HOOK (0–7s) — duduk di kasur, piala Oscar
  K(0.0, 'cheerful', 'happy_arc', 'cheerful', 'trophy', 'akting oscar'),
  K(2.93, 'point', 'open', 'raised', 'trophy', 'akting oscar'),
  K(4.05, 'point', 'surprised', 'raised', 'door', 'ibu buka pintu'),
  K(5.25, 'thinking', 'half', 'neutral', 'clock', 'tengah malam'),
  // KONFLIK 1: main HP diam-diam (7.3–15s)
  K(7.3, 'thinking', 'happy_arc', 'cheerful', 'phone', 'main hp diam-diam'),
  K(10.81, 'wave', 'surprised', 'raised', 'steps', 'langkah kaki!'),
  K(14.95, 'point', 'surprised', 'raised', 'door', 'klek!'),
  // KONFLIK 2: akting tidur kilat (16.9–29s)
  K(16.93, 'idle', 'surprised', 'raised', 'timer', 'nol koma dua detik'),
  K(18.91, 'idle', 'closed', 'neutral', 'pillow', 'pura-pura tidur'),
  K(25.38, 'idle', 'closed', 'neutral', 'zzz', 'napas teratur'),
  // TWIST: layar HP bocor dari bantal (29.5–36.5s)
  K(29.54, 'idle', 'wink', 'raised', 'glow', 'ketahuan!'),
  K(31.5, 'idle', 'half', 'raised', 'glow', 'ketahuan!'),
  K(34.08, 'idle', 'surprised', 'raised', 'glow', 'ketahuan!'),
  // LOOP: bangun duduk, "sst...", lalu kembali persis ke frame pertama
  K(36.6, 'point', 'wink', 'cheerful', 'shh', 'sst...'),
  K(38.0, 'cheerful', 'happy_arc', 'cheerful', 'trophy', 'akting oscar'),
];

// kamar statis (tanpa gulir) — kompatibel dengan komposisi
export const STRIDE = 30;
export const worldX = (_t: number): number => 0;
export const pathLen = (_t: number): number => 0;

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const ease = (s: number) => s * s * (3 - 2 * s);
const ramp = (t: number, a: number, b: number) => ease(clamp01((t - a) / (b - a)));

/** 0 = duduk, 1 = berbaring (badan tenggelam di balik selimut, hanya kepala terlihat) */
export const lieAt = (t: number): number => (t < 36.6 ? ramp(t, 18.91, 19.15) : 1 - ramp(t, 36.6, 36.85));
export const LIE_SHIFT = 120; // px layar
/** pintu kamar: 0 tertutup, 1 terbuka */
export const doorAt = (t: number): number => (t < 36.6 ? ramp(t, 14.95, 15.8) : 1 - ramp(t, 36.6, 37.4));
export const ibuSlide = (t: number): number => ramp(t, 36.0, 36.6); // Ibu melangkah pergi
/** sorot lampu panggung emas (hook) — aktif di awal & akhir agar loop mulus */
export const spotAt = (t: number): number => (t < 5.25 ? 1 : t < 6.0 ? 1 - ramp(t, 5.25, 6.0) : t < 37.9 ? 0 : ramp(t, 37.9, 38.2));
/** cahaya HP bocor dari bawah bantal */
export const glowAt = (t: number): number => (t < 29.54 ? 0 : t < 36.2 ? ramp(t, 29.54, 29.8) : 1 - ramp(t, 36.2, 36.6));
/** HP di tangan: tampil 7.3–18.91, lalu meluncur ke bawah bantal */
export const phoneVisible = (t: number): boolean => t >= 7.3 && t < 19.12;
export const phoneSlide = (t: number): number => ramp(t, 18.91, 19.1);

// ---- Sound effect lucu (4 jenis dari panduan: pop_cute, whoosh_trans, boing_fun, sparkle_chime)
export type Sfx = {t: number; file: 'pop_cute' | 'whoosh_trans' | 'boing_fun' | 'sparkle_chime'; vol: number; rate?: number};
export const sfx: Sfx[] = [
  {t: 0.3, file: 'sparkle_chime', vol: 0.45, rate: 1.1},
  {t: 2.85, file: 'whoosh_trans', vol: 0.35},
  {t: 2.95, file: 'pop_cute', vol: 0.45},
  {t: 3.95, file: 'whoosh_trans', vol: 0.4},
  {t: 4.08, file: 'boing_fun', vol: 0.5, rate: 1.2},
  {t: 5.15, file: 'whoosh_trans', vol: 0.35},
  {t: 5.27, file: 'pop_cute', vol: 0.4, rate: 0.7},
  {t: 7.2, file: 'whoosh_trans', vol: 0.35},
  {t: 7.32, file: 'sparkle_chime', vol: 0.4, rate: 1.25},
  {t: 9.0, file: 'pop_cute', vol: 0.35, rate: 1.3},
  {t: 10.7, file: 'whoosh_trans', vol: 0.4},
  {t: 10.83, file: 'boing_fun', vol: 0.5, rate: 1.3},
  {t: 12.0, file: 'pop_cute', vol: 0.35, rate: 0.8},
  {t: 13.2, file: 'pop_cute', vol: 0.35, rate: 0.7},
  {t: 14.85, file: 'whoosh_trans', vol: 0.4},
  {t: 14.97, file: 'boing_fun', vol: 0.55, rate: 1.5},
  {t: 16.83, file: 'whoosh_trans', vol: 0.4},
  {t: 16.95, file: 'pop_cute', vol: 0.45, rate: 1.4},
  {t: 18.8, file: 'whoosh_trans', vol: 0.55, rate: 1.5},
  {t: 18.95, file: 'boing_fun', vol: 0.45, rate: 0.8},
  {t: 25.28, file: 'whoosh_trans', vol: 0.3},
  {t: 25.4, file: 'pop_cute', vol: 0.4, rate: 0.7},
  {t: 27.0, file: 'pop_cute', vol: 0.3, rate: 0.6},
  {t: 29.44, file: 'whoosh_trans', vol: 0.4},
  {t: 29.56, file: 'sparkle_chime', vol: 0.55, rate: 1.3},
  {t: 31.5, file: 'pop_cute', vol: 0.4, rate: 0.8},
  {t: 32.2, file: 'sparkle_chime', vol: 0.4, rate: 1.5},
  {t: 34.08, file: 'boing_fun', vol: 0.55, rate: 0.75},
  {t: 36.5, file: 'whoosh_trans', vol: 0.4},
  {t: 36.62, file: 'pop_cute', vol: 0.45, rate: 1.2},
  {t: 37.95, file: 'whoosh_trans', vol: 0.3},
  {t: 38.02, file: 'sparkle_chime', vol: 0.4},
];
