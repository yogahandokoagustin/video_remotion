import React from 'react';
import {HEIGHT, WIDTH, buzz, ramp} from './data';

const O = '#4A2C18';
const FLOOR_Y = 985;
const FRONT_Y = 1090; // area caption
const DESK_TOP = 888; // permukaan meja kopi

export const Background: React.FC<{worldX: number; t: number}> = ({t}) => {
  const sway = 4 * Math.sin(t * 1.2);
  return (
    <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} style={{position: 'absolute', left: 0, top: 0}}>
      {/* dinding ruang tamu */}
      <rect width={WIDTH} height={HEIGHT} fill="#DDF0E4" />
      <rect x={0} y={740} width={WIDTH} height={FLOOR_Y - 740} fill="#BFE3CF" />
      <rect x={0} y={734} width={WIDTH} height={10} fill="#9ACDB3" stroke={O} strokeWidth={3} />
      {/* jendela */}
      <g>
        <rect x={28} y={290} width={150} height={200} rx={8} fill="#BFE3F5" stroke={O} strokeWidth={6} />
        <line x1={103} y1={290} x2={103} y2={490} stroke={O} strokeWidth={5} />
        <line x1={28} y1={390} x2={178} y2={390} stroke={O} strokeWidth={5} />
        <path d="M18 282 Q 54 350 40 500 L 18 500 Z M188 282 Q 152 350 166 500 L 188 500 Z" fill="#F7B267" stroke={O} strokeWidth={5} />
      </g>
      {/* bingkai foto */}
      <g transform="translate(540 300)">
        <rect width={130} height={100} rx={6} fill="#FFF8EC" stroke={O} strokeWidth={6} />
        <circle cx={44} cy={42} r={14} fill="#F2C09A" stroke={O} strokeWidth={4} />
        <circle cx={86} cy={42} r={14} fill="#F2C09A" stroke={O} strokeWidth={4} />
        <path d="M20 90 Q 44 60 66 90 Q 88 60 112 90" fill="none" stroke="#4A8B9C" strokeWidth={5} />
      </g>
      {/* jam dinding & tanaman */}
      <g transform="translate(330 220)">
        <circle r={40} fill="#FFFDF5" stroke={O} strokeWidth={6} />
        <path d={`M0 0 V -26 M0 0 L ${18 * Math.cos(t * 0.5)} ${18 * Math.sin(t * 0.5)}`} stroke={O} strokeWidth={5} strokeLinecap="round" />
      </g>
      <g transform="translate(650 740)">
        <path d="M-26 0 L -20 -52 H 20 L 26 0 Z" fill="#E08A5B" stroke={O} strokeWidth={5} />
        <g transform={`rotate(${sway} 0 -52)`}>
          <path d="M0 -52 Q -46 -90 -34 -140 Q 0 -112 0 -52 Z M0 -52 Q 48 -92 38 -146 Q 4 -116 0 -52 Z M0 -52 Q 6 -120 0 -170 Q -12 -110 0 -52 Z" fill="#5DB06F" stroke={O} strokeWidth={5} strokeLinejoin="round" />
        </g>
      </g>
      {/* lantai + karpet */}
      <rect x={0} y={FLOOR_Y} width={WIDTH} height={FRONT_Y - FLOOR_Y} fill="#D8B987" />
      <rect x={0} y={FLOOR_Y} width={WIDTH} height={6} fill={O} opacity={0.5} />
      <rect x={40} y={FLOOR_Y + 14} width={WIDTH - 80} height={FRONT_Y - FLOOR_Y - 14} rx={10} fill="#E58C7B" stroke={O} strokeWidth={4} />
      {Array.from({length: 9}).map((_, i) => <rect key={i} x={70 + i * 70} y={FLOOR_Y + 14} width={22} height={FRONT_Y - FLOOR_Y - 14} fill="#F7D6A8" opacity={0.8} />)}
      <rect x={0} y={FRONT_Y} width={WIDTH} height={HEIGHT - FRONT_Y} fill="#6B5444" />
      <rect x={0} y={FRONT_Y} width={WIDTH} height={8} fill={O} opacity={0.6} />
      <ellipse cx={WIDTH / 2} cy={1068} rx={200} ry={20} fill="#000" opacity={0.2} />
    </svg>
  );
};

const Bolt: React.FC<{x: number; y: number; s: number; rot: number}> = ({x, y, s, rot}) => (
  <path d="M0 -26 L -14 4 L -2 4 L -8 28 L 16 -8 L 3 -8 L 10 -26 Z" transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} fill="#FFE14D" stroke={O} strokeWidth={4} strokeLinejoin="round" />
);
const Ant: React.FC<{x: number; y: number; rot: number}> = ({x, y, rot}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <circle cx={-9} cy={0} r={5} fill="#2A1810" /><circle cx={0} cy={0} r={4.5} fill="#2A1810" /><circle cx={9} cy={0} r={5.5} fill="#2A1810" />
    <path d="M-4 -3 l -4 -7 M0 -3 l 0 -8 M4 -3 l 5 -7 M-4 3 l -4 7 M0 3 l 0 8 M4 3 l 5 7" stroke="#2A1810" strokeWidth={2} strokeLinecap="round" />
  </g>
);

/** meja kopi di depan Boneng: kartu tebak gambar, gelas, serta percikan listrik & semut saat kesemutan */
export const Foreground: React.FC<{t: number}> = ({t}) => {
  const b = buzz(t);
  const spark = b > 0.01;
  // kartu hanya ada setelah 5.9s sampai akhir (dimainkan); disusun sama tiap frame
  return (
    <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      <rect x={-10} y={DESK_TOP} width={WIDTH + 20} height={30} rx={10} fill="#E3B57A" stroke={O} strokeWidth={6} />
      <rect x={0} y={DESK_TOP + 26} width={WIDTH} height={FRONT_Y - DESK_TOP - 26} fill="#C4895A" stroke={O} strokeWidth={6} />
      <rect x={60} y={DESK_TOP + 56} width={600} height={70} rx={12} fill="#D49C6B" stroke={O} strokeWidth={5} />
      {/* kartu tebak gambar */}
      <g>
        <g transform="translate(110 884) rotate(-12)"><rect x={-24} y={-34} width={48} height={34} rx={5} fill="#FFFDF5" stroke={O} strokeWidth={4} /><circle cx={0} cy={-17} r={8} fill="#F28BB6" /></g>
        <g transform="translate(150 886) rotate(6)"><rect x={-24} y={-34} width={48} height={34} rx={5} fill="#FFFDF5" stroke={O} strokeWidth={4} /><path d="M-10 -8 L 0 -26 L 10 -8 Z" fill="#4A8B9C" /></g>
        <g transform="translate(192 887) rotate(-4)"><rect x={-24} y={-34} width={48} height={34} rx={5} fill="#FFFDF5" stroke={O} strokeWidth={4} /><rect x={-10} y={-26} width={20} height={16} fill="#FFC93C" /></g>
      </g>
      {/* gelas */}
      <g transform="translate(610 886)"><path d="M-22 0 L -18 -44 H 18 L 22 0 Z" fill="#7FD6FF" stroke={O} strokeWidth={5} /><path d="M22 -34 q 18 4 0 22" fill="none" stroke={O} strokeWidth={5} /></g>
      {/* penutup area caption: sepatu Boneng tidak boleh terlihat di bawah meja */}
      <rect x={0} y={FRONT_Y} width={WIDTH} height={HEIGHT - FRONT_Y} fill="#6B5444" />
      <rect x={0} y={FRONT_Y} width={WIDTH} height={8} fill={O} opacity={0.6} />
      {/* percikan listrik + semut di sekitar kaki (di depan meja) */}
      {spark && (
        <g opacity={Math.min(1, b + 0.25)}>
          {[130, 250, 360, 470, 590].map((x, i) => {
            const on = Math.sin(t * 30 + i * 2.1) > -0.3;
            return on ? <Bolt key={i} x={x} y={1030 + 10 * Math.sin(t * 20 + i)} s={0.9 + 0.3 * Math.sin(t * 25 + i)} rot={(i % 2 ? 1 : -1) * 18 + 12 * Math.sin(t * 28 + i)} /> : null;
          })}
          {[190, 310, 420, 540, 660].map((x, i) => <Ant key={i} x={(x + 40 * Math.sin(t * 3 + i)) % 720} y={1054 + 8 * Math.sin(t * 9 + i)} rot={90 + 40 * Math.sin(t * 4 + i)} />)}
        </g>
      )}
      {/* ujung meja bergetar bintang saat membeku (kepentok) */}
      {t >= 33 && t < 36.4 && (
        <g transform="translate(712 900)">
          {[0, 1, 2].map((i) => <path key={i} d={`M0 ${-20 + i * 16} h ${-18 - 6 * Math.abs(Math.sin(t * 8 + i))}`} stroke="#FFD23F" strokeWidth={5} strokeLinecap="round" opacity={ramp(t, 33, 33.4)} />)}
        </g>
      )}
    </svg>
  );
};
