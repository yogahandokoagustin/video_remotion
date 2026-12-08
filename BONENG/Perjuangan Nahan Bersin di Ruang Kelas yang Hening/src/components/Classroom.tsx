import React from 'react';
import {GROUND_Y} from '../lib/motion';
export const W = 1080;
export const H = 1920;
const OL = '#4A2C18';

/** teman sekelas dari belakang (turn=0) atau menoleh ke Boneng (turn=1). origin = dasar meja. */
export const Classmate: React.FC<{x: number; y: number; s: number; turn: number; hair: string; shirt: string; t: number; seed: number}> = ({x, y, s, turn, hair, shirt, t, seed}) => {
  const sx = Math.cos(Math.PI * Math.min(1, Math.max(0, turn))); // 1 -> -1 : putar kepala
  const face = turn > 0.5;
  const bob = Math.sin(t * 2 + seed) * 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-62,0 Q-66,-90 -40,-118 H40 Q66,-90 62,0Z" fill={shirt} stroke={OL} strokeWidth={6} />
      <path d="M-18,-118 L0,-96 L18,-118" fill="#fff" stroke={OL} strokeWidth={4} />
      <g transform={`translate(0 ${-186 + bob})`}>
        <g transform={`scale(${Math.abs(sx)} 1)`}>
          {!face ? (
            <>
              <ellipse rx={70} ry={66} fill={hair} stroke={OL} strokeWidth={6} />
              <path d="M-30,-40 q30,-14 60,0" stroke="rgba(255,255,255,0.25)" strokeWidth={8} fill="none" strokeLinecap="round" />
            </>
          ) : (
            <>
              <ellipse rx={70} ry={66} fill="#E0AC84" stroke={OL} strokeWidth={6} />
              <path d="M-68,-6 Q-62,-70 0,-70 Q62,-70 68,-6 Q44,-40 0,-42 Q-44,-40 -68,-6Z" fill={hair} stroke={OL} strokeWidth={5} />
              <circle cx={-26} cy={4} r={13} fill="#fff" stroke={OL} strokeWidth={3} /><circle cx={26} cy={4} r={13} fill="#fff" stroke={OL} strokeWidth={3} />
              <circle cx={-31} cy={6} r={5} fill="#2A1810" /><circle cx={21} cy={6} r={5} fill="#2A1810" />
              <path d="M-40,-18 q14,-12 28,0 M12,-18 q14,-12 28,0" stroke={OL} strokeWidth={5} fill="none" strokeLinecap="round" />
              <ellipse cx={-4} cy={38} rx={10} ry={12} fill="#6B2A2A" stroke={OL} strokeWidth={3} />
              <ellipse cx={-46} cy={24} rx={12} ry={8} fill="#F2857A" opacity={0.6} />
            </>
          )}
        </g>
      </g>
      <rect x={-92} y={-6} width={184} height={30} rx={8} fill="#D9A066" stroke={OL} strokeWidth={5} />
      <rect x={-74} y={24} width={148} height={80} fill="#C98B52" stroke={OL} strokeWidth={5} />
    </g>
  );
};

export const ClassroomBG: React.FC<{f: number; t: number; variant: number; turn?: number[]}> = ({f, t, variant, turn = [0, 0, 0]}) => {
  const clockA = (t * 6) % 360;
  const wall = variant === 2 ? '#FFEFC9' : '#F6E7C8';
  return (
    <g>
      <rect width={W} height={GROUND_Y - 50} fill={wall} />
      {Array.from({length: 9}).map((_, i) => <path key={i} d={`M${i * 135 + 30},0 V${GROUND_Y - 50}`} stroke="rgba(190,150,100,0.18)" strokeWidth={22} />)}
      <rect x={0} y={0} width={W} height={120} fill="#C9884F" stroke={OL} strokeWidth={5} />
      {/* bendera & lonceng kelas */}
      <g transform="translate(90 40)"><rect width={130} height={40} fill="#E5322D" stroke={OL} strokeWidth={4} /><rect y={40} width={130} height={40} fill="#fff" stroke={OL} strokeWidth={4} /></g>
      {/* jendela */}
      <g transform="translate(40 260)">
        <rect width={270} height={300} rx={12} fill="#BFE5F5" stroke={OL} strokeWidth={8} />
        <path d="M135,0 V300 M0,150 H270" stroke={OL} strokeWidth={6} />
        <circle cx={196} cy={80} r={34} fill="#FBE6A4" /><ellipse cx={70} cy={110} rx={52} ry={18} fill="#fff" />
        <rect x={-14} y={300} width={298} height={20} rx={6} fill="#C9884F" stroke={OL} strokeWidth={5} />
      </g>
      {/* papan tulis */}
      <g transform="translate(690 300)">
        <rect width={360} height={290} rx={12} fill="#2F6B4F" stroke="#8B5A2B" strokeWidth={14} />
        <text x={30} y={80} fontFamily="Poppins, sans-serif" fontWeight={700} fontSize={48} fill="#F4F0E6">UJIAN</text>
        <text x={30} y={150} fontFamily="Poppins, sans-serif" fontWeight={700} fontSize={40} fill="#FFD84A">7 x 8 = ?</text>
        <path d="M30,200 h140 M30,236 h200" stroke="#F4F0E6" strokeWidth={6} strokeLinecap="round" opacity={0.7} />
        <rect x={230} y={262} width={64} height={14} rx={4} fill="#F4F0E6" />
      </g>
      {/* jam dinding */}
      <g transform="translate(870 200)">
        <circle r={54} fill="#FFFDF2" stroke={OL} strokeWidth={7} />
        {Array.from({length: 12}).map((_, i) => <path key={i} d="M0,-44 V-38" stroke={OL} strokeWidth={3} transform={`rotate(${i * 30})`} />)}
        <path d="M0,0 V-28" stroke={OL} strokeWidth={5} strokeLinecap="round" transform={`rotate(${clockA / 12})`} />
        <path d="M0,0 V-38" stroke="#E5322D" strokeWidth={3} strokeLinecap="round" transform={`rotate(${clockA})`} />
        <circle r={5} fill={OL} />
      </g>
      {/* teman sekelas */}
      <Classmate x={150} y={1010} s={0.82} turn={turn[0]} hair="#2B2B30" shirt="#F4F0E6" t={t} seed={1} />
      <Classmate x={760} y={960} s={0.74} turn={turn[1]} hair="#7A4A2A" shirt="#F4F0E6" t={t} seed={2} />
      <Classmate x={960} y={1010} s={0.82} turn={turn[2]} hair="#4E3426" shirt="#E8F0FA" t={t} seed={3} />
      {/* lantai */}
      <rect y={GROUND_Y - 52} width={W} height={106} fill="#D9B27D" />
      <rect y={GROUND_Y - 52} width={W} height={8} fill="rgba(0,0,0,0.14)" />
      <rect y={GROUND_Y + 54} width={W} height={H - GROUND_Y - 54} fill="#A8825A" />
      <rect y={GROUND_Y + 54} width={W} height={7} fill="rgba(0,0,0,0.2)" />
      {Array.from({length: 10}).map((_, i) => <path key={i} d={`M${i * 130},${GROUND_Y + 60} L${i * 130 + (i % 2 ? 40 : -40)},${H}`} stroke="#8D6A45" strokeWidth={5} />)}
      {variant === 1 && (
        <g>
          <defs><radialGradient id="spot" cx="50%" cy="50%" r="50%"><stop offset="0.35" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#0A0A20" stopOpacity={0.62} /></radialGradient></defs>
          <ellipse cx={420} cy={860} rx={720} ry={900} fill="url(#spot)" />
        </g>
      )}
      {variant === 2 && <rect width={W} height={H} fill="#FFE49A" opacity={0.16} />}
    </g>
  );
};

/** meja Boneng (digambar DI DEPAN Boneng sehingga dia tampak duduk) */
export const DeskFront: React.FC<{x: number; t: number; writing: number}> = ({x, t, writing}) => (
  <g transform={`translate(${x} 0)`}>
    <rect x={-300} y={1042} width={600} height={46} rx={12} fill="#E3B27C" stroke={OL} strokeWidth={7} />
    <rect x={-270} y={1088} width={540} height={190} fill="#C98B52" stroke={OL} strokeWidth={7} />
    <rect x={-240} y={1118} width={480} height={110} rx={10} fill="#B97A45" stroke={OL} strokeWidth={5} />
    <rect x={-290} y={1278} width={20} height={48} fill="#8B5A2B" stroke={OL} strokeWidth={5} /><rect x={270} y={1278} width={20} height={48} fill="#8B5A2B" stroke={OL} strokeWidth={5} />
    {/* kertas ujian + pensil */}
    <g transform="translate(110 1036) rotate(-4)">
      <path d="M-100,0 L100,0 L84,-34 L-84,-34Z" fill="#FFFDF2" stroke={OL} strokeWidth={5} />
      <path d="M-60,-10 h110 M-52,-22 h90" stroke="#9AA3AE" strokeWidth={4} strokeLinecap="round" />
    </g>
    <g transform={`translate(${70 + Math.sin(t * 9) * 8 * writing} ${1030 - Math.abs(Math.sin(t * 9)) * 4 * writing}) rotate(${-24 + Math.sin(t * 9) * 4 * writing})`}>
      <rect x={-6} y={-60} width={12} height={72} rx={3} fill="#FFD84A" stroke={OL} strokeWidth={4} />
      <path d="M-6,12 L0,28 L6,12Z" fill="#F4D6B0" stroke={OL} strokeWidth={3} />
      <rect x={-6} y={-70} width={12} height={12} rx={3} fill="#F28FB8" stroke={OL} strokeWidth={4} />
    </g>
  </g>
);
