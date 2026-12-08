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
