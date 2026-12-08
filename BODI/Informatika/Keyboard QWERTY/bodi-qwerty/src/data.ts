import type {Caption} from '@remotion/captions';
import raw from './captions.json';
import {FPS} from './utils';

/** Caption[] (ms) per kata, huruf kecil; teks tiap kata diawali spasi kecuali kata pertama. */
export const CAPTIONS = raw as unknown as Caption[];

/** narasi_563ce9.mp3 = 52,776 s. Total frame selalu diturunkan dari angka ini. */
export const TOTAL_FRAMES = 1583;

/** Batas klip ANS09-C1..C6 mengikuti jeda kalimat pada audio (frame @30fps). C3 dan C5 masing-masing memuat dua kalimat. */
export const CLIPS = [
  {code: 'ANS09-C1', from: 0, dur: 289},
  {code: 'ANS09-C2', from: 289, dur: 213},
  {code: 'ANS09-C3', from: 502, dur: 302},
  {code: 'ANS09-C4', from: 804, dur: 206},
  {code: 'ANS09-C5', from: 1010, dur: 391},
  {code: 'ANS09-C6', from: 1401, dur: 182},
] as const;

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

/** Detik absolut kemunculan kata ke-nth pada klip (fallback: 1 detik setelah klip mulai). */
export const cueSec = (word: string, clip: number, nth = 0) => {
  const c = CLIPS[clip - 1];
  const a = (c.from / FPS) * 1000;
  const b = ((c.from + c.dur) / FPS) * 1000;
  const m = CAPTIONS.filter((k) => k.startMs >= a - 1 && k.startMs < b && norm(k.text) === norm(word));
  const k = m[nth];
  return k ? k.startMs / 1000 : c.from / FPS + 1;
};
/** Frame LOKAL (terhadap awal klip) saat kata diucapkan. */
export const cue = (word: string, clip: number, nth = 0) => Math.round((cueSec(word, clip, nth) - CLIPS[clip - 1].from / FPS) * FPS);
