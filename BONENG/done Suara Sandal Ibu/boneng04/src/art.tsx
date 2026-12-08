import React from 'react';
import {spring, useVideoConfig} from 'remotion';

export const OL = '#4A2C18';
export const SK = '#E0AC84';

/** Lencana pil mengambang rata tengah, anti-meluber (nowrap) */
export const Pill: React.FC<{text: string; y: number; f: number; at: number; fill?: string; color?: string; size?: number; x?: number}> = ({text, y, f, at, fill = '#FFF6E0', color = OL, size = 44, x = 540}) => {
  const {fps} = useVideoConfig();
  if (f < at) return null;
  const p = spring({frame: f - at, fps, config: {damping: 11, stiffness: 190, mass: 0.7}});
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center', pointerEvents: 'none'}}>
      <div style={{transform: `translateX(${x - 540}px) scale(${p})`, whiteSpace: 'nowrap', background: fill, border: `5px solid ${OL}`, borderRadius: 999, padding: '12px 34px', fontFamily: "'Arial Rounded MT Bold','Nunito','Arial',sans-serif", fontWeight: 900, fontSize: size, color, boxShadow: '0 8px 0 rgba(74,44,24,0.35)'}}>{text}</div>
    </div>
  );
};

export const Sandal: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -40 -110 Q -70 -40 -46 80 Q 0 110 46 80 Q 70 -40 40 -110 Q 0 -130 -40 -110 Z" fill="#F28BB5" stroke={OL} strokeWidth={8} strokeLinejoin="round" />
    <path d="M -36 -96 Q 0 -112 36 -96 Q 52 -40 34 60 Q 0 78 -34 60 Q -52 -40 -36 -96 Z" fill="#FFB7D2" />
    <path d="M -30 -10 L 0 60 M 30 -10 L 0 60" stroke="#FFD23F" strokeWidth={14} strokeLinecap="round" fill="none" />
    <circle cx={0} cy={58} r={13} fill="#FFD23F" stroke={OL} strokeWidth={5} />
  </g>
);

export const Ear: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -10 -170 C -120 -170 -140 -40 -90 40 C -60 90 -70 150 -20 168 C 40 180 70 130 50 80 C 120 20 150 -150 -10 -170 Z" fill={SK} stroke={OL} strokeWidth={9} strokeLinejoin="round" />
    <path d="M -10 -130 C -90 -130 -100 -40 -62 24 C -34 70 -40 110 -8 124" fill="none" stroke="#B8805A" strokeWidth={9} strokeLinecap="round" />
    <path d="M 6 -96 C 56 -92 74 -30 36 8 C 18 30 26 56 4 70" fill="none" stroke="#B8805A" strokeWidth={9} strokeLinecap="round" />
  </g>
);

export const Cat: React.FC<{x: number; y: number; s?: number; f?: number; sandal?: boolean}> = ({x, y, s = 1, f = 0, sandal = true}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M 120 40 Q 230 ${10 + Math.sin(f * 0.2) * 14} 200 -80`} fill="none" stroke={OL} strokeWidth={34} strokeLinecap="round" />
    <path d={`M 120 40 Q 230 ${10 + Math.sin(f * 0.2) * 14} 200 -80`} fill="none" stroke="#9AA3B5" strokeWidth={20} strokeLinecap="round" />
    <ellipse cx={30} cy={60} rx={130} ry={86} fill="#9AA3B5" stroke={OL} strokeWidth={8} />
    <ellipse cx={-40} cy={130} rx={34} ry={22} fill="#C9CFDC" stroke={OL} strokeWidth={6} />
    <ellipse cx={70} cy={134} rx={34} ry={22} fill="#C9CFDC" stroke={OL} strokeWidth={6} />
    <path d="M -110 -40 L -96 -122 L -46 -84 Z M 24 -84 L 74 -122 L 88 -40 Z" fill="#9AA3B5" stroke={OL} strokeWidth={8} strokeLinejoin="round" />
    <circle cx={-10} cy={-30} r={92} fill="#9AA3B5" stroke={OL} strokeWidth={8} />
    <circle cx={-44} cy={-38} r={15} fill="#FFF6B0" stroke={OL} strokeWidth={4} /><ellipse cx={-44} cy={-38} rx={5} ry={12} fill={OL} />
    <circle cx={26} cy={-38} r={15} fill="#FFF6B0" stroke={OL} strokeWidth={4} /><ellipse cx={26} cy={-38} rx={5} ry={12} fill={OL} />
    <path d="M -18 -14 l 8 8 l 8 -8 Z" fill="#F28BB5" stroke={OL} strokeWidth={3} />
    <path d="M -80 -10 L -140 -22 M -80 2 L -142 8 M 60 -10 L 120 -22 M 60 2 L 122 8" stroke={OL} strokeWidth={4} strokeLinecap="round" />
    {sandal && <Sandal x={-10} y={34} s={0.5} rot={90} />}
  </g>
);

export const Broom: React.FC<{x: number; y: number; rot?: number; s?: number}> = ({x, y, rot = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <line x1={0} y1={-480} x2={0} y2={300} stroke={OL} strokeWidth={26} strokeLinecap="round" />
    <line x1={0} y1={-480} x2={0} y2={300} stroke="#C99A5A" strokeWidth={14} strokeLinecap="round" />
    <path d="M -22 290 L 22 290 L 74 420 L -74 420 Z" fill="#E8C34A" stroke={OL} strokeWidth={8} strokeLinejoin="round" />
    <path d="M -74 420 L 74 420 L 78 470 L -78 470 Z" fill="#B88A2A" stroke={OL} strokeWidth={8} strokeLinejoin="round" />
    {[-52, -26, 0, 26, 52].map((dx) => <line key={dx} x1={dx} y1={430} x2={dx * 1.06} y2={466} stroke={OL} strokeWidth={4} />)}
    <rect x={-26} y={276} width={52} height={20} rx={6} fill="#E63946" stroke={OL} strokeWidth={6} />
  </g>
);

export const Pillow: React.FC<{x: number; y: number; rot?: number; s?: number}> = ({x, y, rot = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -90 -56 Q 0 -78 90 -56 Q 104 0 90 56 Q 0 78 -90 56 Q -104 0 -90 -56 Z" fill="#FFD23F" stroke={OL} strokeWidth={8} strokeLinejoin="round" />
    <path d="M -50 -30 q 25 -26 50 0 t 50 0 M -50 8 q 25 -26 50 0 t 50 0" stroke="#E63946" strokeWidth={8} fill="none" strokeLinecap="round" />
  </g>
);

export const TV: React.FC<{x: number; y: number; s?: number; on?: boolean; f?: number}> = ({x, y, s = 1, on = true, f = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-170} y={-120} width={340} height={240} rx={26} fill="#8A5A3A" stroke={OL} strokeWidth={9} />
    <rect x={-146} y={-98} width={292} height={196} rx={14} fill={on ? '#BDEBFF' : '#1A1A22'} stroke={OL} strokeWidth={6} />
    {on && (
      <g>
        <circle cx={-30 + Math.sin(f * 0.2) * 14} cy={0} r={52} fill="#FFD23F" stroke={OL} strokeWidth={6} />
        <circle cx={-48 + Math.sin(f * 0.2) * 14} cy={-12} r={8} fill={OL} /><circle cx={-12 + Math.sin(f * 0.2) * 14} cy={-12} r={8} fill={OL} />
        <path d={`M -48 14 Q -30 ${34 + Math.sin(f * 0.4) * 6} -12 14`} stroke={OL} strokeWidth={6} fill="none" strokeLinecap="round" />
        <rect x={50} y={-60} width={70} height={110} rx={12} fill="#FF7A5A" stroke={OL} strokeWidth={6} />
      </g>
    )}
    {!on && <path d="M -110 -70 L -60 -40 M 90 60 L 120 80" stroke="#6b7385" strokeWidth={6} />}
    <rect x={-60} y={120} width={120} height={20} fill="#6B4A32" stroke={OL} strokeWidth={6} />
    <path d="M -30 -120 L -70 -170 M 30 -120 L 70 -170" stroke={OL} strokeWidth={8} strokeLinecap="round" />
  </g>
);

export const Spark: React.FC<{x: number; y: number; r: number; o?: number; rot?: number}> = ({x, y, r, o = 1, rot = 0}) => (
  <polygon points={`0,${-r} ${r * 0.28},${-r * 0.28} ${r},0 ${r * 0.28},${r * 0.28} 0,${r} ${-r * 0.28},${r * 0.28} ${-r},0 ${-r * 0.28},${-r * 0.28}`} transform={`translate(${x} ${y}) rotate(${rot})`} fill="#FFD23F" stroke={OL} strokeWidth={4} opacity={o} />
);

export const Smoke: React.FC<{x: number; y: number; u: number}> = ({x, y, u}) => (
  <g opacity={1 - u}>
    {[[-60, 0, 54], [0, -30, 70], [64, 0, 52], [-20, 30, 50], [36, 34, 46]].map(([dx, dy, r], i) => (
      <circle key={i} cx={x + dx * (1 + u * 1.2)} cy={y + dy * (1 + u * 1.2) - u * 40} r={r * (0.6 + u * 0.8)} fill="#F4F0E8" stroke={OL} strokeWidth={5} />
    ))}
  </g>
);
