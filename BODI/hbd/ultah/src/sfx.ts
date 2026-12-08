import {CLIP_STARTS_SEC, wordAt} from './data/clips';

/** Durasi tiap file SFX (detik) - dihasilkan oleh scripts/make_sfx.py */
export const SFX_DUR: Record<string, number> = {
  warm_bell_pop: 2.2, pop_soft: 0.14, sparkle_whoosh: 1.1, boing: 0.8, chime_cheer: 1.6, harp_gliss: 2.6,
  whoosh_soft: 0.7, candle_sparkle: 2.4, warm_swell: 3.6, confetti_pop: 1.4, celebration_chime: 2.4,
};

export type Cue = {file: string; at: number; vol?: number; loopFor?: number; note: string};

const T = CLIP_STARTS_SEC;
/**
 * Semua SFX diikat ke KATA yang diucapkan (wordAt) atau ke batas beat. BGM piano diputar terpisah di Ultah.tsx.
 */
export const CUES: Cue[] = [
  // ---- transisi antar beat
  {file: 'sparkle_whoosh', at: T[1] - 0.5, vol: 0.55, note: 'transisi B1->B2 (Sparkle Whoosh)'},
  {file: 'whoosh_soft', at: T[2] - 0.3, vol: 0.5, note: 'transisi B2->B3'},
  {file: 'harp_gliss', at: T[3] - 0.25, vol: 0.6, note: 'transisi B3->B4 (Harp Gliss)'},
  {file: 'whoosh_soft', at: T[3] - 0.3, vol: 0.5, note: 'transisi B3->B4 (Whoosh)'},
  {file: 'whoosh_soft', at: T[4] - 0.3, vol: 0.5, note: 'transisi B4->B5'},
  {file: 'whoosh_soft', at: T[5] - 0.3, vol: 0.55, note: 'transisi B5->B6'},

  // ---- Beat 1: Bodi melambai, Teteh & Dede mengintip
  {file: 'warm_bell_pop', at: 0.0, vol: 0.7, note: 'Bodi muncul (Warm Bell Chime + Pop)'},
  {file: 'pop_soft', at: wordAt('Hari') + 0.05, vol: 0.5, note: 'Teteh mengintip'},
  {file: 'pop_soft', at: wordAt('Hari') + 0.4, vol: 0.5, note: 'Dede mengintip'},
  {file: 'chime_cheer', at: wordAt('tiga'), vol: 0.4, note: 'tiga hati muncul'},
  // ---- Beat 2: gambar mahkota & kartu hati
  {file: 'pop_soft', at: wordAt('Pertama') + 0.1, vol: 0.6, note: 'Teteh mengangkat gambar mahkota'},
  {file: 'sparkle_whoosh', at: wordAt('Terima') - 0.45, vol: 0.4, note: 'kamera bergeser ke Dede'},
  {file: 'pop_soft', at: wordAt('Terima') + 0.1, vol: 0.6, note: 'Dede mengangkat kartu hati'},
  {file: 'chime_cheer', at: wordAt('pelukan'), vol: 0.4, note: 'pelukan hangat: hati melayang'},
  // ---- Beat 3: lompat kompak + papan IBU TERHEBAT
  {file: 'boing', at: wordAt('Kata'), vol: 0.7, note: 'lompatan pertama'},
  {file: 'chime_cheer', at: wordAt('pahlawan'), vol: 0.55, note: 'papan bintang berkilau'},
  {file: 'boing', at: wordAt('hebat'), vol: 0.6, note: 'lompatan penekanan'},
  {file: 'boing', at: wordAt('bangga'), vol: 0.6, note: 'lompatan bangga'},
  {file: 'chime_cheer', at: wordAt('sebaik'), vol: 0.5, note: 'sparkle akhir beat'},
  // ---- Beat 4: Ayah
  {file: 'pop_soft', at: wordAt('Kedua'), vol: 0.5, note: 'Ayah muncul'},
  {file: 'chime_cheer', at: wordAt('tulus'), vol: 0.35, note: 'kalender hati menyala'},
  {file: 'pop_soft', at: wordAt('sahabat'), vol: 0.5, note: 'hati dari Ayah'},
  // ---- Beat 5: kue ulang tahun
  {file: 'candle_sparkle', at: wordAt('Ayah', 2), vol: 0.55, note: 'lilin menyala berkilau'},
  {file: 'warm_swell', at: wordAt('berdoa'), vol: 0.45, note: 'doa: Warm Swell'},
  {file: 'chime_cheer', at: wordAt('berkah'), vol: 0.35, note: 'kilau berkah'},
  // ---- Beat 6: pesta konfeti
  {file: 'confetti_pop', at: wordAt('Selamat'), vol: 0.8, note: 'ledakan konfeti'},
  {file: 'celebration_chime', at: wordAt('Selamat'), vol: 0.6, note: 'celebratory chime'},
  {file: 'confetti_pop', at: wordAt('tercinta'), vol: 0.55, note: 'konfeti kedua'},
  {file: 'boing', at: wordAt('Kami') + 0.1, vol: 0.5, note: 'lompat bersama'},
  {file: 'celebration_chime', at: wordAt('selamanya'), vol: 0.6, note: 'penutup'},
];
