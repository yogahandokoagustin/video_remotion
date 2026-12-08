import {FPS} from './utils';

/** Batas klip (detik, global), dipotong di jeda antar-kalimat narasi_6.mp3 (55.2 dtk). */
export const SCENE_T = [0, 12.14, 19.94, 28.03, 36.23, 46.75, 55.5];
export const TOTAL_FRAMES = Math.round(SCENE_T[6] * FPS); // 1665
export const fr = (s: number) => Math.round(s * FPS);
export const HARD_CUT = 55.3;

/** SUMBER TUNGGAL waktu pemicu (detik GLOBAL): dipakai animasi DAN jadwal SFX. */
export const T = {
  s1: {wide: 3.1, tag: 3.08, date: 0.5},
  s2: {focus: 12.9, nod1: 15.7, scrib2: 16.95, nod2: 19.1, note: 13.6},
  s3: {pickup: 20.5, raise: 24.0, blink: 24.7, laugh: 23.0},
  s4: {silence: 0.3, glint1: 29.5, glint2: 33.5, buoys: 33.45},
  s5: {leaf: 37.5, toss: 39.6, arrows: 43.4},
  s6: {pin: [47.4, 48.85, 50.2, 52.2], fold: 52.5, smirk: 54.5},
};

export type Kind = 'wide' | 'point' | 'focus' | 'nod' | 'pickup' | 'raise' | 'blink' | 'glint' | 'toss' | 'idea' | 'fold' | 'smirk';
/** Ekspresi/pose Bodi yang berubah: tiap entri WAJIB punya SFX (dibangkitkan di Video.tsx). */
export const EXPR: {t: number; kind: Kind; label: string}[] = [
  {t: T.s1.wide, kind: 'wide', label: 'Bodi melotot kaget (28.800 bebek)'},
  {t: T.s1.wide, kind: 'point', label: 'Bodi menunjuk peti kemas'},
  {t: T.s2.focus, kind: 'focus', label: 'Bodi alis fokus + mencatat 28.800'},
  {t: T.s2.nod1, kind: 'nod', label: 'Bodi mengangguk "Hm!"'},
  {t: T.s2.scrib2, kind: 'focus', label: 'Bodi mencatat lagi (ribuan bebek)'},
  {t: T.s2.nod2, kind: 'nod', label: 'Bodi mengangguk "Hm!" (ke lautan)'},
  {t: T.s3.pickup, kind: 'pickup', label: 'Bodi mengangkat bebek'},
  {t: T.s3.raise, kind: 'raise', label: 'Bodi satu alis terangkat'},
  {t: T.s3.blink, kind: 'blink', label: 'Bodi kedip datar (deadpan)'},
  {t: T.s4.glint1, kind: 'glint', label: 'Kilau kacamata Bodi #1'},
  {t: T.s4.glint2, kind: 'glint', label: 'Kilau kacamata Bodi #2'},
  {t: T.s5.leaf, kind: 'toss', label: 'Bodi melempar satu daun'},
  {t: T.s5.toss, kind: 'idea', label: 'Bodi menebar konfeti (ide menyala)'},
  {t: T.s6.fold, kind: 'fold', label: 'Bodi melipat tangan bangga'},
  {t: T.s6.smirk, kind: 'smirk', label: 'Bodi senyum miring percaya diri'},
];
