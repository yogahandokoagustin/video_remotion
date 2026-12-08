import type {Caption} from '@remotion/captions';
import captionsJson from './captions.json';

// ---- Komposisi (9:16, layout mengikuti panduan: caption bottom 135px / 38px, prop top 255px)
export const FPS = 30;
export const WIDTH = 720;
export const HEIGHT = 1280;
export const AUDIO_SECONDS = 35.69; // diukur dari narasi.mp3 (ffprobe) — JANGAN diubah tanpa ukur ulang
export const TOTAL_FRAMES = Math.round(AUDIO_SECONDS * FPS); // 1071

export const CAPTION_BOTTOM = 135;
export const CAPTION_FONT = 38;
export const PROP_TOP = 255;

export const captions = captionsJson as Caption[];

// ---- Keyframe ekspresi (bertahan sampai keyframe berikutnya). Frame pertama == frame terakhir => loop mulus.
export type Arms = 'idle' | 'wave' | 'peace' | 'point' | 'cheerful' | 'thinking';
export type Eyes = 'open' | 'half' | 'closed' | 'happy_arc' | 'surprised' | 'wink';
export type Brows = 'neutral' | 'raised' | 'cheerful';
export type PropKind =
  | 'phone1' | 'versus' | 'drain' | 'survival' | 'dim' | 'tiptoe' | 'home' | 'charger' | 'dead';

export type Key = {
  t: number; // detik
  arms: Arms;
  eyes: Eyes;
  brows: Brows;
  walking: boolean;
  prop: PropKind;
  badge: string;
};

export const keys: Key[] = [
  // HOOK (0–5s)
  {t: 0.0, arms: 'thinking', eyes: 'open', brows: 'raised', walking: false, prop: 'phone1', badge: 'misteri baterai'},
  {t: 1.33, arms: 'point', eyes: 'open', brows: 'neutral', walking: false, prop: 'versus', badge: '1% lawan 100%'},
  {t: 2.98, arms: 'point', eyes: 'surprised', brows: 'raised', walking: false, prop: 'versus', badge: '1% lawan 100%'},
  {t: 4.32, arms: 'point', eyes: 'half', brows: 'neutral', walking: false, prop: 'versus', badge: '1% lawan 100%'},
  // KONFLIK 1 (5.5–14s)
  {t: 5.58, arms: 'cheerful', eyes: 'open', brows: 'cheerful', walking: false, prop: 'drain', badge: 'turun kilat'},
  {t: 8.55, arms: 'cheerful', eyes: 'wink', brows: 'cheerful', walking: false, prop: 'drain', badge: 'turun kilat'},
  {t: 9.74, arms: 'wave', eyes: 'surprised', brows: 'raised', walking: false, prop: 'survival', badge: 'mode bertahan hidup'},
  {t: 13.02, arms: 'peace', eyes: 'happy_arc', brows: 'cheerful', walking: false, prop: 'survival', badge: 'mode bertahan hidup'},
  // KONFLIK 2 (14.4–22s)
  {t: 14.46, arms: 'wave', eyes: 'surprised', brows: 'raised', walking: false, prop: 'dim', badge: 'hemat ekstrem'},
  {t: 17.22, arms: 'wave', eyes: 'half', brows: 'neutral', walking: false, prop: 'dim', badge: 'hemat ekstrem'},
  {t: 18.43, arms: 'point', eyes: 'open', brows: 'neutral', walking: true, prop: 'tiptoe', badge: 'jalan pelan-pelan'},
  {t: 20.02, arms: 'point', eyes: 'half', brows: 'neutral', walking: true, prop: 'tiptoe', badge: 'jalan pelan-pelan'},
  {t: 21.5, arms: 'wave', eyes: 'closed', brows: 'raised', walking: true, prop: 'tiptoe', badge: 'jalan pelan-pelan'},
  // TWIST SETUP (22–31s)
  {t: 22.28, arms: 'thinking', eyes: 'surprised', brows: 'raised', walking: false, prop: 'home', badge: 'anehnya...'},
  {t: 23.24, arms: 'cheerful', eyes: 'happy_arc', brows: 'cheerful', walking: true, prop: 'home', badge: 'misi pulang!'},
  {t: 26.34, arms: 'peace', eyes: 'happy_arc', brows: 'cheerful', walking: true, prop: 'home', badge: 'gagah berani'},
  {t: 27.83, arms: 'wave', eyes: 'surprised', brows: 'raised', walking: false, prop: 'home', badge: 'eh...'},
  {t: 28.46, arms: 'point', eyes: 'open', brows: 'raised', walking: false, prop: 'charger', badge: 'tinggal satu senti'},
  // TWIST + LOOP (31.3–35.69s)
  {t: 31.35, arms: 'wave', eyes: 'surprised', brows: 'raised', walking: false, prop: 'dead', badge: 'plot twist!'},
  {t: 33.54, arms: 'thinking', eyes: 'open', brows: 'raised', walking: false, prop: 'phone1', badge: 'misteri baterai'},
  {t: 34.88, arms: 'thinking', eyes: 'wink', brows: 'raised', walking: false, prop: 'phone1', badge: 'misteri baterai'},
  {t: 35.3, arms: 'thinking', eyes: 'open', brows: 'raised', walking: false, prop: 'phone1', badge: 'misteri baterai'},
];

// ---- Sound effect lucu (4 jenis dari panduan: pop_cute, whoosh_trans, boing_fun, sparkle_chime)
export type Sfx = {t: number; file: 'pop_cute' | 'whoosh_trans' | 'boing_fun' | 'sparkle_chime'; vol: number; rate?: number};
export const sfx: Sfx[] = [
  {t: 0.1, file: 'pop_cute', vol: 0.5},
  {t: 1.22, file: 'whoosh_trans', vol: 0.4},
  {t: 2.98, file: 'boing_fun', vol: 0.45, rate: 1.15},
  {t: 4.32, file: 'pop_cute', vol: 0.4, rate: 0.8},
  {t: 5.46, file: 'whoosh_trans', vol: 0.4},
  {t: 5.7, file: 'sparkle_chime', vol: 0.35},
  {t: 8.55, file: 'sparkle_chime', vol: 0.4, rate: 1.2},
  {t: 9.62, file: 'whoosh_trans', vol: 0.4},
  {t: 9.78, file: 'boing_fun', vol: 0.5},
  {t: 13.02, file: 'sparkle_chime', vol: 0.4, rate: 0.95},
  {t: 14.34, file: 'whoosh_trans', vol: 0.4},
  {t: 14.5, file: 'boing_fun', vol: 0.5, rate: 1.25},
  {t: 17.22, file: 'pop_cute', vol: 0.4, rate: 0.75},
  {t: 18.3, file: 'whoosh_trans', vol: 0.35},
  {t: 18.45, file: 'pop_cute', vol: 0.4, rate: 1.1},
  {t: 20.02, file: 'pop_cute', vol: 0.35, rate: 1.3},
  {t: 21.5, file: 'boing_fun', vol: 0.45, rate: 0.8},
  {t: 22.28, file: 'pop_cute', vol: 0.5, rate: 1.4},
  {t: 23.12, file: 'whoosh_trans', vol: 0.35},
  {t: 23.3, file: 'sparkle_chime', vol: 0.4},
  {t: 26.34, file: 'sparkle_chime', vol: 0.4, rate: 1.15},
  {t: 27.83, file: 'boing_fun', vol: 0.5, rate: 1.35},
  {t: 28.36, file: 'whoosh_trans', vol: 0.35},
  {t: 28.5, file: 'pop_cute', vol: 0.45},
  {t: 31.24, file: 'whoosh_trans', vol: 0.4},
  {t: 31.36, file: 'boing_fun', vol: 0.6, rate: 0.7},
  {t: 33.42, file: 'whoosh_trans', vol: 0.3},
  {t: 33.56, file: 'pop_cute', vol: 0.45},
  {t: 34.88, file: 'sparkle_chime', vol: 0.4, rate: 1.3},
];

// ---- Ketukan "layar redup" & "layar hitam" di latar (0 = terang)
export const dimAt = (t: number): number => {
  const ramp = (a: number, b: number, v0: number, v1: number) =>
    t <= a ? v0 : t >= b ? v1 : v0 + ((t - a) / (b - a)) * (v1 - v0);
  if (t < 14.46) return 0;
  if (t < 22.28) return t < 17 ? ramp(14.46, 17, 0, 0.55) : 0.55;
  if (t < 31.35) return t < 23.3 ? ramp(22.28, 23.3, 0.55, 0) : 0;
  if (t < 33.54) return t < 31.6 ? ramp(31.35, 31.6, 0, 0.78) : ramp(31.6, 33.5, 0.78, 0);
  return 0;
};
