import {Pose} from './Stickman';
import {CS} from './utils';

const D2R = Math.PI / 180;

export const IDLE: Pose = {armL: -6, armR: 6, bendL: 8, bendR: 8, legL: 0, legR: 0, kneeL: 0, kneeR: 0};

/**
 * ATURAN GERAK JALAN (lihat ANIMATION_RULES.md)
 * - paha berayun bergantian, lutut menekuk saat kaki diayun ke depan, hampir lurus saat menapak
 * - lengan berayun BERLAWANAN dengan kaki, siku menekuk (lebih tekuk saat lengan di depan)
 * - badan sedikit condong ke depan, pinggul turun saat kedua kaki terentang (pakai walkY)
 * - kecepatan geser = panjang langkah / waktu siklus agar kaki tidak meluncur
 */
export const walkPose = (f: number, speed = 0.21, amp = 1): Pose => {
  const ph = f * speed;
  const s = Math.sin(ph);
  const c = Math.cos(ph);
  const A = 28 * amp;
  const kneeMax = Math.min(75, 52 * amp);
  return {
    legL: A * s,
    legR: -A * s,
    kneeL: -(5 + kneeMax * Math.max(0, c)),
    kneeR: -(5 + kneeMax * Math.max(0, -c)),
    armL: -6 - 26 * amp * s,
    armR: 6 + 26 * amp * s,
    bendL: 14 + 22 * amp * Math.max(0, -s),
    bendR: 14 + 22 * amp * Math.max(0, s),
    lean: 3,
  };
};

/** pinggul turun (px dunia) saat kedua kaki terentang; tambahkan ke y karakter */
export const walkY = (f: number, speed = 0.21, amp = 1) =>
  CS * 135 * (1 - Math.cos(28 * amp * Math.sin(f * speed) * D2R));

/** Lari: ayunan lebih lebar, lutut tekuk dalam, siku ~90 derajat, badan condong */
export const runPose = (f: number, speed = 0.28, amp = 1): Pose => {
  const ph = f * speed;
  const s = Math.sin(ph);
  const c = Math.cos(ph);
  const A = 34 * amp;
  return {
    legL: A * s,
    legR: -A * s,
    kneeL: -(18 + 85 * Math.max(0, c)),
    kneeR: -(18 + 85 * Math.max(0, -c)),
    armL: -8 - 38 * amp * s,
    armR: 8 + 38 * amp * s,
    bendL: 80 + 20 * Math.max(0, -s),
    bendR: 80 + 20 * Math.max(0, s),
    lean: 10,
  };
};

export const runY = (f: number, speed = 0.28) => CS * (14 * Math.abs(Math.cos(f * speed)) - 7);

/** parameter speed walkPose agar kecepatan geser v (px/frame) cocok dengan panjang langkah (tanpa kaki meluncur) */
export const gaitSpeed = (v: number, amp = 1) => (v * 2 * Math.PI) / (810 * Math.sin(28 * amp * D2R));

/** Pose tambahan Bodi (pustaka ekspresi: Talking, Pointing, Surprised) */
const BASE = {legL: 0, legR: 0, kneeL: 0, kneeR: 0};
export const talkPose = (f: number): Pose => ({
  ...BASE, armL: -8, bendL: 10,
  armR: 62 + 8 * Math.sin(f * 0.22), bendR: 58 + 14 * Math.sin(f * 0.22 + 1), tilt: 2 * Math.sin(f * 0.11),
});
/** menunjuk ke kanan layar (ang ~ 90 = horizontal, >90 = agak ke atas) */
export const pointPose = (f: number, ang = 105): Pose => ({
  ...BASE, armL: -6, bendL: 10, armR: ang + 3 * Math.sin(f * 0.2), bendR: -6, tilt: 3,
});
export const surprisePose = (f: number): Pose => ({
  ...BASE, armL: -64 - 4 * Math.sin(f * 0.5), bendL: -22, armR: 64 + 4 * Math.sin(f * 0.5), bendR: 22, lean: -2,
});

/** Thinking: satu tangan ke dagu, kepala miring */
export const thinkPose = (f: number): Pose => ({
  ...BASE, armL: -8, bendL: 10, armR: 28 + 2 * Math.sin(f * 0.1), bendR: 150, tilt: 6,
});
/** Sedih: bahu turun, lengan lemas, kepala menunduk */
export const sadPose = (f: number): Pose => ({
  ...BASE, armL: -3, bendL: 4, armR: 3, bendR: 4, tilt: 8 + Math.sin(f * 0.08),
});

/** Ceria: kedua tangan terangkat */
export const cheerPose = (f: number): Pose => ({
  ...BASE, armL: -150 - 6 * Math.sin(f * 0.3), bendL: -10, armR: 150 + 6 * Math.sin(f * 0.3), bendR: 10, tilt: 1.5 * Math.sin(f * 0.2),
});

/** Memegang clipboard (kiri) sambil menulis (kanan) */
export const writePose = (f: number, nod = 0): Pose => ({
  ...BASE, armL: 55, bendL: 85, armR: 62 + 5 * Math.sin(f * 1.3), bendR: 95 + 8 * Math.sin(f * 1.7), tilt: 4 + 9 * nod,
});
/** Mengangkat sesuatu tinggi dengan tangan kanan */
export const holdUpPose = (f: number): Pose => ({
  ...BASE, armL: -10, bendL: 10, armR: 125 + 3 * Math.sin(f * 0.15), bendR: 30, tilt: -2,
});
/** Melipat tangan di dada, bangga */
export const foldPose = (f: number): Pose => ({
  ...BASE, armL: 40, bendL: 115, armR: -40, bendR: -115, tilt: 1.5 * Math.sin(f * 0.06),
});
/** Menebar/melempar dengan tangan kanan (k: 0 siap -> 1 lempar) */
export const tossPose = (f: number, k: number): Pose => ({
  ...BASE, armL: -8, bendL: 10, armR: 30 + 110 * k, bendR: 60 - 50 * k, tilt: 2 + 6 * k,
});

/** Bersandar santai: kedua tangan di belakang kepala */
export const leanBackPose = (f: number): Pose => ({
  ...BASE, armL: -150, bendL: -60, armR: 150, bendR: 60, tilt: -9 + Math.sin(f * 0.05),
});
/** Melompat (k: 0..1 busur lompatan) dengan tangan terentang ke depan */
export const jumpPose = (f: number): Pose => ({
  ...BASE, armL: -80, bendL: 10, armR: 135, bendR: 5, legL: 28, legR: -28, tilt: 6,
});

/** Panik: kedua tangan memegang kepala */
export const panicPose = (f: number): Pose => ({
  ...BASE, armL: -165, bendL: -70, armR: 165, bendR: 70, tilt: 4 * Math.sin(f * 0.9),
});
/** Bertepuk tangan di depan dada */
export const clapPose = (f: number): Pose => { const k = Math.abs(Math.sin(f * 0.55)); return {...BASE, armL: -(40 - 18 * k), bendL: -(80 + 10 * k), armR: 40 - 18 * k, bendR: 80 + 10 * k, tilt: 1}; };
/** Acungkan jempol */
export const thumbsPose = (f: number): Pose => ({...BASE, armL: -8, bendL: 8, armR: 100 + 3 * Math.sin(f * 0.2), bendR: 70, tilt: 2});
/** Melambai dengan kedua tangan tinggi */
export const waveBothPose = (f: number): Pose => ({...BASE, armL: -140 - 16 * Math.sin(f * 0.5), bendL: -25, armR: 140 + 16 * Math.sin(f * 0.5 + 1), bendR: 25, tilt: 2 * Math.sin(f * 0.25)});
/** Duduk menopang dagu (pensif) */
export const sitThinkPose = (f: number): Pose => ({...BASE, armL: -8, bendL: 8, armR: 28, bendR: 150, tilt: 6 + Math.sin(f * 0.08)});
