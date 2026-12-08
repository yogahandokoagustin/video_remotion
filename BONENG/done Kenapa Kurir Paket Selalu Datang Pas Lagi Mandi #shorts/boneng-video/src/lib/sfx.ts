import {STEP_TIMES} from './motion';
import {SCENES} from './motion';

export type Cue = {t: number; file: string; vol: number};
/** SFX lucu untuk setiap transisi scene, perubahan ekspresi/pose, dan aksi. (t dalam detik) */
const MANUAL: Cue[] = [
  // --- adegan 1: hook ---
  {t: 0.03, file: 'pop_cute', vol: 0.7}, // Boneng muncul
  {t: 0.4, file: 'sparkle_chime', vol: 0.28},
  {t: 2.58, file: 'ding', vol: 0.45}, // mikir (mata setengah, tangan di dagu)
  {t: 3.9, file: 'pop_cute', vol: 0.4}, // alis netral, mata terbuka
  {t: 4.87, file: 'boing_fun', vol: 0.5}, // pose peace
  {t: 5.3, file: 'gasp', vol: 0.3}, // mata kaget: radar!
  {t: 6.2, file: 'sparkle_chime', vol: 0.55}, // kedip sabunan!
  {t: 6.25, file: 'pop_cute', vol: 0.5},
  // --- adegan 2: teras ---
  {t: 9.0, file: 'tick', vol: 0.5}, {t: 9.28, file: 'tick', vol: 0.5}, {t: 9.56, file: 'tick', vol: 0.5}, // cek jam
  {t: 10.05, file: 'pop_cute', vol: 0.55}, // mata terbuka lirik kanan-kiri
  {t: 10.25, file: 'swish_small', vol: 0.35}, {t: 10.85, file: 'swish_small', vol: 0.35},
  {t: 11.62, file: 'slide_down', vol: 0.5}, // lemas
  {t: 12.4, file: 'cricket', vol: 0.4},
  // --- adegan 3: kamar mandi ---
  {t: 14.85, file: 'squeak', vol: 0.45}, // berhenti di kamar mandi
  {t: 15.0, file: 'splash', vol: 0.4},
  {t: 15.08, file: 'pop_cute', vol: 0.5}, // mata senang
  {t: 15.1, file: 'scrub', vol: 0.5}, {t: 15.6, file: 'scrub', vol: 0.5}, {t: 16.1, file: 'scrub', vol: 0.5},
  {t: 15.35, file: 'bubble_pop', vol: 0.45}, {t: 15.7, file: 'bubble_pop', vol: 0.45}, {t: 16.0, file: 'bubble_pop', vol: 0.5}, {t: 16.35, file: 'bubble_pop', vol: 0.5},
  {t: 16.55, file: 'squeak', vol: 0.4}, // freeze
  {t: 17.5, file: 'gulp', vol: 0.55}, // mata setengah curiga
  {t: 17.75, file: 'whoosh_trans', vol: 0.25},
  {t: 18.1, file: 'horn_klakson', vol: 0.55}, // klakson keramat
  {t: 19.3, file: 'gasp', vol: 0.6},
  {t: 19.45, file: 'boing_fun', vol: 0.75}, // lompat kaget
  {t: 19.98, file: 'stomp', vol: 0.7},
  {t: 20.0, file: 'bubble_pop', vol: 0.4},
  // --- adegan 4: lari panik ---
  {t: 20.5, file: 'zip_run', vol: 0.4},
  {t: 21.3, file: 'zip_run', vol: 0.55},
  {t: 21.38, file: 'boing_fun', vol: 0.4},
  {t: 24.0, file: 'pop_cute', vol: 0.5}, // teriak sebentar mas
  {t: 24.65, file: 'swish_small', vol: 0.35},
  {t: 24.9, file: 'squeak', vol: 0.7}, // rem mendadak di depan pintu
  {t: 25.0, file: 'stomp', vol: 0.45},
  // --- adegan 5: plot twist ---
  {t: 26.42, file: 'gate_creak', vol: 0.65}, // pintu dibuka
  {t: 26.52, file: 'gasp', vol: 0.45},
  {t: 26.6, file: 'pop_cute', vol: 0.55},
  {t: 27.0, file: 'ding', vol: 0.5}, // kurir terlihat
  {t: 27.6, file: 'tick', vol: 0.5}, // mata setengah datar
  {t: 28.75, file: 'boing_fun', vol: 0.4}, // kurir menunjuk
  {t: 29.0, file: 'sad_wah', vol: 0.6}, // kecewa
  {t: 30.0, file: 'slide_down', vol: 0.4},
  {t: 31.82, file: 'pop_cute', vol: 0.6}, // peace + kedip
  {t: 31.9, file: 'sparkle_chime', vol: 0.6},
  {t: 33.1, file: 'ding', vol: 0.35},
];
const TRANSITIONS: Cue[] = SCENES.slice(1).map((s) => ({t: s.t0 - 0.12, file: 'whoosh_trans', vol: 0.55}));
const STEPS: Cue[] = STEP_TIMES.map((t) => ({t, file: 'tick', vol: t > 21 && t < 25 ? 0.22 : 0.3}));

export const SFX_CUES: Cue[] = [...MANUAL, ...TRANSITIONS, ...STEPS].sort((a, b) => a.t - b.t);
export const SFX_DURATION: Record<string, number> = {
  pop_cute: 0.2, whoosh_trans: 0.5, boing_fun: 0.7, sparkle_chime: 1.0, horn_klakson: 1.0, cricket: 1.4, splash: 0.8, bonk: 0.4,
  sad_wah: 1.6, ding: 1.0, gate_creak: 0.8, zip_run: 0.4, gulp: 0.3, tick: 0.1, squeak: 0.2, swish_small: 0.3, bubble_pop: 0.2,
  scrub: 0.6, gasp: 0.4, slide_down: 0.7, stomp: 0.3,
};
