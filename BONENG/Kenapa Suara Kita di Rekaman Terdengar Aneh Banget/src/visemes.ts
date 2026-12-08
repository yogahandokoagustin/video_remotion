export type Viseme = 'a' | 'i' | 'u' | 'e' | 'o' | 'mbp';

/** Petakan huruf kata Indonesia -> deretan viseme (vokal + bilabial M/B/P). */
export const wordToIndonesianVisemes = (word: string): Viseme[] => {
  const w = word.toLowerCase().replace(/[^a-z]/g, '');
  const out: Viseme[] = [];
  const push = (v: Viseme) => {
    if (out[out.length - 1] !== v) out.push(v);
  };
  if (w === 'hp') return ['a', 'e']; // "ha-pe"
  for (const ch of w) {
    if (ch === 'a') push('a');
    else if (ch === 'i' || ch === 'y') push('i');
    else if (ch === 'u' || ch === 'w') push('u');
    else if (ch === 'e') push('e');
    else if (ch === 'o') push('o');
    else if (ch === 'm' || ch === 'b' || ch === 'p') push('mbp');
  }
  return out.length ? out : ['a'];
};
