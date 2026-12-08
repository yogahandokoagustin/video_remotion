import React from 'react';
import {FONT} from './font';

export const hash = (a: number, b: number) => {
  const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return s - Math.floor(s);
};

/** Pita/dek yang memelintir: tiap penampang berputar sebesar phi(x) di sumbu panjang. */
export const TwistDeck: React.FC<{
  x0: number;
  x1: number;
  y0: number;
  w: number;
  k: number;
  phi: (x: number) => number;
  yOff?: (x: number) => number;
  top?: string;
  bot?: string;
  dashes?: boolean;
  n?: number;
}> = ({x0, x1, y0, w, k, phi, yOff, top = '#6b6f76', bot = '#33363b', dashes = true, n = 40}) => {
  const pts: {pp: number[]; pm: number[]; c: number; xc: number; yc: number}[] = [];
  for (let i = 0; i <= n; i++) {
    const x = x0 + ((x1 - x0) * i) / n;
    const ph = phi(x);
    const c = Math.cos(ph);
    const s = Math.sin(ph);
    const yc = y0 + (yOff ? yOff(x) : 0);
    pts.push({pp: [x + k * c, yc + (w / 2) * s], pm: [x - k * c, yc - (w / 2) * s], c, xc: x, yc});
  }
  const quads: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const a = pts[i];
    const b = pts[i + 1];
    const cm = (a.c + b.c) / 2;
    const shade = 0.55 + 0.45 * Math.abs(cm);
    quads.push(
      <g key={i}>
        <polygon points={`${a.pp.join(',')} ${b.pp.join(',')} ${b.pm.join(',')} ${a.pm.join(',')}`} fill={cm >= 0 ? top : bot} opacity={shade} />
        {dashes && i % 2 === 0 && cm > 0 && <line x1={a.xc} y1={a.yc} x2={b.xc} y2={b.yc} stroke="#ffd23f" strokeWidth={4} />}
      </g>,
    );
  }
  return (
    <g>
      {quads}
      <polyline points={pts.map((p) => p.pp.join(',')).join(' ')} fill="none" stroke="#1d1f23" strokeWidth={3} />
      <polyline points={pts.map((p) => p.pm.join(',')).join(' ')} fill="none" stroke="#1d1f23" strokeWidth={3} />
    </g>
  );
};

export const TX1 = 140;
export const TX2 = 940;
const cableY = (x: number) => 780 - 450 * Math.pow((x - 540) / 400, 2);

/** Jembatan gantung Tacoma Narrows: menara, kabel utama, penggantung, dek memelintir/runtuh */
export const Bridge: React.FC<{
  f: number;
  A: number;
  om?: number;
  snapAt?: (i: number) => number;
  drop?: number;
}> = ({f, A, om = 0.18, snapAt, drop = 0}) => {
  const phi = (x: number) => (x > TX1 && x < TX2 ? A * Math.sin((2 * Math.PI * (x - TX1)) / 800) * Math.sin(om * f) : 0);
  const bell = (x: number) => Math.max(0, 1 - Math.pow((x - 540) / 240, 2));
  const yOff = (x: number) => drop * bell(x);
  const D0 = 790;
  const W = 70;
  const K = 14;
  const edge = (x: number) => {
    const ph = phi(x);
    return {pp: [x + K * Math.cos(ph), D0 + yOff(x) + (W / 2) * Math.sin(ph)], pm: [x - K * Math.cos(ph), D0 + yOff(x) - (W / 2) * Math.sin(ph)]};
  };
  const cable: string[] = [];
  for (let x = TX1; x <= TX2; x += 20) cable.push(`${x},${cableY(x)}`);
  const sus: React.ReactNode[] = [];
  for (let i = 0; i < 15; i++) {
    const x = 190 + i * 50;
    const e = edge(x);
    const sf = snapAt ? snapAt(i) : 1e9;
    if (f >= sf) {
      const t = f - sf;
      sus.push(
        <g key={i}>
          <line x1={x} y1={cableY(x)} x2={x + 2} y2={cableY(x) + 30 + 6 * Math.min(t, 8)} stroke="#2a2f38" strokeWidth={4} />
          {t < 8 && <circle cx={x} cy={cableY(x) + 20} r={18 - t * 2} fill="#fff6c8" opacity={1 - t / 8} />}
        </g>,
      );
    } else {
      sus.push(<line key={i} x1={x} y1={cableY(x)} x2={e.pp[0]} y2={e.pp[1]} stroke="#2a2f38" strokeWidth={4} />);
    }
  }
  const tower = (tx: number) => (
    <g>
      {[-26, 26].map((dx) => (
        <rect key={dx} x={tx + dx - 9} y={320} width={18} height={640} fill="#8c4a2a" stroke="#4a2410" strokeWidth={3} />
      ))}
      {[420, 560, 700].map((y) => (
        <rect key={y} x={tx - 30} y={y} width={60} height={14} fill="#8c4a2a" stroke="#4a2410" strokeWidth={3} />
      ))}
      <rect x={tx - 44} y={308} width={88} height={18} fill="#6b3a20" />
    </g>
  );
  return (
    <g>
      <line x1={TX1} y1={330} x2={-140} y2={800} stroke="#2a2f38" strokeWidth={8} />
      <line x1={TX2} y1={330} x2={1240} y2={800} stroke="#2a2f38" strokeWidth={8} />
      {tower(TX1)}
      {tower(TX2)}
      <polyline points={cable.join(' ')} fill="none" stroke="#2a2f38" strokeWidth={10} strokeLinejoin="round" />
      <rect x={-300} y={D0 - 8} width={TX1 + 300} height={16} fill="#6b6f76" />
      <rect x={TX2} y={D0 - 8} width={1500 - TX2} height={16} fill="#6b6f76" />
      <TwistDeck x0={TX1} x1={TX2} y0={D0} w={W} k={K} phi={phi} yOff={yOff} n={40} />
      {sus}
    </g>
  );
};

export const Anemometer: React.FC<{x: number; y: number; frame: number; value: string; a?: number}> = ({x, y, frame, value, a = 1}) => (
  <g opacity={a} transform={`translate(${x} ${y})`}>
    <rect x={-6} y={0} width={12} height={70} rx={5} fill="#4b535c" />
    <g transform={`translate(0 -4) rotate(${frame * 28})`}>
      {[0, 120, 240].map((ang) => (
        <g key={ang} transform={`rotate(${ang})`}>
          <line x1={0} y1={0} x2={44} y2={0} stroke="#c9ced6" strokeWidth={5} />
          <path d="M 40 -14 A 14 14 0 0 1 40 14 Z" fill="#ffd23f" stroke="#7a5a00" strokeWidth={2} />
        </g>
      ))}
      <circle r={8} fill="#222" />
    </g>
    <rect x={-70} y={74} width={140} height={44} rx={8} fill="#0a1a24" stroke="#43d9ff" strokeWidth={3} />
    <text x={0} y={106} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill="#5cff9d">
      {value}
    </text>
  </g>
);

export const PlateWall: React.FC<{x: number; y: number; w: number; h: number; grow: number}> = ({x, y, w, h, grow}) => {
  const hh = h * grow;
  return (
    <g>
      <rect x={x} y={y + h - hh} width={w} height={hh} fill="#5f7790" stroke="#2a3948" strokeWidth={5} />
      {Array.from({length: 6}).map((_, i) => (
        <rect key={i} x={x + 40 + i * ((w - 80) / 5) - 8} y={y + h - hh} width={16} height={hh} fill="#4c627a" />
      ))}
      {Array.from({length: Math.floor(hh / 52)}).map((_, r) => (
        <g key={r}>
          {Array.from({length: 11}).map((__, c) => (
            <circle key={c} cx={x + 16 + c * ((w - 32) / 10)} cy={y + h - 22 - r * 52} r={5} fill="#8aa0b8" stroke="#2a3948" strokeWidth={2} />
          ))}
        </g>
      ))}
    </g>
  );
};

export const Truss: React.FC<{x: number; y: number; w: number; h: number; a?: number}> = ({x, y, w, h, a = 1}) => {
  const n = 7;
  const els: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const x0 = x + (w * i) / n;
    const x1 = x + (w * (i + 1)) / n;
    els.push(<line key={`d${i}`} x1={x0} y1={i % 2 ? y : y + h} x2={x1} y2={i % 2 ? y + h : y} stroke="#5de6ff" strokeWidth={6} />);
    els.push(<line key={`v${i}`} x1={x0} y1={y} x2={x0} y2={y + h} stroke="#5de6ff" strokeWidth={5} />);
  }
  return (
    <g opacity={a}>
      <rect x={x} y={y} width={w} height={h} fill="rgba(70,190,255,0.10)" />
      <line x1={x} y1={y} x2={x + w} y2={y} stroke="#5de6ff" strokeWidth={9} />
      <line x1={x} y1={y + h} x2={x + w} y2={y + h} stroke="#5de6ff" strokeWidth={9} />
      <line x1={x + w} y1={y} x2={x + w} y2={y + h} stroke="#5de6ff" strokeWidth={5} />
      {els}
    </g>
  );
};

export const Vortex: React.FC<{cx: number; cy: number; r: number; color: string; frame: number; dir: number; a: number}> = ({cx, cy, r, color, frame, dir, a}) => {
  const pts: string[] = [];
  for (let i = 0; i < 40; i++) {
    const t = i * 0.35;
    const rr = (t / 14) * r;
    pts.push(`${cx + Math.cos(dir * (t + frame * 0.2)) * rr},${cy + Math.sin(dir * (t + frame * 0.2)) * rr}`);
  }
  return (
    <g opacity={a}>
      <circle cx={cx} cy={cy} r={r} fill={color} opacity={0.18} />
      <polyline points={pts.join(' ')} fill="none" stroke={color} strokeWidth={7} strokeLinecap="round" />
    </g>
  );
};

export const Fan: React.FC<{x: number; y: number; frame: number}> = ({x, y, frame}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-14} y={60} width={28} height={140} fill="#4b535c" />
    <rect x={-70} y={196} width={140} height={20} rx={6} fill="#3d4450" />
    <circle r={84} fill="rgba(200,215,230,0.25)" stroke="#8d939b" strokeWidth={8} />
    <g transform={`rotate(${frame * 38})`}>
      {[0, 90, 180, 270].map((a) => (
        <path key={a} d="M 0 0 Q 30 -50 8 -76 Q -14 -50 0 0 Z" fill="#c9ced6" stroke="#4b535c" strokeWidth={3} transform={`rotate(${a})`} />
      ))}
    </g>
    <circle r={12} fill="#222" />
  </g>
);

export const Clock: React.FC<{x: number; y: number; r: number; a?: number}> = ({x, y, r, a = 1}) => (
  <g opacity={a} transform={`translate(${x} ${y})`}>
    <circle r={r} fill="#f4f6f8" stroke="#2a2f38" strokeWidth={8} />
    {Array.from({length: 12}).map((_, i) => (
      <line key={i} x1={Math.sin((i * Math.PI) / 6) * r * 0.82} y1={-Math.cos((i * Math.PI) / 6) * r * 0.82} x2={Math.sin((i * Math.PI) / 6) * r * 0.94} y2={-Math.cos((i * Math.PI) / 6) * r * 0.94} stroke="#2a2f38" strokeWidth={5} />
    ))}
    <line x1={0} y1={0} x2={Math.sin((330 * Math.PI) / 180) * r * 0.5} y2={-Math.cos((330 * Math.PI) / 180) * r * 0.5} stroke="#2a2f38" strokeWidth={9} strokeLinecap="round" />
    <line x1={0} y1={0} x2={0} y2={-r * 0.78} stroke="#c0392b" strokeWidth={6} strokeLinecap="round" />
    <circle r={8} fill="#2a2f38" />
  </g>
);

export const Spray: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => {
  if (t < 0 || t > 60) return null;
  return (
    <g opacity={1 - t / 60}>
      {Array.from({length: 22}).map((_, k) => {
        const ang = -Math.PI * (0.08 + 0.84 * (k / 21));
        const v = 8 + (k % 5) * 3;
        return <circle key={k} cx={x + Math.cos(ang) * v * t * 1.5} cy={y + Math.sin(ang) * v * t * 1.4 + 0.5 * t * t} r={12 - (k % 4) * 2} fill="#f4fbff" stroke="#bfe0f0" strokeWidth={2} />;
      })}
      <ellipse cx={x} cy={y + 10} rx={50 + t * 7} ry={12 + t} fill="none" stroke="#f4fbff" strokeWidth={8} />
    </g>
  );
};

export const Notebook: React.FC<{x: number; y: number; closed: number}> = ({x, y, closed}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-92} y={-60} width={92} height={120} rx={5} fill="#f4f1e8" stroke="#6b4a2a" strokeWidth={4} />
    <rect x={0} y={-60} width={92 * (1 - closed)} height={120} rx={5} fill="#f4f1e8" stroke="#6b4a2a" strokeWidth={4} />
    {closed > 0.9 && <rect x={-46} y={-60} width={92} height={120} rx={5} fill="#2f4a6e" stroke="#1f334d" strokeWidth={5} />}
    {[-30, -10, 10, 30].map((yy) => (
      <line key={yy} x1={-80} y1={yy} x2={-12} y2={yy} stroke="#9aa0a8" strokeWidth={3} />
    ))}
  </g>
);
