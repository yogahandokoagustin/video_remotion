import type {Caption} from '@remotion/captions';
import raw from './captions.json';
import {FPS} from './utils';

/** Caption[] (ms) per kata; teks tiap kata diawali spasi kecuali kata pertama. */
export const CAPTIONS = raw as unknown as Caption[];

/** Durasi asli narasi_1.mp3 (ffprobe: 126.792 s) + 10 detik end screen (Klip 18 pada panduan). */
export const AUDIO_FRAMES = 3804;
export const TOTAL_FRAMES = 4104;

/** Batas klip mengikuti jeda kalimat pada audio (frame @30fps). Indeks 1-based = nomor klip. */
export const CLIPS = [
  {code: 'C01 Hook: Anomali Visual', from: 0, dur: 507},
  {code: 'C02 Konteks: Rawa Chicago', from: 507, dur: 252},
  {code: 'C03 Krisis: Lautan Lumpur', from: 759, dur: 197},
  {code: 'C04 Stakes: Wabah', from: 956, dur: 206},
  {code: 'C05 Solusi Ekstrem: Timbun Jalan', from: 1162, dur: 348},
  {code: 'C06 Pivot: Namun Masalahnya', from: 1510, dur: 193},
  {code: 'C07 Penolakan & Ide Mustahil', from: 1703, dur: 297},
  {code: 'C08 Dongkrak Sekrup', from: 2000, dur: 310},
  {code: 'C09 Peluit Serentak', from: 2310, dur: 174},
  {code: 'C10 Gelas Kopi Diam', from: 2484, dur: 177},
  {code: 'C11 Puncak: Hotel Tremont', from: 2661, dur: 321},
  {code: 'C12 Tangga Makin Curam', from: 2982, dur: 141},
  {code: 'C13 Rumah Kayu di Atas Rol', from: 3123, dur: 222},
  {code: 'C14 Jejak Hari Ini', from: 3345, dur: 246},
  {code: 'C15 Pertanyaan Pemantik', from: 3591, dur: 213},
  {code: 'C16 End Screen', from: 3804, dur: 300},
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
