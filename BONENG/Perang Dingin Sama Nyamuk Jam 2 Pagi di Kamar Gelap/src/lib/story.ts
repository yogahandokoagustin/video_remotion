import type {ArmPose, EyeKind, BrowKind} from '../BonengRig';

type KF<T> = [number, T][];
/** nilai kunci terakhir yang sudah lewat (tabel pose/ekspresi) */
export const at = <T,>(k: KF<T>, t: number): T => {
  let v = k[0][1];
  for (const [a, b] of k) {
    if (t >= a) v = b;
    else break;
  }
  return v;
};
const smooth = (x: number) => x * x * (3 - 2 * x);
/** interpolasi numerik mulus antar kunci */
export const num = (k: KF<number>, t: number): number => {
  if (t <= k[0][0]) return k[0][1];
  for (let i = 0; i < k.length - 1; i++) {
    const [a, va] = k[i], [b, vb] = k[i + 1];
    if (t >= a && t < b) return va + (vb - va) * smooth((t - a) / (b - a));
  }
  return k[k.length - 1][1];
};

export const DUR = 43.08;
export type SceneId = 'gelap1' | 'terang1' | 'tidur' | 'perang' | 'kosong' | 'twist' | 'cta';
export const SCENES: {id: SceneId; t0: number; t1: number; wipe: boolean}[] = [
  {id: 'gelap1', t0: 0, t1: 5.45, wipe: false},
  {id: 'terang1', t0: 5.45, t1: 9.4, wipe: false},
  {id: 'tidur', t0: 9.4, t1: 18.0, wipe: false},
  {id: 'perang', t0: 18.0, t1: 24.4, wipe: false},
  {id: 'kosong', t0: 24.4, t1: 32.3, wipe: true},
  {id: 'twist', t0: 32.3, t1: 37.5, wipe: true},
  {id: 'cta', t0: 37.5, t1: 60, wipe: true},
];
export const WIPES = SCENES.filter((s) => s.wipe).map((s) => s.t0);
/** lampu kamar menyala */
export const LIGHT_ON: [number, number][] = [[5.45, 9.4], [18.0, 33.2]];
export const lightOn = (t: number) => LIGHT_ON.some(([a, b]) => t >= a && t < b);
export const LIGHT_EVENTS: [number, boolean][] = [[5.45, true], [9.4, false], [18.0, true], [33.2, false]];

export const ARMS: KF<ArmPose> = [
  [0, 'idle'], [3.8, 'point'], [5.1, 'idle'], [7.9, 'thinking'], [9.4, 'idle'], [13.6, 'point'], [15.85, 'cheerful'], [17.55, 'idle'],
  [18.1, 'wave'], [24.45, 'thinking'], [32.33, 'point'], [33.5, 'idle'], [37.57, 'cheerful'], [39.6, 'idle'], [41.97, 'cheerful'],
];
export const EYES: KF<EyeKind> = [
  [0, 'half'], [3.8, 'surprised'], [4.6, 'half'], [5.5, 'open'], [7.9, 'open'], [8.8, 'half'], [10.5, 'closed'], [11.55, 'half'],
  [11.97, 'surprised'], [13.0, 'open'], [14.6, 'half'], [15.85, 'surprised'], [17.2, 'half'], [18.0, 'open'], [24.5, 'half'], [31.6, 'surprised'],
  [32.4, 'open'], [33.3, 'half'], [34.4, 'surprised'], [35.4, 'half'], [37.57, 'open'], [39.7, 'closed'], [41.97, 'wink'],
];
export const BROWS: KF<BrowKind> = [
  [0, 'neutral'], [3.8, 'raised'], [4.8, 'neutral'], [5.5, 'raised'], [9.0, 'neutral'], [11.97, 'raised'], [13.0, 'neutral'], [15.85, 'raised'],
  [17.4, 'neutral'], [18.0, 'cheerful'], [24.45, 'raised'], [32.3, 'neutral'], [34.4, 'raised'], [35.6, 'neutral'], [37.57, 'raised'], [39.7, 'neutral'], [41.97, 'cheerful'],
];
/** apakah mulut bicara (lip-sync dari narasi); senyum gigi kelinci saat jeda otomatis */
export const TALKING = true;

/** offset vertikal Boneng (px, negatif = naik): duduk di kasur = +40, berdiri di kasur = 0 */
export const DY: KF<number> = [
  [0, 40], [11.95, 40], [12.08, -5], [12.3, 40],
  [17.99, 40], [18.12, -60], [18.35, -170], [18.65, -40], [18.8, 0],
  [22.6, 0], [22.75, -40], [22.95, 0],
  [31.6, 0], [31.7, -25], [31.85, 0],
  [33.9, 0], [34.2, 40], [34.4, 40], [34.47, 5], [34.65, 40],
  [37.9, 40], [37.97, 22], [38.1, 40], [38.4, 40], [38.47, 22], [38.6, 40], [38.9, 40], [38.97, 22], [39.1, 40], [39.3, 40], [39.37, 22], [39.5, 40],
];
export const sitting = (t: number) => t < 18.05 || t >= 34.0;
export const ROT = (t: number) => {
  let r = 0;
  if (t > 15.85 && t < 17.5) r += 4 * Math.sin(t * 20);
  if (t > 36.2 && t < 36.93) r += -7 * Math.sin(((t - 36.2) / 0.73) * Math.PI);
  if (t > 34.4 && t < 37.5) r += -2.5;
  if (t > 18.3 && t < 18.7) r += -8;
  return r;
};
export const SHAKE = (t: number) => {
  if (t > 3.8 && t < 5.0) return 3 * Math.sin(t * 55);
  if (t > 11.97 && t < 12.3) return 8 * Math.sin(t * 70);
  if (t > 15.85 && t < 17.46) return 6 * Math.sin(t * 60);
  if (t > 34.4 && t < 34.8) return 8 * Math.sin(t * 70);
  return 0;
};
export const SQUASH = (t: number): [number, number] => {
  const k = t - 18.65;
  if (k > 0 && k < 0.25) return [1 + 0.12 * Math.sin((k / 0.25) * Math.PI), 1 - 0.12 * Math.sin((k / 0.25) * Math.PI)];
  return [1, 1];
};
export const FLIP: KF<number> = [[0, 1], [25.4, -1], [27.4, 1], [29.0, -1], [30.4, 1]];

/** kamera menyapu tembok kosong 24.5–31.6 (latar bergeser, Boneng & kasur tetap) */
export const PAN_X: KF<number> = [[0, 0], [24.6, 0], [26.0, 260], [26.9, 260], [28.6, -260], [29.2, -260], [29.6, 0], [31.6, 0]];
export const PAN_Y: KF<number> = [[0, 0], [29.2, 0], [30.2, 330], [31.0, 330], [31.6, 0]];

/** selimut: top Y panel (px layar) dan visibilitas */
export const BLANKET_TOP = (t: number): number =>
  num([[0, 1115], [39.95, 1115], [40.6, 975], [41.9, 975], [42.4, 1115]], t);
export const BLANKET_ON = (t: number) => t < 18.0 || t >= 34.2;

/** posisi pegangan raket pada kanvas rig 1024 per pose + sudut kepala raket (derajat; 0 = kepala ke atas) */
export const RACKET_HAND: Record<ArmPose, {x: number; y: number; rot: number}> = {
  idle: {x: 661, y: 747, rot: 160},
  wave: {x: 741, y: 425, rot: 30},
  point: {x: 423, y: 743, rot: 200},
  thinking: {x: 627, y: 703, rot: 195},
  cheerful: {x: 819, y: 500, rot: 25},
  peace: {x: 715, y: 497, rot: 0},
};
export const RACKET_ON = (t: number) => t >= 18.15 && t < 34.0;

/** posisi nyamuk (px layar) */
export const mosquitoAt = (t: number): {x: number; y: number; s: number; rot: number; vis: boolean; face: number} => {
  const hov = (b: number) => ({x: 880 + 20 * Math.sin(t * 9 + b), y: 790 + 16 * Math.cos(t * 7.3 + b), s: 1.8, rot: 6 * Math.sin(t * 5), vis: true, face: -1});
  if (t < 5.5) return hov(0);
  if (t < 7.9) {
    const u = (t - 5.5) / 2.4;
    const e = smooth(Math.min(1, u));
    return {x: 880 - 590 * e + 12 * Math.sin(t * 14), y: 790 - 240 * e, s: 1.3 - 0.75 * e, rot: -10, vis: true, face: -1};
  }
  if (t < 11.97) return {x: 0, y: 0, s: 0, rot: 0, vis: false, face: -1};
  if (t < 12.6) {
    const e = smooth((t - 11.97) / 0.63);
    return {x: -90 + 1020 * e, y: 430 + 360 * e + 30 * Math.sin(t * 20), s: 1.3, rot: 0, vis: true, face: -1};
  }
  if (t < 15.85) return hov(1);
  if (t < 17.46) {
    const a = (t - 15.85) * 7.5;
    return {x: 540 + 410 * Math.cos(a), y: 740 + 260 * Math.sin(a), s: 1.5, rot: (Math.cos(a) > 0 ? 8 : -8), vis: true, face: -Math.sign(Math.sin(a + 1.57) || 1)};
  }
  if (t < 18.0) return hov(2);
  if (t < 18.3) {
    const e = (t - 18.0) / 0.3;
    return {x: 930 + 400 * e, y: 790 - 900 * e, s: 1.3, rot: -30, vis: true, face: -1};
  }
  if (t < 34.4) return {x: 0, y: 0, s: 0, rot: 0, vis: false, face: -1};
  const e = Math.min(1, (t - 34.4) / 0.25);
  const base = {x: 880 + 20 * Math.sin(t * 9) + 400 * (1 - smooth(e)), y: 790 + 16 * Math.cos(t * 7.3), s: 1.8 * Math.max(0.3, e), rot: 6 * Math.sin(t * 5), vis: true, face: -1};
  // menghindar tepukan
  for (const c of [37.97, 38.47, 38.97, 39.37]) {
    const k = t - c;
    if (k > 0 && k < 0.4) base.x += 120 * Math.exp(-k * 7) * Math.sin(k * 14);
  }
  return base;
};
