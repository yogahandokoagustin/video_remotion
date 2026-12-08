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
  desk: {N: [40, 92], F: [22, 92], hN: 'fist', hF: 'fist'},
  write: {N: [44, 96], F: [22, 92], hN: 'fist', hF: 'fist', wave: 3, rate: 4},
  clench: {N: [38, 148], F: [18, 140], hN: 'fist', hF: 'fist', wave: 2.5, rate: 14},
  pinch: {N: [140, 202], F: [22, 94], hN: 'peace', hF: 'fist', wave: 1.5, rate: 12},
  rub: {N: [140, 200], F: [22, 94], hN: 'open', hF: 'fist', wave: 9, rate: 6},
  ears: {N: [158, 228], F: [-158, -228], hN: 'open', hF: 'open', wave: 1.5, wave2: 1.5, rate: 11},
  covermouth: {N: [150, 212], F: [22, 92], hN: 'open', hF: 'fist'},
};
const ARM_KEYS: [number, string][] = [
  [0, 'idle'], [0.3, 'pointUp'], [1.9, 'idle'], [3.0, 'shrug'], [4.1, 'idle'], [4.9, 'ears'], [8.5, 'idle'],
  [11.9, 'reach'], [13.4, 'surprise'], [14.75, 'ears'], [19.2, 'idle'], [20.3, 'shrug'], [21.7, 'pointUp'], [25.9, 'idle'],
  [26.4, 'ears'], [32.11, 'surprise'], [33.9, 'ears'], [35.6, 'idle'], [36.0, 'peace'],
];

/* =================== WAJAH =================== */
const EYES: [number, EyeKind][] = [
  [0, 'open'], [1.8, 'half'], [2.5, 'happy'], [3.0, 'half'], [4.1, 'open'], [4.9, 'surprised'], [5.7, 'closed'], [8.2, 'half'],
  [11.0, 'open'], [12.45, 'surprised'], [14.75, 'closed'], [17.5, 'half'], [20.3, 'open'], [22.5, 'half'], [25.8, 'open'],
  [26.47, 'closed'], [30.76, 'half'], [32.11, 'surprised'], [34.0, 'closed'], [35.0, 'surprised'], [35.6, 'half'], [36.2, 'open'],
  [39.4, 'wink'],
];
const BROWS: [number, BrowKind][] = [
  [0, 'cheerful'], [4.1, 'raised'], [8.75, 'worried'], [12.45, 'raised'], [14.75, 'worried'], [20.3, 'neutral'], [26.47, 'worried'],
  [32.11, 'raised'], [35.6, 'neutral'], [39.4, 'cheerful'],
];
/** override mulut di luar kata (jeda): [t, viseme|null, open] */
const MOUTH_OVR: [number, Viseme | null, number][] = [
  [0, null, 0], [14.0, 'o', 0.5], [14.75, null, 0], [25.74, 'mbp', 0.05], [26.47, null, 0], [30.12, 'mbp', 0.05], [30.76, null, 0],
  [35.41, 'o', 0.5], [35.76, null, 0],
];
const LOOK: [number, number][] = [
  [0, 0.4], [11.8, 0.4], [12.0, 0.9], [14.9, 0.9], [15.2, 0.4],
];

/* =================== GAIT =================== */
interface Gait {
  t0: number;
  t1: number;
  mode: 'walk' | 'run' | 'sneak';
  moves: 'x' | 'scroll';
  ramp: number;
  rampOut: number;
  xEnd?: number;
}
const GAITS: Gait[] = [
  {t0: 8.95, t1: 11.95, mode: 'sneak', moves: 'x', ramp: 0.3, rampOut: 0.4},
];
export const SCENES = [
  {id: 'day', t0: 0, t1: 4.1, mode: 'day', endX: 400},
  {id: 'klang', t0: 4.1, t1: 8.75, mode: 'night', endX: 400},
  {id: 'sneak', t0: 8.75, t1: 14.75, mode: 'night', endX: 500},
  {id: 'echo', t0: 14.75, t1: 20.3, mode: 'night', endX: 470},
  {id: 'sains', t0: 20.3, t1: 26.3, mode: 'night', endX: 470},
  {id: 'beku', t0: 26.3, t1: 32.11, mode: 'dark', endX: 450},
  {id: 'ibu', t0: 32.11, t1: 35.6, mode: 'bright', endX: 450},
  {id: 'cta', t0: 35.6, t1: 60, mode: 'bright', endX: 420},
] as const;

const GP = {
  walk: {T: 26, X: 28, fs: 0.56, H: 2 * LIMB.THIGH * 0.972, bob: 3.2, lift: 15, armAmp: 30, elBase: 24, elGain: 26, lean: 4, ph0: 0.28},
  sneak: {T: 36, X: 13, fs: 0.58, H: 2 * LIMB.THIGH * 0.9, bob: 2, lift: 26, armAmp: 14, elBase: 40, elGain: 14, lean: 12, ph0: 0.28},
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
function legTarget(mode: keyof typeof GP, p: number, H: number) {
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
    const J =
      kf([[8.75, 0], [9.0, -10], [11.8, -10], [12.1, 0]], t) +
      kf(
        [
          [0, 0], [1.9, 0], [1.97, -3], [2.05, 5], [2.15, 0],
          [4.88, 0], [4.95, -6], [5.1, 34], [5.3, 0], [5.9, 0], [5.95, 8], [6.1, 0], [6.7, 0], [6.75, 8], [6.9, 0], [7.5, 0], [7.55, 8], [7.7, 0],
          [12.45, 0], [12.5, 6], [12.6, 0],
          [14.73, 0], [14.78, -6], [14.93, 34], [15.15, 0],
          [34.95, 0], [35.0, -6], [35.2, 38], [35.5, 0], [35.56, -4], [35.65, 0],
          [32.11, 0], [32.16, 14], [32.3, 0],
        ].sort((a, b) => a[0] - b[0]) as [number, number][],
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
      kf([[0, 0], [12.0, 0], [12.3, 9], [13.3, 9], [13.6, 0], [14.73, 0], [14.85, -9], [16.0, -4], [19.0, 0], [34.95, 0], [35.1, -12], [35.6, 0]].sort((a, b) => a[0] - b[0]) as [number, number][], t) +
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
    const tremble = kf([[26.5, 0], [26.8, 1], [32.0, 1], [32.11, 0]], t);
    const headTilt =
      2.2 * Math.sin(t * 1.15) +
      (mo.speaking ? 1.6 * Math.sin(t * 6.3) * mo.open : 0) +
      tremble * Math.sin(t * 26) * 1.6 +
      kf([[0, 0], [12.4, 0], [12.7, 4], [14.7, 4], [14.8, 0]], t) -
      0.45 * (g ? Math.sin(2 * Math.PI * p0 * 2) * 3 * w : 0);
    const headNod =
      (mo.speaking ? -2.5 * mo.open : 0) + (g ? -Math.abs(Math.sin(2 * Math.PI * p0)) * 3 * w : 0) +
      0;

    const foam = 0;
    const excl = kf([[4.9, 0], [4.98, 1.2], [5.5, 1], [5.9, 0], [12.45, 0], [12.55, 1.2], [13.0, 1], [13.4, 0], [14.75, 0], [14.85, 1.2], [15.2, 1], [15.6, 0], [32.11, 0], [32.2, 1.2], [32.8, 1], [33.1, 0], [35.0, 0], [35.1, 1.2], [35.5, 1], [35.8, 0]], t);
    const sweatActive = kf([[26.6, 0], [27.0, 1], [31.9, 1], [32.11, 0]], t);
    const sweat = sweatActive * ((t * 0.9) % 1);
    const sparkle = kf([[39.3, 0], [39.45, 1], [43, 1]], t);

    // squash & stretch
    let sq: [number, number] = [1, 1];
    for (const [a, b] of [[35.45, 35.65], [5.3, 5.5], [15.15, 15.35]]) {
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
