import React from 'react';
import {HEIGHT, WIDTH, armReach, bellShake, heroSpot, newPenOnDesk, oldPenOnDesk, penWithFriend, sunsetTint} from './data';

const O = '#4A2C18';
const FLOOR_Y = 985;
const FRONT_Y = 1090; // area caption
const DESK_TOP = 888;

const Pen: React.FC<{x: number; y: number; rot: number; kind: 'gel' | 'old'; s?: number}> = ({x, y, rot, kind, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {kind === 'gel' ? (
      <g>
        <rect x={-6} y={-48} width={96} height={16} rx={8} fill="#9B5DE5" stroke={O} strokeWidth={4} transform="translate(-42 24)" />
        <rect x={-48} y={-24} width={22} height={16} rx={6} fill="#FFD23F" stroke={O} strokeWidth={4} />
        <path d="M44 -24 L 62 -16 L 44 -8 Z" fill="#E8E8F0" stroke={O} strokeWidth={4} strokeLinejoin="round" />
        <rect x={-30} y={-22} width={70} height={5} rx={2} fill="#fff" opacity={0.6} />
      </g>
    ) : (
      <g>
        <rect x={-10} y={-92} width={20} height={92} rx={4} fill="#3B82F6" stroke={O} strokeWidth={4} />
        <rect x={-10} y={-92} width={20} height={16} fill="#2563EB" stroke={O} strokeWidth={4} />
        <path d="M-6 0 L 0 18 L 6 0 Z" fill="#C9CED8" stroke={O} strokeWidth={4} strokeLinejoin="round" />
        <rect x={-12} y={-56} width={24} height={9} fill="#FFF3C4" stroke={O} strokeWidth={3} />
        <path d="M-7 -92 q -4 -8 0 -12 M7 -92 q 4 -8 0 -12" stroke={O} strokeWidth={3} fill="none" />
      </g>
    )}
  </g>
);

const Classmate: React.FC<{t: number}> = ({t}) => {
  const reach = armReach(t);
  const hx = 612 + (486 - 612) * reach;
  const hy = 826 + (884 - 826) * reach;
  const bob = 2 * Math.sin(t * 3);
  return (
    <g>
      <rect x={540} y={880} width={190} height={FLOOR_Y - 880} fill="#B7824F" stroke={O} strokeWidth={5} />
      <rect x={530} y={864} width={200} height={20} rx={6} fill="#D9A86C" stroke={O} strokeWidth={5} />
      <g transform={`translate(0 ${bob})`}>
        <path d="M570 880 Q 572 830 625 828 Q 678 830 680 880 Z" fill="#FFFDF5" stroke={O} strokeWidth={5} />
        <path d="M625 832 L 614 850 L 625 876 L 636 850 Z" fill="#E5383B" stroke={O} strokeWidth={3} />
        {/* lengan yang mengulur */}
        <path d={`M590 846 L ${hx} ${hy}`} stroke={O} strokeWidth={24} strokeLinecap="round" />
        <path d={`M590 846 L ${hx} ${hy}`} stroke="#FFFDF5" strokeWidth={13} strokeLinecap="round" />
        <circle cx={hx} cy={hy} r={13} fill="#E0AC84" stroke={O} strokeWidth={4} />
        {penWithFriend(t) && <Pen x={hx - 4} y={hy + 6} rot={-40} kind="gel" s={0.8} />}
        <circle cx={625} cy={776} r={46} fill="#E0AC84" stroke={O} strokeWidth={6} />
        <path d="M578 770 Q 576 722 625 722 Q 674 722 672 770 Q 650 748 625 750 Q 600 748 578 770 Z" fill="#2A1810" stroke={O} strokeWidth={5} />
        <circle cx={607} cy={782} r={5} fill="#2A1810" /><circle cx={643} cy={782} r={5} fill="#2A1810" />
        <path d="M605 802 Q 626 812 648 800" fill="none" stroke={O} strokeWidth={5} strokeLinecap="round" />
      </g>
    </g>
  );
};

export const Background: React.FC<{worldX: number; t: number}> = ({t}) => {
  const hs = heroSpot(t);
  const tint = sunsetTint(t);
  const shake = bellShake(t) ? 12 * Math.sin(t * 46) : 0;
  const poof = t >= 18.13 && t < 18.7 ? (t - 18.13) / 0.57 : 0;
  return (
    <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} style={{position: 'absolute', left: 0, top: 0}}>
      <defs>
        <linearGradient id="hbeam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE27A" stopOpacity={0.1} />
          <stop offset="1" stopColor="#FFE27A" stopOpacity={0.6} />
        </linearGradient>
      </defs>
      <rect width={WIDTH} height={HEIGHT} fill="#FFF1D0" />
      <rect x={0} y={830} width={WIDTH} height={FLOOR_Y - 830} fill="#8FC9A8" />
      <rect x={0} y={824} width={WIDTH} height={10} fill="#6FAE8C" stroke={O} strokeWidth={3} />
      {/* papan tulis */}
      <rect x={30} y={440} width={660} height={270} rx={10} fill="#8B5E3C" stroke={O} strokeWidth={7} />
      <rect x={44} y={454} width={632} height={242} rx={6} fill="#2F6B4F" />
      <g fill="none" stroke="#F4F1E6" strokeWidth={5} strokeLinecap="round" opacity={0.9}>
        <path d="M70 500 h 24 M82 488 v 24 M110 500 h 24 M110 510 h 24 M150 500 h 24 M150 510 h 24" />
        <path d="M590 490 l 14 -20 l 14 20 M626 490 v -20 h 14 q 8 0 0 10 h -14" />
      </g>
      <text x={96} y={650} fontSize={34} fontFamily="'Poppins', Arial" fontWeight={700} fill="#F4F1E6" opacity={0.85}>1+1=2</text>
      <text x={560} y={650} fontSize={34} fontFamily="'Poppins', Arial" fontWeight={700} fill="#F4F1E6" opacity={0.85}>A B C</text>
      <rect x={30} y={706} width={660} height={12} fill="#6F4A2B" stroke={O} strokeWidth={4} />
      {/* jam dinding */}
      <circle cx={628} cy={230} r={44} fill="#FFFDF5" stroke={O} strokeWidth={6} />
      <path d={`M628 230 V 200 M628 230 L ${628 + 20 * Math.cos(t * 0.5)} ${230 + 20 * Math.sin(t * 0.5)}`} stroke={O} strokeWidth={5} strokeLinecap="round" />
      {/* lonceng sekolah */}
      <g transform={`translate(${96 + shake} 240)`}>
        <path d="M-34 24 Q -34 -30 0 -30 Q 34 -30 34 24 Z" fill="#FFC93C" stroke={O} strokeWidth={6} strokeLinejoin="round" />
        <rect x={-42} y={22} width={84} height={12} rx={6} fill="#E8B923" stroke={O} strokeWidth={5} />
        <circle cx={0} cy={44} r={9} fill="#8B5E3C" stroke={O} strokeWidth={4} />
        {bellShake(t) > 0 && <path d="M-60 -10 q -10 14 0 28 M60 -10 q 10 14 0 28" stroke={O} strokeWidth={5} fill="none" strokeLinecap="round" />}
      </g>
      <Classmate t={t} />
      {poof > 0 && (
        <g transform="translate(612 826)" opacity={1 - poof}>
          {[[-20, -10, 18], [14, -22, 22], [26, 8, 16], [-4, 12, 20]].map(([x, y, r], i) => <circle key={i} cx={x * (1 + poof * 2)} cy={y * (1 + poof * 2)} r={r * (1 + poof)} fill="#fff" stroke={O} strokeWidth={4} />)}
        </g>
      )}
      {/* lantai */}
      <rect x={0} y={FLOOR_Y} width={WIDTH} height={FRONT_Y - FLOOR_Y} fill="#D8B987" />
      {Array.from({length: 7}).map((_, i) => <rect key={i} x={i * 120} y={FLOOR_Y} width={4} height={FRONT_Y - FLOOR_Y} fill="#B99763" />)}
      <rect x={0} y={FLOOR_Y} width={WIDTH} height={6} fill={O} opacity={0.5} />
      {/* sorot lampu pahlawan untuk pulpen bekas */}
      {hs > 0 && <path d="M120 0 L 260 0 L 300 890 L 80 890 Z" fill="url(#hbeam)" opacity={hs} />}
      {tint > 0 && <rect width={WIDTH} height={FRONT_Y} fill="#FF8A3D" opacity={tint} />}
      <rect x={0} y={FRONT_Y} width={WIDTH} height={HEIGHT - FRONT_Y} fill="#6B5444" />
      <rect x={0} y={FRONT_Y} width={WIDTH} height={8} fill={O} opacity={0.6} />
      <ellipse cx={WIDTH / 2} cy={1068} rx={200} ry={20} fill="#000" opacity={0.2} />
    </svg>
  );
};

/** meja Boneng (depan karakter) + buku, kotak pensil, pulpen */
export const Foreground: React.FC<{t: number}> = ({t}) => {
  const newPen = newPenOnDesk(t);
  const oldPen = oldPenOnDesk(t);
  const slideOut = t >= 14.73 && t < 14.9 ? (t - 14.73) / 0.17 : 0;
  return (
    <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      {/* permukaan & badan meja */}
      <rect x={-10} y={DESK_TOP} width={WIDTH + 20} height={28} rx={8} fill="#E3B57A" stroke={O} strokeWidth={6} />
      <rect x={0} y={DESK_TOP + 24} width={WIDTH} height={FRONT_Y - DESK_TOP - 24} fill="#B7824F" stroke={O} strokeWidth={6} />
      <rect x={250} y={DESK_TOP + 58} width={220} height={84} rx={10} fill="#CF9A62" stroke={O} strokeWidth={5} />
      <rect x={340} y={DESK_TOP + 90} width={40} height={14} rx={6} fill="#FFD66B" stroke={O} strokeWidth={4} />
      {/* buku tulis */}
      <path d="M236 884 L 436 884 L 452 856 L 252 856 Z" fill="#FFFDF5" stroke={O} strokeWidth={5} strokeLinejoin="round" />
      {[868, 876].map((y, i) => <line key={i} x1={262 + i * 4} y1={y} x2={434 - i * 2} y2={y} stroke="#9BB8E8" strokeWidth={3} />)}
      {/* kotak pensil */}
      <rect x={30} y={850} width={120} height={36} rx={12} fill="#F26D5B" stroke={O} strokeWidth={5} />
      <line x1={46} y1={860} x2={134} y2={860} stroke="#fff" strokeWidth={4} strokeDasharray="6 6" />
      <circle cx={140} cy={860} r={5} fill="#FFD23F" />
      {/* pulpen gel baru (hilang saat dipinjam) */}
      {newPen && <g style={{opacity: 1 - slideOut}}><Pen x={534 + slideOut * 40} y={872 - slideOut * 20} rot={-6} kind="gel" /></g>}
      {/* pulpen bekas berdiri gagah */}
      {oldPen && <Pen x={192} y={886 + 3 * Math.sin(t * 2)} rot={0} kind="old" />}
    </svg>
  );
};
