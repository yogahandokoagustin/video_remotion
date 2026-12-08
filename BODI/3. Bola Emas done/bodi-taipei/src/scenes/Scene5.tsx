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

const BusPanel: React.FC<{f: number}> = ({f}) => {
  const t = Math.max(0, Math.min(51, f - 60));
  const off = f <= 60 ? f * 22 : 1320 + 22 * (t - (t * t) / 102);
  const lean = 14 * prog(f, 62, 100) * (1 - 0.4 * prog(f, 200, 260));
  const hills: React.ReactNode[] = [];
  for (let i = 0; i < 8; i++) {
    const x = (((i * 240 - off) % 1920) + 1920) % 1920 - 300;
    hills.push(<polygon key={i} points={`${x},340 ${x + 120},${250 - (i % 3) * 20} ${x + 240},340`} fill={i % 2 ? '#5ea36a' : '#4b8f58'} />);
  }
  return (
    <g>
      <defs>
        <clipPath id="clipA">
          <rect x={30} y={60} width={1020} height={660} rx={26} />
        </clipPath>
      </defs>
      <g clipPath="url(#clipA)">
        <rect x={30} y={60} width={1020} height={660} fill="#cfd6df" />
        <rect x={60} y={120} width={960} height={220} fill="#8ec9f0" />
        {hills}
        {[60, 380, 700, 1020].map((x) => (
          <rect key={x} x={x - 6} y={120} width={12} height={220} fill="#9aa3ad" />
        ))}
        <rect x={30} y={324} width={1020} height={12} fill="#9aa3ad" />
        {[300, 588, 800].map((x) => (
          <g key={x}>
            <line x1={x} y1={330} x2={x} y2={398} stroke="#6f7884" strokeWidth={6} />
            <circle cx={x} cy={404} r={12} fill="none" stroke="#6f7884" strokeWidth={6} />
          </g>
        ))}
        <rect x={30} y={640} width={1020} height={80} fill="#4a525e" />
        <Actor x={540} y={700} s={0.95} contact>
          <Stickman pose={{armL: -6, bendL: 8, armR: 170, bendR: 0, legL: 0, legR: 0, lean}} eye={f >= 62 && f < 130 ? 'wide' : 'normal'} mouth={f >= 62 && f < 130 ? 0.6 : 0.15} frame={f} />
        </Actor>
        <Arrow x1={700} y1={670} x2={520} y2={670} color="#ff5a4d" w={14} a={prog(f, 70, 85) * (1 - prog(f, 125, 140))} />
        <Arrow x1={560} y1={290} x2={730} y2={290} color="#5cff9d" w={14} a={prog(f, 111, 130) * (1 - prog(f, 215, 240))} />
      </g>
      <rect x={30} y={60} width={1020} height={660} rx={26} fill="none" stroke="#7fd8ff" strokeWidth={6} />
    </g>
  );
};

const PendulumPanel: React.FC<{f: number}> = ({f}) => {
  const phi = f * 0.075;
  const gust = Math.max(0, Math.sin(phi));
  const sway = -4 * gust;
  const th = 0.26 * Math.max(0, Math.sin(phi - 0.5));
  const L = 300;
  const sx = L * Math.sin(th) * 1.0;
  const sy = -480 + L * Math.cos(th);
  const r = 62;
  const rodR = Math.min(158, Math.max(120, sx + r + 4));
  const rodL = Math.max(-158, Math.min(-120, sx - r - 4));
  const donut = 2 * Math.PI * 55;
  return (
    <g>
      <defs>
        <clipPath id="clipB">
          <rect x={30} y={760} width={1020} height={660} rx={26} />
        </clipPath>
      </defs>
      <g clipPath="url(#clipB)">
        <rect x={30} y={760} width={1020} height={660} fill="#101a2a" />
        <rect x={30} y={1380} width={1020} height={40} fill="#2b3a52" />
        <g transform={`translate(540 1380) rotate(${sway})`}>
          <rect x={-180} y={-520} width={360} height={520} fill="rgba(70,190,255,0.12)" stroke="#5de6ff" strokeWidth={4} />
          <rect x={130} y={-200} width={50} height={60} fill="#7d8591" />
          <rect x={rodR} y={-176} width={130 - rodR + 2} height={12} fill="#c9ced6" />
          <rect x={-180} y={-200} width={50} height={60} fill="#7d8591" />
          <rect x={-130} y={-176} width={rodL + 130} height={12} fill="#c9ced6" />
          <line x1={0} y1={-480} x2={sx} y2={sy} stroke="#2a2f38" strokeWidth={6} />
          <circle cx={sx} cy={sy} r={r} fill="url(#goldG)" stroke="#6b4606" strokeWidth={3} />
          <Arrow x1={sx} y1={-70} x2={sx + 70} y2={-70} color="#5cff9d" w={10} a={th > 0.06 ? 1 : 0} />
        </g>
        <Arrow x1={1010} y1={1050} x2={800} y2={1050} color="#ff5a4d" w={14} a={gust} />
        <g opacity={prog(f, 260, 285)} transform="translate(900 880)">
          <circle r={55} fill="none" stroke="#2a3b55" strokeWidth={16} />
          <circle r={55} fill="none" stroke="#43d9ff" strokeWidth={16} strokeDasharray={`${0.4 * donut} ${donut}`} transform="rotate(-90)" />
        </g>
      </g>
      <rect x={30} y={760} width={1020} height={660} rx={26} fill="none" stroke="#7fd8ff" strokeWidth={6} />
    </g>
  );
};

export const Scene5: React.FC = () => {
  const f = useCurrentFrame();
  const bOn = prog(f, 185, 205);
  return (
    <SceneLayout index={4} cam={{fx: 540, fy: 960, z: 1}}>
      <rect x={-1300} y={-900} width={4800} height={3400} fill="#0e1420" />
      <defs>
        <radialGradient id="goldG" cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="#fff3b8" />
          <stop offset="0.45" stopColor="#e6b02a" />
          <stop offset="1" stopColor="#7d5208" />
        </radialGradient>
      </defs>
      <BusPanel f={f} />
      <g opacity={bOn}>
        <PendulumPanel f={f} />
      </g>
      {f >= 260 && (
        <text x={900} y={896} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={30} fill="#ffffff" opacity={prog(f, 260, 285)}>
          40%
        </text>
      )}
    </SceneLayout>
  );
};
