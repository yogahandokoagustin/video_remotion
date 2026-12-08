import {Pose, handOf} from './Stickman';
import {CS, GROUND_Y} from './utils';

export const handW = (pose: Pose, bx: number, side: 'L' | 'R' = 'R', flip = 1) => {
  const h = handOf(pose, side);
  return {x: bx + flip * CS * h.x, y: GROUND_Y + CS * h.y};
};

/** koordinat dunia dari titik lokal pesawat (hidung = +x sebelum flip) */
export const planePoint = (px: number, py: number, s: number, flip: number, rot: number, lx: number, ly: number) => {
  const sx = flip * s * lx;
  const sy = s * ly;
  const r = (rot * Math.PI) / 180;
  return {x: px + sx * Math.cos(r) - sy * Math.sin(r), y: py + sx * Math.sin(r) + sy * Math.cos(r)};
};
