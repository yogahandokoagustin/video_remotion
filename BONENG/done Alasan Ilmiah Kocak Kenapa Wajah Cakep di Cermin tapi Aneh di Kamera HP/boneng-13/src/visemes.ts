import type {Caption} from '@remotion/captions';

export type Viseme = 'smile' | 'a' | 'i' | 'u' | 'e' | 'o' | 'mbp';

/** Vokal & bilabial bahasa Indonesia -> bentuk mulut */
export const wordToIndonesianVisemes = (word: string): Viseme[] => {
  const w = word.toLowerCase().replace(/[^a-z]/g, '');
  const out: Viseme[] = [];
  for (let i = 0; i < w.length; i++) {
    const ch = w[i];
    let v: Viseme | null = null;
    if (ch === 'a') v = 'a';
    else if (ch === 'i' || ch === 'y') v = 'i';
    else if (ch === 'u' || ch === 'w') v = 'u';
    else if (ch === 'e') v = 'e';
    else if (ch === 'o') v = 'o';
    else if (ch === 'm' || ch === 'b' || ch === 'p') v = 'mbp';
    if (v && out[out.length - 1] !== v) out.push(v);
  }
  return out;
};

/** Mulut aktif pada waktu tertentu (ms); jeda -> smile */
export const visemeAt = (captions: Caption[], ms: number): Viseme => {
  for (const c of captions) {
    if (ms >= c.startMs && ms < c.endMs) {
      const seq = wordToIndonesianVisemes(c.text);
      if (seq.length === 0) return 'smile';
      const p = (ms - c.startMs) / Math.max(1, c.endMs - c.startMs);
      return seq[Math.min(seq.length - 1, Math.floor(p * seq.length))];
    }
  }
  return 'smile';
};
