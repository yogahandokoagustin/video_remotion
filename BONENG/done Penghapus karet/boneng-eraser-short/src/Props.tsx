import React from 'react';
import {OUTLINE} from './constants';
import type {PropKind} from './timeline';

const Eraser: React.FC<{doodle?: number; size?: number}> = ({doodle = 0, size = 105}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{overflow: 'visible'}}>
    <g transform="rotate(-14 50 50)">
      <rect x={8} y={28} width={84} height={44} rx={10} fill="#F6A0B8" stroke={OUTLINE} strokeWidth={4} />
      <rect x={30} y={28} width={40} height={44} fill="#4FA3D9" stroke={OUTLINE} strokeWidth={4} />
      <rect x={30} y={44} width={40} height={8} fill="#FFFFFF" />
      <path d="M14,36 Q14,33 18,33" stroke="#fff" strokeWidth={3} fill="none" opacity={0.7} />
      {doodle > 0 && (
        <g fill="none" stroke="#2B3A8C" strokeWidth={3.2} strokeLinecap="round" pathLength={1}>
          <path d="M12,60 Q18,52 24,60 T36,60 T48,60 T60,60 T72,60 T86,60" strokeDasharray={1} strokeDashoffset={1 - Math.min(1, doodle * 1.6)} pathLength={1} />
          <path d="M60,37 q4,-7 8,0 q4,-7 8,0 q-8,10 -8,10 q0,0 -8,-10z" strokeDasharray={1} strokeDashoffset={1 - Math.max(0, Math.min(1, doodle * 1.6 - 0.6))} pathLength={1} stroke="#D8332F" />
        </g>
      )}
    </g>
  </svg>
);

const Sparkle: React.FC<{x: number; y: number; r: number; o: number}> = ({x, y, r, o}) => (
  <path d={`M${x},${y - r} L${x + r * 0.28},${y - r * 0.28} L${x + r},${y} L${x + r * 0.28},${y + r * 0.28} L${x},${y + r} L${x - r * 0.28},${y + r * 0.28} L${x - r},${y} L${x - r * 0.28},${y - r * 0.28}Z`} fill="#FFE066" stroke="#F2A900" strokeWidth={1.5} opacity={o} />
);

const QMark: React.FC<{s?: number; color?: string}> = ({s = 96, color = '#FFD33F'}) => (
  <div style={{fontFamily: "'Baloo 2','Fredoka','Arial Rounded MT Bold','Trebuchet MS',sans-serif", fontWeight: 900, fontSize: s, lineHeight: 1, color, WebkitTextStroke: `6px ${OUTLINE}`, paintOrder: 'stroke fill', textShadow: '0 5px 0 rgba(74,44,24,.35)'}}>?</div>
);

const Portal: React.FC<{local: number}> = ({local}) => {
  const open = Math.min(1, local / 0.35);
  const close = local > 2.0 ? Math.max(0, 1 - (local - 2.0) / 0.35) : 1;
  const sc = open * close;
  const rot = local * 360;
  // penghapus kecil tersedot ke pusat portal
  const p = Math.max(0, Math.min(1, (local - 0.5) / 1.1));
  const ex = 50 + (1 - p) * -55;
  const ey = 50 + (1 - p) * 40;
  return (
    <svg width={110} height={110} viewBox="0 0 100 100" style={{overflow: 'visible', transform: `scale(${sc})`}}>
      <defs>
        <radialGradient id="pg"><stop offset="0" stopColor="#1B0B3A" /><stop offset="0.6" stopColor="#6A35C9" /><stop offset="1" stopColor="#59D0FF" /></radialGradient>
      </defs>
      <ellipse cx={50} cy={50} rx={46} ry={46} fill="url(#pg)" stroke={OUTLINE} strokeWidth={4} />
      <g transform={`rotate(${rot} 50 50)`} fill="none" stroke="#E7D6FF" strokeWidth={3.5} strokeLinecap="round">
        <path d="M50,50 m0,-6 a6,6 0 0 1 6,6 a14,14 0 0 1 -14,14 a24,24 0 0 1 -24,-24 a34,34 0 0 1 34,-34" />
        <path d="M50,50 m0,6 a6,6 0 0 1 -6,-6 a14,14 0 0 1 14,-14 a24,24 0 0 1 24,24 a34,34 0 0 1 -34,34" opacity={0.8} />
      </g>
      <g transform={`translate(${ex},${ey}) scale(${0.45 * (1 - p * 0.9)}) rotate(${p * 720})`} opacity={1 - p * 0.3}>
        <g transform="translate(-50,-50)"><rect x={8} y={28} width={84} height={44} rx={10} fill="#F6A0B8" stroke={OUTLINE} strokeWidth={6} /><rect x={30} y={28} width={40} height={44} fill="#4FA3D9" stroke={OUTLINE} strokeWidth={6} /></g>
      </g>
      <Sparkle x={-6} y={8} r={9} o={0.9} />
      <Sparkle x={104} y={92} r={8} o={0.9} />
    </svg>
  );
};

const Magnifier: React.FC<{local: number}> = ({local}) => {
  const swing = Math.sin(local * 5.2) * 16;
  const slump = local > 5.1 ? Math.min(1, (local - 5.1) / 0.3) * 50 : 0; // "tetap nihil": kaca pembesar terkulai
  return (
    <svg width={110} height={110} viewBox="0 0 100 100" style={{overflow: 'visible', transform: `rotate(${swing + slump}deg)`, transformOrigin: '75% 90%'}}>
      <line x1={64} y1={64} x2={90} y2={92} stroke={OUTLINE} strokeWidth={16} strokeLinecap="round" />
      <line x1={64} y1={64} x2={90} y2={92} stroke="#8A592F" strokeWidth={9} strokeLinecap="round" />
      <circle cx={42} cy={42} r={32} fill="#BFE6FF" fillOpacity={0.55} stroke={OUTLINE} strokeWidth={6} />
      <path d="M24,34 Q30,22 44,20" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" />
    </svg>
  );
};

export const FloatingProp: React.FC<{kind: PropKind; local: number; doodle: number}> = ({kind, local, doodle}) => {
  const pop = Math.min(1, local / 0.28);
  const popScale = 0.4 + 0.6 * (1 - Math.pow(1 - pop, 3)) + Math.sin(pop * Math.PI) * 0.12;
  const bob = Math.sin(local * 3.2) * 6;
  const rot = Math.sin(local * 2.4) * 4;
  let inner: React.ReactNode = null;
  let extraStyle: React.CSSProperties = {};
  switch (kind) {
    case 'eraserQ':
      inner = (
        <>
          <Eraser />
          <div style={{position: 'absolute', left: 60, top: -52, transform: `rotate(${rot * 2}deg)`}}><QMark s={70} /></div>
        </>
      );
      break;
    case 'eraserFall': {
      const g = 900; // px/s^2
      const tHit = Math.sqrt((2 * 295) / g);
      let y = 0.5 * g * local * local;
      if (local > tHit) {
        const b = local - tHit;
        y = 295 - Math.abs(Math.sin(b * 11)) * 40 * Math.exp(-b * 5);
      }
      inner = <div style={{transform: `translateY(${Math.min(295, y)}px) rotate(${local * 200}deg)`}}><Eraser /></div>;
      break;
    }
    case 'poof': {
      const o = Math.max(0, 1 - local / 0.5);
      inner = (
        <svg width={110} height={110} viewBox="0 0 100 100" style={{overflow: 'visible', transform: `translateY(295px)`}}>
          <circle cx={50} cy={60} r={20 + local * 60} fill="#fff" opacity={o * 0.8} />
          <Sparkle x={20} y={30} r={10} o={o} />
          <Sparkle x={80} y={34} r={12} o={o} />
          <Sparkle x={50} y={6} r={9} o={o} />
        </svg>
      );
      break;
    }
    case 'question':
      inner = <QMark s={110} />;
      break;
    case 'portal':
      inner = <Portal local={local} />;
      break;
    case 'magnifier':
      inner = <Magnifier local={local} />;
      break;
    case 'eraserDoodle':
      inner = (
        <>
          <Eraser doodle={doodle} />
          <Sparkle x={-6} y={6} r={12} o={Math.max(0, 1 - local / 1.4)} />
          <Sparkle x={112} y={16} r={10} o={Math.max(0, 1 - local / 1.2)} />
        </>
      );
      break;
    default:
      return null;
  }
  const noBob = kind === 'eraserFall' || kind === 'poof';
  return (
    <div style={{position: 'absolute', width: 105, height: 105, ...extraStyle, transform: noBob ? 'none' : `translateY(${bob}px) rotate(${rot}deg) scale(${popScale})`}}>
      {inner}
    </div>
  );
};
