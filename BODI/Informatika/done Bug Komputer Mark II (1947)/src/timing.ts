import {FPS} from './utils';

/** Batas klip (detik, global). Dipotong di jeda napas narasi agar tiap klip utuh dengan kalimatnya. */
export const SCENE_T = [0, 14.3, 23.83, 33.7, 42.73, 54.5, 66];
export const TOTAL_FRAMES = Math.round(SCENE_T[6] * FPS); // 1980 = 66 dtk (narasi 65.66 dtk)
export const fr = (s: number) => Math.round(s * FPS);

/**
 * Siklus "menutup -> terganjal -> memantul -> terbuka lagi" (sakelar relay / pintu).
 * Kembalikan sudut pada waktu t (detik lokal). Benturan terjadi pada start + (k + HIT) * period.
 */
export const HIT = 0.45;
export const bounce = (t: number, start: number, period: number, open: number, shut: number, reb: number) => {
  const u = (t - start) / period;
  if (u < 0) return open;
  const c = u - Math.floor(u);
  if (c < HIT) {
    const k = c / HIT;
    return open + (shut - open) * k * k;
  }
  if (c < HIT + 0.1) return shut + (reb - shut) * Math.sin(((c - HIT) / 0.1) * (Math.PI / 2));
  if (c < HIT + 0.4) {
    const k = (c - HIT - 0.1) / 0.3;
    return reb + (open - reb) * (k * k * (3 - 2 * k));
  }
  return open;
};
export const hitTimes = (start: number, period: number, end: number) => {
  const out: number[] = [];
  for (let k = 0; start + (k + HIT) * period < end; k++) out.push(start + (k + HIT) * period);
  return out;
};

export const S4 = {start: 0.5, period: 0.9, open: -14, shut: 0, reb: -7};
export const S5 = {start: 0.4, period: 1.5};
