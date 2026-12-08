import React from 'react';
import {HEIGHT, WIDTH, doorAt, glowAt, ibuSlide, phoneSlide, phoneVisible, spotAt} from './data';

const O = '#2A1A3A';
const BLANKET_TOP = 905; // tepi atas selimut (di depan Boneng)
const FRONT_Y = 1090; // area caption

const Ibu: React.FC<{t: number}> = ({t}) => {
  const slide = ibuSlide(t);
  return (
    <g transform={`translate(${slide * 140} 0)`}>
      <rect x={-22} y={940} width={18} height={40} fill="#F2C09A" stroke={O} strokeWidth={4} />
      <rect x={10} y={940} width={18} height={40} fill="#F2C09A" stroke={O} strokeWidth={4} />
      <path d="M-46 790 H 46 L 64 946 H -64 Z" fill="#F48FB1" stroke={O} strokeWidth={6} strokeLinejoin="round" />
      {[[-24, 840], [10, 870], [-8, 910], [30, 826], [-38, 900]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={8} fill="#FFE3EC" opacity={0.9} />)}
      <path d="M-44 806 Q -64 850 -56 892" stroke={O} strokeWidth={26} strokeLinecap="round" fill="none" />
      <path d="M-44 806 Q -64 850 -56 892" stroke="#F2C09A" strokeWidth={14} strokeLinecap="round" fill="none" />
      <path d="M44 806 Q 64 850 56 892" stroke={O} strokeWidth={26} strokeLinecap="round" fill="none" />
      <path d="M44 806 Q 64 850 56 892" stroke="#F2C09A" strokeWidth={14} strokeLinecap="round" fill="none" />
      <circle cx={0} cy={724} r={54} fill="#F2C09A" stroke={O} strokeWidth={6} />
      <path d="M-56 714 Q -58 660 0 658 Q 58 660 56 714 Q 34 690 0 692 Q -34 690 -56 714 Z" fill="#2A1810" stroke={O} strokeWidth={5} />
      <circle cx={0} cy={648} r={22} fill="#2A1810" stroke={O} strokeWidth={5} />
      {/* mata menyipit curiga */}
      <path d="M-34 722 H -12 M12 722 H 34" stroke={O} strokeWidth={6} strokeLinecap="round" />
      <path d="M-14 748 Q 0 740 14 748" fill="none" stroke={O} strokeWidth={5} strokeLinecap="round" />
    </g>
  );
};

export const Background: React.FC<{worldX: number; t: number}> = ({t}) => {
  const open = doorAt(t);
  const glow = glowAt(t);
  const spot = spotAt(t);
  const flick = 0.75 + 0.25 * Math.sin(t * 22);
  const phoneGlow = phoneVisible(t) && t < 18.91 ? 0.5 + 0.1 * Math.sin(t * 9) : 0;
  return (
    <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} style={{position: 'absolute', left: 0, top: 0}}>
      <defs>
        <pattern id="nstripe" width={90} height={20} patternUnits="userSpaceOnUse">
          <rect width={90} height={20} fill="#27325C" />
          <rect width={44} height={20} fill="#2D3A68" />
        </pattern>
        <radialGradient id="pglow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#7FD0FF" stopOpacity={0.9} />
          <stop offset="1" stopColor="#7FD0FF" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="gbeam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE27A" stopOpacity={0.15} />
          <stop offset="1" stopColor="#FFE27A" stopOpacity={0.55} />
        </linearGradient>
      </defs>
      <rect width={WIDTH} height={HEIGHT} fill="url(#nstripe)" />
      <rect x={0} y={945} width={WIDTH} height={FRONT_Y - 945} fill="#3A2E55" />
      {/* jendela + bulan */}
      <g transform="translate(40 470)">
        <rect width={150} height={220} rx={8} fill="#0F1A40" stroke={O} strokeWidth={6} />
        <circle cx={104} cy={64} r={30} fill="#FFF3C4" /><circle cx={116} cy={56} r={26} fill="#0F1A40" />
        {[[30, 50], [60, 120], [110, 150], [40, 180]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3} fill="#fff" opacity={0.5 + 0.5 * Math.sin(t * 3 + i)} />)}
        <line x1={75} y1={0} x2={75} y2={220} stroke={O} strokeWidth={5} /><line x1={0} y1={110} x2={150} y2={110} stroke={O} strokeWidth={5} />
      </g>
      {/* kepala ranjang + bantal */}
      <rect x={90} y={600} width={540} height={330} rx={30} fill="#5B3D6B" stroke={O} strokeWidth={6} />
      <rect x={140} y={700} width={440} height={210} rx={60} fill="#EDE7F6" stroke={O} strokeWidth={6} />
      <path d="M170 740 Q 360 700 550 740" fill="none" stroke="#CFC6E8" strokeWidth={6} strokeLinecap="round" />
      {/* pintu kamar */}
      <g transform="translate(540 0)">
        <rect x={0} y={470} width={180} height={515} fill={open > 0 ? '#FFE9A8' : '#6B4A38'} stroke={O} strokeWidth={7} />
        {open > 0 && (
          <g>
            <rect x={6} y={476} width={168} height={503} fill="#FFD66B" opacity={0.55} />
            <clipPath id="gap"><rect x={6} y={476} width={168} height={503} /></clipPath>
            <g clipPath="url(#gap)"><g transform="translate(90 0)"><Ibu t={t} /></g></g>
          </g>
        )}
        {/* daun pintu: menyempit saat dibuka (engsel di kanan) */}
        <g transform={`translate(180 0) scale(${1 - 0.8 * open} 1) translate(-180 0)`}>
          <rect x={0} y={470} width={180} height={515} fill="#8B5E3C" stroke={O} strokeWidth={7} />
          <rect x={20} y={500} width={140} height={190} fill="#A5733F" stroke={O} strokeWidth={4} />
          <rect x={20} y={720} width={140} height={230} fill="#A5733F" stroke={O} strokeWidth={4} />
          <circle cx={24} cy={730} r={9} fill="#FFD66B" stroke={O} strokeWidth={4} />
        </g>
        {/* celah cahaya di bawah pintu */}
        {open === 0 && <rect x={4} y={978} width={172} height={7} fill="#FFD66B" opacity={0.7} />}
      </g>
      {/* suasana malam */}
      <rect width={WIDTH} height={HEIGHT} fill="#0A0E2E" opacity={0.42} />
      {/* sorot lampu panggung emas (hook) */}
      {spot > 0 && <path d="M250 0 L 470 0 L 640 905 L 80 905 Z" fill="url(#gbeam)" opacity={spot} />}
      {/* sinar layar HP */}
      {phoneGlow > 0 && <ellipse cx={420} cy={860} rx={230} ry={190} fill="url(#pglow)" opacity={phoneGlow} />}
      {/* HP bocor dari bawah bantal */}
      {glow > 0 && (
        <g opacity={glow * flick}>
          <ellipse cx={170} cy={850} rx={300} ry={230} fill="url(#pglow)" />
          {[...Array(9)].map((_, i) => (
            <path key={i} d={`M170 850 L ${170 + 420 * Math.cos(-1.2 + i * 0.3 + t * 2)} ${850 + 420 * Math.sin(-1.2 + i * 0.3 + t * 2)}`} stroke="#BDE8FF" strokeWidth={14} strokeLinecap="round" opacity={0.35} />
          ))}
        </g>
      )}
      <rect x={0} y={FRONT_Y} width={WIDTH} height={HEIGHT - FRONT_Y} fill="#2B2140" />
      <rect x={0} y={FRONT_Y} width={WIDTH} height={8} fill={O} opacity={0.6} />
    </svg>
  );
};

/** selimut (depan Boneng) + HP di tangan */
export const Foreground: React.FC<{t: number}> = ({t}) => {
  const slide = phoneSlide(t);
  const show = phoneVisible(t);
  const px = 424 + (210 - 424) * slide;
  const py = 862 + (800 - 862) * slide;
  const bump = (x: number, h: number) => `Q ${x} ${BLANKET_TOP - h} ${x + 60} ${BLANKET_TOP}`;
  return (
    <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      <path d={`M-10 ${BLANKET_TOP + 10} Q 20 ${BLANKET_TOP - 24} 60 ${BLANKET_TOP} ${bump(60, 26)} ${bump(120, 18)} ${bump(180, 30)} ${bump(240, 20)} ${bump(300, 28)} ${bump(360, 18)} ${bump(420, 30)} ${bump(480, 22)} ${bump(540, 28)} ${bump(600, 20)} ${bump(660, 26)} L 740 ${FRONT_Y} H -10 Z`} fill="#5B6EE1" stroke={O} strokeWidth={7} strokeLinejoin="round" />
      {[...Array(8)].map((_, i) => <circle key={i} cx={50 + i * 90} cy={BLANKET_TOP + 70 + (i % 2) * 40} r={18} fill="#9FB0FF" opacity={0.7} />)}
      <rect x={0} y={FRONT_Y - 18} width={WIDTH} height={18} fill="#3E4FB8" />
      <rect x={0} y={FRONT_Y} width={WIDTH} height={HEIGHT - FRONT_Y} fill="#2B2140" />
      <rect x={0} y={FRONT_Y} width={WIDTH} height={8} fill={O} opacity={0.6} />
      {show && (
        <g transform={`translate(${px} ${py}) rotate(${-14 + slide * 40}) scale(${1 - 0.4 * slide})`} opacity={1 - slide * 0.6}>
          <rect x={-30} y={-52} width={60} height={104} rx={11} fill="#202437" stroke={O} strokeWidth={5} />
          <rect x={-23} y={-44} width={46} height={86} rx={6} fill="#CFEFFF" />
          <rect x={-16} y={-34} width={32} height={8} rx={4} fill="#4FB0C6" /><rect x={-16} y={-18} width={24} height={8} rx={4} fill="#F26D5B" /><rect x={-16} y={-2} width={30} height={8} rx={4} fill="#7BC47F" />
        </g>
      )}
    </svg>
  );
};
