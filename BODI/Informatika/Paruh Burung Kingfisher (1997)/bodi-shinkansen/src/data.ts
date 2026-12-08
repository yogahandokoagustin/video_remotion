import type {Caption} from '@remotion/captions';
import raw from './captions.json';

/** Caption[] dalam milidetik, teks tiap kata diawali spasi (kecuali kata pertama). */
export const CAPTIONS = raw as unknown as Caption[];

/** Durasi asli narasi.mp3 (ffprobe: 49.75 s). Total frame selalu diturunkan dari angka ini. */
export const AUDIO_SECONDS = 49.75;

/** Batas klip mengikuti jeda kalimat pada audio (frame @30fps). */
export const CLIPS = [
  {code: 'ANS05-C1', from: 0, dur: 330},
  {code: 'ANS05-C2', from: 330, dur: 236},
  {code: 'ANS05-C3', from: 566, dur: 161},
  {code: 'ANS05-C4', from: 727, dur: 245},
  {code: 'ANS05-C5', from: 972, dur: 219},
  {code: 'ANS05-C6', from: 1191, dur: 302},
] as const;
