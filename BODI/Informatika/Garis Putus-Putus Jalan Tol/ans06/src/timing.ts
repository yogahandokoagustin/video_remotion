import {FPS} from './utils';

/** Batas klip (detik, global), dipotong di jeda antar-kalimat narasi_9.mp3 (52.3 dtk). */
export const SCENE_T = [0, 7.52, 13.41, 23.53, 29.49, 44.7, 52.5];
export const TOTAL_FRAMES = Math.round(SCENE_T[6] * FPS); // 1575
export const fr = (s: number) => Math.round(s * FPS);
export const HARD_CUT = 52.35; // tepat setelah kata terakhir (52.24 dtk)

/** SUMBER TUNGGAL waktu pemicu (detik GLOBAL): dipakai animasi DAN jadwal SFX. */
export const T = {
  c1: {pull: 4.1, snap: 6.11},
  c2: {squint: 9.3, ruler: 11.9},
  c3: {tape: 15.92, chalk: 16.4, laugh: 19.33, blink: 20.0},
  c4: {silence: 0.3, glint1: 25.4, glint2: 27.3, squeeze: 26.6},
  c5: {pole1: 31.2, pole2: 33.6, idea: 38.53, blur: 41.3, gone: 43.35},
  c6: {brake: 45.85, fold: 48.56, jaw: 50.26},
};

export type Kind = 'tapewink' | 'squint' | 'tape' | 'blink' | 'glint' | 'point2' | 'idea' | 'fold' | 'jaw';
/** Ekspresi/pose Bodi (dan mandor) yang berubah: tiap entri WAJIB punya SFX (dibangkitkan di Video.tsx). */
export const EXPR: {t: number; kind: Kind; label: string}[] = [
  {t: T.c1.snap, kind: 'tapewink', label: 'C1 Bodi menjepret meteran 3 m + kedip percaya diri'},
  {t: T.c2.squint, kind: 'squint', label: 'C2 Bodi menyipitkan mata bingung'},
  {t: T.c3.tape, kind: 'tape', label: 'C3 Bodi membentangkan meteran 3 m'},
  {t: T.c3.blink, kind: 'blink', label: 'C3 Bodi kedip datar (deadpan) mengetuk clipboard'},
  {t: T.c4.glint1, kind: 'glint', label: 'C4 Kilau kacamata Bodi #1'},
  {t: T.c4.glint2, kind: 'glint', label: 'C4 Kilau kacamata Bodi #2 (jarak memendek)'},
  {t: T.c5.pole1, kind: 'point2', label: 'C5 Bodi menunjuk tiang listrik'},
  {t: T.c5.idea, kind: 'idea', label: 'C5 Bodi mendapat ide (lampu menyala)'},
  {t: T.c6.fold, kind: 'fold', label: 'C6 Bodi melipat tangan tersenyum'},
  {t: T.c6.jaw, kind: 'jaw', label: 'C6 Rahang mandor jatuh melongo'},
];
