import type {Caption} from '@remotion/captions';
import raw from './captions.json';
import {FPS} from './utils';

/** Caption[] (ms) per kata; teks tiap kata diawali spasi kecuali kata pertama. */
export const CAPTIONS = raw as unknown as Caption[];

/** narasi_3bc9b2.mp3 = 38,688 s (target tabel 48 s). Total frame selalu diturunkan dari audio asli. */
export const TOTAL_FRAMES = 1161;

/** 5 segmen naskah BONENG-02 mengikuti jeda kalimat pada audio (frame @30fps). */
export const CLIPS = [
  {code: 'BONENG-02 hook', from: 0, dur: 218},
  {code: 'BONENG-02 mantra', from: 218, dur: 248},
  {code: 'BONENG-02 godaan', from: 466, dur: 249},
  {code: 'BONENG-02 layar biru', from: 715, dur: 188},
  {code: 'BONENG-02 twist & loop', from: 903, dur: 258},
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
