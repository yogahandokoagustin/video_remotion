import React from 'react';
import {GROUND_Y} from '../lib/motion';
export const W = 1080;
export const H = 1920;
const OL = '#4A2C18';

/** variant 0: malam hangat, 1: dingin gelap (glow layar), 2: ranjang+bantal terang, 3: terang pagi */
export const BedroomBG: React.FC<{f: number; t: number; variant: number; pillowPop?: number}> = ({f, t, variant, pillowPop = 0}) => {
  const night = variant === 0 || variant === 1;
  const wall = variant === 0 ? '#7E6BA8' : variant === 1 ? '#3F4A78' : variant === 2 ? '#F6D9B8' : '#FCE9C8';
  const floor = variant === 0 ? '#6B5A8E' : variant === 1 ? '#343E66' : variant === 2 ? '#E1B98A' : '#EBCB9C';
  const band = variant === 0 ? '#4D3F6E' : variant === 1 ? '#262D4D' : variant === 2 ? '#B58C60' : '#BE9B6E';
  return (
    <g>
      <rect width={W} height={GROUND_Y - 50} fill={wall} />
      {Array.from({length: 9}).map((_, i) => <path key={i} d={`M${i * 140 + 40},0 V${GROUND_Y - 50}`} stroke="rgba(255,255,255,0.08)" strokeWidth={26} />)}
      <rect x={0} y={0} width={W} height={120} fill={night ? '#2E2650' : '#E4B58A'} stroke={OL} strokeWidth={5} />
      {/* jendela + bulan/matahari */}
      <g transform="translate(70 300)">
        <rect width={330} height={400} rx={14} fill={night ? '#1D2A55' : '#BFE5F5'} stroke={OL} strokeWidth={8} />
        {night ? (
          <>
            <circle cx={230} cy={110} r={46} fill="#FFF3C4" />
            <circle cx={248} cy={98} r={40} fill="#1D2A55" />
            {[[70, 80], [120, 190], [250, 250], [60, 300], [190, 60]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4 + (i % 2) * 2} fill="#FFF3C4" opacity={0.5 + 0.5 * Math.sin(t * 3 + i)} />)}
          </>
        ) : (
          <>
            <circle cx={240} cy={110} r={46} fill="#FBE6A4" />
            <ellipse cx={100} cy={150} rx={70} ry={22} fill="#fff" opacity={0.9} />
          </>
        )}
        <path d="M165,0 V400 M0,200 H330" stroke={OL} strokeWidth={6} />
        <path d="M-24,-14 H80 Q58,200 80,414 H-24Z" fill="#E86B5A" stroke={OL} strokeWidth={5} opacity={night ? 0.8 : 1} />
        <path d="M354,-14 H250 Q272,200 250,414 H354Z" fill="#E86B5A" stroke={OL} strokeWidth={5} opacity={night ? 0.8 : 1} />
      </g>
      {/* poster */}
      <g transform="translate(470 330) rotate(-3)">
        <rect width={150} height={190} rx={8} fill="#FFF7E3" stroke={OL} strokeWidth={6} />
        <circle cx={75} cy={80} r={42} fill="#F28FB8" stroke={OL} strokeWidth={5} />
        <path d="M30,150 h90 M40,168 h70" stroke={OL} strokeWidth={6} strokeLinecap="round" />
      </g>
      {/* lemari kecil + lampu tidur */}
      <g transform="translate(60 960)">
        <rect width={200} height={300} rx={10} fill="#C98B52" stroke={OL} strokeWidth={6} />
        <rect x={16} y={34} width={168} height={110} rx={8} fill="#D9A066" stroke={OL} strokeWidth={4} />
        <circle cx={100} cy={90} r={9} fill="#F6D58A" stroke={OL} strokeWidth={3} />
        <g transform="translate(100 -4)">
          <path d="M-44,0 L44,0 L30,-80 L-30,-80Z" fill={night ? '#FFD36B' : '#F6E3B0'} stroke={OL} strokeWidth={5} />
          <rect x={-8} y={0} width={16} height={4} fill={OL} />
          {night && <ellipse cx={0} cy={-40} rx={120} ry={90} fill="#FFE08A" opacity={0.14} />}
        </g>
      </g>
      {/* ranjang di kanan */}
      <g transform="translate(540 0)">
        <rect x={0} y={900} width={600} height={120} rx={14} fill={night ? '#8A5A3A' : '#B97A45'} stroke={OL} strokeWidth={7} />
        <rect x={-10} y={1000} width={620} height={250} rx={18} fill="#8E5D3A" stroke={OL} strokeWidth={7} />
        <rect x={20} y={1010} width={560} height={150} rx={22} fill={variant === 1 ? '#5E6BA0' : '#6FB1D6'} stroke={OL} strokeWidth={6} />
        <path d="M60,1050 q30,-20 60,0 t60,0 t60,0 t60,0 t60,0" stroke="rgba(255,255,255,0.45)" strokeWidth={8} fill="none" strokeLinecap="round" />
        {/* bantal-bantal */}
        {[[120, 960, '#F28FB8'], [300, 950, '#FFD84A'], [470, 962, '#8DD0A8']].map(([x, y, c], i) => (
          <g key={i} transform={`translate(${x} ${(y as number) - pillowPop * 20 * Math.sin(i + 1)}) rotate(${(i - 1) * 6})`}>
            <rect x={-80} y={-60} width={160} height={100} rx={34} fill={c as string} stroke={OL} strokeWidth={6} />
            <path d="M-50,-32 q50,-14 100,0" stroke="rgba(255,255,255,0.55)" strokeWidth={8} fill="none" strokeLinecap="round" />
          </g>
        ))}
      </g>
      {/* karpet */}
      <ellipse cx={420} cy={GROUND_Y + 30} rx={330} ry={26} fill={night ? '#5A4B80' : '#E86B5A'} opacity={0.55} />
      <rect y={GROUND_Y - 52} width={W} height={106} fill={floor} />
      <rect y={GROUND_Y - 52} width={W} height={8} fill="rgba(0,0,0,0.14)" />
      <rect y={GROUND_Y + 54} width={W} height={H - GROUND_Y - 54} fill={band} />
      <rect y={GROUND_Y + 54} width={W} height={7} fill="rgba(0,0,0,0.2)" />
      {variant === 1 && <rect width={W} height={H} fill="#0B1030" opacity={0.18} />}
    </g>
  );
};

/** kucing oren gemuk (karakter pendukung). origin = tengah dasar, menghadap kiri */
export const Cat: React.FC<{t: number; pop: number}> = ({t, pop}) => {
  const tail = Math.sin(t * 4) * 16;
  return (
    <g transform={`scale(${pop})`}>
      <ellipse cx={0} cy={4} rx={100} ry={12} fill="rgba(0,0,0,0.16)" />
      <path d={`M80,-30 Q150,-40 ${130 + tail},-120`} stroke={OL} strokeWidth={34} fill="none" strokeLinecap="round" />
      <path d={`M80,-30 Q150,-40 ${130 + tail},-120`} stroke="#F2A24A" strokeWidth={22} fill="none" strokeLinecap="round" />
      <ellipse cx={0} cy={-60} rx={96} ry={66} fill="#F2A24A" stroke={OL} strokeWidth={7} />
      <path d="M-30,-110 q10,30 0,60 M10,-116 q10,30 0,64 M50,-108 q8,26 0,54" stroke="#D9822B" strokeWidth={8} fill="none" strokeLinecap="round" />
      <ellipse cx={-70} cy={-18} rx={30} ry={20} fill="#FFF1D8" stroke={OL} strokeWidth={6} />
      <g transform="translate(-52 -136)">
        <path d="M-52,10 L-44,-48 L-6,-14Z" fill="#F2A24A" stroke={OL} strokeWidth={6} strokeLinejoin="round" />
        <path d="M52,10 L44,-48 L6,-14Z" fill="#F2A24A" stroke={OL} strokeWidth={6} strokeLinejoin="round" />
        <ellipse rx={64} ry={52} fill="#F2A24A" stroke={OL} strokeWidth={7} />
        <circle cx={-22} cy={-2} r={9} fill="#2A1810" /><circle cx={22} cy={-2} r={9} fill="#2A1810" />
        <circle cx={-19} cy={-5} r={3} fill="#fff" /><circle cx={25} cy={-5} r={3} fill="#fff" />
        <path d="M-6,14 L6,14 L0,22Z" fill="#F28FB8" stroke={OL} strokeWidth={3} strokeLinejoin="round" />
        <path d="M0,22 q-10,12 -20,4 M0,22 q10,12 20,4" stroke={OL} strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d="M-70,10 h-34 M-70,22 l-30,8 M70,10 h34 M70,22 l30,8" stroke={OL} strokeWidth={4} strokeLinecap="round" />
      </g>
    </g>
  );
};
