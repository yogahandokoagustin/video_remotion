import type {Caption} from '@remotion/captions';
import raw from './captions.json';
import {FPS} from './utils';

/** Caption[] (ms) per kata; teks tiap kata diawali spasi kecuali kata pertama. */
export const CAPTIONS = raw as unknown as Caption[];

/** narasi_long.mp3 = 169,944 s. Ditambah 1,5 detik ekor agar musik outro memudar (fade-out). */
export const AUDIO_FRAMES = 5098;
export const TOTAL_FRAMES = 5143;

/** 12 klip mengikuti jeda kalimat pada audio (frame @30fps). Indeks 1-based = nomor klip LG01-C#. */
export const CLIPS = [
  {code: 'LG01-C1', from: 0, dur: 837, headline: 'TRAGEDI TOYA MARU 1954: 1.430 KORBAN JIWA'},
  {code: 'LG01-C2', from: 837, dur: 498, headline: '53,85 KM • KEDALAMAN 240 METER'},
  {code: 'LG01-C3', from: 1335, dur: 252, headline: 'MESIN TBM TERJEPIT & GAGAL TOTAL!'},
  {code: 'LG01-C4', from: 1587, dur: 579, headline: 'SISTEM 3 TEROWONGAN PARALEL: METODE NATM'},
  {code: 'LG01-C5', from: 2166, dur: 404, headline: 'TEKANAN 24 ATM: SEPERTI MENUSUK SPONS BASAH'},
  {code: 'LG01-C6', from: 2570, dur: 352, headline: 'INJEKSI GROUTING & WATER GLASS (KACA CAIR)'},
  {code: 'LG01-C7', from: 2922, dur: 510, headline: 'INSIDEN 1976: BANJIR 70 TON/MENIT & BENDUNGAN DARURAT'},
  {code: 'LG01-C8', from: 3432, dur: 264, headline: 'BREAKTHROUGH 1985: DUA UJUNG PULAU BERTEMU!'},
  {code: 'LG01-C9', from: 3696, dur: 411, headline: 'RESMI DIBUKA 1988: TEROWONGAN BAWAH LAUT TERPANJANG'},
  {code: 'LG01-C10', from: 4107, dur: 372, headline: '20 TON AIR/MENIT DIBUANG 24 JAM TANPA HENTI'},
  {code: 'LG01-C11', from: 4479, dur: 401, headline: 'KAMU BAKAL MENIKMATI ATAU DEG-DEGAN?'},
  {code: 'LG01-C12', from: 4880, dur: 263, headline: 'TULIS DI KOMENTAR & KLIK SUBSCRIBE!'},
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
