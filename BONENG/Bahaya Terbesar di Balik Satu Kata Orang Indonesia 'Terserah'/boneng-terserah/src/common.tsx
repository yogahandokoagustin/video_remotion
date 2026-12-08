import React from 'react';
import {spring} from 'remotion';
import {FPS, H, W} from './utils';

export const FONT = "'Nunito','Arial Rounded MT Bold','Arial Black','Helvetica Neue',Arial,sans-serif";
export const mod = (a: number, m: number) => ((a % m) + m) % m;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
/** Pop spring mulai di frame `at` (0 sebelum itu). */
export const pop = (f: number, at: number) => (f >= at ? spring({frame: f - at, fps: FPS, config: {damping: 9, stiffness: 220, mass: 0.5}}) : 0);

export const Svg: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', left: 0, top: 0}}>
    {children}
  </svg>
);

/** Floating pill badge rata tengah, anti-meluber (nowrap). */
export const Pill: React.FC<{x?: number; y: number; scale?: number; bg?: string; color?: string; children: React.ReactNode}> = ({x = W / 2, y, scale = 1, bg = '#E0463A', color = '#fff', children}) => (
  <div
    style={{
      position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${scale})`, whiteSpace: 'nowrap',
      background: bg, color, fontFamily: FONT, fontWeight: 900, fontSize: 54, padding: '14px 40px', borderRadius: 999,
      border: '7px solid #4A2C18', boxShadow: '0 8px 0 #4A2C18', opacity: scale > 0.02 ? 1 : 0,
    }}
  >
    {children}
  </div>
);

export const Lid: React.FC<{x: number; y: number; s?: number; glow?: number; f?: number; ghost?: boolean}> = ({x, y, s = 1, glow = 0, f = 0, ghost = false}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={ghost ? 0.55 : 1}>
    {glow > 0 &&
      Array.from({length: 12}).map((_, i) => (
        <polygon key={i} points="-14,0 14,0 0,-200" transform={`rotate(${i * 30 + f * 1.2})`} fill="#FFE27A" opacity={0.35 * glow} />
      ))}
    <ellipse cx={0} cy={0} rx={130} ry={130} fill={ghost ? 'none' : '#6FD6C8'} stroke="#4A2C18" strokeWidth={9} strokeDasharray={ghost ? '16 12' : undefined} />
    {!ghost && (
      <>
        <ellipse cx={0} cy={0} rx={98} ry={98} fill="#8CE5D9" stroke="#4A2C18" strokeWidth={6} />
        <path d="M -70 -30 Q -40 -70 0 -76" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.8} />
        <rect x={-18} y={-18} width={36} height={36} rx={10} fill="#D0212A" stroke="#4A2C18" strokeWidth={6} />
      </>
    )}
  </g>
);
