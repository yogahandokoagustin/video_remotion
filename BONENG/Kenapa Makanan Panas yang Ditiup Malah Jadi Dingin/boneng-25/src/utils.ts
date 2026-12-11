export const W = 1080;
export const H = 1920;
export const FPS = 30;
export const TOTAL_FRAMES = 1152; // narasi 37,56 dtk + 0,8 dtk penutup loop
/** Awal tiap klip BN25-C1..C6 (frame), mengikuti jeda asli narasi.mp3 */
export const CUTS = [0, 230, 399, 575, 857, 988, TOTAL_FRAMES];
export const sec = (s: number) => Math.round(s * FPS);
