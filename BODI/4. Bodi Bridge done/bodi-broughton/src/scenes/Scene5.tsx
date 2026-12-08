import React from 'react';
import {useCurrentFrame} from 'remotion';
import {SceneLayout} from '../SceneLayout';
import {Actor, Stickman, Pose, Eye} from '../Stickman';
import {walkPose, walkY, runPose, runY, gaitSpeed, IDLE} from '../poses';
import {Riverside, Foreground, Park} from '../Env';
import {Bridge, Column, Wagon, Swing, Splash, Magnifier, Placard, AnchorPlate, deckY, marchSpeed} from '../Broughton';
import {Arrow} from '../Taipei';
import {handW} from '../layout';
import {GROUND_Y, lerp, lin, prog, track} from '../utils';

const PUSH = [100, 190, 280];

export const Scene5: React.FC = () => {
  const f = useCurrentFrame();
  const A = track(f, [[0, 0.1], [100, 0.1], [115, 0.2], [190, 0.2], [205, 0.34], [280, 0.34], [295, 0.56], [313, 0.56]]);
  const theta = -A * Math.cos((2 * Math.PI * (f - 100)) / 90);
  const tf = PUSH.reduce((a, t) => a + Math.exp(-Math.pow((f - t) / 5, 2)), 0);
  // Bodi melangkah mundur (berjalan) di antara dorongan agar jangkauan tetap pas
  const bx = f < 118 ? 296 : f < 152 ? lin(f, 118, 152, 296, 245) : f < 205 ? 245 : f < 252 ? lin(f, 205, 252, 245, 175) : 175;
  const walking = (f >= 118 && f < 152) || (f >= 205 && f < 252);
  const flip = f < 113 ? 1 : f < 118 ? lerp(f, 113, 118, 1, -1) : f < 152 ? -1 : f < 157 ? lerp(f, 152, 157, -1, 1) : f < 200 ? 1 : f < 205 ? lerp(f, 200, 205, 1, -1) : f < 252 ? -1 : f < 257 ? lerp(f, 252, 257, -1, 1) : 1;
  const sp = gaitSpeed(1.5, 0.2);
  const w = walkPose(f, sp, 0.2);
  const pose: Pose = walking ? w : {armL: -6, bendL: 8, armR: 12 + 73 * Math.min(1, tf), bendR: 8 - 8 * Math.min(1, tf), legL: 0, legR: 0, lean: 4 * Math.min(1, tf)};
  const cam = {fx: track(f, [[0, 540], [313, 600]]), fy: 1000, z: track(f, [[0, 1], [313, 1.12]])};
  return (
    <SceneLayout index={4} cam={cam}>
      <Park frame={f} />
      <Swing px={620} py={500} L={520} theta={theta} A={A} danger={prog(f, 60, 90)} />
      <Actor x={bx} y={GROUND_Y + (walking ? walkY(f, sp, 0.2) : 0)} flip={flip} contact>
        <Stickman pose={pose} eye={f >= 262 ? 'happy' : 'normal'} mouth={f >= 262 ? 0.7 : 0.2} frame={f} />
      </Actor>
    </SceneLayout>
  );
};
