/**
 * Mesin gerak Boneng: seluruh pose adalah fungsi murni dari frame (deterministik, aman untuk render paralel).
 * - Gait memakai IK 2-tulang: lutut SELALU menekuk ke depan, telapak menapak tanpa meluncur (foot-plant).
 * - Lengan berayun berlawanan dengan kaki, siku menekuk (jalan ±20-45°, lari ~90°).
 */
import {FPS, TOTAL_FRAMES, mouthAt} from './timing';
import {REST, LIMB, RigParams, EyeKind, BrowKind, HandKind, Viseme} from '../components/BonengRig';

export const SCALE = 1.9;
export const GROUND_Y = 1300;

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const ease = (x: number) => 0.5 - 0.5 * Math.cos(Math.PI * clamp(x, 0, 1));
const smooth = (x: number) => {
  const u = clamp(x, 0, 1);
  return u * u * (3 - 2 * u);
};
const rad = (d: number) => (d * Math.PI) / 180;

/** keyframe numerik dengan ease-in-out di tiap segmen */
function kf(keys: [number, number][], t: number): number {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) {
    const [t0, v0] = keys[i];
    const [t1, v1] = keys[i + 1];
    if (t < t1) return lerp(v0, v1, ease((t - t0) / (t1 - t0)));
  }
  return keys[keys.length - 1][1];
}
function hold<T>(keys: [number, T][], t: number): T {
  let v = keys[0][1];
  for (const [kt, kv] of keys) if (t >= kt) v = kv;
  return v;
}

/* =================== POSE LENGAN =================== */
type Arm = [number, number];
interface ArmPose {
  N: Arm;
  F: Arm;
  hN?: HandKind;
  hF?: HandKind;
  wave?: number; // amplitudo goyang lengan bawah dekat (derajat)
  wave2?: number; // goyang lengan jauh
  rate?: number; // Hz
}
const POSES: Record<string, ArmPose> = {
  idle: {N: [8, 22], F: [-6, 16]},
  pointUp: {N: [138, 150], F: [-8, 14], hN: 'point'},
  think: {N: [22, 175], F: [-4, 12], hN: 'fist'},
  peace: {N: [102, 182], F: [-6, 14], hN: 'peace'},
  watch: {N: [38, 112], F: [62, 120], hN: 'fist', hF: 'point', wave: 4, rate: 2.2},
  shrug: {N: [28, 130], F: [-28, 90], hN: 'open', hF: 'open', wave: 5, wave2: 5, rate: 1.4},
  slump: {N: [-2, 6], F: [-12, 6]},
  scrub: {N: [142, 196], F: [-120, -150], hN: 'open', hF: 'open', wave: 22, wave2: 22, rate: 3.2},
  freeze: {N: [150, 200], F: [-125, -158], hN: 'open', hF: 'open'},
  surprise: {N: [118, 186], F: [-118, -176], hN: 'open', hF: 'open', wave: 8, wave2: 8, rate: 7},
  cup: {N: [132, 192], F: [-4, 40], hN: 'open', hF: 'fist'},
  reach: {N: [96, 110], F: [-10, 20], hN: 'open'},
  deadpan: {N: [4, 10], F: [-6, 8], hN: 'fist', hF: 'fist'},
  point: {N: [88, 100], F: [-8, 14], hN: 'point'},
  hands_hips: {N: [38, 150], F: [-38, -100], hN: 'fist', hF: 'fist'},
  sniff: {N: [48, 172], F: [-6, 14], hN: 'open', wave: 14, rate: 4.2},
  tummy: {N: [20, -80], F: [-6, 14], hN: 'fist', wave: 9, rate: 4.5},
  selfpoint: {N: [30, -70], F: [-6, 14], hN: 'point'},
  beg: {N: [98, 108], F: [90, 100], hN: 'open', hF: 'open', wave: 9, wave2: 9, rate: 3.2},
  cheerful: {N: [125, 150], F: [-125, -150], hN: 'open', hF: 'open', wave: 8, wave2: 8, rate: 2.6},
  phone: {N: [62, 150], F: [30, 140], hN: 'fist', hF: 'fist', wave: 1.2, rate: 1.6},
  phoneRelax: {N: [44, 140], F: [20, 130], hN: 'fist', hF: 'fist', wave: 1.5, rate: 1.2},
  phoneShake: {N: [64, 152], F: [32, 142], hN: 'fist', hF: 'fist', wave: 7, rate: 9},
  phoneTremble: {N: [60, 148], F: [30, 138], hN: 'fist', hF: 'fist', wave: 3.5, rate: 15},
  windup: {N: [-70, -30], F: [-20, 10], hN: 'fist'},
  throwFwd: {N: [128, 140], F: [-20, 10], hN: 'open'},
};
const ARM_KEYS: [number, string][] = [
  [0, 'phone'], [2.4, 'phoneShake'], [3.2, 'phoneTremble'], [5.49, 'phone'], [6.11, 'phoneShake'], [7.3, 'phone'],
  [7.76, 'phoneRelax'], [11.9, 'phone'], [12.4, 'phoneShake'], [13.6, 'phone'], [14.81, 'phoneTremble'],
  [15.17, 'phoneShake'], [15.9, 'phoneTremble'], [21.28, 'phoneTremble'],
  [23.0, 'phone'], [23.43, 'phone'], [24.9, 'windup'], [25.2, 'throwFwd'], [25.6, 'surprise'], [26.7, 'surprise'],
  [27.07, 'surprise'], [27.9, 'think'], [29.7, 'point'], [31.8, 'cheerful'], [33.0, 'peace'],
];

/* =================== WAJAH =================== */
const EYES: [number, EyeKind][] = [
  [0, 'open'], [2.4, 'surprised'], [5.49, 'half'], [6.11, 'surprised'], [7.76, 'open'], [9.0, 'half'], [11.26, 'open'],
  [12.4, 'surprised'], [13.55, 'closed'], [13.75, 'surprised'], [15.17, 'surprised'], [18.41, 'open'], [20.8, 'half'], [21.28, 'surprised'],
  [23.43, 'half'], [25.16, 'closed'], [25.6, 'surprised'], [28.0, 'half'], [29.0, 'open'], [29.77, 'happy'], [31.5, 'wink'], [31.9, 'open'],
  [32.09, 'happy'], [33.0, 'open'], [33.8, 'wink'],
];
const BROWS: [number, BrowKind][] = [
  [0, 'neutral'], [2.4, 'raised'], [5.49, 'worried'], [6.11, 'raised'], [7.76, 'cheerful'], [11.26, 'neutral'], [12.4, 'raised'],
  [15.17, 'raised'], [18.41, 'neutral'], [21.28, 'raised'], [23.43, 'neutral'], [25.16, 'raised'], [28.0, 'worried'], [29.77, 'cheerful'], [32.09, 'cheerful'],
];
/** override mulut di luar kata (jeda): [t, viseme|null, open] */
const MOUTH_OVR: [number, Viseme | null, number][] = [
  [0, null, 0], [5.49, 'o', 0.45], [6.0, null, 0], [14.81, 'o', 0.6], [15.4, null, 0], [20.71, 'o', 0.5], [21.7, null, 0],
  [26.63, 'o', 0.5], [27.4, null, 0], [31.5, 'i', 0.4], [32.0, null, 0],
];
const LOOK: [number, number][] = [
  [0, 0.6], [7.76, 0.5], [15.17, 0.8], [21.28, 0.9], [25.3, 0.9], [27.07, 0.2], [29.77, 0.9], [31.8, 0], [34.0, 0],
];

/* =================== GAIT =================== */
interface Gait {
  t0: number;
  t1: number;
  mode: 'walk' | 'run';
  moves: 'x' | 'scroll';
  ramp: number;
  rampOut: number;
  xEnd?: number;
}
const GAITS: Gait[] = [
  {t0: 21.86, t1: 22.78, mode: 'run', moves: 'x', ramp: 0.12, rampOut: 0.2},
];
export const SCENES = [
  {id: 'hook', t0: 0, t1: 7.76, variant: 0, endX: 380},
  {id: 'chat', t0: 7.76, t1: 15.17, variant: 0, endX: 380},
  {id: 'front', t0: 15.17, t1: 21.28, variant: 1, endX: 380},
  {id: 'throw', t0: 21.28, t1: 27.07, variant: 2, endX: 560},
  {id: 'alasan', t0: 27.07, t1: 31.8, variant: 2, endX: 400},
  {id: 'close', t0: 31.8, t1: 40, variant: 3, endX: 400},
] as const;

const GP = {
  walk: {T: 26, X: 28, fs: 0.56, H: 2 * LIMB.THIGH * 0.972, bob: 3.2, lift: 15, armAmp: 30, elBase: 24, elGain: 26, lean: 4, ph0: 0.28},
  run: {T: 16, X: 44, fs: 0.4, H: 2 * LIMB.THIGH * 0.9, bob: 9, lift: 40, armAmp: 62, elBase: 88, elGain: 14, lean: 17, ph0: 0.2},
};

function gaitWeight(g: Gait, t: number) {
  return smooth((t - g.t0) / g.ramp) * (1 - smooth((t - (g.t1 - g.rampOut)) / g.rampOut));
}

/** IK 2 tulang (paha & betis sama panjang), lutut menekuk ke depan. koordinat relatif pinggul, y ke bawah. */
function ik(dx: number, dy: number): [number, number] {
  const L = LIMB.THIGH;
  const d = clamp(Math.hypot(dx, dy), 20, 2 * L * 0.999);
  const a = Math.atan2(dx, dy);
  const b = Math.acos(d / (2 * L));
  return [((a + b) * 180) / Math.PI, ((a - b) * 180) / Math.PI];
}

/** target pergelangan kaki (relatif pelvis) untuk satu kaki pada fase p dalam gait */
function legTarget(mode: 'walk' | 'run', p: number, H: number) {
  const g = GP[mode];
  const q = ((p % 1) + 1) % 1;
  if (q < g.fs) {
    const s = q / g.fs;
    return {x: g.X * (1 - 2 * s), y: H - LIMB.FOOT, stance: true, s};
  }
  const u = (q - g.fs) / (1 - g.fs);
  const e = ease(u);
  const lift = Math.pow(Math.sin(Math.PI * u), 1.1) * g.lift;
  return {x: lerp(-g.X, g.X, e), y: H - LIMB.FOOT - lift, stance: false, s: u};
}

/* =================== TABEL PER-FRAME =================== */
export interface WorldState {
  x: number;
  scroll: number;
  pop: number; // skala masuk
  step: boolean; // kaki menapak di frame ini (untuk SFX)
}
export const RIG: RigParams[] = [];
export const WORLD: WorldState[] = [];
export const STEP_TIMES: number[] = [];

(function build() {
  const speeds: number[] = new Array(TOTAL_FRAMES).fill(0);
  const gaitIdx: number[] = new Array(TOTAL_FRAMES).fill(-1);
  const wts: number[] = new Array(TOTAL_FRAMES).fill(0);
  GAITS.forEach((g, gi) => {
    const P = GP[g.mode];
    const vUnits = (2 * P.X) / (P.fs * P.T);
    for (let f = 0; f < TOTAL_FRAMES; f++) {
      const t = f / FPS;
      if (t >= g.t0 - 0.01 && t <= g.t1 + 0.6) {
        const w = gaitWeight(g, t);
        if (w > 0) {
          gaitIdx[f] = gi;
          wts[f] = w;
          speeds[f] = SCALE * vUnits * w;
        }
      }
    }
  });
  const cum = new Array(TOTAL_FRAMES).fill(0);
  let acc = 0;
  for (let f = 0; f < TOTAL_FRAMES; f++) {
    acc += speeds[f];
    cum[f] = acc;
  }
  // total jarak per gait
  const dist = GAITS.map((_, gi) => speeds.reduce((s, v, f) => s + (gaitIdx[f] === gi ? v : 0), 0));
  const cumG = GAITS.map((_, gi) => {
    const arr: number[] = [];
    let a2 = 0;
    for (let f = 0; f < TOTAL_FRAMES; f++) {
      if (gaitIdx[f] === gi) a2 += speeds[f];
      arr.push(a2);
    }
    return arr;
  });

  const sceneOf = (t: number) => SCENES.findIndex((s) => t >= s.t0 && t < s.t1);
  const px: number[] = [];
  const ys: number[] = [];

  let prevStance = [false, false];
  for (let f = 0; f < TOTAL_FRAMES; f++) {
    const t = f / FPS;
    const gi = gaitIdx[f];
    const g = gi >= 0 ? GAITS[gi] : undefined;
    const w = wts[f];
    const mode = g ? g.mode : 'walk';
    const P = GP[mode];

    /* ---- posisi dunia ---- */
    const si0 = sceneOf(t);
    const sc0 = SCENES[Math.max(0, si0)];
    let totalDist = 0, travelled = 0;
    GAITS.forEach((gg, k) => {
      if (sceneOf(gg.t0) === si0) {
        totalDist += dist[k];
        travelled += cumG[k][f];
      }
    });
    const x = sc0.endX - totalDist + travelled;
    const scroll = 0;

    /* ---- fase gait ---- */
    const p0 = g ? (f - g.t0 * FPS) / P.T : 0;
    const pN = p0;
    const pF = p0 + 0.5;

    /* ---- tinggi pinggul ---- */
    const idleH = 2 * LIMB.THIGH * 0.985 + LIMB.FOOT;
    let gaitH = idleH;
    if (g) {
      const bobv = P.bob * Math.cos(4 * Math.PI * (pN - P.ph0 - (mode === 'run' ? 0.25 : 0)));
      gaitH = P.H + LIMB.FOOT + bobv;
    }
    const baseH = lerp(idleH, gaitH, w);
    // aksi: lompat / berjongkok
    const J = kf(
      [
        [0, 0], [2.35, 0], [2.45, -10], [2.65, 34], [2.9, 0], [2.97, -7], [3.05, 0],
        [6.0, 0], [6.11, -6], [6.3, 36], [6.55, 0], [6.62, -6], [6.7, 0],
        [12.3, 0], [12.4, -6], [12.55, 24], [12.8, 0],
        [15.1, 0], [15.2, -8], [15.4, 40], [15.65, 0], [15.72, -6], [15.8, 0],
        [25.0, 0], [25.1, -10], [25.3, 30], [25.5, 0],
        [27.1, 0], [27.2, -6], [27.35, 30], [27.6, 0],
        [29.7, 0], [29.8, -6], [29.95, 28], [30.2, 0],
        [32.0, 0], [32.1, -6], [32.3, 36], [32.55, 0], [32.6, -6], [32.7, 0],
      ] as [number, number][],
      t,
    );
    // jalan masuk pop-in awal
    const pelvisH = baseH + J;
    const ankleBaseH = baseH;

    /* ---- target kaki ---- */
    const sway = Math.sin(t * 1.7) * 3.2 * (1 - w);
    const pxs = sway + (t > 9.0 && t < 11.6 ? Math.sin(t * 5.2) * 0.0 : 0);
    const idleN = {x: 16 - pxs, y: ankleBaseH - LIMB.FOOT};
    const idleF = {x: -16 - pxs, y: ankleBaseH - LIMB.FOOT};
    // mengetuk-ngetukkan kaki saat menunggu (scene teras)
    const tap = 0;
    const tN = g ? legTarget(mode, pN, gaitH) : null;
    const tF = g ? legTarget(mode, pF, gaitH) : null;
    const ankN = {
      x: lerp(idleN.x, tN ? tN.x - pxs * 0 + 6 : idleN.x, w),
      y: lerp(idleN.y - tap, tN ? tN.y : idleN.y, w),
    };
    const ankF = {
      x: lerp(idleF.x, tF ? tF.x - 6 : idleF.x, w),
      y: lerp(idleF.y, tF ? tF.y : idleF.y, w),
    };
    // lompat: pelvis naik, kaki mengikuti dengan tekukan; jongkok: kaki tetap menapak
    if (J > 0) {
      ankN.y -= J * 0 + 0;
      ankN.y = ankleBaseH - LIMB.FOOT - 2;
      ankF.y = ankleBaseH - LIMB.FOOT - 2;
      ankN.x += 6;
      ankF.x -= 6;
    } else if (J < 0) {
      ankN.y += J;
      ankF.y += J;
    }
    const legN = ik(ankN.x - 8, ankN.y);
    const legF = ik(ankF.x + 8, ankF.y);
    // sepatu: ujung turun saat tolak, naik saat tumit menapak
    const footN = clamp(-0.55 * legN[1], -28, 34);
    const footF = clamp(-0.55 * legF[1], -28, 34);

    /* ---- lengan ---- */
    const ak = hold(ARM_KEYS, t);
    const aiIdx = ARM_KEYS.findIndex(([kt]) => kt === ARM_KEYS.filter(([kt2]) => t >= kt2).pop()![0]);
    const prevName = ARM_KEYS[Math.max(0, aiIdx - 1)][1];
    const curP = POSES[ak];
    const prevP = POSES[prevName];
    const uA = ease((t - ARM_KEYS[aiIdx][0]) / 0.26);
    const mixArm = (a: Arm, b: Arm): Arm => [lerp(a[0], b[0], uA), lerp(a[1], b[1], uA)];
    let armN = mixArm(prevP.N, curP.N);
    let armF = mixArm(prevP.F, curP.F);
    const rate = curP.rate ?? 3;
    const osc = Math.sin(t * rate * Math.PI * 2);
    armN = [armN[0], armN[1] + (curP.wave ?? 0) * osc * uA];
    armF = [armF[0], armF[1] + (curP.wave2 ?? 0) * Math.sin(t * rate * Math.PI * 2 + 1.7) * uA];
    // jeda nafas: ayunan halus idle
    const idleSw = Math.sin(t * 1.3) * 2.5;
    armN = [armN[0] + idleSw * (1 - w), armN[1]];
    armF = [armF[0] - idleSw * (1 - w), armF[1]];
    // ayun lengan berlawanan dengan kaki, siku menekuk
    if (g) {
      const sN = clamp(-(tN!.x - 0) / P.X, -1.25, 1.25); // kaki dekat di depan -> lengan dekat ke belakang
      const sF = -sN;
      const swing = (s: number): Arm => {
        const a = 4 + P.armAmp * s * (mode === 'run' ? 0.95 : 0.8);
        const el = P.elBase + P.elGain * Math.max(0, s);
        return [a, a + el];
      };
      const gN = swing(sN);
      const gF = swing(sF);
      armN = [lerp(armN[0], gN[0], w), lerp(armN[1], gN[1], w)];
      armF = [lerp(armF[0], gF[0], w), lerp(armF[1], gF[1], w)];
    }
    const handN = curP.hN ?? 'open';
    const handF = curP.hF ?? 'open';
    const gaitHandN: HandKind = w > 0.5 ? 'fist' : handN;
    const gaitHandF: HandKind = w > 0.5 ? 'fist' : handF;

    /* ---- badan atas & kepala ---- */
    const lean =
      P.lean * w +
      kf([[0, 0], [2.4, 0], [2.6, -9], [3.2, -4], [5.4, 0], [8.2, 0], [8.6, -9], [11.3, -9], [11.9, 0],
          [15.15, 0], [15.3, -10], [15.8, -3], [24.9, 0], [25.0, -14], [25.2, 12], [25.5, 0], [29.7, 0], [29.9, 5], [30.3, 0]], t) +
      Math.sin(t * 2.1) * 0.8;
    const breathe = 1 + 0.012 * Math.sin(t * 2 * Math.PI * 0.62);
    const mo = mouthAt(t);
    let ovr = MOUTH_OVR[0];
    for (const e of MOUTH_OVR) if (t >= e[0]) ovr = e;
    let mouth: Viseme = mo.v;
    let mouthOpen = mo.open;
    if (!mo.speaking && ovr[1]) {
      mouth = ovr[1];
      mouthOpen = ovr[2];
    }
    if (!mo.speaking && !ovr[1]) {
      mouth = 'smile';
      mouthOpen = 0;
    }
    const look = kf(LOOK, t);
    const headTilt =
      2.2 * Math.sin(t * 1.15) +
      (mo.speaking ? 1.6 * Math.sin(t * 6.3) * mo.open : 0) +
      kf([[0, 0], [8.5, 0], [9.0, 5], [11.2, 5], [11.8, 0], [18.4, 0], [18.8, -6], [20.7, -6], [21.2, 0], [28.0, 0], [28.3, 6], [29.5, 6], [29.8, 0], [33.2, 0], [33.4, 5], [34.8, 5]], t) -
      0.45 * (g ? Math.sin(2 * Math.PI * p0 * 2) * 3 * w : 0);
    const headNod =
      (mo.speaking ? -2.5 * mo.open : 0) + (g ? -Math.abs(Math.sin(2 * Math.PI * p0)) * 3 * w : 0) +
      kf([[18.4, 0], [18.8, 5], [20.6, 5], [21.0, 0]], t);

    const foam = 0;
    const excl = kf([[2.4, 0], [2.5, 1.2], [2.7, 1], [3.2, 0], [6.11, 0], [6.2, 1.2], [6.5, 1], [7.0, 0], [12.4, 0], [12.5, 1.2], [12.8, 1], [13.3, 0],
      [15.2, 0], [15.3, 1.2], [15.6, 1], [16.1, 0], [21.9, 0], [22.0, 1.2], [22.4, 1], [22.8, 0], [27.1, 0], [27.2, 1.2], [27.6, 1], [28.1, 0]], t);
    const sweatActive = kf([[15.5, 0], [15.9, 1], [20.9, 1], [21.3, 0], [27.3, 0], [27.7, 1], [29.5, 1], [29.8, 0]], t);
    const sweat = sweatActive * ((t * 0.9) % 1);
    const sparkle = kf([[13.55, 0], [13.65, 1], [14.1, 1], [14.3, 0], [29.8, 0], [29.9, 1], [30.6, 1], [30.8, 0], [32.1, 0], [32.3, 1], [34.9, 1]], t);

    // squash & stretch
    let sq: [number, number] = [1, 1];
    for (const [a, b] of [[2.9, 3.1], [6.55, 6.75], [12.8, 13.0], [15.65, 15.85], [25.5, 25.7], [27.6, 27.8], [30.2, 30.4], [32.55, 32.75]]) {
      if (t > a && t < b) {
        const u = (t - a) / (b - a);
        sq = [lerp(1.1, 1, ease(u)), lerp(0.88, 1, ease(u))];
      }
    }

    // langkah (SFX)
    const stN = !!tN && tN.stance && w > 0.35;
    const stF = !!tF && tF.stance && w > 0.35;
    if (stN && !prevStance[0] && f > 0) STEP_TIMES.push(t);
    if (stF && !prevStance[1] && f > 0) STEP_TIMES.push(t);
    prevStance = [stN, stF];

    const pop = t < 0.42 ? 1 + 0.1 * Math.sin(Math.min(1, t / 0.42) * Math.PI) - (1 - ease(t / 0.2)) * 0.3 : 1;

    px.push(x);
    ys.push(pelvisH);
    WORLD.push({x, scroll, pop, step: stN || stF});
    RIG.push({
      ...REST,
      pelvisH,
      px: pxs,
      lean,
      breathe,
      legN,
      legF,
      footN,
      footF,
      splay: 1 - w,
      armN,
      armF,
      handN: gaitHandN,
      handF: gaitHandF,
      headTilt,
      headNod,
      look,
      eyes: hold(EYES, t),
      brows: hold(BROWS, t),
      mouth,
      mouthOpen,
      foam,
      sweat,
      excl,
      sparkle,
      squash: sq,
      frame: f,
    });
  }

  /* ---- gerak sekunder (pegas): kuncir, ahoge, rok, tas, busa ---- */
  const sp = (target: (f: number) => number, k: number, c: number) => {
    let th = 0,
      v = 0;
    const out: number[] = [];
    for (let f = 0; f < TOTAL_FRAMES; f++) {
      const a = k * (target(f) - th) - c * v;
      v += a;
      th += v;
      out.push(th);
    }
    return out;
  };
  const vx = (f: number) => speeds[f] * (gaitIdx[f] >= 0 && GAITS[gaitIdx[f]].moves === 'scroll' ? 1 : 1);
  const vy = (f: number) => (f > 0 ? ys[f] - ys[f - 1] : 0);
  const pigT = (f: number) => clamp(vx(f) * 1.6, -2, 40) - clamp(vy(f) * 1.2, -14, 14) + 1.6 * Math.sin(f / FPS * 1.8);
  const pigN = sp(pigT, 0.12, 0.17);
  const pigF = sp((f) => pigT(f) * 0.9 + 1.4 * Math.sin(f / FPS * 2.3 + 1), 0.1, 0.16);
  const ahoge = sp((f) => clamp(vx(f) * 2.2, 0, 50) - clamp(vy(f) * 1.6, -20, 20) + 2 * Math.sin(f / FPS * 2.6), 0.14, 0.15);
  const skirt = sp((f) => clamp(vx(f) * 0.8, 0, 22) + clamp(vy(f) * 0.8, -8, 8) + 1.2 * Math.sin(f / FPS * 1.9), 0.12, 0.2);
  const bag = sp((f) => clamp(vx(f) * 1.3, 0, 32) - clamp(vy(f) * 1.2, -14, 14), 0.1, 0.14);
  const foamJ = sp((f) => Math.min(1, Math.abs(vy(f)) * 0.5 + vx(f) * 0.05), 0.2, 0.3);
  for (let f = 0; f < TOTAL_FRAMES; f++) {
    RIG[f].pigN = pigN[f];
    RIG[f].pigF = pigF[f];
    RIG[f].ahoge = ahoge[f];
    RIG[f].skirt = skirt[f];
    RIG[f].bag = bag[f];
    RIG[f].foamJ = clamp(Math.abs(foamJ[f]) + (RIG[f].foam > 0 && (f / FPS > 15 && f / FPS < 16.5) ? 0.6 : 0), 0, 1);
  }
})();

export const rigAt = (f: number) => RIG[clamp(f, 0, TOTAL_FRAMES - 1)];
export const worldAt = (f: number) => WORLD[clamp(f, 0, TOTAL_FRAMES - 1)];
