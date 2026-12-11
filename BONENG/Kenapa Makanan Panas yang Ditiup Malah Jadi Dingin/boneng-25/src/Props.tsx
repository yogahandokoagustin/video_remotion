import React from 'react';
import {spring} from 'remotion';
import {FPS} from './utils';

export const OL = '#4A2C18';
export const pop = (f: number, at: number) => spring({frame: f - at, fps: FPS, config: {damping: 11, stiffness: 140}});

export const Pop: React.FC<{f: number; at?: number; x: number; y: number; children: React.ReactNode}> = ({f, at = 0, x, y, children}) =>
  f < at ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,0) translateY(${6 * Math.sin(f * 0.08)}px) scale(${pop(f, at)})`}}>{children}</div>
  );

export const Pill: React.FC<{children: React.ReactNode; bg?: string; color?: string; size?: number}> = ({children, bg = '#FFF8E7', color = OL, size = 68}) => (
  <div style={{background: bg, color, border: `8px solid ${OL}`, borderRadius: 99, padding: '14px 44px', fontSize: size, fontWeight: 900, whiteSpace: 'nowrap', boxShadow: '0 10px 0 rgba(74,44,24,.25)'}}>{children}</div>
);

/** Mangkuk bakso. blanket: 0..1 selimut uap, blow: 0..1 selimut tersapu ke kanan */
export const Bowl: React.FC<{f: number; w: number; blanket?: number; blow?: number; steam?: boolean}> = ({f, w, blanket = 0, blow = 0, steam = true}) => (
  <svg width={w} height={w} viewBox="0 0 400 400" overflow="visible">
    {steam && [120, 200, 280].map((x, i) => {
      const p = ((f + i * 17) % 50) / 50;
      return <path key={x} d={`M${x} ${190 - p * 90} q-26 -30 0 -60 q26 -30 0 -60`} stroke="#fff" strokeWidth="14" fill="none" strokeLinecap="round" opacity={0.9 * Math.sin(Math.PI * p)} />;
    })}
    <path d="M40 220 Q60 370 200 372 Q340 370 360 220 Z" fill="#FFFDF4" stroke={OL} strokeWidth="10" />
    <path d="M62 285 Q200 325 338 285" stroke="#D0212A" strokeWidth="16" fill="none" />
    <ellipse cx="200" cy="220" rx="160" ry="48" fill="#E9B658" stroke={OL} strokeWidth="10" />
    {[[140, 214], [215, 232], [262, 208]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="34" fill="#B98A72" stroke={OL} strokeWidth="8" />)}
    <path d="M95 225 q10 -14 22 0 M180 200 q10 -12 20 0" stroke="#4C9A3A" strokeWidth="9" fill="none" strokeLinecap="round" />
    {blanket > 0 && (
      <g transform={`translate(${blow * 420} ${-blow * 90}) rotate(${blow * 18} 200 180)`} opacity={blanket * (1 - blow)}>
        <path d="M45 190 Q50 135 115 150 Q150 100 210 135 Q275 105 295 155 Q360 145 355 195 Q200 240 45 190 Z" fill="#FF9A3D" stroke="#E56A1E" strokeWidth="8" opacity=".9" />
        <text x="200" y="185" textAnchor="middle" fontSize="34" fontWeight="900" fill={OL}>selimut uap</text>
      </g>
    )}
  </svg>
);

export const Table: React.FC<{x: number; y: number; w: number}> = ({x, y, w}) => (
  <svg style={{position: 'absolute', left: x - w / 2, top: y}} width={w} height="360" viewBox={`0 0 ${w} 360`}>
    <rect x="30" y="30" width="30" height="320" fill="#8A5530" stroke={OL} strokeWidth="8" />
    <rect x={w - 60} y="30" width="30" height="320" fill="#8A5530" stroke={OL} strokeWidth="8" />
    <rect x="6" y="6" width={w - 12} height="48" rx="14" fill="#B97A45" stroke={OL} strokeWidth="9" />
  </svg>
);

export const Thermo: React.FC = () => (
  <div style={{display: 'flex', alignItems: 'center', gap: 18, background: '#FFF8E7', border: `8px solid ${OL}`, borderRadius: 40, padding: '22px 34px'}}>
    <svg width="80" height="210" viewBox="0 0 80 210"><rect x="24" y="8" width="32" height="150" rx="16" fill="#fff" stroke={OL} strokeWidth="7" /><circle cx="40" cy="170" r="32" fill="#E8503A" stroke={OL} strokeWidth="7" /><rect x="32" y="60" width="16" height="100" fill="#E8503A" /></svg>
    <div style={{fontSize: 86, fontWeight: 900, color: '#D0212A'}}>37°C</div>
  </div>
);

export const Fridge: React.FC<{cross: number}> = ({cross}) => (
  <svg width="260" height="320" viewBox="0 0 260 320">
    <rect x="50" y="10" width="160" height="290" rx="26" fill="#CFEAF6" stroke={OL} strokeWidth="9" />
    <path d="M50 110 H210 M78 52 V84 M78 142 V200" stroke={OL} strokeWidth="9" />
    <text x="145" y="225" textAnchor="middle" fontSize="80" fill="#3E8FC4">❄</text>
    <path d="M20 30 L240 290" stroke="#D0212A" strokeWidth="26" strokeLinecap="round" strokeDasharray="340" strokeDashoffset={340 * (1 - cross)} />
    <path d="M240 30 L20 290" stroke="#D0212A" strokeWidth="26" strokeLinecap="round" strokeDasharray="340" strokeDashoffset={340 * (1 - cross)} />
  </svg>
);

/** Panah angin biru dari mulut menuju mangkuk */
export const Wind: React.FC<{f: number; x: number; y: number; w: number}> = ({f, x, y, w}) => (
  <svg style={{position: 'absolute', left: x, top: y - 130, overflow: 'visible'}} width={w} height="260">
    {[50, 130, 210].map((yy, i) => (
      <g key={yy} stroke="#2F9BE0" strokeWidth="16" fill="none" strokeLinecap="round">
        <path d={`M0 130 Q${w * 0.45} ${yy} ${w} ${yy}`} strokeDasharray="70 45" strokeDashoffset={-f * 13 + i * 30} />
        <path d={`M${w - 22} ${yy - 24} L${w + 8} ${yy} L${w - 22} ${yy + 24}`} />
      </g>
    ))}
  </svg>
);

export const Spoon: React.FC = () => (
  <svg width="150" height="260" viewBox="0 0 150 260"><path d="M75 100 V240" stroke={OL} strokeWidth="30" strokeLinecap="round" /><path d="M75 100 V240" stroke="#C9D2D8" strokeWidth="16" strokeLinecap="round" /><ellipse cx="75" cy="70" rx="55" ry="48" fill="#C9D2D8" stroke={OL} strokeWidth="9" /><circle cx="75" cy="62" r="32" fill="#B98A72" stroke={OL} strokeWidth="7" /></svg>
);
