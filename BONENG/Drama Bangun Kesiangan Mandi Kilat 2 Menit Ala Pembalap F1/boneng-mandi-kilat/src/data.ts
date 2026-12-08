import type {Caption} from '@remotion/captions';
import raw from './captions.json';
import {FPS} from './utils';

/** Caption[] (ms) per kata, huruf kecil; teks tiap kata diawali spasi kecuali kata pertama. */
export const CAPTIONS = raw as unknown as Caption[];

/** narasi_ee6515.mp3 = 39,288 s (target tabel 42 s). Total frame selalu diturunkan dari audio asli. */
export const TOTAL_FRAMES = 1179;

/** 6 klip BN19-C1..C6 mengikuti jeda kalimat pada audio (frame @30fps). */
export const CLIPS = [
  {code: 'BN19-C1 mode kilat', from: 0, dur: 267},
  {code: 'BN19-C2 mode turbo', from: 267, dur: 183},
  {code: 'BN19-C3 montase pagi', from: 450, dur: 225},
  {code: 'BN19-C4 gerbang sekolah', from: 675, dur: 146},
  {code: 'BN19-C5 hari minggu', from: 821, dur: 219},
  {code: 'BN19-C6 rekor menit', from: 1040, dur: 139},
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
