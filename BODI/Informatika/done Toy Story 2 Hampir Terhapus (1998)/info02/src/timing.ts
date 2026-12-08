import {FPS} from './utils';

/** Batas klip (detik, global), dipotong di jeda napas narasi_1.mp3 (56.6 dtk). */
export const SCENE_T = [0, 11.5, 19.64, 29.38, 37.5, 47.1, 57.0];
export const TOTAL_FRAMES = Math.round(SCENE_T[6] * FPS); // 1710
export const fr = (s: number) => Math.round(s * FPS);

/** C1: perintah yang diketik (detik lokal) */
export const CMD = '/bin/rm -r -f *';
export const TYPE_START = 1.6;
export const TYPE_GAP = 0.22;
export const ENTER_T = 6.3;
export const typeTimes = () => Array.from({length: CMD.length}, (_, i) => TYPE_START + i * TYPE_GAP);
/** C2: folder dihapus satu per satu */
export const C2_CLICK = 2.0;
export const C2_FIRST = 2.5;
export const C2_GAP = 0.5;
export const C2_N = 8;
/** C3 */
export const C3_PLUG = 3.6;
export const C3_EJECT = 5.6;
/** C4 */
export const C4_PULSE = 0.3;
/** C5 */
export const C5_DROP = 1.6;
export const C5_FALL = 1.9; // durasi jatuh (dtk)
/** C6 */
export const C6_HARD_CUT = 56.75;
