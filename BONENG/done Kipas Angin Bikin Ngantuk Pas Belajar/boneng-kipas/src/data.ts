import type {Caption} from '@remotion/captions';
import raw from './captions.json';
import {FPS} from './utils';

/** Caption[] (ms) per kata, huruf kecil; teks tiap kata diawali spasi kecuali kata pertama. */
export const CAPTIONS = raw as unknown as Caption[];

/** narasi_91cbd3.mp3 = 42,288 s (target tabel 50 s). Total frame selalu diturunkan dari audio asli. */
export const TOTAL_FRAMES = 1269;

/** 5 segmen naskah BONENG-03 mengikuti jeda kalimat pada audio (frame @30fps). */
export const CLIPS = [
  {code: 'BONENG-03 hook', from: 0, dur: 258},
  {code: 'BONENG-03 kipas', from: 258, dur: 263},
  {code: 'BONENG-03 kasur', from: 521, dur: 239},
  {code: 'BONENG-03 hemat baterai', from: 760, dur: 225},
  {code: 'BONENG-03 twist & loop', from: 985, dur: 284},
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
