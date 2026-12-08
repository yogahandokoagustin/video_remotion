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

export const Scene2: React.FC = () => {
  const f = useCurrentFrame();
  const grow = prog(f, 10, 60);
  const tap = f >= 60 ? 3 * Math.sin(f * 0.6) : 0;
  const pose: Pose = {armL: -6, bendL: 8, armR: 95 + tap, bendR: 0, legL: 0, legR: 0};
  const lanes = [860, 980, 1100, 1220];
  const cam = {fx: track(f, [[0, 300], [130, 540], [279, 700]]), fy: 1050, z: 1.15};
  const wind = prog(f, 100, 120);
  const thru = prog(f, 160, 180);
  return (
    <SceneLayout index={1} cam={cam}>
      <Strait frame={f} />
      <rect x={-1300} y={1330} width={4000} height={20} fill="#4a4d52" />
      <PlateWall x={60} y={810} w={500} h={520} grow={grow} />
      {lanes.map((y, i) => (
        <g key={y} opacity={wind}>
          <Arrow x1={-160 + 14 * Math.sin(f * 0.3 + i)} y1={y} x2={46} y2={y} color="#4aa8ff" w={10} />
          {i === 0 && <path d="M 50 860 Q 20 820 40 760" fill="none" stroke="#4aa8ff" strokeWidth={8} strokeLinecap="round" />}
          {i === 3 && <path d="M 50 1220 Q 20 1260 40 1320" fill="none" stroke="#4aa8ff" strokeWidth={8} strokeLinecap="round" />}
        </g>
      ))}
      <Truss x={600} y={810} w={440} h={520} a={0.85 * prog(f, 150, 175)} />
      {[900, 1050, 1200].map((y) => (
        <Arrow key={y} x1={560} y1={y} x2={1090} y2={y} color="#5cff9d" w={9} a={thru} />
      ))}
      <g opacity={prog(f, 102, 120)} stroke="#5de6ff" strokeWidth={6} fill="none">
        <line x1={10} y1={815} x2={10} y2={1325} />
        <line x1={-8} y1={815} x2={28} y2={815} />
        <line x1={-8} y1={1325} x2={28} y2={1325} />
        <text x={-4} y={1080} fontFamily={FONT} fontWeight={800} fontSize={36} fill="#5de6ff" stroke="none" textAnchor="middle" transform="rotate(-90 -4 1080)">
          2,4 M
        </text>
      </g>
      <Actor x={720} y={GROUND_Y} flip={-1} contact>
        <Stickman pose={pose} eye="normal" mouth={f >= 60 ? 0.25 : 0.1} frame={f} />
      </Actor>
    </SceneLayout>
  );
};
