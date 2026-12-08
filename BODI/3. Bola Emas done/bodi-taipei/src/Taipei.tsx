import React from 'react';
import {FONT} from './font';

const hash = (a: number, b: number) => {
  const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return s - Math.floor(s);
};

/** Bola peredam emas yang digantung kabel baja dari langit-langit */
export const GoldSphere: React.FC<{px: number; py: number; L: number; dx?: number; r: number; anchors: number[]}> = ({px, py, L, dx = 0, r, anchors}) => {
  const cx = px + dx;
  const cy = py + Math.sqrt(Math.max(1, L * L - dx * dx));
  return (
    <g>
      <defs>
        <radialGradient id="goldG" cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="#fff3b8" />
          <stop offset="0.45" stopColor="#e6b02a" />
          <stop offset="1" stopColor="#7d5208" />
        </radialGradient>
      </defs>
      {anchors.map((ax, i) => {
        const tx = cx + (ax - px) * 0.5;
        const ty = cy - r * 0.86 + Math.abs(ax - px) * 0.05;
        return (
          <g key={i}>
            <line x1={ax} y1={py} x2={tx} y2={ty} stroke="#2a2f38" strokeWidth={r * 0.045} />
            <line x1={ax} y1={py} x2={tx} y2={ty} stroke="#8e98a6" strokeWidth={r * 0.012} opacity={0.7} />
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r={r} fill="url(#goldG)" stroke="#6b4606" strokeWidth={r * 0.02} />
      <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.2} fill="none" stroke="#7d5208" strokeWidth={r * 0.015} opacity={0.6} />
      <ellipse cx={cx} cy={cy - r * 0.45} rx={r * 0.82} ry={r * 0.14} fill="none" stroke="#7d5208" strokeWidth={r * 0.012} opacity={0.5} />
      <ellipse cx={cx} cy={cy + r * 0.45} rx={r * 0.82} ry={r * 0.14} fill="none" stroke="#7d5208" strokeWidth={r * 0.012} opacity={0.5} />
      <ellipse cx={cx - r * 0.32} cy={cy - r * 0.42} rx={r * 0.2} ry={r * 0.1} fill="#ffffff" opacity={0.5} transform={`rotate(-30 ${cx - r * 0.32} ${cy - r * 0.42})`} />
    </g>
  );
};

/** Menara Taipei 101 bergaya: 8 modul bertingkat, mahkota, antena. Titik (0,0) = dasar. */
export const Tower: React.FC<{x: number; y: number; s?: number; sway?: number; xray?: boolean; a?: number}> = ({x, y, s = 1, sway = 0, xray = false, a = 1}) => {
  const mods: React.ReactNode[] = [];
  for (let k = 0; k < 8; k++) {
    const yb = -120 - 150 * k;
    const wb = 220 - 14 * k;
    const wt = wb + 34;
    const pts = `${-wb / 2},${yb} ${wb / 2},${yb} ${wt / 2},${yb - 150} ${-wt / 2},${yb - 150}`;
    mods.push(
      <g key={k}>
        <polygon points={pts} fill={xray ? 'rgba(70,190,255,0.10)' : k % 2 ? '#4fb6a2' : '#47a995'} stroke={xray ? '#5de6ff' : '#256b5e'} strokeWidth={xray ? 3 : 2} />
        {!xray && <polygon points={`0,${yb} ${wb / 2},${yb} ${wt / 2},${yb - 150} 0,${yb - 150}`} fill="rgba(0,0,0,0.12)" />}
        {[1, 2, 3, 4].map((j) => (
          <line key={j} x1={-wb / 2 + 4} y1={yb - j * 30} x2={wb / 2 - 4} y2={yb - j * 30} stroke={xray ? 'rgba(93,230,255,0.35)' : 'rgba(255,255,255,0.25)'} strokeWidth={2} />
        ))}
        <rect x={-wt / 2 - 3} y={yb - 156} width={wt + 6} height={10} fill={xray ? '#5de6ff' : '#d6a823'} opacity={xray ? 0.7 : 1} />
      </g>,
    );
  }
  return (
    <g opacity={a} transform={`translate(${x} ${y}) scale(${s}) rotate(${sway})`}>
      <rect x={-170} y={-120} width={340} height={120} fill={xray ? 'rgba(70,190,255,0.10)' : '#3b4658'} stroke={xray ? '#5de6ff' : '#222b38'} strokeWidth={3} />
      {mods}
      <polygon points="-60,-1320 60,-1320 24,-1440 -24,-1440" fill={xray ? 'rgba(70,190,255,0.10)' : '#47a995'} stroke={xray ? '#5de6ff' : '#256b5e'} strokeWidth={3} />
      <line x1={0} y1={-1440} x2={0} y2={-1620} stroke={xray ? '#5de6ff' : '#c9ced6'} strokeWidth={8} />
    </g>
  );
};

export const Arrow: React.FC<{x1: number; y1: number; x2: number; y2: number; color: string; w?: number; a?: number}> = ({x1, y1, x2, y2, color, w = 10, a = 1}) => {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const hl = w * 3.2;
  const bx = x2 - Math.cos(ang) * hl * 0.7;
  const by = y2 - Math.sin(ang) * hl * 0.7;
  const nx = -Math.sin(ang);
  const ny = Math.cos(ang);
  return (
    <g opacity={a}>
      <line x1={x1} y1={y1} x2={bx} y2={by} stroke={color} strokeWidth={w} strokeLinecap="round" />
      <polygon points={`${x2},${y2} ${bx + nx * hl * 0.55},${by + ny * hl * 0.55} ${bx - nx * hl * 0.55},${by - ny * hl * 0.55}`} fill={color} />
    </g>
  );
};

/** Tumpukan lempengan baja bundar (tampak miring) */
export const PlateStack: React.FC<{x: number; y: number; count: number}> = ({x, y, count}) => {
  const n = Math.max(0, Math.min(41, Math.floor(count)));
  const els: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const yy = y - i * 9;
    els.push(
      <g key={i}>
        <rect x={x - 190} y={yy - 9} width={380} height={9} fill={i % 2 ? '#6e7a87' : '#7e8a97'} />
        <ellipse cx={x} cy={yy} rx={190} ry={34} fill={i % 2 ? '#6e7a87' : '#7e8a97'} />
        <ellipse cx={x} cy={yy - 9} rx={190} ry={34} fill="#a9b4c0" stroke="#4b535c" strokeWidth={2} />
      </g>,
    );
  }
  return <g>{els}</g>;
};

export const Sparks: React.FC<{x: number; y: number; frame: number; a: number}> = ({x, y, frame, a}) => (
  <g opacity={a}>
    {Array.from({length: 14}).map((_, i) => {
      const t = ((frame * 0.9 + i * 7) % 22) / 22;
      const ang = -Math.PI * (0.1 + 0.8 * hash(i, 3));
      const v = 60 + hash(i, 5) * 90;
      return <circle key={i} cx={x + Math.cos(ang) * v * t} cy={y + Math.sin(ang) * v * t + 90 * t * t} r={5 * (1 - t) + 1} fill={i % 2 ? '#ffd23f' : '#ff9a3c'} opacity={1 - t} />;
    })}
    <circle cx={x} cy={y} r={14} fill="#fff6c8" opacity={0.9} />
  </g>
);

export const Gauge: React.FC<{x: number; y: number; value: number; a?: number}> = ({x, y, value, a = 1}) => (
  <g opacity={a} transform={`translate(${x} ${y})`}>
    <rect width={380} height={150} rx={18} fill="#0a1a24" stroke="#43d9ff" strokeWidth={4} />
    <text x={24} y={44} fontFamily={FONT} fontWeight={800} fontSize={28} fill="#7fd8ff">
      SWAY
    </text>
    <text x={24} y={118} fontFamily={FONT} fontWeight={800} fontSize={72} fill={value >= 99 ? '#5cff9d' : '#43d9ff'}>
      {Math.round(value)} CM
    </text>
  </g>
);

export const Cup: React.FC<{x: number; y: number; frame: number}> = ({x, y, frame}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M 22 -30 Q 52 -30 52 -10 Q 52 10 22 10" fill="none" stroke="#e9edf2" strokeWidth={8} />
    <rect x={-24} y={-40} width={50} height={52} rx={10} fill="#ffffff" stroke="#9aa3ad" strokeWidth={3} />
    <rect x={-20} y={-34} width={42} height={8} rx={4} fill="#9b5b2a" />
    {[0, 1].map((i) => (
      <path key={i} d={`M ${-8 + i * 16} -48 q 8 -14 0 -28 q -8 -14 0 -28`} fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth={4} strokeLinecap="round" transform={`translate(0 ${-(frame * 0.8 + i * 10) % 20})`} opacity={0.7} />
    ))}
  </g>
);

export const Exclaim: React.FC<{x: number; y: number; a?: number}> = ({x, y, a = 1}) => (
  <g opacity={a} transform={`translate(${x} ${y})`}>
    <rect x={-9} y={-52} width={18} height={44} rx={8} fill="#ff3b30" stroke="#fff" strokeWidth={3} />
    <circle cx={0} cy={14} r={11} fill="#ff3b30" stroke="#fff" strokeWidth={3} />
  </g>
);
