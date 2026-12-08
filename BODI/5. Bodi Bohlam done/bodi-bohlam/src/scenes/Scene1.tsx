import React from 'react';
import {useCurrentFrame} from 'remotion';
import {SceneLayout} from '../SceneLayout';
import {Actor, Stickman, Pose, Eye} from '../Stickman';
import {walkPose, walkY, gaitSpeed, IDLE} from '../poses';
import {Firehouse, Showroom, FloorGrid} from '../Env';
import {AntiqueBulb, ModernBulb, Smoke, hash} from '../Lamp';
import {HoloPanel} from '../Holo';
import {Arrow} from '../Taipei';
import {handW} from '../layout';
import {FONT} from '../font';
import {GROUND_Y, lerp, lin, prog, track} from '../utils';

export const Scene1: React.FC = () => {
  const f = useCurrentFrame();
  const cam = {fx: track(f, [[0, 540], [300, 640]]), fy: track(f, [[0, 1000], [300, 820]]), z: track(f, [[0, 1.0], [300, 2.0]])};
  const pose: Pose = {armL: -6, bendL: 8, armR: 130 + 3 * Math.sin(f * 0.15), bendR: 0, legL: 0, legR: 0, tilt: -4};
  const tag = prog(f, 100, 115) * (1 - prog(f, 190, 205));
  return (
    <SceneLayout index={0} cam={cam}>
      <Firehouse frame={f} shift={f * 0.1} />
      <AntiqueBulb x={640} y={800} frame={f} />
      <g opacity={tag} transform="translate(745 740)">
        <rect x={-48} y={-30} width={96} height={52} rx={10} fill="rgba(10,20,30,0.85)" stroke="#ffb24a" strokeWidth={4} />
        <text x={0} y={8} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={38} fill="#ffd37a">
          4 W
        </text>
      </g>
      <Actor x={360} y={GROUND_Y} contact>
        <Stickman pose={pose} eye="wide" mouth={0.25} frame={f} />
      </Actor>
    </SceneLayout>
  );
};
