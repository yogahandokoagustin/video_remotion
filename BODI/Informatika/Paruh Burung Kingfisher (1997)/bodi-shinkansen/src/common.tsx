import React from 'react';
import {spring, useVideoConfig} from 'remotion';
import {CAPTIONS} from './data';
import {FPS, H, W} from './utils';

export const FONT = "'Arial Black','Montserrat','Impact','Helvetica Neue',Arial,sans-serif";
const R2D = 180 / Math.PI;

export const mod = (a: number, m: number) => ((a % m) + m) % m;

/** IK dua ruas: sudut lengan (armX, bendX) agar tangan sampai ke (tx,ty) pada koordinat lokal Bodi. */
export const reach = (side: 'L' | 'R', tx: number, ty: number) => {
  const sx = side === 'L' ? -32 : 32;
  const dx = tx - sx;
  const dy = ty + 210;
  const d = Math.min(Math.hypot(dx, dy), 109);
  const phi = Math.atan2(dx, dy) * R2D;
  const al = Math.acos(d / 110) * R2D;
  return side === 'L' ? {a: phi + al, b: -2 * al} : {a: phi - al, b: 2 * al};
};

/** Bukaan mulut Bodi mengikuti kata yang sedang diucapkan (dari captions.json). */
export const mouthAt = (globalFrame: number) => {
  const t = (globalFrame / FPS) * 1000;
  const c = CAPTIONS.find((k) => t >= k.startMs && t < k.endMs);
  if (!c) return 0;
  return 0.2 + 0.7 * Math.abs(Math.sin(((t - c.startMs) / 1000) * Math.PI * 4));
};

export const Cam: React.FC<{z?: number; x?: number; y?: number; children: React.ReactNode}> = ({z = 1, x = 0, y = 0, children}) => (
  <g transform={`translate(${W / 2} ${H / 2}) scale(${z}) translate(${-W / 2 + x} ${-H / 2 + y})`}>{children}</g>
);

export const Svg: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', left: 0, top: 0}}>
    {children}
  </svg>
);

/** Teks SFX visual (onomatope) yang muncul sebentar dengan efek pop. */
export const SfxTag: React.FC<{f: number; at: number; text: string; x: number; y: number; color?: string; rot?: number; size?: number; dur?: number}> = ({
  f, at, text, x, y, color = '#ffd23f', rot = -8, size = 84, dur = 28,
}) => {
  const {fps} = useVideoConfig();
  const k = f - at;
  if (k < 0 || k > dur) return null;
  const s = spring({frame: k, fps, config: {damping: 9, stiffness: 240, mass: 0.5}});
  const o = k > dur - 8 ? (dur - k) / 8 : 1;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
      <text textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={size} fill={color} stroke="#000" strokeWidth={size * 0.17} paintOrder="stroke" strokeLinejoin="round">
        {text}
      </text>
    </g>
  );
};

/** Burung Kingfisher; titik asal = ujung paruh, badan menghadap ke bawah (menyelam). */
export const Kingfisher: React.FC<{sketch?: boolean}> = ({sketch = false}) => {
  const c = (v: string) => (sketch ? 'none' : v);
  return (
    <g stroke={sketch ? '#2b2f3a' : '#14141a'} strokeWidth={sketch ? 4 : 3} strokeLinejoin="round" strokeLinecap="round">
      <polygon points="-14,-176 0,-205 14,-176" fill={c('#0e5f93')} />
      <ellipse cx={0} cy={-120} rx={30} ry={56} fill={c('#1b8fd1')} />
      <ellipse cx={8} cy={-112} rx={17} ry={42} fill={c('#f08a24')} />
      <polygon points="-24,-150 -48,-92 -12,-70" fill={c('#0e5f93')} />
      <circle cx={0} cy={-66} r={24} fill={c('#1b8fd1')} />
      <circle cx={12} cy={-62} r={8} fill={c('#f08a24')} stroke="none" />
      <polygon points="-7,-48 7,-48 0,0" fill={sketch ? 'none' : '#1a1a1f'} />
      <circle cx={-8} cy={-72} r={4} fill={sketch ? 'none' : '#fff'} />
    </g>
  );
};

/** Shinkansen Seri 500: hidung runcing panjang. Titik asal = ujung hidung, y=0 di atas rel. */
export const Train500: React.FC<{nose?: number; len?: number; h?: number}> = ({nose = 520, len = 1500, h = 200}) => {
  const wins: number[] = [];
  for (let x = nose + 40; x < len - 90; x += 98) wins.push(x);
  const wheels: number[] = [];
  for (let x = nose + 70; x < len - 60; x += 210) wheels.push(x);
  return (
    <g strokeLinejoin="round">
      <path
        d={`M 0 ${-h * 0.3} Q ${nose * 0.45} ${-h * 0.34} ${nose} ${-h} L ${len} ${-h} L ${len} ${-12} L ${nose} ${-12} Q ${nose * 0.4} ${-h * 0.16} 0 ${-h * 0.3} Z`}
        fill="#f5f8fc" stroke="#14141a" strokeWidth={5}
      />
      <rect x={nose * 0.7} y={-70} width={len - nose * 0.7} height={22} fill="#1b5fb5" />
      <polygon points={`${nose * 0.55},${-h * 0.56} ${nose * 0.92},${-h * 0.9} ${nose * 1.03},${-h * 0.9} ${nose * 1.03},${-h * 0.56}`} fill="#274a73" />
      {wins.map((x) => (
        <rect key={x} x={x} y={-168} width={70} height={46} rx={8} fill="#274a73" />
      ))}
      {wheels.map((x) => (
        <circle key={x} cx={x} cy={-10} r={16} fill="#2b2f3a" stroke="#14141a" strokeWidth={3} />
      ))}
    </g>
  );
};

/** Kereta lama berhidung tumpul. Titik asal = muka depan, y=0 di atas rel. */
export const OldTrain: React.FC<{len?: number; h?: number}> = ({len = 900, h = 190}) => {
  const wins: number[] = [];
  for (let x = 70; x < len - 80; x += 96) wins.push(x);
  return (
    <g strokeLinejoin="round">
      <path d={`M 44 ${-h} L ${len} ${-h} L ${len} -12 L 44 -12 Q 0 -12 0 -56 L 0 ${-h + 44} Q 0 ${-h} 44 ${-h} Z`} fill="#f2f2ee" stroke="#14141a" strokeWidth={5} />
      <rect x={0} y={-72} width={len} height={20} fill="#1b5fb5" />
      <rect x={14} y={-168} width={46} height={64} rx={8} fill="#274a73" />
      {wins.map((x) => (
        <rect key={x} x={x} y={-160} width={64} height={44} rx={8} fill="#274a73" />
      ))}
      {[90, 300, 520, 740].map((x) => (
        <circle key={x} cx={x} cy={-10} r={16} fill="#2b2f3a" stroke="#14141a" strokeWidth={3} />
      ))}
    </g>
  );
};

/** Binokular kecil (titik asal = tangan, memanjang ke +x). */
export const Binoculars: React.FC = () => (
  <g stroke="#14141a" strokeWidth={3}>
    <rect x={-10} y={-20} width={74} height={16} rx={7} fill="#2b2f3a" />
    <rect x={-10} y={4} width={74} height={16} rx={7} fill="#2b2f3a" />
    <rect x={54} y={-23} width={16} height={22} rx={5} fill="#58a6ff" />
    <rect x={54} y={1} width={16} height={22} rx={5} fill="#58a6ff" />
  </g>
);
