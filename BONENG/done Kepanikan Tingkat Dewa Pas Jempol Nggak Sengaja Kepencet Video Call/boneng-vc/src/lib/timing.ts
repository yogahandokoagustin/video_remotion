import timing from '../data/timing.json';
import type {Caption} from '@remotion/captions';
import type {Viseme} from '../components/BonengRig';

export const FPS = 30;
/** Durasi asli narasi.mp3 (ffprobe) = 34.584 s — jangan diganti angka sembarang agar caption tidak drift. */
export const AUDIO_SECONDS = 34.584;
export const TOTAL_FRAMES = Math.ceil(AUDIO_SECONDS * FPS);

export type Word = {raw: string; line: number; start: number; end: number; punct: string};
export const WORDS = timing.words as Word[];
export const ENV = timing.env as number[]; // amplitudo suara, 100 sampel/detik

const clean = (w: string) => w.toLowerCase().replace(/[.,:;]+$/g, '');

/** Caption[] kanonik @remotion/captions (ms, spasi di depan kata ke-2 dst). */
export const CAPTIONS: Caption[] = WORDS.map((w, i) => ({
  text: (i === 0 ? '' : ' ') + clean(w.raw),
  startMs: Math.round(w.start * 1000),
  endMs: Math.round(w.end * 1000),
  timestampMs: Math.round(((w.start + w.end) / 2) * 1000),
  confidence: null,
}));

/** Halaman caption: maks 3 kata / 16 huruf, putus di tanda baca & jeda suara. */
export type CapPage = {words: number[]; startMs: number; endMs: number};
export const CAP_PAGES: CapPage[] = (() => {
  const pages: CapPage[] = [];
  let cur: number[] = [];
  const flush = () => {
    if (!cur.length) return;
    pages.push({words: cur, startMs: CAPTIONS[cur[0]].startMs, endMs: CAPTIONS[cur[cur.length - 1]].endMs});
    cur = [];
  };
  CAPTIONS.forEach((c, i) => {
    const len = cur.reduce((n, k) => n + CAPTIONS[k].text.trim().length + 1, 0) + c.text.trim().length;
    const gap = i > 0 ? c.startMs - CAPTIONS[i - 1].endMs : 0;
    if (cur.length >= 3 || len > 17 || gap > 350) flush();
    cur.push(i);
    if (/[.,:!?]$/.test(WORDS[i].raw)) flush();
  });
  flush();
  return pages;
})();

/* ---------- Lip-sync vokal Indonesia ---------- */
export function wordToIndonesianVisemes(raw: string): Viseme[] {
  const w = raw.toLowerCase().replace(/[^a-z]/g, '');
  if (w === 'cod') return ['e', 'o', 'e'];
  if (w === 'hp') return ['a', 'e'];
  const out: Viseme[] = [];
  const push = (v: Viseme) => {
    if (out[out.length - 1] !== v) out.push(v);
  };
  for (let i = 0; i < w.length; i++) {
    const ch = w[i];
    if ('aiueo'.includes(ch)) push(ch as Viseme);
    else if (ch === 'y') push('i');
    else if (ch === 'w') push('u');
    else if ('mbp'.includes(ch)) {
      // bilabial hanya terlihat jika di awal kata atau diapit vokal
      if (i === 0 || 'aiueo'.includes(w[i - 1])) push('mbp');
    }
  }
  if (!out.length) out.push('e');
  return out;
}
const WORD_VIS = WORDS.map((w) => wordToIndonesianVisemes(w.raw));

export function mouthAt(t: number): {v: Viseme; open: number; speaking: boolean} {
  const idx = Math.min(ENV.length - 1, Math.max(0, Math.floor(t * 100)));
  const env = ((ENV[idx - 1] ?? ENV[idx]) + ENV[idx] + (ENV[idx + 1] ?? ENV[idx])) / 3;
  const open = Math.max(0, Math.min(1, Math.pow(Math.min(1.1, env), 0.85)));
  for (let i = 0; i < WORDS.length; i++) {
    const w = WORDS[i];
    if (t >= w.start && t < w.end + 0.04) {
      const seq = WORD_VIS[i];
      const k = Math.min(seq.length - 1, Math.floor(((t - w.start) / Math.max(0.05, w.end - w.start)) * seq.length));
      const v = seq[k];
      return {v, open: v === 'mbp' ? 0 : Math.max(0.25, open), speaking: true};
    }
  }
  return {v: 'smile', open: 0, speaking: false};
}
