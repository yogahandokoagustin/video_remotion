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

export const Scene4: React.FC = () => {
  const f = useCurrentFrame();
  const angle = track(f, [[0, 6], [160, 14], [226, 38], [243, 38]]) * Math.sin(0.22 * f);
  const ghost = prog(f, 90, 150) * (1 - 0.5 * prog(f, 170, 190));
  const warn = prog(f, 170, 190) * (0.5 + 0.5 * Math.sin(f * 0.5));
  const cam = {fx: track(f, [[0, 560], [243, 640]]), fy: 920, z: track(f, [[0, 1], [243, 1.3]])};
  const grid: React.ReactNode[] = [];
  for (let i = -4; i < 20; i++) grid.push(<line key={`v${i}`} x1={i * 80} y1={-500} x2={i * 80} y2={2300} stroke="#5de6ff" strokeWidth={1.5} opacity={0.12} />);
  for (let j = -6; j < 30; j++) grid.push(<line key={`h${j}`} x1={-300} y1={j * 80} x2={1400} y2={j * 80} stroke="#5de6ff" strokeWidth={1.5} opacity={0.12} />);
  const vortices = Array.from({length: 10}).map((_, i) => {
    const age = f - (15 + 28 * i);
    if (age < 0 || age > 110) return null;
    const top = i % 2 === 0;
    return <Vortex key={i} cx={850 + age * 3.2} cy={top ? 760 : 1000} r={30 + age * 0.5} color={top ? '#ff4d4d' : '#4d8bff'} frame={f} dir={top ? 1 : -1} a={1 - age / 110} />;
  });
  return (
    <SceneLayout index={3} cam={cam}>
      <defs>
        <linearGradient id="wtG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#081428" />
          <stop offset="1" stopColor="#12305a" />
        </linearGradient>
      </defs>
      <rect x={-1300} y={-900} width={4800} height={3400} fill="url(#wtG)" />
      {grid}
      {[780, 880, 980].map((y, i) => (
        <Arrow key={y} x1={-100 + 10 * Math.sin(f * 0.3 + i)} y1={y} x2={520} y2={y} color="#9fe7ff" w={8} a={0.8} />
      ))}
      {vortices}
      <g transform={`translate(700 880) rotate(${angle})`}>
        <path d="M -190 0 Q -60 -110 160 -22 L 190 0 L 160 22 Q -60 90 -190 0 Z" fill="rgba(93,230,255,0.12)" stroke="#5de6ff" strokeWidth={5} opacity={ghost} />
        <rect x={-112} y={-110} width={18} height={220} fill="#8a95a3" stroke="#2a3948" strokeWidth={4} />
        <rect x={94} y={-110} width={18} height={220} fill="#8a95a3" stroke="#2a3948" strokeWidth={4} />
        <rect x={-112} y={-9} width={224} height={18} fill="#6f7a89" stroke="#2a3948" strokeWidth={4} />
      </g>
      <Arrow x1={700} y1={700} x2={700} y2={560} color="#5cff9d" w={14} a={prog(f, 100, 120) * (1 - prog(f, 150, 170))} />
      <circle cx={700} cy={880} r={200} fill="none" stroke="#ff3b30" strokeWidth={8} opacity={warn * 0.8} />
      <Actor x={230} y={GROUND_Y} contact>
        <Stickman pose={{armL: -6, bendL: 8, armR: 95 + 3 * Math.sin(f * 0.2), bendR: 0, legL: 0, legR: 0}} eye="normal" mouth={0.3 + 0.3 * Math.sin(f * 0.5)} frame={f} />
      </Actor>
      <g>
        <circle cx={191} cy={889} r={23} fill="#ff4d4d" opacity={0.65} />
        <circle cx={269} cy={889} r={23} fill="#4d8bff" opacity={0.65} />
        <path d="M 178 889 q 8 -14 18 0 q 8 10 12 -6" fill="none" stroke="#ffffff" strokeWidth={3} />
        <path d="M 256 889 q 8 -14 18 0 q 8 10 12 -6" fill="none" stroke="#ffffff" strokeWidth={3} />
      </g>
    </SceneLayout>
  );
};
