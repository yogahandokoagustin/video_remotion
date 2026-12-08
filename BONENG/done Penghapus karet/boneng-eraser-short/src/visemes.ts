export type Viseme =
  | 'mouth_smile'
  | 'mouth_a'
  | 'mouth_i'
  | 'mouth_u'
  | 'mouth_e'
  | 'mouth_o'
  | 'mouth_mbp';

/**
 * Petakan huruf kata bahasa Indonesia ke urutan bentuk mulut.
 * a->A, i/y->I, u/w->U, e->E, o->O, m/b/p->MBP (bibir tertutup). "ng" dilewati.
 * Konsonan lain mempertahankan bentuk sebelumnya agar gerak mulut tidak berkedip.
 */
export const wordToIndonesianVisemes = (word: string): Viseme[] => {
  const w = word.toLowerCase().replace(/[^a-z]/g, '');
  const out: Viseme[] = [];
  const push = (v: Viseme) => {
    if (out[out.length - 1] !== v) out.push(v);
  };
  for (let i = 0; i < w.length; i++) {
    const c = w[i];
    if (c === 'n' && w[i + 1] === 'g') {
      i++;
      continue;
    }
    if (c === 'a') push('mouth_a');
    else if (c === 'i' || c === 'y') push('mouth_i');
    else if (c === 'u' || c === 'w') push('mouth_u');
    else if (c === 'e') push('mouth_e');
    else if (c === 'o') push('mouth_o');
    else if (c === 'm' || c === 'b' || c === 'p') push('mouth_mbp');
  }
  return out.length ? out : ['mouth_a'];
};
