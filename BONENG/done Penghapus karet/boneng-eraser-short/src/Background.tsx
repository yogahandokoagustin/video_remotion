import React from 'react';
import {GROUND_Y, H, OUTLINE, W} from './constants';

const House: React.FC<{x: number; w: number; h: number; roof?: string; wall?: string}> = ({x, w, h, roof = '#BF5845', wall = '#EDC7A3'}) => (
  <g>
    <rect x={x} y={GROUND_Y - h} width={w} height={h} fill={wall} />
    <path d={`M${x - 8},${GROUND_Y - h} L${x + w / 2},${GROUND_Y - h - w * 0.42} L${x + w + 8},${GROUND_Y - h}Z`} fill={roof} />
    <rect x={x + w * 0.18} y={GROUND_Y - h * 0.62} width={w * 0.22} height={h * 0.3} fill="#F7E3C2" stroke="#D9B58A" strokeWidth={2} />
    <rect x={x + w * 0.6} y={GROUND_Y - h * 0.5} width={w * 0.2} height={h * 0.5} fill="#B9774A" />
  </g>
);
const Tree: React.FC<{x: number; s?: number}> = ({x, s = 1}) => (
  <g>
    <rect x={x - 4 * s} y={GROUND_Y - 90 * s} width={8 * s} height={90 * s} fill="#8A592F" />
    <circle cx={x} cy={GROUND_Y - 120 * s} r={46 * s} fill="#3F894A" />
    <circle cx={x + 24 * s} cy={GROUND_Y - 100 * s} r={30 * s} fill="#4A9A55" />
  </g>
);

// Satu "ubin" pemandangan selebar 720px yang diulang agar parallax tidak pernah kosong.
const Tile: React.FC = () => (
  <g>
    <House x={-10} w={90} h={78} />
    <Tree x={120} s={0.9} />
    <House x={170} w={110} h={104} roof="#A8463A" wall="#F2D2AE" />
    <House x={330} w={84} h={70} roof="#C96A4C" wall="#E7BE98" />
    <Tree x={470} s={1.05} />
    <House x={520} w={100} h={96} />
  </g>
);

export const Background: React.FC<{shift: number; frame: number; tint: number; sunY: number}> = ({shift, frame, tint, sunY}) => {
  const s = ((shift * 0.35) % 720 + 720) % 720;
  const cloud = (frame * 0.18) % 700;
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', left: 0, top: 0}}>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FEBC7F" />
          <stop offset="0.7" stopColor="#FFD9AD" />
        </linearGradient>
        <radialGradient id="glow">
          <stop offset="0" stopColor="#FFF0C4" stopOpacity="0.9" />
          <stop offset="1" stopColor="#FFDFA2" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={W} height={GROUND_Y + 2} fill="url(#sky)" />
      <circle cx={440} cy={sunY} r={120} fill="url(#glow)" />
      <circle cx={440} cy={sunY} r={58} fill="#FFDFA2" />
      <g opacity={0.55} fill="#FFF3E0">
        <ellipse cx={cloud - 120} cy={150} rx={70} ry={20} />
        <ellipse cx={cloud - 90} cy={138} rx={40} ry={18} />
        <ellipse cx={(cloud + 340) % 700 - 100} cy={210} rx={56} ry={16} />
      </g>
      <g transform={`translate(${-s},0)`}>
        <Tile />
        <g transform="translate(720,0)">
          <Tile />
        </g>
        <g transform="translate(1440,0)">
          <Tile />
        </g>
      </g>
      <rect x={0} y={GROUND_Y} width={W} height={64} fill="#D4B98C" />
      <rect x={0} y={GROUND_Y} width={W} height={5} fill="#C4A474" />
      <rect x={0} y={GROUND_Y + 64} width={W} height={H - GROUND_Y - 64} fill="#A39683" />
      <rect x={0} y={GROUND_Y + 64} width={W} height={4} fill="#8F8270" />
      <rect width={W} height={H} fill="#7A4AA8" opacity={tint} />
    </svg>
  );
};

// Teman sebangku (pilar pink + sanggul) yang mengintip dari kanan pada twist
export const Classmate: React.FC<{progress: number}> = ({progress}) => {
  const x = W - 66 * progress + 4;
  return (
    <svg width={80} height={190} viewBox="0 0 80 190" style={{position: 'absolute', left: x, top: GROUND_Y - 175}}>
      <circle cx={34} cy={22} r={13} fill="#4E3426" stroke={OUTLINE} strokeWidth={3} />
      <circle cx={34} cy={44} r={24} fill="#E0AC84" stroke={OUTLINE} strokeWidth={3.5} />
      <circle cx={26} cy={42} r={3} fill="#3A2218" />
      <circle cx={42} cy={42} r={3} fill="#3A2218" />
      <path d="M28,52 Q34,57 40,52" fill="none" stroke={OUTLINE} strokeWidth={2.5} />
      <rect x={6} y={66} width={58} height={110} rx={20} fill="#E98CA7" stroke={OUTLINE} strokeWidth={3.5} />
    </svg>
  );
};
