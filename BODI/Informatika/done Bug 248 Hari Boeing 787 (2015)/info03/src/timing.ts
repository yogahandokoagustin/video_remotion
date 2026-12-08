import {FPS} from './utils';

/** Batas klip (detik, global), dipotong di jeda napas narasi (59.1 dtk). */
export const SCENE_T = [0, 12.3, 19.43, 26.92, 37.36, 49.97, 59.2];
export const TOTAL_FRAMES = Math.round(SCENE_T[6] * FPS); // 1776
export const fr = (s: number) => Math.round(s * FPS);

/** C1 */ export const C1_STAMP = 3.2;
/** C2: GCU padam berurutan (detik lokal) */ export const C2_OFF = 5.3;
/** C3 */ export const C3_FLIP = 3.17;
export const C3_BOOT_DONE = 6.9;
/** C4: tik makin rapat (detik lokal) */
export const c4Ticks = () => {
  const out: number[] = [];
  let t = 0.6, gap = 0.55;
  while (t < 10.2) { out.push(t); t += gap; gap = Math.max(0.045, gap * 0.9); }
  return out;
};
/** C5: odometer naik 99993 -> 99999, lalu rollover */
export const C5_STEP0 = 4.8;
export const C5_STEP_GAP = 0.55;
export const C5_STEPS = 6;
export const C5_FINAL = 8.6;
/** C6 */ export const C6_PATCH = 5.0;
export const C6_HARD_CUT = 58.95;
