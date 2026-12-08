import React from 'react';
import {useCurrentFrame} from 'remotion';
import {SceneLayout} from '../SceneLayout';
import {Actor, Stickman, Pose, Eye} from '../Stickman';
import {walkPose, walkY, gaitSpeed, IDLE} from '../poses';
import {Interior, Site, StormSky, FloorGrid, Rain, WindStreaks} from '../Env';
import {GoldSphere, Tower, Arrow, PlateStack, Sparks, Gauge, Cup, Exclaim} from '../Taipei';
import {HoloPanel} from '../Holo';
import {handW} from '../layout';
import {GROUND_Y, lerp, lin, prog, track} from '../utils';

export const Scene4: React.FC = () => {
  const f = useCurrentFrame();
  const acc = prog(f, 115, 219);
  const sway = -(0.8 * prog(f, 0, 115) + 5.5 * acc) + 0.8 * Math.sin(f * 0.18) * acc;
  const dampX = 30 * prog(f, 125, 219);
  const nArrows = f < 120 ? 0 : 1 + Math.floor(7 * acc);
  const glint = prog(f, 18, 30) * (1 - prog(f, 30, 40));
  const cam = {fx: track(f, [[0, 560], [219, 470]]), fy: track(f, [[0, 960], [219, 1000]]), z: track(f, [[0, 1], [219, 1.25]])};
  const grid: React.ReactNode[] = [];
  for (let i = -4; i < 20; i++) grid.push(<line key={`v${i}`} x1={i * 80} y1={-500} x2={i * 80} y2={2300} stroke="#5de6ff" strokeWidth={1.5} opacity={0.12} />);
  for (let j = -6; j < 30; j++) grid.push(<line key={`h${j}`} x1={-300} y1={j * 80} x2={1400} y2={j * 80} stroke="#5de6ff" strokeWidth={1.5} opacity={0.12} />);
  const star = (cx: number, cy: number, R: number) => `${cx},${cy - R} ${cx + R * 0.18},${cy - R * 0.18} ${cx + R},${cy} ${cx + R * 0.18},${cy + R * 0.18} ${cx},${cy + R} ${cx - R * 0.18},${cy + R * 0.18} ${cx - R},${cy} ${cx - R * 0.18},${cy - R * 0.18}`;
  const xOpa = prog(f, 95, 110) * (1 - prog(f, 135, 150));
  return (
    <SceneLayout index={3} cam={cam}>
      <defs>
        <linearGradient id="bpG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#081428" />
          <stop offset="1" stopColor="#12305a" />
        </linearGradient>
      </defs>
      <rect x={-1300} y={-900} width={4800} height={3400} fill="url(#bpG)" />
      {grid}
      <Tower x={720} y={GROUND_Y} s={0.8} sway={sway} xray />
      <g transform={`translate(720 ${GROUND_Y}) scale(0.8) rotate(${sway})`}>
        <circle cx={dampX} cy={-820} r={46} fill="#e6b02a" stroke="#fff3b8" strokeWidth={5} />
        <Arrow x1={dampX + 60} y1={-820} x2={dampX + 150} y2={-820} color="#5cff9d" w={14} a={prog(f, 130, 150)} />
      </g>
      <Arrow x1={720} y1={760} x2={720} y2={1060} color="#ff5a4d" w={16} a={prog(f, 72, 92) * (1 - prog(f, 140, 160))} />
      <g opacity={xOpa} stroke="#ff3b30" strokeWidth={14} strokeLinecap="round">
        <line x1={670} y1={850} x2={770} y2={950} />
        <line x1={770} y1={850} x2={670} y2={950} />
      </g>
      {Array.from({length: nArrows}).map((_, i) => (
        <Arrow key={i} x1={1090} y1={1180 - i * 120} x2={930 + 6 * Math.sin(f * 0.3 + i)} y2={1180 - i * 120} color="#43d9ff" w={12} a={prog(f, 120 + i * 12, 132 + i * 12)} />
      ))}
      <rect x={30} y={380} width={40} height={700} rx={10} fill="none" stroke="#7fd8ff" strokeWidth={4} />
      <rect x={34} y={1076 - 692 * acc} width={32} height={692 * acc} rx={8} fill={acc < 0.5 ? '#43d9ff' : acc < 0.8 ? '#ffb020' : '#ff3b30'} />
      <Actor x={210} y={GROUND_Y} contact>
        <Stickman pose={{armL: -6, bendL: 8, armR: 95 + 3 * Math.sin(f * 0.2), bendR: 0, legL: 0, legR: 0}} eye="normal" mouth={0.3 + 0.3 * Math.sin(f * 0.5)} frame={f} />
      </Actor>
      {glint > 0 && <polygon points={star(171, 889, 46 * glint)} fill="#ffffff" opacity={0.95} />}
    </SceneLayout>
  );
};
