import React from 'react';
import {useCurrentFrame} from 'remotion';
import {SceneLayout} from '../SceneLayout';
import {Actor, Stickman, Pose, Eye} from '../Stickman';
import {walkPose, walkY, gaitSpeed, IDLE} from '../poses';
import {Lab, FloorGrid} from '../Env';
import {Clasts, RomanBlock, ModernCube, Tweezers, Press, LcdText, hash, clastPts} from '../Beton';
import {HoloPanel} from '../Holo';
import {Arrow} from '../Taipei';
import {handW} from '../layout';
import {FONT} from '../font';
import {GROUND_Y, lerp, lin, prog, track} from '../utils';

const HOLD: Pose = {armL: 75, bendL: 25, armR: 75, bendR: 25, legL: 0, legR: 0};

export const Scene3: React.FC = () => {
  const f = useCurrentFrame();
  const walking = f >= 5 && f < 50;
  const bx = lin(f, 5, 50, 470, 560);
  const sp = gaitSpeed(2, 0.4);
  const place = prog(f, 60, 110);
  let bPose: Pose;
  if (walking || f < 5) bPose = {...walkPose(f, sp, 0.4), armL: 75, bendL: 25, armR: 75, bendR: 25};
  else if (f < 60) bPose = HOLD;
  else bPose = {armL: lerp(f, 60, 90, 75, 95), bendL: lerp(f, 60, 90, 25, 0), armR: lerp(f, 60, 90, 75, 95), bendR: lerp(f, 60, 90, 25, 0), legL: 0, legR: 0};
  if (f >= 110) bPose = {armL: lerp(f, 110, 140, 95, -6), bendL: lerp(f, 110, 140, 0, 8), armR: lerp(f, 110, 140, 95, 6), bendR: lerp(f, 110, 140, 0, 8), legL: 0, legR: 0};
  const bxNow = f < 5 ? 470 : bx;
  const hL = handW(HOLD, bxNow, 'L');
  const hR = handW(HOLD, bxNow, 'R');
  const mid = {x: (hL.x + hR.x) / 2, y: hL.y - 40};
  const slot = {x: 860, y: 1214};
  const u = place;
  const blockPos = f < 60 ? mid : {x: mid.x + (slot.x - mid.x) * u, y: mid.y + (slot.y - mid.y) * u - 80 * Math.sin(Math.PI * u)};
  const laugh = prog(f, 100, 135);
  const tap = f < 138 ? 0 : Math.sin(f * 0.7);
  const sPose: Pose = f < 138
    ? {armL: -6, bendL: 8, armR: 35, bendR: 0, legL: 0, legR: 0}
    : f < 215
      ? {armL: -30, bendL: 70, armR: lerp(f, 138, 160, 35, 100), bendR: 0, legL: 0, legR: 0, tilt: 5 * Math.sin(f * 0.8)}
      : {armL: -30, bendL: 70, armR: 35 + 4 * tap, bendR: 0, legL: 0, legR: 0, tilt: 5 * Math.sin(f * 0.8)};
  const cam = {fx: track(f, [[0, 600], [288, 650]]), fy: 1050, z: track(f, [[0, 1.0], [288, 1.15]])};
  return (
    <SceneLayout index={2} cam={cam}>
      <Lab frame={f} />
      <Press x={860} floorY={GROUND_Y} needle={0.2} />
      <rect x={250} y={1280} width={160} height={50} fill="#6b7078" stroke="#3a3f46" strokeWidth={4} />
      <ModernCube x={265} y={1150} w={130} h={130} />
      {f >= 110 && <RomanBlock x={slot.x - 75} y={slot.y - 50} w={150} h={100} n={16} seed={5} />}
      <Actor x={170} y={GROUND_Y} contact>
        <Stickman variant="labcoat" pose={sPose} eye={laugh > 0.3 ? 'happy' : 'normal'} mouth={laugh * (0.6 + 0.4 * Math.sin(f * 0.9))} frame={f} />
      </Actor>
      <Actor x={bxNow} y={GROUND_Y + (walking ? walkY(f, sp, 0.4) : 0)} contact>
        <Stickman pose={bPose} eye="normal" mouth={0.15} frame={f} />
      </Actor>
      {f < 110 && <RomanBlock x={blockPos.x - 75} y={blockPos.y - 50} w={150} h={100} n={16} seed={5} />}
      {laugh > 0.2 && (
        <g stroke="#ff9f1c" strokeWidth={6} strokeLinecap="round" fill="none" opacity={laugh}>
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M ${250 + i * 26} ${760 - i * 14 + 4 * Math.sin(f * 0.9 + i)} q 10 -16 20 0`} />
          ))}
        </g>
      )}
    </SceneLayout>
  );
};
