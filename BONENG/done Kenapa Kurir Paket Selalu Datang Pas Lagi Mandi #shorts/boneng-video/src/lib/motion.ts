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
  pointUp: {N: [84, 152], F: [-8, 14], hN: 'point'},
  think: {N: [22, 175], F: [-4, 12], hN: 'fist'},
  peace: {N: [78, 150], F: [-6, 14], hN: 'peace'},
  watch: {N: [38, 112], F: [62, 120], hN: 'fist', hF: 'point', wave: 4, rate: 2.2},
  shrug: {N: [28, 130], F: [-28, 90], hN: 'open', hF: 'open', wave: 5, wave2: 5, rate: 1.4},
  slump: {N: [-2, 6], F: [-12, 6]},
  scrub: {N: [86, 162], F: [-86, -162], hN: 'open', hF: 'open', wave: 16, wave2: 16, rate: 3.2},
  freeze: {N: [92, 166], F: [-92, -166], hN: 'open', hF: 'open'},
  surprise: {N: [118, 186], F: [-118, -176], hN: 'open', hF: 'open', wave: 8, wave2: 8, rate: 7},
  cup: {N: [132, 192], F: [-4, 40], hN: 'open', hF: 'fist'},
  reach: {N: [96, 110], F: [-10, 20], hN: 'open'},
  deadpan: {N: [4, 10], F: [-6, 8], hN: 'fist', hF: 'fist'},
  point: {N: [88, 100], F: [-8, 14], hN: 'point'},
  hands_hips: {N: [38, 150], F: [-38, -100], hN: 'fist', hF: 'fist'},
};
const ARM_KEYS: [number, string][] = [
  [0, 'pointUp'], [2.55, 'think'], [4.85, 'peace'],
  [7.3, 'idle'], [9.0, 'watch'], [10.05, 'shrug'], [11.65, 'slump'],
  [13.4, 'idle'], [15.05, 'scrub'], [16.7, 'freeze'], [19.3, 'surprise'], [20.45, 'surprise'],
  [24.0, 'cup'], [24.65, 'reach'],
  [26.45, 'surprise'], [27.5, 'deadpan'], [28.75, 'shrug'], [30.0, 'slump'], [31.8, 'peace'],
];

/* =================== WAJAH =================== */
const EYES: [number, EyeKind][] = [
  [0, 'open'], [2.6, 'half'], [3.9, 'open'], [5.3, 'surprised'], [6.2, 'wink'],
  [7.3, 'open'], [9.0, 'half'], [10.05, 'open'], [11.65, 'half'], [13.4, 'open'],
  [15.05, 'happy'], [16.55, 'open'], [17.5, 'half'], [18.2, 'open'], [19.3, 'surprised'],
  [21.35, 'open'], [24.0, 'closed'], [24.7, 'open'],
  [26.35, 'surprised'], [27.6, 'half'], [29.0, 'closed'], [29.7, 'half'], [31.8, 'wink'],
];
const BROWS: [number, BrowKind][] = [
  [0, 'raised'], [2.6, 'worried'], [3.9, 'neutral'], [4.85, 'cheerful'],
  [7.3, 'neutral'], [9.0, 'neutral'], [10.05, 'raised'], [11.65, 'worried'], [13.4, 'cheerful'],
  [16.55, 'neutral'], [17.5, 'worried'], [19.3, 'raised'], [21.35, 'worried'], [24.7, 'worried'],
  [26.35, 'raised'], [27.6, 'neutral'], [29.0, 'worried'], [31.8, 'cheerful'],
];
/** override mulut di luar kata (jeda): [t, viseme|null, open] */
const MOUTH_OVR: [number, Viseme | null, number][] = [
  [0, null, 0], [19.97, 'o', 0.9], [20.45, null, 0], [21.28, 'a', 0.8], [21.6, null, 0],
  [25.76, 'o', 0.5], [26.1, null, 0], [26.82, 'o', 0.35], [27.4, null, 0],
];
const LOOK: [number, number][] = [
  [0, 0], [2.6, 0.7], [4.0, 0], [7.3, 0.8], [8.85, 0.8], [9.15, 0], [10.2, -0.9], [10.8, 0.9], [11.5, 0.3], [13.4, 0.8], [14.9, 0.8], [15.2, 0.2], [17.5, 0], [17.9, 0.9], [19.3, 0.6],
  [21.35, 0.85], [24.95, 0.85], [25.3, 0.4], [26.3, 0.3], [27.5, 0.9], [29.0, 0.9], [31.2, 0.3], [31.8, 0],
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
  {t0: 7.42, t1: 8.85, mode: 'walk', moves: 'x', ramp: 0.2, rampOut: 0.32, xEnd: 450},
  {t0: 13.5, t1: 14.9, mode: 'walk', moves: 'x', ramp: 0.2, rampOut: 0.32, xEnd: 470},
  {t0: 21.38, t1: 24.95, mode: 'run', moves: 'scroll', ramp: 0.38, rampOut: 0.5},
];
// durasi scene (detik) — dipakai juga oleh BonengVideo
export const SCENES = [
  {id: 'street', t0: 0, t1: 7.28},
  {id: 'porch', t0: 7.28, t1: 13.38},
  {id: 'bath', t0: 13.38, t1: 20.18},
  {id: 'hall', t0: 20.18, t1: 25.96},
  {id: 'door', t0: 25.96, t1: 34},
] as const;
const BASE_X = [
  [0, 540],
  [20.18, 400],
  [25.96, 360],
] as [number, number][];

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
  const d = clamp(Math.hypot(dx, dy), 20, 2 * L);
  const a = Math.atan2(dx, dy);
  const b = Math.acos(clamp(d / (2 * L), -1, 1));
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
export let HALL_DOOR_WORLD = 0;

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
  const scrollGi = GAITS.findIndex((g) => g.moves === 'scroll');
  HALL_DOOR_WORLD = 790 + dist[scrollGi];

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
    let x = kf(BASE_X.map(([a, b]) => [a, b] as [number, number]), t);
    // hold per scene (bukan interpolasi halus antar scene)
    x = hold(BASE_X, t);
    GAITS.forEach((gg, k) => {
      if (gg.moves !== 'x') return;
      const si = sceneOf(gg.t0);
      const sc = SCENES[si];
      if (t >= sc.t0 && t < sc.t1) x = (gg.xEnd as number) - (dist[k] - cumG[k][f]);
    });
    const scroll = scrollGi >= 0 ? cumG[scrollGi][f] : 0;

    /* ---- fase gait ---- */
    const p0 = g ? (f - g.t0 * FPS) / P.T : 0;
    const pN = p0;
    const pF = p0 + 0.5;

    /* ---- tinggi pinggul ---- */
    const idleH = 2 * LIMB.THIGH + LIMB.FOOT;
    let gaitH = idleH;
    if (g) {
      const bobv = P.bob * Math.cos(4 * Math.PI * (pN - P.ph0 - (mode === 'run' ? 0.25 : 0)));
      gaitH = P.H + LIMB.FOOT + bobv;
    }
    const baseH = lerp(idleH, gaitH, w);
    // aksi: lompat / berjongkok
    const J = kf(
      [
        [0, 0], [0.0, 0], [19.1, 0], [19.3, -17], [19.46, -17], [19.62, 52], [19.85, 58], [19.98, 0], [20.06, -9], [20.22, 0],
        [24.9, 0], [25.0, -6], [25.2, 0], [26.45, 0], [26.6, 12], [26.78, 0],
        [28.9, 0], [29.1, -6], [30.1, -6], [30.4, 0], [31.85, 0], [32.0, 10], [32.2, 0],
        [11.6, 0], [11.9, -5], [12.9, -5], [13.2, 0],
      ].sort((a, b) => a[0] - b[0]) as [number, number][],
      t,
    );
    // jalan masuk pop-in awal
    const pelvisH = baseH + J;
    const ankleBaseH = baseH;

    /* ---- target kaki ---- */
    const sway = Math.sin(t * 1.7) * 2.5 * (1 - w);
    const pxs = sway;
    const idleN = {x: 13 - pxs * 0.4, y: ankleBaseH - LIMB.FOOT};
    const idleF = {x: -13 - pxs * 0.4, y: ankleBaseH - LIMB.FOOT};
    // mengetuk-ngetukkan kaki saat menunggu (scene teras)
    const tap = t > 9.0 && t < 11.55 ? Math.max(0, Math.sin(t * 8.5)) * 9 : 0;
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
    const legN = ik(ankN.x - 13, ankN.y);
    const legF = ik(ankF.x + 13, ankF.y);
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
      kf([[0, 0], [19.1, 0], [19.3, 8], [19.6, -6], [19.98, 4], [20.3, 0], [24.5, 0], [24.8, -14], [25.4, 0], [28.9, 0], [29.2, 6], [30.3, 6], [30.7, 0]], t) +
      kf([[11.6, 0], [11.9, 5], [12.9, 5], [13.2, 0]], t) +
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
      kf([[0, 0], [2.6, 5], [4.0, 0], [11.6, 0], [11.9, -7], [12.9, -7], [13.2, 0], [29.0, 0], [29.3, -6], [30.5, -6], [30.9, 0], [31.8, 0], [32.0, 4], [33.2, 4]], t) -
      0.45 * (g ? Math.sin(2 * Math.PI * p0 * 2) * 3 * w : 0);
    const headNod =
      (mo.speaking ? -2.5 * mo.open : 0) + (g ? -Math.abs(Math.sin(2 * Math.PI * p0)) * 3 * w : 0) + kf([[11.6, 0], [11.9, 7], [12.9, 7], [13.2, 0], [29.0, 0], [29.3, 8], [30.5, 8], [30.9, 0]], t);

    const foam = kf([[14.85, 0], [15.1, 0.2], [16.55, 1]], t);
    const excl = kf([[19.3, 0], [19.45, 1.25], [19.62, 1], [19.95, 1.05], [20.2, 0], [26.4, 0], [26.55, 1], [27.1, 0]], t);
    const sweatActive = kf([[20.3, 0], [20.6, 1], [24.9, 1], [25.2, 0], [28.9, 0], [29.1, 1], [31.0, 1], [31.4, 0]], t);
    const sweat = sweatActive * ((t * 0.9) % 1);
    const sparkle = kf([[6.1, 0], [6.3, 1], [7.0, 1], [7.28, 0], [31.85, 0], [32.1, 1], [33.7, 1]], t);

    // squash & stretch
    let sq: [number, number] = [1, 1];
    if (t > 19.55 && t < 19.98) sq = [0.93, 1.1];
    else if (t >= 19.98 && t < 20.25) {
      const u = (t - 19.98) / 0.27;
      sq = [lerp(1.12, 1, ease(u)), lerp(0.86, 1, ease(u))];
    } else if (t > 19.15 && t < 19.5) sq = [1.05, 0.94];
    else if (t >= 26.5 && t < 26.8) sq = [0.96, 1.05];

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
