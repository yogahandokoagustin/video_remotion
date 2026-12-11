import React from 'react';
import {HEIGHT, WIDTH, blush, friendA, friendB} from './data';

const O = '#4A2C18';
const GROUND_Y = 985; // atas jalan paving
const FRONT_Y = 1090; // area caption
const FIELD_TOP = 740;

/** teman kartun: berdiri / melambai / berjalan. (x, y) = telapak kaki */
const Kid: React.FC<{x: number; y: number; s: number; hair: string; shirt: string; short: string; waving: boolean; walking: boolean; greet?: boolean; t: number; alpha: number; flip?: number}> =
  ({x, y, s, hair, shirt, short, waving, walking, greet, t, alpha, flip = 1}) => {
    const ph = Math.sin(t * 11);
    const wv = waving || greet ? 16 * Math.sin(t * 10) : 0;
    return (
      <g transform={`translate(${x} ${y}) scale(${s * flip} ${s})`} opacity={alpha}>
        <ellipse cx={0} cy={2} rx={40} ry={8} fill="#000" opacity={0.18} />
        {/* kaki */}
        <rect x={-16 + (walking ? 12 * ph : 0)} y={-62} width={13} height={62} rx={6} fill="#F2C09A" stroke={O} strokeWidth={4} />
        <rect x={3 - (walking ? 12 * ph : 0)} y={-62} width={13} height={62} rx={6} fill="#F2C09A" stroke={O} strokeWidth={4} />
        <rect x={-19} y={-12} width={19} height={12} rx={5} fill="#fff" stroke={O} strokeWidth={4} /><rect x={1} y={-12} width={19} height={12} rx={5} fill="#fff" stroke={O} strokeWidth={4} />
        {/* celana + baju */}
        <rect x={-23} y={-86} width={46} height={32} rx={8} fill={short} stroke={O} strokeWidth={4} />
        <rect x={-26} y={-136} width={52} height={58} rx={14} fill={shirt} stroke={O} strokeWidth={4} />
        {/* lengan */}
        <path d="M-24 -126 L -40 -92" stroke={O} strokeWidth={11} strokeLinecap="round" /><path d="M-24 -126 L -40 -92" stroke="#F2C09A" strokeWidth={5} strokeLinecap="round" />
        <g transform={`rotate(${wv} 24 -126)`}>
          <path d={`M24 -126 L ${waving || greet ? 52 : 40} ${waving || greet ? -178 : -92}`} stroke={O} strokeWidth={11} strokeLinecap="round" />
          <path d={`M24 -126 L ${waving || greet ? 52 : 40} ${waving || greet ? -178 : -92}`} stroke="#F2C09A" strokeWidth={5} strokeLinecap="round" />
        </g>
        {/* kepala */}
        <circle cx={0} cy={-166} r={32} fill="#F2C09A" stroke={O} strokeWidth={5} />
        <path d="M-32 -170 Q -28 -204 0 -202 Q 28 -204 32 -170 Q 14 -186 -2 -180 Q -20 -188 -32 -170 Z" fill={hair} stroke={O} strokeWidth={4} />
        <circle cx={-11} cy={-164} r={3.6} fill={O} /><circle cx={11} cy={-164} r={3.6} fill={O} />
        <path d="M-8 -150 Q 0 -143 8 -150" fill="none" stroke={O} strokeWidth={3.5} strokeLinecap="round" />
      </g>
    );
  };

export const Background: React.FC<{worldX: number; t: number}> = ({t}) => {
  const A = friendA(t), B = friendB(t);
  const cloud = (t * 6) % 900;
  return (
    <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} style={{position: 'absolute', left: 0, top: 0}}>
      <defs>
        <linearGradient id="sky24" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7CC8F2" /><stop offset="1" stopColor="#D8F1FF" />
        </linearGradient>
      </defs>
      <rect width={WIDTH} height={HEIGHT} fill="url(#sky24)" />
      <circle cx={620} cy={150} r={64} fill="#FFE27A" stroke="#F7C948" strokeWidth={6} opacity={0.95} />
      <g fill="#fff" opacity={0.9}>
        <ellipse cx={((100 + cloud) % 900) - 100} cy={150} rx={74} ry={22} /><ellipse cx={((140 + cloud) % 900) - 100} cy={134} rx={44} ry={20} />
        <ellipse cx={((440 + cloud * 0.7) % 900) - 100} cy={236} rx={64} ry={19} />
      </g>
      {/* gedung sekolah */}
      <g>
        <rect x={20} y={540} width={680} height={200} fill="#F6E3B4" stroke={O} strokeWidth={6} />
        <path d="M0 540 L 360 470 L 720 540 Z" fill="#C0503A" stroke={O} strokeWidth={6} strokeLinejoin="round" />
        {[60, 170, 280, 430, 540, 640].map((x, i) => <rect key={i} x={x - 18} y={590} width={52} height={62} rx={4} fill="#BFE3F5" stroke={O} strokeWidth={5} />)}
        <rect x={330} y={640} width={70} height={100} rx={6} fill="#8B5E3C" stroke={O} strokeWidth={5} />
      </g>
      {/* tiang bendera */}
      <g>
        <rect x={650} y={330} width={10} height={420} fill="#C9CED8" stroke={O} strokeWidth={4} />
        <path d={`M660 340 q 30 ${-8 + 8 * Math.sin(t * 5)} 56 0 v 30 q -26 ${8 - 8 * Math.sin(t * 5)} -56 0 Z`} fill="#fff" stroke={O} strokeWidth={4} />
        <path d={`M660 340 q 30 ${-8 + 8 * Math.sin(t * 5)} 56 0 v 15 q -26 ${8 - 8 * Math.sin(t * 5)} -56 0 Z`} fill="#E5383B" />
      </g>
      {/* lapangan rumput */}
      <rect x={0} y={FIELD_TOP} width={WIDTH} height={GROUND_Y - FIELD_TOP} fill="#78C26B" />
      <rect x={0} y={FIELD_TOP} width={WIDTH} height={8} fill={O} opacity={0.4} />
      {Array.from({length: 8}).map((_, i) => <path key={i} d={`M${40 + i * 90} ${800 + (i % 3) * 50} l 6 -14 l 6 14`} fill="none" stroke="#5CA650" strokeWidth={4} strokeLinecap="round" />)}
      {/* pohon */}
      <g>
        <rect x={34} y={620} width={20} height={130} fill="#8B5E3C" stroke={O} strokeWidth={4} />
        <circle cx={44} cy={590} r={64} fill="#5DB06F" stroke={O} strokeWidth={5} /><circle cx={16} cy={620} r={38} fill="#6CC27C" stroke={O} strokeWidth={4} />
      </g>
      {/* teman-teman di lapangan (di belakang Boneng) */}
      <Kid x={640} y={930} s={1.2} hair="#2A1810" shirt="#fff" short="#E5383B" waving={false} walking={false} greet={B.greet} t={t} alpha={B.vis} flip={-1} />
      <Kid x={A.x} y={930} s={1.2} hair="#2A1810" shirt="#fff" short="#E5383B" waving={A.waving} walking={A.walking} t={t} alpha={A.vis} />
      {/* paving */}
      <rect x={0} y={GROUND_Y} width={WIDTH} height={FRONT_Y - GROUND_Y} fill="#D9CDB8" />
      {Array.from({length: 7}).map((_, i) => <rect key={i} x={i * 120} y={GROUND_Y} width={4} height={FRONT_Y - GROUND_Y} fill="#B9AB92" />)}
      <rect x={0} y={GROUND_Y} width={WIDTH} height={6} fill={O} opacity={0.5} />
      <rect x={0} y={FRONT_Y} width={WIDTH} height={HEIGHT - FRONT_Y} fill="#6B5444" />
      <rect x={0} y={FRONT_Y} width={WIDTH} height={8} fill={O} opacity={0.6} />
      <ellipse cx={WIDTH / 2} cy={1068} rx={200} ry={20} fill="#000" opacity={0.2} />
    </svg>
  );
};

/** lapisan depan Boneng: pipi merah padam + keringat dingin saat salah orang */
export const Foreground: React.FC<{t: number}> = ({t}) => {
  const b = blush(t);
  const sweat = (t >= 6.2 && t < 8.69) || (t >= 20.5 && t < 31.5);
  const drip = (t * 1.3) % 1;
  return (
    <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      {b > 0.01 && (
        <g opacity={0.75 * b}>
          <ellipse cx={262} cy={706} rx={38} ry={22} fill="#FF3B3B" /><ellipse cx={470} cy={706} rx={38} ry={22} fill="#FF3B3B" />
        </g>
      )}
      {sweat && (
        <g transform={`translate(520 ${560 + 26 * drip})`} opacity={1 - drip * 0.6}>
          <path d="M0 -20 q -14 22 0 32 q 14 -10 0 -32 z" fill="#7FD6FF" stroke={O} strokeWidth={4} />
        </g>
      )}
    </svg>
  );
};
