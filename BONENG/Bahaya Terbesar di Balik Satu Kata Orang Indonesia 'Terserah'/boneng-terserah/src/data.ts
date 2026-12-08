import type {Caption} from '@remotion/captions';
import raw from './captions.json';
import {FPS} from './utils';

/** Caption[] (ms) per kata, huruf kecil; teks tiap kata diawali spasi kecuali kata pertama. */
export const CAPTIONS = raw as unknown as Caption[];

/** narasi_03c13e.mp3 = 36,864 s (target tabel 42 s). Total frame selalu diturunkan dari audio asli. */
export const TOTAL_FRAMES = 1106;

/** 6 klip BN14-C1..C6 mengikuti jeda kalimat pada audio (frame @30fps). */
export const CLIPS = [
  {code: 'BN14-C1 hook terserah', from: 0, dur: 194},
  {code: 'BN14-C2 ujian tebak pikiran', from: 194, dur: 217},
  {code: 'BN14-C3 tiga pilihan ditolak', from: 411, dur: 256},
  {code: 'BN14-C4 pusing tujuh keliling', from: 667, dur: 192},
  {code: 'BN14-C5 tebak sendiri', from: 859, dur: 169},
  {code: 'BN14-C6 loop', from: 1028, dur: 78},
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
