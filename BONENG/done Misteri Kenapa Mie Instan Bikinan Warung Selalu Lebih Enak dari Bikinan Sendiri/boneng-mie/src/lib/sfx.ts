import {STEP_TIMES, SCENES} from './motion';

export type Cue = {t: number; file: string; vol: number};
/** SFX lucu untuk setiap transisi scene, perubahan ekspresi/pose, dan aksi. (t dalam detik) */
const MANUAL: Cue[] = [
  // --- dapur: hook ---
  {t: 0.03, file: 'pop_cute', vol: 0.7}, {t: 0.4, file: 'sparkle_chime', vol: 0.28},
  {t: 1.9, file: 'swish_small', vol: 0.35}, // lirik "orang lain"
  {t: 2.5, file: 'sniff', vol: 0.6}, {t: 2.55, file: 'pop_cute', vol: 0.4}, // mengendus, mata senang
  {t: 3.46, file: 'sparkle_chime', vol: 0.4},
  {t: 5.02, file: 'slide_down', vol: 0.4}, // lesu: "bikinan kita sendiri?"
  {t: 7.29, file: 'gasp', vol: 0.35},
  // --- meja: resep sama ---
  {t: 8.12, file: 'pop_cute', vol: 0.5},
  {t: 8.7, file: 'tick', vol: 0.5}, {t: 9.5, file: 'swish_small', vol: 0.3},
  {t: 10.05, file: 'clink', vol: 0.35}, {t: 10.45, file: 'tick', vol: 0.5},
  {t: 11.1, file: 'boing_fun', vol: 0.4}, {t: 11.3, file: 'sizzle', vol: 0.3},
  {t: 12.2, file: 'ting_bell', vol: 0.55}, {t: 12.22, file: 'sparkle_chime', vol: 0.5},
  {t: 12.45, file: 'boing_fun', vol: 0.55}, {t: 12.72, file: 'stomp', vol: 0.35},
  // --- dapur 2: masak sendiri ---
  {t: 13.32, file: 'pop_cute', vol: 0.5},
  {t: 14.35, file: 'slide_down', vol: 0.35},
  {t: 14.9, file: 'slurp', vol: 0.5}, {t: 15.4, file: 'gulp', vol: 0.45},
  {t: 16.1, file: 'cricket', vol: 0.4}, {t: 16.55, file: 'sad_wah', vol: 0.35},
  // --- warkop: wangi ---
  {t: 17.02, file: 'pop_cute', vol: 0.5}, {t: 17.1, file: 'sizzle', vol: 0.4},
  {t: 18.0, file: 'gasp', vol: 0.4}, {t: 18.2, file: 'sniff', vol: 0.7},
  {t: 18.95, file: 'sparkle_chime', vol: 0.5}, {t: 19.0, file: 'pop_cute', vol: 0.5},
  {t: 19.9, file: 'gasp', vol: 0.5}, {t: 20.0, file: 'boing_fun', vol: 0.55},
  {t: 20.2, file: 'kruyuk', vol: 0.85}, {t: 20.3, file: 'bubble_pop', vol: 0.4},
  {t: 20.95, file: 'slide_down', vol: 0.3},
  // --- warkop: penelitian ---
  {t: 21.0, file: 'tick', vol: 0.5}, {t: 21.35, file: 'swish_small', vol: 0.35},
  {t: 22.74, file: 'ding', vol: 0.5}, {t: 23.37, file: 'tick', vol: 0.5},
  {t: 24.72, file: 'sparkle_chime', vol: 0.5}, {t: 24.75, file: 'gasp', vol: 0.3},
  // --- teras: twist ---
  {t: 25.76, file: 'pop_cute', vol: 0.5},
  {t: 27.9, file: 'slurp', vol: 0.5}, {t: 27.85, file: 'sparkle_chime', vol: 0.4},
  {t: 29.0, file: 'tick', vol: 0.4},
  {t: 29.89, file: 'gasp', vol: 0.5}, {t: 29.95, file: 'ding', vol: 0.4},
  {t: 30.74, file: 'boing_fun', vol: 0.7}, {t: 31.27, file: 'stomp', vol: 0.4}, {t: 31.32, file: 'pop_cute', vol: 0.5},
  {t: 31.95, file: 'slurp', vol: 0.5},
  {t: 32.25, file: 'pop_cute', vol: 0.5},
  {t: 33.11, file: 'pop_cute', vol: 0.4},
  {t: 34.0, file: 'sparkle_chime', vol: 0.6}, {t: 34.05, file: 'ding', vol: 0.4},
];
const TRANSITIONS: Cue[] = SCENES.slice(1).map((s) => ({t: s.t0 - 0.12, file: 'whoosh_trans', vol: 0.55}));
const STEPS: Cue[] = STEP_TIMES.map((t) => ({t, file: 'tick', vol: 0.3}));

export const SFX_CUES: Cue[] = [...MANUAL, ...TRANSITIONS, ...STEPS].sort((a, b) => a.t - b.t);
export const SFX_DURATION: Record<string, number> = {
  pop_cute: 0.2, whoosh_trans: 0.5, boing_fun: 0.7, sparkle_chime: 1.0, horn_klakson: 1.0, cricket: 1.4, splash: 0.8, bonk: 0.4,
  sad_wah: 1.6, ding: 1.0, gate_creak: 0.8, zip_run: 0.4, gulp: 0.3, tick: 0.1, squeak: 0.2, swish_small: 0.3, bubble_pop: 0.2,
  scrub: 0.6, gasp: 0.4, slide_down: 0.7, stomp: 0.3, slurp: 0.7, kruyuk: 0.9, sniff: 0.55, sizzle: 0.8, clink: 0.5, ting_bell: 1.0,
};
