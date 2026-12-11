import type {Caption} from '@remotion/captions';
import raw from './captions.json';
import {FPS} from './utils';

/** Caption[] (ms) per kata, huruf kecil; teks tiap kata diawali spasi kecuali kata pertama. */
export const CAPTIONS = raw as unknown as Caption[];

/** narasi_6ff36e.mp3 = 38,616 s (target tabel 41 s). Total frame selalu diturunkan dari audio asli. */
export const TOTAL_FRAMES = 1159;

/** 6 klip BN10-C1..C6 mengikuti jeda kalimat pada audio (frame @30fps). */
export const CLIPS = [
  {code: 'BN10-C1 hook', from: 0, dur: 251},
  {code: 'BN10-C2 suara receh', from: 251, dur: 213},
  {code: 'BN10-C3 komedi di otak', from: 464, dur: 256},
  {code: 'BN10-C4 ngiket sepatu', from: 720, dur: 173},
  {code: 'BN10-C5 gagal total', from: 893, dur: 186},
  {code: 'BN10-C6 loop', from: 1079, dur: 80},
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
