import React from 'react';
import {useCurrentFrame} from 'remotion';
import {SceneLayout} from '../SceneLayout';
import {Actor, Stickman, Pose, Eye} from '../Stickman';
import {walkPose, walkY, gaitSpeed, IDLE} from '../poses';
import {SkyScroll, Cabin, DraftStudio, FloorGrid} from '../Env';
import {Comet, hash} from '../Jet';
import {HoloPanel} from '../Holo';
import {Arrow} from '../Taipei';
import {handW} from '../layout';
import {FONT} from '../font';
import {GROUND_Y, lerp, lin, prog, track} from '../utils';

const JETS = [
  {x: 430, y: 560, t0: 122, uid: 'a'},
  {x: 690, y: 700, t0: 134, uid: 'b'},
  {x: 930, y: 840, t0: 146, uid: 'c'},
];

export const Scene1: React.FC = () => {
  const f = useCurrentFrame();
  const pose: Pose = {armL: -6, bendL: 8, armR: 100, bendR: 0, legL: 0, legR: 0};
  const hand = handW(pose, 540, 'R');
  return (
    <SceneLayout index={0} cam={{fx: 540, fy: 960, z: 1.0}}>
      <SkyScroll frame={f} speed={14} />
      {JETS.map((j, i) => (
        <Comet key={j.uid} uid={j.uid} x={j.x} y={j.y + Math.sin(f * 0.08 + i) * 10} s={0.55} frame={f} crack={prog(f, j.t0, j.t0 + 30)} split={prog(f, j.t0 + 38, j.t0 + 110)} />
      ))}
      <Actor x={540} y={GROUND_Y}>
        <Stickman pose={pose} eye="normal" mouth={0} frame={f} />
      </Actor>
      <Comet uid="m" x={hand.x + 4} y={hand.y - 30} s={0.2} frame={f} />
      <polygon points="0,0 130,0 70,1250 0,1250" fill="#2a2f38" />
      <polygon points="1080,0 950,0 1010,1250 1080,1250" fill="#2a2f38" />
      <rect x={0} y={1200} width={1080} height={400} fill="#2a2f38" />
      <rect x={0} y={1200} width={1080} height={10} fill="#4b535c" />
      {[160, 300, 440].map((x, i) => (
        <circle key={x} cx={x} cy={1290} r={34} fill="#0f1217" stroke="#7d8591" strokeWidth={5} />
      ))}
      {[640, 780, 920].map((x, i) => (
        <rect key={x} x={x - 34} y={1256} width={68} height={68} rx={8} fill="#0f1217" stroke="#7d8591" strokeWidth={5} />
      ))}
      <line x1={160} y1={1290} x2={160 + 26 * Math.cos(f * 0.05)} y2={1290 + 26 * Math.sin(f * 0.05)} stroke="#5cff9d" strokeWidth={5} />
    </SceneLayout>
  );
};
