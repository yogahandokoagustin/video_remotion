import type {Caption} from '@remotion/captions';
import captionsJson from './captions.json';

// ---- Komposisi (9:16, layout mengikuti panduan: caption bottom 135px / 38px, prop top 255px)
export const FPS = 30;
export const WIDTH = 720;
export const HEIGHT = 1280;
export const AUDIO_SECONDS = 36.744; // diukur dari narasi.mp3 (ffprobe) — JANGAN diubah tanpa ukur ulang
export const TOTAL_FRAMES = Math.round(AUDIO_SECONDS * FPS); // 1102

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
  | 'exam' | 'exit' | 'basket' | 'shelf' | 'cashier' | 'robot' | 'pocket' | 'busy' | 'guilt' | 'empty' | 'uturn' | 'candy';

export type Key = {
  t: number; // detik
  arms: Arms; // dipakai saat berdiri; saat berjalan lengan otomatis memakai arms_walk_* (siku selalu ditekuk)
  eyes: Eyes;
  brows: Brows;
  gait: Gait;
  prop: PropKind;
  badge: string;
};

const K = (t: number, arms: Arms, eyes: Eyes, brows: Brows, gait: Gait, prop: PropKind, badge: string): Key => ({t, arms, eyes, brows, gait, prop, badge});
export const keys: Key[] = [
  // HOOK (0–6.5s) — berdiri, peace
  K(0.0, 'peace', 'open', 'raised', 'normal', 'exam', 'ujian mental'),
  K(2.01, 'peace', 'half', 'neutral', 'normal', 'exam', 'ujian mental'),
  K(3.8, 'point', 'surprised', 'raised', 'normal', 'exit', 'keluar toko'),
  K(5.42, 'thinking', 'half', 'neutral', 'normal', 'exit', 'keluar toko'),
  // KONFLIK 1 (6.7–12.4s)
  K(6.78, 'thinking', 'open', 'neutral', 'normal', 'basket', 'niat awal'),
  K(10.07, 'wave', 'surprised', 'raised', 'normal', 'shelf', 'barang kosong'),
  K(11.71, 'idle', 'half', 'neutral', 'normal', 'shelf', 'barang kosong'),
  // KONFLIK 2: jalan ke pintu melewati kasir (12.96–22.95s)
  K(12.96, 'idle', 'open', 'neutral', 'normal', 'cashier', 'ada kasir!'),
  K(17.02, 'idle', 'surprised', 'raised', 'robot', 'robot', 'mode robot'),
  K(19.63, 'idle', 'half', 'neutral', 'robot', 'pocket', 'tangan di saku'),
  K(20.95, 'idle', 'half', 'neutral', 'robot', 'busy', 'pura-pura sibuk'),
  // KONFLIK 3: canggung di pintu (23.7–29s)
  K(23.72, 'thinking', 'half', 'neutral', 'normal', 'guilt', 'canggung banget'),
  K(25.22, 'wave', 'surprised', 'raised', 'normal', 'empty', 'kantong kosong'),
  // TWIST (29.2–35s)
  K(29.26, 'idle', 'surprised', 'raised', 'normal', 'uturn', 'putar balik!'),
  K(31.45, 'cheerful', 'happy_arc', 'cheerful', 'normal', 'candy', 'beli permen'),
  K(33.01, 'cheerful', 'happy_arc', 'cheerful', 'normal', 'candy', 'pulang tenang'),
  // LOOP: sama persis dengan frame pertama
  K(35.02, 'peace', 'open', 'raised', 'normal', 'exam', 'ujian mental'),
  K(35.95, 'peace', 'wink', 'raised', 'normal', 'exam', 'ujian mental'),
  K(36.4, 'peace', 'open', 'raised', 'normal', 'exam', 'ujian mental'),
];

// ---- Dunia toko: posisi gulir latar & jarak langkah (kaki menapak sinkron dengan latar, tanpa meluncur)
export const WORLD_D = 700; // jarak dari aisle kasir ke pintu keluar (px dunia)
export const STRIDE = 26; // px dunia per fase langkah (4 fase = 1 siklus 2 langkah)
const ease = (s: number) => s * s * (3 - 2 * s);
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const worldX = (t: number): number => {
  if (t < 12.96) return 0;
  if (t < 22.95) return WORLD_D * ease(clamp01((t - 12.96) / (22.95 - 12.96)));
  if (t < 29.26) return WORLD_D;
  if (t < 33.0) {
    const s = clamp01((t - 29.26) / (33.0 - 29.26));
    return WORLD_D * (1 - (0.7 * s + 0.3 * ease(s)));
  }
  return 0;
};
/** panjang lintasan kumulatif (maju lalu mundur) — penggerak siklus langkah */
export const pathLen = (t: number): number => {
  if (t < 29.26) return worldX(t);
  return WORLD_D + (WORLD_D - worldX(t));
};

// ---- Sound effect lucu (4 jenis dari panduan: pop_cute, whoosh_trans, boing_fun, sparkle_chime)
export type Sfx = {t: number; file: 'pop_cute' | 'whoosh_trans' | 'boing_fun' | 'sparkle_chime'; vol: number; rate?: number};
export const sfx: Sfx[] = [
  {t: 0.1, file: 'pop_cute', vol: 0.5},
  {t: 2.01, file: 'pop_cute', vol: 0.4, rate: 0.8},
  {t: 3.68, file: 'whoosh_trans', vol: 0.4},
  {t: 3.84, file: 'boing_fun', vol: 0.5, rate: 1.1},
  {t: 5.42, file: 'pop_cute', vol: 0.4, rate: 0.75},
  {t: 6.64, file: 'whoosh_trans', vol: 0.35},
  {t: 6.8, file: 'pop_cute', vol: 0.45},
  {t: 9.94, file: 'whoosh_trans', vol: 0.4},
  {t: 10.1, file: 'boing_fun', vol: 0.5, rate: 1.25},
  {t: 11.71, file: 'pop_cute', vol: 0.4, rate: 0.7},
  {t: 12.84, file: 'whoosh_trans', vol: 0.35},
  {t: 12.98, file: 'sparkle_chime', vol: 0.4},
  {t: 16.9, file: 'whoosh_trans', vol: 0.4},
  {t: 17.04, file: 'boing_fun', vol: 0.55, rate: 0.75},
  {t: 19.52, file: 'whoosh_trans', vol: 0.35},
  {t: 19.66, file: 'pop_cute', vol: 0.45, rate: 1.3},
  {t: 20.84, file: 'whoosh_trans', vol: 0.35},
  {t: 20.98, file: 'pop_cute', vol: 0.4, rate: 0.9},
  {t: 23.6, file: 'whoosh_trans', vol: 0.35},
  {t: 23.74, file: 'boing_fun', vol: 0.45, rate: 0.7},
  {t: 25.1, file: 'whoosh_trans', vol: 0.4},
  {t: 25.24, file: 'boing_fun', vol: 0.55, rate: 1.3},
  {t: 29.14, file: 'whoosh_trans', vol: 0.45},
  {t: 29.28, file: 'boing_fun', vol: 0.55, rate: 1.4},
  {t: 31.4, file: 'whoosh_trans', vol: 0.35},
  {t: 31.47, file: 'sparkle_chime', vol: 0.45},
  {t: 33.01, file: 'sparkle_chime', vol: 0.4, rate: 1.2},
  {t: 34.9, file: 'whoosh_trans', vol: 0.3},
  {t: 35.04, file: 'pop_cute', vol: 0.45},
  {t: 35.95, file: 'sparkle_chime', vol: 0.4, rate: 1.3},
];
