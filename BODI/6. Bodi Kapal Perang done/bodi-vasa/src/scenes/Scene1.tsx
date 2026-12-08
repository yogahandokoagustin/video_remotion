import React from 'react';
import {useCurrentFrame} from 'remotion';
import {SceneLayout} from '../SceneLayout';
import {Actor, Stickman, Pose, Eye} from '../Stickman';
import {walkPose, walkY, gaitSpeed, IDLE} from '../poses';
import {Harbor, Dock, FloorGrid} from '../Env';
import {Vasa, Crowd, Sailor, hash} from '../Vasa';
import {HoloPanel} from '../Holo';
import {Arrow} from '../Taipei';
import {handW} from '../layout';
import {FONT} from '../font';
import {GROUND_Y, lerp, lin, prog, track} from '../utils';

export const Scene1: React.FC = () => {
  const f = useCurrentFrame();
  const cam = {fx: 640, fy: track(f, [[0, 1150], [326, 250]]), z: 0.8};
  const pose: Pose = {armL: 125, bendL: 0, armR: 125, bendR: 0, legL: 0, legR: 0, lean: 3};
  return (
    <SceneLayout index={0} cam={cam}>
      <Harbor frame={f} />
      <Vasa x={700} y={1250} s={0.9} frame={f} />
      <rect x={-1300} y={1250} width={4800} height={90} fill="rgba(31,95,132,0.6)" />
      <Dock />
      <Actor x={240} y={GROUND_Y} contact>
        <Stickman pose={pose} eye="wide" mouth={0.8} frame={f} />
      </Actor>
    </SceneLayout>
  );
};
