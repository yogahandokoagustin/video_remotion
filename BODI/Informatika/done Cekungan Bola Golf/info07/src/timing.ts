import {FPS} from './utils';

/** Batas klip (detik, global), dipotong di jeda antar-kalimat narasi_7.mp3 (56.4 dtk). */
export const SCENE_T = [0, 8.09, 17.33, 28.15, 37.12, 47.82, 56.5];
export const TOTAL_FRAMES = Math.round(SCENE_T[6] * FPS); // 1695
export const fr = (s: number) => Math.round(s * FPS);
export const HARD_CUT = 56.1;

/** SUMBER TUNGGAL waktu pemicu (detik GLOBAL): dipakai animasi DAN jadwal SFX. */
export const T = {
  s1: {whack: 0.4, smoothLand: 2.8, dimpleLand: 3.9, tag: 3.95, point: 5.1},
  s2: {tag: 8.5, curious: 11.2},
  s3: {tag: 18.6, hold: 18.5, laugh: 22.6, fold: 22.7, roll: 23.7, scoff: 24.9},
  s4: {silence: 0.3, glint1: 29.95, glint2: 34.1, tag: 34.1},
  s5: {point: 37.6, idea: 44.1, shrink: 44.5},
  s6: {launch1: 48.5, thud: 49.9, launch2: 52.1, zing: 52.2, relax: 52.1},
};

export type Kind = 'point' | 'curious' | 'hold' | 'fold' | 'roll' | 'glint' | 'point2' | 'idea' | 'relax';
/** Ekspresi/pose Bodi yang berubah: tiap entri WAJIB punya SFX (dibangkitkan di Video.tsx). */
export const EXPR: {t: number; kind: Kind; label: string}[] = [
  {t: T.s1.point, kind: 'point', label: 'Bodi menunjuk percaya diri (lintasan pendek)'},
  {t: T.s2.curious, kind: 'curious', label: 'Bodi penasaran, mengintip lewat kaca pembesar'},
  {t: T.s3.hold, kind: 'hold', label: 'Bodi memegang bola bercekungan'},
  {t: T.s3.fold, kind: 'fold', label: 'Bodi melipat tangan tenang'},
  {t: T.s3.roll, kind: 'roll', label: 'Bodi memutar mata tenang (eye-roll)'},
  {t: T.s4.glint1, kind: 'glint', label: 'Kilau kacamata Bodi #1 (pusaran merah)'},
  {t: T.s4.glint2, kind: 'glint', label: 'Kilau kacamata Bodi #2'},
  {t: T.s5.point, kind: 'point2', label: 'Bodi menunjuk papan diagram'},
  {t: T.s5.idea, kind: 'idea', label: 'Bodi mendapat ide (lampu menyala)'},
  {t: T.s6.relax, kind: 'relax', label: 'Bodi tersenyum santai'},
];
