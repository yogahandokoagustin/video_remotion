import {Pose, handOf} from './Stickman';
import {CS, GROUND_Y} from './utils';

export const handW = (pose: Pose, bx: number, side: 'L' | 'R' = 'R', flip = 1) => {
  const h = handOf(pose, side);
  return {x: bx + flip * CS * h.x, y: GROUND_Y + CS * h.y};
};
