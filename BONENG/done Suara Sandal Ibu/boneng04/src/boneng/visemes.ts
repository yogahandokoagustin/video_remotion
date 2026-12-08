import {CAPTIONS} from '../data/clips';

export type Viseme = 'a' | 'i' | 'u' | 'e' | 'o' | 'mbp';

/** Petakan huruf kata Indonesia ke viseme: vokal a/i/u/e/o + konsonan bilabial m/b/p */
export const wordToIndonesianVisemes = (word: string): Viseme[] => {
  const w = word.toLowerCase().replace(/[^a-z]/g, '');
  const out: Viseme[] = [];
  const push = (v: Viseme) => {
    if (out[out.length - 1] !== v) out.push(v);
  };
  for (const ch of w) {
    if (ch === 'a') push('a');
    else if (ch === 'i' || ch === 'y') push('i');
    else if (ch === 'u' || ch === 'w') push('u');
    else if (ch === 'e') push('e');
    else if (ch === 'o') push('o');
    else if (ch === 'm' || ch === 'b' || ch === 'p') push('mbp');
  }
  return out.length ? out : ['e'];
};

/** viseme (atau 'smile' saat jeda) pada detik absolut t. Setiap viseme bertahan minimal ~3 frame agar tidak "bergetar". */
export const mouthAt = (t: number, fps = 30): Viseme | 'smile' => {
  const ms = t * 1000;
  const c = CAPTIONS.find((k) => ms >= k.startMs && ms < k.endMs);
  if (!c) return 'smile';
  const vis = wordToIndonesianVisemes(c.text);
  const frames = Math.max(1, Math.round(((c.endMs - c.startMs) / 1000) * fps));
  const n = Math.max(1, Math.min(vis.length, Math.floor(frames / 3)));
  const p = (ms - c.startMs) / (c.endMs - c.startMs);
  const idx = Math.min(n - 1, Math.floor(p * n));
  // ambil n viseme yang tersebar merata dari urutan penuh
  const pick = vis[Math.min(vis.length - 1, Math.round((idx / Math.max(1, n - 1)) * (vis.length - 1)))];
  return pick;
};
