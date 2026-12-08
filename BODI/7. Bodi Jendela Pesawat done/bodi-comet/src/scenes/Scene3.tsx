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

export const Scene3: React.FC = () => {
  const f = useCurrentFrame();
  const laugh = prog(f, 116, 135);
  const arc = prog(f, 11, 100);
  const knock = f >= 116 && f < 175 ? prog(f, 116, 126) * (1 - prog(f, 150, 175)) : 0;
  const bPose: Pose = {armL: -6, bendL: 8, armR: 70 + 70 * knock + 3 * Math.sin(f * 0.3), bendR: 0, legL: 0, legR: 0};
  const cPose: Pose =
    f < 116
      ? {armL: -45, bendL: 85, armR: 45, bendR: -85, legL: 0, legR: 0}
      : f < 175
        ? {armL: -45, bendL: 85, armR: 100 + 30 * Math.sin(f * 0.8), bendR: 0, legL: 0, legR: 0}
        : {armL: -100, bendL: 0, armR: 100, bendR: 0, legL: 0, legR: 0};
  const cam = {
    fx: track(f, [[0, 560], [235, 560], [262, 380], [265, 380]]),
    fy: track(f, [[0, 1000], [235, 1000], [262, 1080], [265, 1080]]),
    z: track(f, [[0, 1.0], [235, 1.0], [262, 3.2], [265, 3.2]]),
  };
  const star = (cx: number, cy: number, R: number) => `${cx},${cy - R} ${cx + R * 0.2},${cy - R * 0.2} ${cx + R},${cy} ${cx + R * 0.2},${cy + R * 0.2} ${cx},${cy + R} ${cx - R * 0.2},${cy + R * 0.2} ${cx - R},${cy} ${cx - R * 0.2},${cy - R * 0.2}`;
  const grid: React.ReactNode[] = [];
  for (let i = 0; i < 9; i++) grid.push(<line key={`v${i}`} x1={200 + i * 80} y1={740} x2={200 + i * 80} y2={1160} stroke="#ffffff" strokeWidth={1.5} opacity={0.25} />);
  for (let j = 0; j < 6; j++) grid.push(<line key={`h${j}`} x1={200} y1={740 + j * 84} x2={840} y2={740 + j * 84} stroke="#ffffff" strokeWidth={1.5} opacity={0.25} />);
  return (
    <SceneLayout index={2} cam={cam}>
      <DraftStudio />
      <polygon points="260,1160 220,1330 260,1330 300,1160" fill="#6b4a2a" />
      <polygon points="740,1160 780,1330 740,1330 700,1160" fill="#6b4a2a" />
      <rect x={200} y={740} width={640} height={420} fill="#1f5fa8" stroke="#0f2f5a" strokeWidth={8} />
      {grid}
      <rect x={230} y={940} width={580} height={200} rx={90} fill="none" stroke="#ffffff" strokeWidth={4} />
      {[300, 450, 600, 740].map((x) => (
        <rect key={x} x={x} y={1000} width={90} height={90} fill="rgba(255,255,255,0.12)" stroke="#ffffff" strokeWidth={4} />
      ))}
      <path d="M 350 1090 A 40 40 0 0 0 390 1050" fill="none" stroke="#ff3b30" strokeWidth={7} strokeLinecap="round" pathLength={100} strokeDasharray={`${100 * arc} 100`} />
      <Actor x={200} y={GROUND_Y} contact>
        <Stickman pose={bPose} eye={f >= 116 ? 'wide' : 'normal'} mouth={0.2} frame={f} />
      </Actor>
      <Actor x={940} y={GROUND_Y} flip={-1} contact>
        <Stickman variant="suit" pose={cPose} eye={laugh > 0.3 ? 'happy' : 'normal'} mouth={laugh * (0.6 + 0.4 * Math.sin(f * 0.9))} frame={f} />
      </Actor>
      {laugh > 0.2 && (
        <g stroke="#ffd23f" strokeWidth={6} strokeLinecap="round" fill="none" opacity={laugh}>
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M ${900 + i * 28} ${700 - i * 10 + 4 * Math.sin(f * 0.9 + i)} q 10 -16 20 0`} />
          ))}
        </g>
      )}
      {f >= 175 &&
        [0, 1, 2, 3].map((i) => (
          <polygon key={i} points={star(780 + i * 70 + 12 * Math.sin(f * 0.2 + i), 640 + (i % 2) * 70, 14 + 8 * Math.abs(Math.sin(f * 0.25 + i)))} fill="#fff3a8" opacity={prog(f, 175, 190) * (1 - prog(f, 235, 252))} />
        ))}
    </SceneLayout>
  );
};
