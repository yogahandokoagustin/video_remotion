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

const HOLDB: Pose = {armL: 30, bendL: 30, armR: 30, bendR: 30, legL: 0, legR: 0};

export const Scene6: React.FC = () => {
  const f = useCurrentFrame();
  const amp = f < 70 ? 36 : 36 * (1 - prog(f, 70, 95));
  const collapse = prog(f, 140, 195);
  const neck = prog(f, 10, 66);
  const pulse = 0.5 + 0.5 * Math.sin(f * 0.5);
  const snapped = f >= 70;
  const open = prog(f, 70, 95);
  const flash = f >= 70 && f < 78 ? (1 - (f - 70) / 8) * 0.9 : f >= 112 && f < 118 ? (1 - (f - 112) / 6) * 0.5 : 0;
  const ring = f >= 70 ? (f - 70) * 9 : 0;
  const cam = {
    fx: track(f, [[0, 170], [66, 170], [140, 620], [216, 600], [330, 520]]),
    fy: track(f, [[0, 1190], [66, 1190], [140, 1050], [216, 1050], [330, 1080]]),
    z: track(f, [[0, 3.2], [60, 3.5], [70, 3.0], [140, 1.1], [216, 1.1], [330, 1.15]]),
  };
  const pose: Pose =
    f < 170
      ? {armL: -120 + 6 * Math.sin(f * 0.5), bendL: -20, armR: 120 - 6 * Math.sin(f * 0.5), bendR: 20, legL: 0, legR: 0}
      : {
          armL: lerp(f, 170, 200, -120, 30),
          bendL: lerp(f, 170, 200, -20, 30),
          armR: lerp(f, 170, 200, 120, 30),
          bendR: lerp(f, 170, 200, 20, 30),
          legL: 0,
          legR: 0,
        };
  const hL = handW(HOLDB, 330, 'L');
  const hR = handW(HOLDB, 330, 'R');
  const bolt = (
    <g>
      <rect x={104} y={1104} width={132} height={186} fill="#3d4048" stroke="#22252a" strokeWidth={4} />
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1={104} y1={1140 + i * 40} x2={236} y2={1140 + i * 40} stroke="#2e3036" strokeWidth={3} />
      ))}
      <ellipse cx={170} cy={1118} rx={26} ry={14} fill="none" stroke="#8e98a6" strokeWidth={8} />
      <g transform={`translate(0 ${snapped ? -34 * open : 0}) rotate(${snapped ? -4 * open : 0} 170 1190)`}>
        <polygon points={`162,1128 178,1128 ${170 + (8 - 4 * neck)},1190 ${170 - (8 - 4 * neck)},1190`} fill="#9aa3ad" stroke="#4b535c" strokeWidth={2} />
      </g>
      <polygon points={`${170 - (8 - 4 * neck)},1190 ${170 + (8 - 4 * neck)},1190 178,1262 162,1262`} fill="#9aa3ad" stroke="#4b535c" strokeWidth={2} />
      <rect x={148} y={1256} width={44} height={14} fill="#6b727b" stroke="#2a2f38" strokeWidth={2} />
      <rect x={155} y={1270} width={30} height={12} fill="#5d646d" stroke="#2a2f38" strokeWidth={2} />
      <ellipse cx={170} cy={1190} rx={26 + 10 * pulse} ry={30 + 8 * pulse} fill="#ff8a1a" opacity={(snapped ? 0 : neck) * 0.55} />
      {snapped && open < 1 && <circle cx={170} cy={1190} r={20 + 30 * open} fill="#fff6c8" opacity={1 - open} />}
      {snapped && <circle cx={170} cy={1190} r={ring} fill="none" stroke="#fff3b8" strokeWidth={8} opacity={Math.max(0, 1 - ring / 320)} />}
    </g>
  );
  return (
    <SceneLayout index={5} cam={cam}>
      <Riverside frame={f} />
      {bolt}
      <Bridge frame={f} amp={amp} om={0.384} collapse={collapse} />
      <Splash x={300} y={1285} t={f - 188} />
      <Foreground />
      {f >= 75 && (
        <Actor x={330} y={GROUND_Y} contact>
          <Stickman pose={pose} eye={f < 205 ? 'wide' : 'normal'} mouth={f < 205 ? 0.8 : 0.1} frame={f} />
        </Actor>
      )}
      <Placard x={(hL.x + hR.x) / 2 + 20} y={1115} pulse={f >= 255 && f < 290 ? pulse : 0} a={prog(f, 195, 210)} />
      {flash > 0 && <rect x={-2000} y={-2000} width={6000} height={7000} fill="#ffffff" opacity={flash} />}
      {f >= 329 && <rect x={-2000} y={-2000} width={6000} height={7000} fill="#000" />}
    </SceneLayout>
  );
};
