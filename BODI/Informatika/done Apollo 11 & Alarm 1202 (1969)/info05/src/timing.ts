import {FPS} from './utils';

/** Batas klip (detik, global), dipotong di jeda antar-kalimat narasi_5.mp3 (59.3 dtk). */
export const SCENE_T = [0, 13.59, 23.98, 34.83, 42.84, 50.26, 59.4];
export const TOTAL_FRAMES = Math.round(SCENE_T[6] * FPS); // 1782
export const fr = (s: number) => Math.round(s * FPS);
export const HARD_CUT = 59.1;

/**
 * SUMBER TUNGGAL waktu pemicu (detik GLOBAL). Dipakai oleh animasi DAN jadwal SFX,
 * jadi bunyi selalu jatuh tepat pada perubahan visual/ekspresi.
 */
export const T = {
  s1: {popIn: 0.5, fuel: 4.3, alarm: 7.55, surprised: 7.6, hand: 10.3, happy: 11.0},
  s2: {popIn: 13.85, think: 14.7, kb: 16.0, surprised: 19.0, wink: 21.5, thread: [14.0, 17.0, 21.0]},
  s3: {radar: 25.0, surprised: 26.7, flash0: 32.6, flashGap: 0.42, angry: 33.4},
  s4: {think: 35.2, lock0: 35.13, hamilton: 37.1, lock1: 39.9, happy: 39.9},
  s5: {sizzle: 43.2, flame: 44.1, cheer: 45.0, point: 46.6, swipe: 46.8, ding: 49.5},
  s6: {proceed: 50.7, touch: 54.6, cheer: 54.7, wink: 57.0, zero: 57.0},
};

/** Ekspresi/pose Bodi yang berubah: tiap entri WAJIB punya SFX (dibangkitkan otomatis di Video.tsx). */
export type Kind = 'pop' | 'surprised' | 'think' | 'wink' | 'happy' | 'cheer' | 'point' | 'angry';
export const EXPR: {t: number; kind: Kind; label: string}[] = [
  {t: T.s1.popIn, kind: 'pop', label: 'Bodi muncul (porthole)'},
  {t: T.s1.surprised, kind: 'surprised', label: 'Bodi kaget (alarm 1202)'},
  {t: T.s1.happy, kind: 'happy', label: 'Bodi senang (kode rajutan menyelamatkan)'},
  {t: T.s2.popIn, kind: 'pop', label: 'Bodi muncul (porthole macro)'},
  {t: T.s2.think, kind: 'think', label: 'Bodi berpikir (RAM 4 KB)'},
  {t: T.s2.surprised, kind: 'surprised', label: 'Bodi kaget (36 ribu kata)'},
  {t: T.s2.wink, kind: 'wink', label: 'Bodi kedip (ditenun manual)'},
  {t: T.s3.surprised, kind: 'surprised', label: 'Bodi kaget (radar lupa dimatikan)'},
  {t: T.s3.angry, kind: 'angry', label: 'Bodi marah (alarm 5x)'},
  {t: T.s4.think, kind: 'think', label: 'Bodi berpikir (Namun masalahnya...)'},
  {t: T.s4.happy, kind: 'happy', label: 'Bodi lega (gerbang prioritas terkunci)'},
  {t: T.s5.cheer, kind: 'cheer', label: 'Bodi ceria (api di wajan)'},
  {t: T.s5.point, kind: 'point', label: 'Bodi menunjuk (abaikan pesanan)'},
  {t: T.s6.cheer, kind: 'cheer', label: 'Bodi bersorak (mendarat)'},
  {t: T.s6.wink, kind: 'wink', label: 'Bodi kedip (0 crash)'},
];
