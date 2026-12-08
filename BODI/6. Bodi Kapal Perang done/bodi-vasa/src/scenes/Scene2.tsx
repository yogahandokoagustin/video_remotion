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

export const Scene2: React.FC = () => {
  const f = useCurrentFrame();
  const cam = {fx: track(f, [[0, 540], [235, 540], [269, 700]]), fy: track(f, [[0, 1000], [269, 1150]]), z: track(f, [[0, 0.9], [235, 1.0], [269, 1.6]])};
  const br = prog(f, 80, 115);
  const pose: Pose = {armL: -6, bendL: 8, armR: 140 + 12 * Math.sin(f * 0.5), bendR: 0, legL: 0, legR: 0};
  return (
    <SceneLayout index={1} cam={cam}>
      <Harbor frame={f} />
      <Vasa x={420} y={1050} s={0.5} sails={prog(f, 40, 170)} frame={f} />
      <rect x={-1300} y={1050} width={4800} height={70} fill="rgba(31,95,132,0.55)" />
      <rect x={-1300} y={1120} width={4800} height={400} fill="#a89f8c" />
      <rect x={-1300} y={1120} width={4800} height={10} fill="#7a7260" />
      <Crowd y={1190} x0={-100} x1={1250} step={46} s={0.45} frame={f} seed={2} />
      <Crowd y={1260} x0={-80} x1={1250} step={62} s={0.6} frame={f} seed={5} />
      <Crowd y={1340} x0={-60} x1={500} step={84} s={0.8} frame={f} seed={9} />
      <Crowd y={1340} x0={900} x1={1250} step={84} s={0.8} frame={f} seed={11} />
      <g opacity={br} stroke="#5de6ff" strokeWidth={6} fill="none">
        <line x1={150} y1={700} x2={150} y2={1050} />
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1={130} y1={1050 - i * 87.5} x2={170} y2={1050 - i * 87.5} />
        ))}
        {[0, 1, 2, 3].map((i) => (
          <text key={i} x={110} y={1000 - i * 87.5} textAnchor="end" fontFamily={FONT} fontWeight={800} fontSize={34} fill="#5de6ff" stroke="none">
            {i + 1}
          </text>
        ))}
      </g>
      <Actor x={700} y={GROUND_Y} contact>
        <Stickman pose={pose} eye="happy" mouth={0.7} frame={f} />
      </Actor>
    </SceneLayout>
  );
};
