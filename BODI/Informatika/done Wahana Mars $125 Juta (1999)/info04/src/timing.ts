import {FPS} from './utils';

/** Batas klip (detik, global), dipotong di jeda napas narasi_4.mp3 (55.0 dtk). */
export const SCENE_T = [0, 12.87, 22.82, 30.17, 36.59, 47.47, 55.2];
export const TOTAL_FRAMES = Math.round(SCENE_T[6] * FPS); // 1656
export const fr = (s: number) => Math.round(s * FPS);

/* --- waktu lokal (detik) pemicu animasi == pemicu SFX --- */
export const S1 = {surprise: 7.9, price: 6.2, popIn: 0.4};
export const S2 = {point: 5.2, wink: 6.1, ping: 2.0};
export const S3 = {cross: 2.2, flat: 4.6};
export const S4 = {think: 0.9, popStart: 0.3, popGap: 0.5};
export const S5 = {act: 5.0, wide: 6.9, start: 7.9, screech: 9.3, thud: 9.75};
export const S6 = {los: 5.1, sad: 5.5, cut: 7.63};
export const HARD_CUT = 55.1;
