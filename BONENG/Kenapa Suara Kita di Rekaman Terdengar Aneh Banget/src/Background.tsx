import React from 'react';
import {HEIGHT, WIDTH, phoneGlow} from './data';

const O = '#4A2C18';
const FLOOR_Y = 985;
const FRONT_Y = 1090; // area caption
const DESK_TOP = 888;

export const Background: React.FC<{worldX: number; t: number}> = ({t}) => {
  const sway = 5 * Math.sin(t * 1.3);
  return (
    <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} style={{position: 'absolute', left: 0, top: 0}}>
      {/* dinding kamar */}
      <rect width={WIDTH} height={HEIGHT} fill="#FDE6D6" />
      <rect x={0} y={760} width={WIDTH} height={FLOOR_Y - 760} fill="#F6C9B0" />
      <rect x={0} y={754} width={WIDTH} height={10} fill="#E9A98A" stroke={O} strokeWidth={3} />
      {/* lampu hias */}
      <path d={`M0 150 Q 180 210 360 150 T 720 150`} fill="none" stroke={O} strokeWidth={4} />
      {[40, 130, 220, 310, 400, 490, 580, 670].map((x, i) => {
        const y = 150 + 28 * Math.sin((x / 360) * Math.PI) * (x < 360 ? 1 : 1) * 0 + (x < 360 ? 30 * Math.sin((x / 360) * Math.PI) : 30 * Math.sin(((x - 360) / 360) * Math.PI));
        return <circle key={i} cx={x} cy={y + 12} r={9} fill={i % 2 ? '#FFD66B' : '#FFB4A2'} stroke={O} strokeWidth={3} opacity={0.75 + 0.25 * Math.sin(t * 3 + i)} />;
      })}
      {/* jendela + tirai */}
      <g>
        <rect x={26} y={330} width={150} height={190} rx={8} fill="#BFE3F5" stroke={O} strokeWidth={6} />
        <line x1={101} y1={330} x2={101} y2={520} stroke={O} strokeWidth={5} />
        <line x1={26} y1={425} x2={176} y2={425} stroke={O} strokeWidth={5} />
        <circle cx={140} cy={372} r={14} fill="#FFF3C4" opacity={0.9} />
        <path d="M18 322 Q 56 380 40 530 L 18 530 Z" fill="#F28BB6" stroke={O} strokeWidth={5} />
        <path d="M184 322 Q 146 380 162 530 L 184 530 Z" fill="#F28BB6" stroke={O} strokeWidth={5} />
      </g>
      {/* rak buku kecil + tanaman */}
      <g>
        <rect x={548} y={330} width={150} height={12} rx={4} fill="#B7824F" stroke={O} strokeWidth={5} />
        <rect x={562} y={290} width={20} height={40} fill="#4A8B9C" stroke={O} strokeWidth={4} />
        <rect x={584} y={280} width={18} height={50} fill="#E5383B" stroke={O} strokeWidth={4} />
        <rect x={604} y={296} width={22} height={34} fill="#FFC93C" stroke={O} strokeWidth={4} />
        <g transform={`translate(668 ${330})`}>
          <path d="M-18 0 L -14 -32 H 14 L 18 0 Z" fill="#E08A5B" stroke={O} strokeWidth={4} />
          <g transform={`rotate(${sway * 0.6} 0 -32)`}>
            <path d="M0 -32 Q -30 -60 -22 -88 Q 0 -70 0 -32 Z M0 -32 Q 30 -62 24 -92 Q 2 -72 0 -32 Z" fill="#5DB06F" stroke={O} strokeWidth={4} strokeLinejoin="round" />
          </g>
        </g>
      </g>
      {/* poster not musik */}
      <g transform="translate(560 430)">
        <rect width={130} height={160} rx={8} fill="#FFF8EC" stroke={O} strokeWidth={6} />
        <text x={65} y={92} fontSize={78} textAnchor="middle" fontFamily="Arial" fill="#9B5DE5" stroke={O} strokeWidth={3}>♪</text>
        <path d="M24 130 q 10 -14 20 0 t 20 0 t 20 0 t 20 0" fill="none" stroke="#4A8B9C" strokeWidth={5} strokeLinecap="round" />
      </g>
      {/* lantai kayu */}
      <rect x={0} y={FLOOR_Y} width={WIDTH} height={FRONT_Y - FLOOR_Y} fill="#D8B987" />
      {Array.from({length: 7}).map((_, i) => <rect key={i} x={i * 120} y={FLOOR_Y} width={4} height={FRONT_Y - FLOOR_Y} fill="#B99763" />)}
      <rect x={0} y={FLOOR_Y} width={WIDTH} height={6} fill={O} opacity={0.5} />
      <rect x={0} y={FRONT_Y} width={WIDTH} height={HEIGHT - FRONT_Y} fill="#6B5444" />
      <rect x={0} y={FRONT_Y} width={WIDTH} height={8} fill={O} opacity={0.6} />
      <ellipse cx={WIDTH / 2} cy={1068} rx={200} ry={20} fill="#000" opacity={0.2} />
    </svg>
  );
};

/** meja belajar di depan Boneng: HP (layar menyala saat voice note), headphone, gelas */
export const Foreground: React.FC<{t: number}> = ({t}) => {
  const glow = phoneGlow(t);
  const bars = [0, 1, 2, 3, 4].map((i) => 8 + 8 * Math.abs(Math.sin(t * 7 + i * 1.3)));
  return (
    <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      <rect x={-10} y={DESK_TOP} width={WIDTH + 20} height={28} rx={8} fill="#E3B57A" stroke={O} strokeWidth={6} />
      <rect x={0} y={DESK_TOP + 24} width={WIDTH} height={FRONT_Y - DESK_TOP - 24} fill="#B7824F" stroke={O} strokeWidth={6} />
      <rect x={250} y={DESK_TOP + 58} width={220} height={84} rx={10} fill="#CF9A62" stroke={O} strokeWidth={5} />
      <rect x={340} y={DESK_TOP + 90} width={40} height={14} rx={6} fill="#FFD66B" stroke={O} strokeWidth={4} />
      {/* headphone */}
      <g transform="translate(86 880)">
        <path d="M-44 0 Q -44 -62 0 -62 Q 44 -62 44 0" fill="none" stroke={O} strokeWidth={13} strokeLinecap="round" />
        <path d="M-44 0 Q -44 -62 0 -62 Q 44 -62 44 0" fill="none" stroke="#9B5DE5" strokeWidth={6} strokeLinecap="round" />
        <rect x={-58} y={-10} width={28} height={34} rx={12} fill="#9B5DE5" stroke={O} strokeWidth={5} />
        <rect x={30} y={-10} width={28} height={34} rx={12} fill="#9B5DE5" stroke={O} strokeWidth={5} />
      </g>
      {/* gelas */}
      <g transform="translate(176 886)">
        <path d="M-22 0 L -18 -44 H 18 L 22 0 Z" fill="#7FD6FF" stroke={O} strokeWidth={5} />
        <path d="M22 -34 q 18 4 0 22" fill="none" stroke={O} strokeWidth={5} />
      </g>
      {/* HP bersandar di meja */}
      <g transform="translate(580 884) rotate(-8)">
        <rect x={-34} y={-98} width={68} height={104} rx={12} fill="#2B2D42" stroke={O} strokeWidth={5} />
        <rect x={-26} y={-90} width={52} height={88} rx={7} fill={glow ? '#7FE0A6' : '#3A3F5C'} />
        {glow > 0 && bars.map((h, i) => <rect key={i} x={-20 + i * 9} y={-46 - h / 2} width={5} height={h} rx={2.5} fill="#fff" />)}
      </g>
    </svg>
  );
};
