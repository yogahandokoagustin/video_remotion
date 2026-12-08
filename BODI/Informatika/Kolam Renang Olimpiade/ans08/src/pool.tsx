import React from 'react';
import {INK} from './world';

/** Perenang tampak samping menghadap kanan; x,y = pusat badan. speed = derajat putaran lengan per frame */
export const Swimmer: React.FC<{x: number; y: number; s?: number; f: number; speed?: number; jolt?: number; skin?: string; cap?: string}> = ({
  x, y, s = 1, f, speed = 9, jolt = 0, skin = '#e3a672', cap = '#2a6fe0',
}) => {
  const th = (f * speed * Math.PI) / 180;
  const ax = 52 + Math.cos(th) * 64;
  const ay = -8 + Math.sin(th) * 64;
  const bx = 52 + Math.cos(th + Math.PI) * 64;
  const by = -8 + Math.sin(th + Math.PI) * 64;
  const kick = Math.sin(f * 0.9) * 12;
  return (
    <g transform={`translate(${x} ${y + jolt}) scale(${s})`}>
      <line x1={-64} y1={2} x2={-130} y2={2 + kick} stroke={INK} strokeWidth={17} strokeLinecap="round" />
      <line x1={-64} y1={2} x2={-130} y2={2 + kick} stroke={skin} strokeWidth={10} strokeLinecap="round" />
      <line x1={-64} y1={4} x2={-126} y2={4 - kick} stroke={INK} strokeWidth={17} strokeLinecap="round" />
      <line x1={-64} y1={4} x2={-126} y2={4 - kick} stroke={skin} strokeWidth={10} strokeLinecap="round" />
      <ellipse cx={0} cy={0} rx={76} ry={22} fill={skin} stroke={INK} strokeWidth={5} />
      <path d="M -40 -20 Q 0 -26 40 -20 L 40 20 Q 0 26 -40 20 Z" fill="#e63946" stroke={INK} strokeWidth={4} />
      <line x1={52} y1={-8} x2={bx} y2={by} stroke={INK} strokeWidth={15} strokeLinecap="round" />
      <line x1={52} y1={-8} x2={bx} y2={by} stroke={skin} strokeWidth={8} strokeLinecap="round" />
      <circle cx={92} cy={-6} r={24} fill={skin} stroke={INK} strokeWidth={5} />
      <path d="M 68 -10 Q 92 -40 116 -10 Z" fill={cap} stroke={INK} strokeWidth={4} />
      <rect x={96} y={-14} width={20} height={10} rx={5} fill="#bdf3ff" stroke={INK} strokeWidth={3} />
      <line x1={52} y1={-8} x2={ax} y2={ay} stroke={INK} strokeWidth={15} strokeLinecap="round" />
      <line x1={52} y1={-8} x2={ax} y2={ay} stroke={skin} strokeWidth={8} strokeLinecap="round" />
    </g>
  );
};

/** gelembung & garis kecepatan di belakang perenang */
export const Wake: React.FC<{x: number; y: number; f: number; len?: number; color?: string}> = ({x, y, f, len = 260, color = '#ffffff'}) => (
  <g>
    {Array.from({length: 12}).map((_, i) => {
      const h = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
      const u = ((f * 0.04 + i / 12) % 1);
      return <circle key={i} cx={x - 150 - u * len} cy={y + (h - 0.5) * 60} r={4 + h * 9 * (1 - u)} fill={color} opacity={(1 - u) * 0.7} />;
    })}
    {[0, 1, 2].map((i) => (
      <line key={i} x1={x - 160 - i * 30} y1={y - 26 + i * 26} x2={x - 160 - i * 30 - len * 0.7} y2={y - 26 + i * 26} stroke={color} strokeWidth={5} strokeLinecap="round" opacity={0.5} />
    ))}
  </g>
);

/** Cincin gelombang elips yang merambat; dipakai untuk gelombang kejut */
export const Ring: React.FC<{cx: number; cy: number; rx: number; ry: number; color: string; w?: number; o?: number}> = ({cx, cy, rx, ry, color, w = 10, o = 1}) => (
  <ellipse cx={cx} cy={cy} rx={Math.max(1, rx)} ry={Math.max(1, ry)} fill="none" stroke={color} strokeWidth={w} opacity={o} />
);

/** Penggaris kedalaman vertikal: y0 = permukaan, ppm = piksel per meter */
export const DepthRuler: React.FC<{x: number; y0: number; ppm: number; to: number; side?: 1 | -1}> = ({x, y0, ppm, to, side = 1}) => (
  <g>
    <line x1={x} y1={y0} x2={x} y2={y0 + ppm * to} stroke="#ffffff" strokeWidth={6} />
    {Array.from({length: Math.round(to * 2) + 1}).map((_, i) => (
      <g key={i}>
        <line x1={x} y1={y0 + i * 0.5 * ppm} x2={x + side * (i % 2 ? 22 : 40)} y2={y0 + i * 0.5 * ppm} stroke="#ffffff" strokeWidth={5} />
        {i % 2 === 0 && (
          <text x={x + side * 52} y={y0 + i * 0.5 * ppm + 12} textAnchor={side > 0 ? 'start' : 'end'} fontFamily="'Arial Black', Impact, sans-serif" fontSize={34} fill="#ffffff" stroke={INK} strokeWidth={6} paintOrder="stroke">
            {i / 2}m
          </text>
        )}
      </g>
    ))}
  </g>
);
