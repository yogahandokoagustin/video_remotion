import {FPS} from './utils';

/** Batas klip (detik, global), dipotong di jeda antar-kalimat narasi_8.mp3 (51.7 dtk). */
export const SCENE_T = [0, 9.63, 18.08, 26.33, 35.01, 43.95, 52.0];
export const TOTAL_FRAMES = Math.round(SCENE_T[6] * FPS); // 1560 (turunan dari durasi audio nyata 51.7 dtk)
export const fr = (s: number) => Math.round(s * FPS);
export const HARD_CUT = 51.8;

/** SUMBER TUNGGAL waktu pemicu (detik GLOBAL): dipakai animasi DAN jadwal SFX. */
export const T = {
  s1: {tag: 0.8, point: 4.8},
  s2: {panic: 12.76, calm: 12.8, bocor: 16.0},
  s3: {tape: 20.3, jump: 22.26, grab: 22.75, laugh: 24.6},
  s4: {silence: 0.3, glint1: 28.5, glint2: 31.0, l1: 31.0, l2: 31.8, l3: 32.5},
  s5: {arrows: 37.45, mist: 40.9, frost: 43.0, nod: 43.2},
  s6: {relax: 47.4},
};

export type Kind = 'point' | 'raise' | 'gasp' | 'grab' | 'glint' | 'point2' | 'relief' | 'relax';
/** Ekspresi/pose Bodi yang berubah: tiap entri WAJIB punya SFX (dibangkitkan di Video.tsx). */
export const EXPR: {t: number; kind: Kind; label: string}[] = [
  {t: T.s1.point, kind: 'point', label: 'Bodi menunjuk serius ke lubang jarum'},
  {t: T.s2.calm, kind: 'raise', label: 'Bodi menoleh tenang, alis terangkat'},
  {t: T.s3.jump, kind: 'gasp', label: 'Bodi melompat kaget menghentikan petugas'},
  {t: T.s3.grab, kind: 'grab', label: 'Bodi menahan pergelangan tangan petugas'},
  {t: T.s4.glint1, kind: 'glint', label: 'Kilau kacamata Bodi #1'},
  {t: T.s4.glint2, kind: 'glint', label: 'Kilau kacamata Bodi #2 (3 lapis)'},
  {t: T.s5.arrows, kind: 'point2', label: 'Bodi menunjuk panah tekanan & uap'},
  {t: T.s5.nod, kind: 'relief', label: 'Bodi mengangguk lega'},
  {t: T.s6.relax, kind: 'relax', label: 'Bodi bersandar santai menatap awan'},
];
