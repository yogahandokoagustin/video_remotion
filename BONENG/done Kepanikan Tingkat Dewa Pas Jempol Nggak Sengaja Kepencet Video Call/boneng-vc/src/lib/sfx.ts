import {STEP_TIMES, SCENES} from './motion';

export type Cue = {t: number; file: string; vol: number};
/** SFX lucu untuk setiap transisi scene, perubahan ekspresi/pose, dan aksi. (t dalam detik) */
const MANUAL: Cue[] = [
  // --- hook: jantung copot ---
  {t: 0.03, file: 'pop_cute', vol: 0.7}, {t: 1.0, file: 'blip', vol: 0.5}, {t: 1.72, file: 'blip', vol: 0.4},
  {t: 2.4, file: 'gasp', vol: 0.5}, {t: 2.42, file: 'heartbeat', vol: 0.9}, {t: 3.0, file: 'heartbeat', vol: 0.8},
  {t: 3.6, file: 'heartbeat', vol: 0.8}, {t: 4.2, file: 'heartbeat', vol: 0.8}, {t: 4.62, file: 'horror_sting', vol: 0.6},
  {t: 5.5, file: 'slide_down', vol: 0.3},
  {t: 6.11, file: 'boing_fun', vol: 0.6}, {t: 6.15, file: 'gasp', vol: 0.4}, {t: 6.75, file: 'call_ring', vol: 0.5},
  // --- chat: jempol kepeleset ---
  {t: 7.85, file: 'pop_cute', vol: 0.5},
  {t: 9.0, file: 'blip', vol: 0.5}, {t: 9.6, file: 'blip', vol: 0.5}, {t: 10.2, file: 'blip', vol: 0.5}, {t: 10.8, file: 'swish_small', vol: 0.3},
  {t: 11.3, file: 'tick', vol: 0.4},
  {t: 12.4, file: 'slip_zip', vol: 0.7}, {t: 12.42, file: 'gasp', vol: 0.4}, {t: 12.55, file: 'boing_fun', vol: 0.4},
  {t: 13.5, file: 'blip', vol: 0.8}, {t: 13.52, file: 'ding', vol: 0.5}, {t: 13.55, file: 'sparkle_chime', vol: 0.4}, {t: 14.3, file: 'tick', vol: 0.4},
  // --- front: muka bengong ---
  {t: 15.22, file: 'flip_click', vol: 0.8}, {t: 15.25, file: 'boing_fun', vol: 0.6}, {t: 15.3, file: 'gasp', vol: 0.5},
  {t: 16.0, file: 'tut', vol: 0.6}, {t: 17.2, file: 'tut', vol: 0.6}, {t: 18.5, file: 'tut', vol: 0.5},
  {t: 18.9, file: 'cricket', vol: 0.4}, {t: 20.2, file: 'sad_wah', vol: 0.3},
  // --- throw: kecepatan cahaya ---
  {t: 21.86, file: 'zip_run', vol: 0.7}, {t: 22.0, file: 'gasp', vol: 0.3},
  {t: 23.45, file: 'beep', vol: 0.8}, {t: 23.47, file: 'pop_cute', vol: 0.4}, {t: 24.4, file: 'tick', vol: 0.4},
  {t: 25.1, file: 'swish_small', vol: 0.6}, {t: 25.3, file: 'boing_fun', vol: 0.4}, {t: 25.7, file: 'poof', vol: 0.9}, {t: 25.72, file: 'bubble_pop', vol: 0.4},
  // --- alasan: kambing hitam kucing ---
  {t: 27.15, file: 'gasp', vol: 0.5}, {t: 27.2, file: 'boing_fun', vol: 0.5}, {t: 28.0, file: 'tick', vol: 0.4}, {t: 28.6, file: 'tick', vol: 0.4},
  {t: 29.6, file: 'meow', vol: 0.8}, {t: 29.85, file: 'boing_fun', vol: 0.5}, {t: 30.0, file: 'sparkle_chime', vol: 0.5},
  // --- close ---
  {t: 31.9, file: 'pop_cute', vol: 0.5}, {t: 32.1, file: 'boing_fun', vol: 0.55}, {t: 32.3, file: 'sparkle_chime', vol: 0.45},
  {t: 33.8, file: 'ding', vol: 0.5}, {t: 33.82, file: 'sparkle_chime', vol: 0.6}, {t: 34.1, file: 'whoosh_trans', vol: 0.3},
];
const TRANSITIONS: Cue[] = SCENES.slice(1).map((s) => ({t: s.t0 - 0.12, file: 'whoosh_trans', vol: 0.55}));
const STEPS: Cue[] = STEP_TIMES.map((t) => ({t, file: 'tick', vol: 0.3}));

export const SFX_CUES: Cue[] = [...MANUAL, ...TRANSITIONS, ...STEPS].sort((a, b) => a.t - b.t);
export const SFX_DURATION: Record<string, number> = {
  pop_cute: 0.2, whoosh_trans: 0.5, boing_fun: 0.7, sparkle_chime: 1.0, horn_klakson: 1.0, cricket: 1.4, splash: 0.8, bonk: 0.4,
  sad_wah: 1.6, ding: 1.0, gate_creak: 0.8, zip_run: 0.4, gulp: 0.3, tick: 0.1, squeak: 0.2, swish_small: 0.3, bubble_pop: 0.2,
  scrub: 0.6, gasp: 0.4, slide_down: 0.7, stomp: 0.3, slurp: 0.7, kruyuk: 0.9, sniff: 0.55, sizzle: 0.8, clink: 0.5, ting_bell: 1.0,
  heartbeat: 0.55, horror_sting: 0.9, call_ring: 0.9, blip: 0.14, slip_zip: 0.35, flip_click: 0.12, tut: 0.7, beep: 0.3, poof: 0.45, meow: 0.6,
};
