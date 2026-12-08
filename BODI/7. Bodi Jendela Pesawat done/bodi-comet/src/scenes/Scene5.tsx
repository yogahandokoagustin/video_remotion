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

const HOLD: Pose = {armL: 75, bendL: 25, armR: 75, bendR: 25, legL: 0, legR: 0};

export const Scene5: React.FC = () => {
  const f = useCurrentFrame();
  const phase2 = f >= 250;
  const hL = handW(HOLD, 240, 'L');
  const hR = handW(HOLD, 240, 'R');
  const bag = {x: (hL.x + hR.x) / 2, y: hL.y - 70};
  const tear = prog(f, 100, 140);
  const sep = prog(f, 140, 170);
  const pulse = 0.5 + 0.5 * Math.sin(f * 0.4);
  const tens = prog(f, 137, 150) * (1 - sep);
  const cam = phase2
    ? {fx: 540, fy: 960, z: 1.0}
    : {fx: track(f, [[0, 540], [60, 420], [250, 420]]), fy: track(f, [[0, 1000], [60, 960], [250, 960]]), z: track(f, [[0, 1.0], [60, 1.6], [250, 1.6]])};
  const bagBody = (
    <g>
      <rect x={-75} y={-105} width={150} height={210} fill="#e8a02a" stroke="#8a5a10" strokeWidth={5} />
      <polygon points={Array.from({length: 11}).map((_, i) => `${-75 + i * 15},${i % 2 ? -90 : -105}`).join(' ') + ' 75,-105 -75,-105'} fill="#c9841a" />
      <polygon points={Array.from({length: 11}).map((_, i) => `${-75 + i * 15},${i % 2 ? 90 : 105}`).join(' ') + ' 75,105 -75,105'} fill="#c9841a" />
      <polygon points="0,-40 12,-12 42,-12 18,6 28,36 0,18 -28,36 -18,6 -42,-12 -12,-12" fill="#fff3a8" stroke="#8a5a10" strokeWidth={3} />
      <rect x={-60} y={52} width={120} height={14} rx={7} fill="#b3262e" />
      <polygon points="75,-14 75,14 52,0" fill="#fdf0d0" />
    </g>
  );
  const cornerFan = (cx: number, cy: number, dx: number, dy: number) => (
    <g stroke="#ff4d4d" strokeWidth={4} fill="none" strokeLinecap="round">
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M ${cx + dx * (60 + i * 26)} ${cy} Q ${cx + dx * (20 + i * 8)} ${cy + dy * (20 + i * 8)} ${cx} ${cy + dy * (60 + i * 26)}`} />
      ))}
    </g>
  );
  const grid: React.ReactNode[] = [];
  for (let i = -4; i < 20; i++) grid.push(<line key={`v${i}`} x1={i * 80} y1={-500} x2={i * 80} y2={2300} stroke="#5de6ff" strokeWidth={1.5} opacity={0.12} />);
  for (let j = -6; j < 30; j++) grid.push(<line key={`h${j}`} x1={-300} y1={j * 80} x2={1400} y2={j * 80} stroke="#5de6ff" strokeWidth={1.5} opacity={0.12} />);
  return (
    <SceneLayout index={4} cam={cam}>
      {!phase2 && (
        <g>
          <rect x={-1300} y={-900} width={4800} height={2300} fill="#fdf0d0" />
          <FloorGrid base="#e0c9a0" lines="#c9b080" />
          <Actor x={240} y={GROUND_Y} contact>
            <Stickman pose={HOLD} eye="normal" mouth={0.3 + 0.3 * Math.sin(f * 0.4)} frame={f} />
          </Actor>
          <defs>
            <clipPath id="bagTop">
              <rect x={-200} y={-300} width={400} height={300} />
            </clipPath>
            <clipPath id="bagBot">
              <rect x={-200} y={0} width={400} height={300} />
            </clipPath>
          </defs>
          <g transform={`translate(${bag.x} ${bag.y})`}>
            {sep <= 0 ? (
              <g>
                {bagBody}
                {tear > 0 && <polyline points={`52,0 ${52 - 130 * tear},${-6 * Math.sin(tear * 9)}`} fill="none" stroke="#5a3a10" strokeWidth={6} strokeLinecap="round" />}
              </g>
            ) : (
              <g>
                <g clipPath="url(#bagTop)" transform={`translate(${30 * sep} ${-44 * sep}) rotate(${10 * sep})`}>{bagBody}</g>
                <g clipPath="url(#bagBot)">{bagBody}</g>
              </g>
            )}
          </g>
          <g opacity={tens} stroke="#ffd23f" strokeWidth={6} strokeLinecap="round">
            {[-70, -40, -15, 15, 40, 70].map((a, i) => (
              <line key={i} x1={bag.x + 52 + 100 * Math.cos((a * Math.PI) / 180)} y1={bag.y + 100 * Math.sin((a * Math.PI) / 180)} x2={bag.x + 56} y2={bag.y} opacity={0.6 + 0.4 * pulse} />
            ))}
          </g>
          <HoloPanel x={430} y={420} w={320} h={190} a={prog(f, 137, 155) * (1 - prog(f, 236, 250))}>
            <rect x={30} y={40} width={120} height={110} fill="#e8a02a" stroke="#8a5a10" strokeWidth={4} />
            <polygon points="150,80 150,110 120,95" fill="#0b3b57" />
            {[-40, -15, 15, 40].map((a, i) => (
              <line key={i} x1={150 - 70 * Math.cos((a * Math.PI) / 180)} y1={95 + 70 * Math.sin((a * Math.PI) / 180)} x2={122} y2={95} stroke="#ffd23f" strokeWidth={4} />
            ))}
            <rect x={180} y={40} width={120} height={110} fill="#e8a02a" stroke="#8a5a10" strokeWidth={4} />
            <circle cx={300} cy={95} r={20} fill="#0b3b57" />
            {[-60, -30, 0, 30, 60].map((a, i) => (
              <line key={i} x1={280} y1={95} x2={280 - 60 * Math.cos((a * Math.PI) / 180)} y2={95 + 60 * Math.sin((a * Math.PI) / 180)} stroke="#5de6ff" strokeWidth={3} />
            ))}
          </HoloPanel>
        </g>
      )}
      {phase2 && (
        <g>
          <defs>
            <linearGradient id="vb7b" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#081428" />
              <stop offset="1" stopColor="#12305a" />
            </linearGradient>
          </defs>
          <rect x={-1300} y={-900} width={4800} height={3400} fill="url(#vb7b)" />
          {grid}
          <rect x={260} y={680} width={780} height={560} rx={20} fill="#aab4c0" stroke="#6b7480" strokeWidth={6} />
          {Array.from({length: 12}).map((_, i) => (
            <g key={i}>
              <circle cx={290 + i * 66} cy={706} r={5} fill="#6b7480" />
              <circle cx={290 + i * 66} cy={1214} r={5} fill="#6b7480" />
            </g>
          ))}
          <rect x={380} y={860} width={200} height={200} fill="#2b3a52" stroke="#6b7480" strokeWidth={6} />
          <ellipse cx={850} cy={960} rx={120} ry={100} fill="#2b3a52" stroke="#6b7480" strokeWidth={6} />
          {[0, 1, 2].map((k) => (
            <ellipse key={k} cx={850} cy={960} rx={140 + k * 26} ry={120 + k * 24} fill="none" stroke="#5de6ff" strokeWidth={4} opacity={0.7 - k * 0.2} />
          ))}
          <g opacity={prog(f, 258, 285)}>
            {cornerFan(380, 860, -1, -1)}
            {cornerFan(580, 860, 1, -1)}
            {cornerFan(380, 1060, -1, 1)}
            {cornerFan(580, 1060, 1, 1)}
            <text x={330} y={820} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={64} fill="#ff4d4d" stroke="#081428" strokeWidth={6} paintOrder="stroke">
              ×3
            </text>
          </g>
          <Arrow x1={650} y1={760} x2={650} y2={700 - 10 * pulse} color="#5de6ff" w={9} a={prog(f, 258, 280)} />
          <Arrow x1={650} y1={1160} x2={650} y2={1220 + 10 * pulse} color="#5de6ff" w={9} a={prog(f, 258, 280)} />
          {f >= 375 && (
            <g>
              <polyline points="380,860 352,832 366,800 334,772 344,740" fill="none" stroke="#ff3b30" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" opacity={0.35} pathLength={100} strokeDasharray={`${100 * prog(f, 375, 443)} 100`} />
              <polyline points="380,860 352,832 366,800 334,772 344,740" fill="none" stroke="#ffffff" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" pathLength={100} strokeDasharray={`${100 * prog(f, 375, 443)} 100`} />
            </g>
          )}
          <Actor x={130} y={GROUND_Y} contact>
            <Stickman pose={{armL: -6, bendL: 8, armR: 85, bendR: 0, legL: 0, legR: 0}} eye="normal" mouth={0.3 + 0.3 * Math.sin(f * 0.5)} frame={f} />
          </Actor>
        </g>
      )}
    </SceneLayout>
  );
};
