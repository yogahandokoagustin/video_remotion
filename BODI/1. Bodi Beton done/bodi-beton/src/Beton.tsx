import React from 'react';
import {FONT} from './font';

export const hash = (a: number, b: number) => {
  const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return s - Math.floor(s);
};

export const clastPts = (cx: number, cy: number, r: number, k: number) => {
  const pts: string[] = [];
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2 + hash(k, i) * 0.6;
    const rr = r * (0.65 + 0.55 * hash(k, i + 9));
    pts.push(`${cx + Math.cos(a) * rr},${cy + Math.sin(a) * rr * 0.85}`);
  }
  return pts.join(' ');
};

/** gumpalan kapur putih tersebar di dalam persegi panjang */
export const Clasts: React.FC<{x: number; y: number; w: number; h: number; n: number; seed?: number; rMin?: number; rMax?: number; glow?: number; frame?: number}> = ({
  x,
  y,
  w,
  h,
  n,
  seed = 1,
  rMin = 5,
  rMax = 16,
  glow = 0,
  frame = 0,
}) => {
  const els: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const cx = x + 14 + hash(i, seed) * (w - 28);
    const cy = y + 14 + hash(i, seed + 3) * (h - 28);
    const r = rMin + hash(i, seed + 7) * (rMax - rMin);
    els.push(
      <g key={i}>
        {glow > 0 && <circle cx={cx} cy={cy} r={r * 2.2 + 3 * Math.sin(frame * 0.2 + i)} fill="#fff7c2" opacity={glow * 0.35} />}
        <polygon points={clastPts(cx, cy, r, i + seed * 100)} fill="#f7f4ea" stroke="#cfc9b5" strokeWidth={1.5} />
      </g>,
    );
  }
  return <g>{els}</g>;
};

const DX = 26;
const DY = 22;

/** balok beton Romawi berbintik kapur putih kasar */
export const RomanBlock: React.FC<{x: number; y: number; w: number; h: number; n?: number; seed?: number; glow?: number; frame?: number}> = ({x, y, w, h, n = 14, seed = 5, glow = 0, frame = 0}) => (
  <g>
    <polygon points={`${x + w},${y} ${x + w + DX},${y - DY} ${x + w + DX},${y + h - DY} ${x + w},${y + h}`} fill="#7d7b74" stroke="#4a4843" strokeWidth={2} />
    <polygon points={`${x},${y} ${x + w},${y} ${x + w + DX},${y - DY} ${x + DX},${y - DY}`} fill="#b5b2aa" stroke="#4a4843" strokeWidth={2} />
    <rect x={x} y={y} width={w} height={h} fill="#9c9a93" stroke="#4a4843" strokeWidth={3} />
    {Array.from({length: Math.floor((w * h) / 260)}).map((_, i) => (
      <circle key={i} cx={x + 4 + hash(i, seed + 11) * (w - 8)} cy={y + 4 + hash(i, seed + 13) * (h - 8)} r={1.6} fill="#6e6c66" />
    ))}
    <Clasts x={x} y={y} w={w} h={h} n={n} seed={seed} rMin={4} rMax={Math.min(14, h / 6)} glow={glow} frame={frame} />
    <Clasts x={x + DX} y={y - DY} w={w} h={DY} n={Math.max(2, Math.floor(n / 4))} seed={seed + 40} rMin={3} rMax={7} />
  </g>
);

/** kubus beton modern: halus dan seragam */
export const ModernCube: React.FC<{x: number; y: number; w: number; h: number}> = ({x, y, w, h}) => (
  <g>
    <polygon points={`${x + w},${y} ${x + w + DX},${y - DY} ${x + w + DX},${y + h - DY} ${x + w},${y + h}`} fill="#74787d" stroke="#4b4f53" strokeWidth={2} />
    <polygon points={`${x},${y} ${x + w},${y} ${x + w + DX},${y - DY} ${x + DX},${y - DY}`} fill="#a6abb0" stroke="#4b4f53" strokeWidth={2} />
    <rect x={x} y={y} width={w} height={h} fill="#8d9297" stroke="#4b4f53" strokeWidth={3} />
    <rect x={x + 8} y={y + 8} width={w - 16} height={10} rx={4} fill="#ffffff" opacity={0.12} />
  </g>
);

export const Tweezers: React.FC<{x1: number; y1: number; x2: number; y2: number}> = ({x1, y1, x2, y2}) => {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const nx = -Math.sin(ang);
  const ny = Math.cos(ang);
  return (
    <g stroke="#c9ced6" strokeLinecap="round">
      <line x1={x1} y1={y1} x2={x2 + nx * 3} y2={y2 + ny * 3} strokeWidth={4} />
      <line x1={x1 + nx * 7} y1={y1 + ny * 7} x2={x2 - nx * 3} y2={y2 - ny * 3} strokeWidth={4} />
      <circle cx={x1} cy={y1} r={9} fill="#9aa3ad" stroke="#4b535c" strokeWidth={2} />
    </g>
  );
};

/** mesin uji tekan hidrolik; drop = turunnya pelat atas (px) */
export const Press: React.FC<{x: number; floorY: number; drop?: number; needle?: number}> = ({x, floorY, drop = 0, needle = 0}) => (
  <g>
    <rect x={x - 230} y={floorY - 30} width={460} height={30} fill="#3d4450" stroke="#1d2128" strokeWidth={3} />
    <rect x={x - 150} y={floorY - 66} width={300} height={36} fill="#7b8794" stroke="#1d2128" strokeWidth={3} />
    <rect x={x - 200} y={floorY - 560} width={34} height={530} fill="#5a6573" stroke="#1d2128" strokeWidth={3} />
    <rect x={x + 166} y={floorY - 560} width={34} height={530} fill="#5a6573" stroke="#1d2128" strokeWidth={3} />
    <rect x={x - 210} y={floorY - 610} width={420} height={56} rx={8} fill="#3d4450" stroke="#1d2128" strokeWidth={3} />
    <rect x={x - 38} y={floorY - 552} width={76} height={110} rx={8} fill="#c0392b" stroke="#6b1d14" strokeWidth={3} />
    <rect x={x - 15} y={floorY - 442} width={30} height={162 + drop} fill="#c9ced6" stroke="#4b535c" strokeWidth={3} />
    <rect x={x - 130} y={floorY - 282 + drop} width={260} height={28} fill="#7b8794" stroke="#1d2128" strokeWidth={3} />
    <circle cx={x + 120} cy={floorY - 585} r={34} fill="#f4f6f8" stroke="#1d2128" strokeWidth={4} />
    <line x1={x + 120} y1={floorY - 585} x2={x + 120 + Math.cos(needle - 2.2) * 26} y2={floorY - 585 + Math.sin(needle - 2.2) * 26} stroke="#c0392b" strokeWidth={4} strokeLinecap="round" />
  </g>
);

export const LcdText: React.FC<{x: number; y: number; w: number; h: number; value: string; label: string}> = ({x, y, w, h, value, label}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect width={w} height={h} rx={14} fill="#0a1a24" stroke="#43d9ff" strokeWidth={4} />
    <text x={18} y={36} fontFamily={FONT} fontWeight={800} fontSize={26} fill="#7fd8ff">
      {label}
    </text>
    <text x={18} y={h - 20} fontFamily={FONT} fontWeight={800} fontSize={Math.min(64, (w - 30) / 5.6)} fill="#5cff9d">
      {value}
    </text>
  </g>
);
