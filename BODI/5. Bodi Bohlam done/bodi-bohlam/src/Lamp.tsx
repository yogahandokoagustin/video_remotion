import React from 'react';
import {hash} from './Env';

export {hash};

/** Bohlam filamen karbon tiup tangan 1901 (4 W), tergantung pada kabel kain terpilin. (x,y) = pusat kaca. */
export const AntiqueBulb: React.FC<{x: number; y: number; s?: number; glow?: number; frame?: number; cordTop?: number; a?: number}> = ({x, y, s = 1, glow = 1, frame = 0, cordTop = -900, a = 1}) => {
  const top = y - 90 * s;
  const flick = 0.96 + 0.04 * Math.sin(frame * 0.7);
  const zig: string[] = [];
  for (let yy = cordTop; yy < top; yy += 14) zig.push(`${x + (Math.floor(yy / 14) % 2 ? 4 : -4) * s},${yy}`);
  return (
    <g opacity={a}>
      <defs>
        <radialGradient id="abGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffd37a" stopOpacity="0.95" />
          <stop offset="0.45" stopColor="#ffae3a" stopOpacity="0.45" />
          <stop offset="1" stopColor="#ff8a1a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <line x1={x} y1={cordTop} x2={x} y2={top} stroke="#1a1410" strokeWidth={10 * s} />
      <polyline points={zig.join(' ')} fill="none" stroke="#4a3a2c" strokeWidth={3 * s} />
      <circle cx={x} cy={y} r={190 * s} fill="url(#abGlow)" opacity={glow * 0.9 * flick} />
      <rect x={x - 22 * s} y={top} width={44 * s} height={40 * s} rx={5 * s} fill="#c79a2d" stroke="#6b5010" strokeWidth={3 * s} />
      <path d={`M ${x - 18 * s} ${top + 40 * s} L ${x - 18 * s} ${y - 40 * s} A ${58 * s} ${58 * s} 0 1 0 ${x + 18 * s} ${y - 40 * s} L ${x + 18 * s} ${top + 40 * s} Z`} fill="rgba(255,226,160,0.28)" stroke="#f0e2b8" strokeWidth={4 * s} />
      <path d={`M ${x - 22 * s} ${y + 22 * s} Q ${x - 20 * s} ${y - 26 * s} ${x - 8 * s} ${y - 6 * s} Q ${x} ${y - 34 * s} ${x + 8 * s} ${y - 6 * s} Q ${x + 20 * s} ${y - 26 * s} ${x + 22 * s} ${y + 22 * s}`} fill="none" stroke="#ffb24a" strokeWidth={9 * s} opacity={glow * 0.4} strokeLinecap="round" />
      <path d={`M ${x - 22 * s} ${y + 22 * s} Q ${x - 20 * s} ${y - 26 * s} ${x - 8 * s} ${y - 6 * s} Q ${x} ${y - 34 * s} ${x + 8 * s} ${y - 6 * s} Q ${x + 20 * s} ${y - 26 * s} ${x + 22 * s} ${y + 22 * s}`} fill="none" stroke={glow > 0.05 ? '#ff9a2a' : '#3a2a1e'} strokeWidth={4 * s} strokeLinecap="round" />
      <ellipse cx={x - 20 * s} cy={y - 30 * s} rx={9 * s} ry={16 * s} fill="#ffffff" opacity={0.35} transform={`rotate(-30 ${x - 20 * s} ${y - 30 * s})`} />
    </g>
  );
};

export const Smoke: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => {
  if (t < 0 || t > 30) return null;
  return (
    <g opacity={1 - t / 30}>
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={x + (i - 1) * 10 + Math.sin(t * 0.3 + i) * 6} cy={y - t * 2.2 - i * 8} r={10 + t * 0.7 + i * 3} fill="#6f6f76" />
      ))}
    </g>
  );
};

/** Bohlam modern: state 'on' (terang), 'burst' (meledak), 'dead' (pecah) */
export const ModernBulb: React.FC<{x: number; y: number; s?: number; state: 'on' | 'burst' | 'dead' | 'new'; t?: number; frame?: number}> = ({x, y, s = 1, state, t = 0, frame = 0}) => {
  const glass = (
    <g>
      <rect x={x - 9 * s} y={y + 22 * s} width={18 * s} height={16 * s} fill="#9aa3ad" />
      <circle cx={x} cy={y} r={26 * s} fill={state === 'dead' ? 'rgba(60,60,66,0.5)' : 'rgba(255,253,235,0.9)'} stroke="#d9d3b0" strokeWidth={3 * s} />
    </g>
  );
  return (
    <g>
      {state === 'on' && <circle cx={x} cy={y} r={70 * s} fill="#fff7c2" opacity={0.55 + 0.25 * Math.sin(frame * 1.7 + x)} />}
      {glass}
      {state === 'dead' && <path d={`M ${x - 8 * s} ${y - 14 * s} L ${x + 2 * s} ${y} L ${x - 6 * s} ${y + 12 * s}`} fill="none" stroke="#111" strokeWidth={3 * s} />}
      {state === 'burst' && (
        <g>
          <circle cx={x} cy={y} r={(30 + t * 14) * s} fill="#ffffff" opacity={Math.max(0, 1 - t / 4)} />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <line key={i} x1={x} y1={y} x2={x + Math.cos(i * 0.785) * (40 + t * 12) * s} y2={y + Math.sin(i * 0.785) * (40 + t * 12) * s} stroke="#ffd23f" strokeWidth={4 * s} />
          ))}
        </g>
      )}
    </g>
  );
};
