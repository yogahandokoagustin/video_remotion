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

const HULL = 'M 480 560 Q 470 900 600 1190 L 800 1190 Q 930 900 920 560 Z';

export const Scene4: React.FC = () => {
  const f = useCurrentFrame();
  const cgY = lerp(f, 40, 120, 1050, 730);
  const warn = prog(f, 125, 140) * (0.5 + 0.5 * Math.sin(f * 0.5));
  const tier = (y: number, a: number) => (
    <g opacity={a}>
      {[540, 620, 700, 780, 860].map((x) => (
        <g key={x}>
          <rect x={x - 28} y={y - 26} width={56} height={20} rx={6} fill="#b87333" stroke="#5a3a1a" strokeWidth={3} />
          <circle cx={x - 16} cy={y - 2} r={9} fill="#3a2a1a" />
          <circle cx={x + 16} cy={y - 2} r={9} fill="#3a2a1a" />
        </g>
      ))}
    </g>
  );
  const grid: React.ReactNode[] = [];
  for (let i = -4; i < 20; i++) grid.push(<line key={`v${i}`} x1={i * 80} y1={-500} x2={i * 80} y2={2300} stroke="#5de6ff" strokeWidth={1.5} opacity={0.12} />);
  for (let j = -6; j < 30; j++) grid.push(<line key={`h${j}`} x1={-300} y1={j * 80} x2={1400} y2={j * 80} stroke="#5de6ff" strokeWidth={1.5} opacity={0.12} />);
  const pose: Pose = {armL: -150, bendL: -64, armR: 95, bendR: 0, legL: 0, legR: 0};
  const hand = handW(pose, 230, 'R');
  const cam = {fx: 640, fy: 900, z: track(f, [[0, 1.0], [241, 1.2]]), r: 3 * Math.sin(f * 0.02)};
  return (
    <SceneLayout index={3} cam={cam}>
      <defs>
        <linearGradient id="vbG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#081428" />
          <stop offset="1" stopColor="#12305a" />
        </linearGradient>
        <clipPath id="hullClip">
          <path d={HULL} />
        </clipPath>
      </defs>
      <rect x={-1300} y={-900} width={4800} height={3400} fill="url(#vbG)" />
      {grid}
      <rect x={380} y={1010} width={640} height={300} fill="rgba(60,140,220,0.25)" />
      <line x1={380} y1={1010} x2={1020} y2={1010} stroke="#5de6ff" strokeWidth={5} strokeDasharray="14 10" />
      <path d={HULL} fill="rgba(70,190,255,0.12)" stroke="#5de6ff" strokeWidth={6} />
      <g clipPath="url(#hullClip)">
        {[700, 820, 940].map((y) => (
          <line key={y} x1={460} y1={y} x2={940} y2={y} stroke="#5de6ff" strokeWidth={4} opacity={0.6} />
        ))}
        {tier(940, 1)}
        {tier(820, prog(f, 40, 75))}
        {tier(700, prog(f, 75, 110))}
        {[650, 700, 750].map((x) => (
          <rect key={x} x={x - 18} y={1150} width={36} height={30} fill="#7d8591" stroke="#4b535c" strokeWidth={3} />
        ))}
      </g>
      <line x1={1000} y1={520} x2={1000} y2={880} stroke="#c9ced6" strokeWidth={4} />
      <polygon points="1000,880 986,924 1014,924" fill="#9aa3ad" stroke="#4b535c" strokeWidth={3} />
      <circle cx={700} cy={cgY} r={34 + 10 * warn} fill="#ff3b30" opacity={0.3 + 0.3 * warn} />
      <circle cx={700} cy={cgY} r={20} fill="#ff4d4d" stroke="#ffffff" strokeWidth={5} />
      {[560, 700, 840].map((x) => (
        <Arrow key={x} x1={x} y1={1000} x2={x} y2={760 + (x === 700 ? 0 : 20)} color="#ff4d4d" w={12} a={prog(f, 125, 145)} />
      ))}
      <Actor x={230} y={GROUND_Y} contact>
        <Stickman pose={pose} eye="normal" mouth={0.3 + 0.3 * Math.sin(f * 0.5)} frame={f} />
      </Actor>
      <g opacity={prog(f, 60, 80)}>
        <line x1={hand.x} y1={hand.y} x2={700} y2={cgY + 20} stroke="#d2b04c" strokeWidth={10} strokeLinecap="round" />
        {[0.2, 0.4, 0.6, 0.8].map((t) => (
          <line key={t} x1={hand.x + (700 - hand.x) * t} y1={hand.y + (cgY + 20 - hand.y) * t - 8} x2={hand.x + (700 - hand.x) * t} y2={hand.y + (cgY + 20 - hand.y) * t + 8} stroke="#5a3a1a" strokeWidth={3} />
        ))}
      </g>
    </SceneLayout>
  );
};
