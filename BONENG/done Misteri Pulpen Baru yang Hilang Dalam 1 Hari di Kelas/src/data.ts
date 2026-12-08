import type {Caption} from '@remotion/captions';
import captionsJson from './captions.json';

// ---- Komposisi (9:16, layout mengikuti panduan: caption bottom 135px / 38px, prop top 255px)
export const FPS = 30;
export const WIDTH = 720;
export const HEIGHT = 1280;
export const AUDIO_SECONDS = 36.192; // diukur dari narasi.mp3 (ffprobe) — JANGAN diubah tanpa ukur ulang
export const TOTAL_FRAMES = Math.round(AUDIO_SECONDS * FPS); // 1086

export const CAPTION_BOTTOM = 135;
export const CAPTION_FONT = 38;
export const PROP_TOP = 255;

export const captions = captionsJson as Caption[];

// ---- Keyframe ekspresi (bertahan sampai keyframe berikutnya). Frame pertama == frame terakhir => loop mulus.
export type Arms = 'idle' | 'wave' | 'peace' | 'point' | 'cheerful' | 'thinking';
export type Eyes = 'open' | 'half' | 'closed' | 'happy_arc' | 'surprised' | 'wink';
export type Brows = 'neutral' | 'raised' | 'cheerful';
export type Gait = 'normal' | 'robot' | 'peace';
export type PropKind = 'pens' | 'gel' | 'borrow' | 'bell' | 'vanish' | 'oldpen' | 'portal' | 'cta';

export type Key = {t: number; arms: Arms; eyes: Eyes; brows: Brows; gait: Gait; prop: PropKind; badge: string};
const K = (t: number, arms: Arms, eyes: Eyes, brows: Brows, prop: PropKind, badge: string): Key => ({t, arms, eyes, brows, gait: 'normal', prop, badge});
export const keys: Key[] = [
  // HOOK (0–8s): pulpen murah awet vs pulpen mahal hilang
  K(0.0, 'cheerful', 'happy_arc', 'cheerful', 'pens', 'pulpen baru'),
  K(1.37, 'point', 'open', 'raised', 'pens', 'awet setahun?'),
  K(4.23, 'thinking', 'surprised', 'raised', 'pens', 'yang mahal?'),
  K(5.82, 'wave', 'surprised', 'raised', 'vanish', 'hilang 1 hari!'),
  // KONFLIK 1: pulpen gel baru (8–13s)
  K(8.06, 'cheerful', 'happy_arc', 'cheerful', 'gel', 'pulpen gel baru'),
  K(8.94, 'point', 'happy_arc', 'cheerful', 'gel', 'nulis super halus'),
  K(12.41, 'cheerful', 'wink', 'cheerful', 'gel', 'nulis super halus'),
  // KONFLIK 2: dipinjam, bel pulang, raib (13.7–21s)
  K(13.74, 'thinking', 'half', 'neutral', 'borrow', 'dipinjam sebentar'),
  K(14.73, 'point', 'open', 'raised', 'borrow', 'bangku belakang'),
  K(17.11, 'wave', 'surprised', 'raised', 'bell', 'bel pulang!'),
  K(18.13, 'wave', 'surprised', 'raised', 'vanish', 'raib tanpa jejak'),
  // TWIST: pulpen bekas setia (21–28s) + sihir pindah dimensi
  K(21.08, 'thinking', 'surprised', 'raised', 'oldpen', 'anehnya...'),
  K(22.06, 'thinking', 'open', 'neutral', 'oldpen', 'pulpen bekas'),
  K(25.07, 'thinking', 'half', 'neutral', 'oldpen', 'setia banget'),
  K(28.41, 'wave', 'surprised', 'raised', 'portal', 'pindah dimensi'),
  // CTA + LOOP
  K(31.93, 'point', 'open', 'raised', 'cta', 'pulpenmu hilang?'),
  K(34.51, 'point', 'wink', 'cheerful', 'cta', 'tulis inisialnya!'),
  K(35.9, 'cheerful', 'happy_arc', 'cheerful', 'pens', 'pulpen baru'),
];

// kelas statis (tanpa gulir) — kompatibel dengan komposisi
export const STRIDE = 30;
export const worldX = (_t: number): number => 0;
export const pathLen = (_t: number): number => 0;

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const ease = (s: number) => s * s * (3 - 2 * s);
export const ramp = (t: number, a: number, b: number) => ease(clamp01((t - a) / (b - a)));

/** pulpen gel baru di meja Boneng: tampil 8.06–14.9 */
export const newPenOnDesk = (t: number) => t >= 8.06 && t < 14.9;
/** lengan teman di bangku belakang mengulur ke meja lalu menarik pulpen (14.73–15.6) */
export const armReach = (t: number): number => (t < 14.73 ? 0 : t < 15.2 ? ramp(t, 14.73, 15.2) : t < 15.9 ? 1 - ramp(t, 15.2, 15.9) : 0);
/** pulpen di tangan teman: 15.2–18.13 lalu lenyap (poof) */
export const penWithFriend = (t: number) => t >= 15.2 && t < 18.13;
/** pulpen bekas berdiri gagah di meja dengan sorot lampu pahlawan (22.06–28.41) */
export const oldPenOnDesk = (t: number) => t >= 21.9 && t < 28.41;
export const heroSpot = (t: number): number => (t < 21.9 ? 0 : t < 28.41 ? ramp(t, 21.9, 22.3) : 1 - ramp(t, 28.41, 28.8));
/** semburat sore setelah bel pulang */
export const sunsetTint = (t: number): number => (t < 17.11 ? 0 : t < 18.0 ? ramp(t, 17.11, 18.0) * 0.22 : t < 21.1 ? 0.22 : 0.22 * (1 - ramp(t, 21.1, 22.0)));
export const bellShake = (t: number): number => (t >= 17.11 && t < 18.3 ? 1 : 0);

// ---- Sound effect lucu (4 jenis dari panduan: pop_cute, whoosh_trans, boing_fun, sparkle_chime)
export type Sfx = {t: number; file: 'pop_cute' | 'whoosh_trans' | 'boing_fun' | 'sparkle_chime'; vol: number; rate?: number};
export const sfx: Sfx[] = [
  {t: 0.1, file: 'sparkle_chime', vol: 0.45, rate: 1.2},
  {t: 1.27, file: 'whoosh_trans', vol: 0.35},
  {t: 1.38, file: 'pop_cute', vol: 0.45},
  {t: 2.6, file: 'pop_cute', vol: 0.3, rate: 1.3},
  {t: 4.14, file: 'whoosh_trans', vol: 0.4},
  {t: 4.25, file: 'boing_fun', vol: 0.45, rate: 1.1},
  {t: 5.72, file: 'whoosh_trans', vol: 0.45},
  {t: 5.85, file: 'boing_fun', vol: 0.55, rate: 1.4},
  {t: 7.0, file: 'pop_cute', vol: 0.4, rate: 0.7},
  {t: 7.96, file: 'whoosh_trans', vol: 0.35},
  {t: 8.08, file: 'sparkle_chime', vol: 0.5},
  {t: 8.95, file: 'pop_cute', vol: 0.4, rate: 1.2},
  {t: 10.6, file: 'sparkle_chime', vol: 0.3, rate: 1.4},
  {t: 12.42, file: 'sparkle_chime', vol: 0.45, rate: 1.3},
  {t: 13.64, file: 'whoosh_trans', vol: 0.35},
  {t: 13.76, file: 'pop_cute', vol: 0.4, rate: 0.8},
  {t: 14.74, file: 'boing_fun', vol: 0.45, rate: 1.3},
  {t: 15.2, file: 'pop_cute', vol: 0.5, rate: 1.5},
  {t: 17.02, file: 'whoosh_trans', vol: 0.4},
  {t: 17.12, file: 'boing_fun', vol: 0.6, rate: 1.6},
  {t: 17.35, file: 'sparkle_chime', vol: 0.3, rate: 2.0},
  {t: 18.04, file: 'whoosh_trans', vol: 0.5},
  {t: 18.14, file: 'boing_fun', vol: 0.5, rate: 0.8},
  {t: 21.0, file: 'whoosh_trans', vol: 0.35},
  {t: 21.09, file: 'pop_cute', vol: 0.45, rate: 1.4},
  {t: 22.06, file: 'sparkle_chime', vol: 0.4, rate: 0.9},
  {t: 25.07, file: 'pop_cute', vol: 0.35, rate: 0.7},
  {t: 27.0, file: 'sparkle_chime', vol: 0.35, rate: 1.1},
  {t: 28.3, file: 'whoosh_trans', vol: 0.55, rate: 0.8},
  {t: 28.43, file: 'boing_fun', vol: 0.55, rate: 1.2},
  {t: 29.6, file: 'whoosh_trans', vol: 0.4, rate: 1.4},
  {t: 31.83, file: 'whoosh_trans', vol: 0.35},
  {t: 31.95, file: 'pop_cute', vol: 0.45},
  {t: 34.5, file: 'sparkle_chime', vol: 0.45, rate: 1.3},
  {t: 35.9, file: 'whoosh_trans', vol: 0.3},
  {t: 35.95, file: 'pop_cute', vol: 0.4, rate: 1.1},
];
