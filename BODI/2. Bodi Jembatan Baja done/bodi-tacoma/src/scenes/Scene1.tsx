import React from 'react';
import {useCurrentFrame} from 'remotion';
import {SceneLayout} from '../SceneLayout';
import {Actor, Stickman, Pose, Eye} from '../Stickman';
import {walkPose, walkY, gaitSpeed, IDLE} from '../poses';
import {Strait, Boardroom, WindStreaks, FloorGrid} from '../Env';
import {Bridge, TwistDeck, Anemometer, PlateWall, Truss, Vortex, Fan, Clock, Spray, Notebook, hash} from '../Tacoma';
import {HoloPanel} from '../Holo';
import {Arrow} from '../Taipei';
import {handW} from '../layout';
import {FONT} from '../font';
import {GROUND_Y, lerp, lin, prog, track} from '../utils';

export const Scene1: React.FC = () => {
  const f = useCurrentFrame();
  const A = 0.785 * prog(f, 90, 330);
  const shake = f > 120 ? Math.sin(f * 0.9) * 1.2 * prog(f, 120, 300) : 0;
  const cam = {fx: 540, fy: 900, z: 1.0, r: track(f, [[0, 0], [100, 5], [250, 14], [336, 12]]) + shake};
  const pose: Pose = {armL: -6, bendL: 8, armR: 150, bendR: 30, legL: 0, legR: 0, lean: -3 + 2 * Math.sin(f * 0.8)};
  const hand = handW(pose, 920, 'R', -1);
  return (
    <SceneLayout index={0} cam={cam}>
      <Strait frame={f} />
      <Bridge f={f} A={A} />
      <WindStreaks frame={f} amount={prog(f, 10, 60)} y0={200} y1={1250} />
      <Actor x={920} y={GROUND_Y} flip={-1} contact>
        <Stickman pose={pose} eye="wide" mouth={0.5 + 0.3 * Math.sin(f * 0.5)} frame={f} />
      </Actor>
      <Anemometer x={hand.x} y={hand.y - 62} frame={f} value="42 MPH" a={prog(f, 15, 30)} />
    </SceneLayout>
  );
};
