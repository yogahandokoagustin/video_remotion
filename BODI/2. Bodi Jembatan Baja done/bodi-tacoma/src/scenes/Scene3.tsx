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

export const Scene3: React.FC = () => {
  const f = useCurrentFrame();
  const laugh = prog(f, 125, 145);
  const sk = f > 170 ? 25 * prog(f, 170, 190) : 0;
  const bPose: Pose = {armL: -6, bendL: 8, armR: 150, bendR: 0, legL: 0, legR: 0};
  const hand = handW(bPose, 200, 'R');
  const cPose: Pose =
    f < 100
      ? {armL: -45, bendL: 85, armR: 45, bendR: -85, legL: 0, legR: 0}
      : f < 192
        ? {armL: -45, bendL: 85, armR: 100 + 35 * Math.sin(f * 0.6), bendR: 0, legL: 0, legR: 0}
        : {armL: -100, bendL: 0, armR: 45, bendR: -85, legL: 0, legR: 0};
  const member = (x: number, k: number) => (
    <g key={x}>
      <Actor x={x} y={GROUND_Y} flip={-1} contact>
        <Stickman variant="suit2" pose={{armL: -6, bendL: 8, armR: 6, bendR: 8, legL: 0, legR: 0, tilt: laugh * 6 * Math.sin(f * 0.9 + k)}} eye={laugh > 0.3 ? 'happy' : 'normal'} mouth={laugh * (0.6 + 0.4 * Math.sin(f * 0.9 + k))} frame={f} />
      </Actor>
    </g>
  );
  const cam = {fx: 640, fy: 1050, z: track(f, [[0, 1.0], [297, 1.12]])};
  return (
    <SceneLayout index={2} cam={cam}>
      <Boardroom />
      <Actor x={600} y={GROUND_Y} flip={-1} contact>
        <Stickman variant="suit" pose={cPose} eye={f >= 100 ? 'angry' : 'normal'} mouth={f >= 100 ? 0.4 : 0.1} frame={f} />
      </Actor>
      {member(800, 0)}
      {member(960, 1.7)}
      <rect x={440} y={1240} width={680} height={46} fill="#a06c3a" stroke="#5d3a1c" strokeWidth={4} />
      <rect x={440} y={1286} width={680} height={230} fill="#6b4425" stroke="#3a2412" strokeWidth={4} />
      <g transform="translate(700 1238)">
        <rect x={-110} y={-8} width={220} height={10} fill="#8a8f96" />
        {[-70, 70].map((dx) => (
          <rect key={dx} x={dx - 6} y={-60} width={12} height={54} fill="#8c4a2a" />
        ))}
        <path d="M -70 -58 Q 0 -4 70 -58" fill="none" stroke="#2a2f38" strokeWidth={4} />
      </g>
      <polygon points="800,1236 920,1236 940,1218 820,1218" fill="#ffffff" stroke="#9aa0a8" strokeWidth={2} />
      {[1222, 1228, 1233].map((y) => (
        <line key={y} x1={830} y1={y} x2={915} y2={y} stroke="#6f7884" strokeWidth={2} />
      ))}
      <g opacity={prog(f, 192, 210)} transform="translate(870 1130)">
        <rect x={-100} y={-40} width={200} height={64} rx={12} fill="rgba(10,26,36,0.85)" stroke="#43d9ff" strokeWidth={4} />
        <text x={0} y={6} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={38} fill="#5cff9d">
          120 MPH
        </text>
      </g>
      <Actor x={200} y={GROUND_Y} contact>
        <Stickman pose={bPose} eye="wide" mouth={f < 150 ? 0.7 + 0.2 * Math.sin(f * 0.6) : 0.2} frame={f} />
      </Actor>
      <g transform={`translate(${hand.x} ${hand.y - 56}) rotate(${sk})`}>
        <rect x={-62} y={-46} width={124} height={92} fill="#ffffff" stroke="#6f7884" strokeWidth={3} />
        <path d="M -30 10 Q -10 -30 10 -5 Q 30 20 40 -20" fill="none" stroke="#2f7bff" strokeWidth={5} strokeLinecap="round" />
        <path d="M -34 28 Q -8 4 14 24 Q 32 38 46 10" fill="none" stroke="#ff4d4d" strokeWidth={5} strokeLinecap="round" />
      </g>
      {laugh > 0.2 && (
        <g stroke="#ffd23f" strokeWidth={6} strokeLinecap="round" fill="none" opacity={laugh}>
          {[800, 960].map((x, j) =>
            [0, 1, 2].map((i) => <path key={`${j}${i}`} d={`M ${x - 40 + i * 28} ${690 - i * 10 + 4 * Math.sin(f * 0.9 + i + j)} q 10 -16 20 0`} />),
          )}
        </g>
      )}
    </SceneLayout>
  );
};
