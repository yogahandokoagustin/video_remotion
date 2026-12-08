import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {pointPose, talkPose} from '../poses';
import {Defs, Duck, Tag, Vignette, hash, mouthAt, W, H, FPS} from '../common';
import {T} from '../timing';
import {speaking} from '../captions';
import {lerp, prog} from '../utils';

const T0 = 0;

/** ANS01-C1 — Hook: fast push-in ke kontainer laut yang menumpahkan bebek karet; Bodi melotot menunjuk */
export const Scene1: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const g = T0 + t;
  const z = f < 40 ? lerp(1 - Math.pow(1 - f / 40, 3), 0, 1, 0.68, 1.45) : lerp(f, 40, 364, 1.45, 1.6);
  const flash = hash(Math.floor(f / 3)) > 0.93 ? 0.35 : 0;
  const wide = g >= T.s1.wide;
  const wave = (k: number, amp: number, y0: number, col: string) => {
    const pts = Array.from({length: 28}, (_, i) => `${i * 60 - 60},${y0 + amp * Math.sin(i * 0.9 + f * 0.09 * k) + 14 * Math.sin(i * 0.4 - f * 0.05)}`).join(' L ');
    return <path d={`M ${pts} L 1700,2000 L -60,2000 Z`} fill={col} />;
  };

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <defs><linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1a2230" /><stop offset="100%" stopColor="#4a5666" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#sky1)" />
      <g transform={`translate(540 880) scale(${z}) translate(-540 -880)`}>
        {wave(1, 26, 860, '#1d3b55')}
        {/* kontainer 40 kaki miring menumpahkan bebek */}
        <g transform="translate(640 770) rotate(-14)">
          <rect x={-190} y={-90} width={380} height={180} rx={8} fill="#c4492f" stroke="#5a1d10" strokeWidth={8} />
          {Array.from({length: 12}, (_, i) => <line key={i} x1={-170 + i * 31} y1={-84} x2={-170 + i * 31} y2={84} stroke="#8e3220" strokeWidth={5} />)}
          <rect x={-198} y={-84} width={36} height={168} fill="#1a0f0c" />
          <text x={40} y={14} textAnchor="middle" fontFamily="Arial Black, sans-serif" fontSize={34} fill="#f4e0c0" opacity={0.85}>40 FT</text>
        </g>
        {/* bebek tertumpah, melayang & berayun */}
        {Array.from({length: 26}, (_, i) => {
          const p = (f * 0.012 + hash(i)) % 1;
          const x = 470 - 420 * p * (0.45 + hash(i + 2)) + 30 * Math.sin(f * 0.1 + i);
          const y = 780 + 200 * p * p + 90 * hash(i + 5) * p + 12 * Math.sin(f * 0.15 + i);
          return <Duck key={i} x={x} y={y} s={0.55 + 0.3 * p} rot={-60 + 140 * p + 20 * Math.sin(f * 0.1 + i)} />;
        })}
        {wave(1.4, 34, 960, '#2a5a7a')}
        {Array.from({length: 14}, (_, i) => <Duck key={`f${i}`} x={80 + i * 90 + 20 * Math.sin(f * 0.07 + i)} y={970 + 40 * Math.sin(f * 0.1 + i) + (i % 3) * 22} s={0.5} rot={10 * Math.sin(f * 0.08 + i)} />)}
        {wave(1.8, 40, 1090, '#1a3f60')}
      </g>
      <rect width={W} height={H} fill="#fff" opacity={flash} />
      {/* dek kapal (latar depan) + Bodi */}
      <rect y={1360} width={W} height={H - 1360} fill="#3a4048" />
      <rect y={1360} width={W} height={18} fill="#5a626e" />
      {Array.from({length: 6}, (_, i) => <rect key={i} x={i * 200 + 20} y={1300} width={14} height={60} fill="#8a909c" />)}
      <line x1={0} y1={1310} x2={W} y2={1310} stroke="#8a909c" strokeWidth={8} />
      <Actor x={160} y={1445} s={0.85} contact>
        <Stickman pose={wide ? pointPose(f, 92) : talkPose(f)} frame={f} mouth={mouthAt(speaking(g), f)} eye={wide ? 'wide' : 'normal'} />
      </Actor>
      <Vignette warm={0} />
      <Tag x={W / 2} y={200} text="10 JANUARI 1992" size={68} op={prog(g, T.s1.date, T.s1.date + 0.3) * (1 - prog(g, T.s1.tag - 0.3, T.s1.tag))} />
      <Tag x={W / 2} y={230} text="28.800 BEBEK" size={120} fill="#ffd21f" op={prog(g, T.s1.tag, T.s1.tag + 0.25)} />
    </svg>
  );
};
