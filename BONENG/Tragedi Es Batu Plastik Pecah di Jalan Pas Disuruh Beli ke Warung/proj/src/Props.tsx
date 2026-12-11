import React from 'react';
import {OL, PROP_TOP, clamp01, ease, easeOutCubic} from './utils';

// ------------------------------------------------------------------ balok es batu (pusat 0,0)
export const IceBlock: React.FC<{x: number; y: number; rot?: number; scale?: number}> = ({x, y, rot = 0, scale = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${scale})`} strokeLinejoin="round">
    <rect x={-75} y={-65} width={150} height={130} rx={22} fill="#CFEFFB" stroke={OL} strokeWidth={8} />
    <rect x={-60} y={-52} width={120} height={104} rx={14} fill="#E9F9FF" />
    <path d="M-48 -34 L-14 -34 M-48 -18 L-30 -18" stroke="#FFFFFF" strokeWidth={9} strokeLinecap="round" />
    <path d="M18 14 L40 -6 L34 30 Z" fill="#B7E2F5" />
    <path d="M-20 30 l16 -14 l10 12" stroke="#8CCBE6" strokeWidth={5} fill="none" strokeLinecap="round" />
  </g>
);

// ------------------------------------------------------------------ plastik es batu (prop mengambang top:255)
export const IceBag: React.FC<{
  frame: number; stretch: number; ripped: boolean; ripFrame: number; drips: boolean; tension: number;
}> = ({frame, stretch, ripped, ripFrame, drips, tension}) => {
  const st = clamp01(stretch);
  const y0 = 80;
  const h = 250 + 110 * st;
  const w = 112 - 34 * st;
  const cx = 210;
  const wob = 1 + 0.02 * tension * Math.sin(frame * 1.3) * (0.4 + st);
  const swing = (2.5 + 3 * tension) * Math.sin(frame * (0.12 + 0.1 * tension));
  const bodyPath = `M ${cx - 14} ${y0} C ${cx - w - 10} ${y0 + h * 0.25}, ${cx - w} ${y0 + h * 0.86}, ${cx} ${y0 + h} C ${cx + w} ${y0 + h * 0.86}, ${cx + w + 10} ${y0 + h * 0.25}, ${cx + 14} ${y0} Z`;
  const rf = frame - ripFrame;
  return (
    <svg width={420} height={520} viewBox="0 0 420 520" style={{position: 'absolute', left: 330, top: PROP_TOP, overflow: 'visible'}}>
      <g transform={`rotate(${swing} ${cx} 30)`}>
        {/* gagang plastik */}
        <ellipse cx={168} cy={46} rx={36} ry={48} transform="rotate(-18 168 46)" fill="none" stroke={OL} strokeWidth={8} />
        <ellipse cx={252} cy={46} rx={36} ry={48} transform="rotate(18 252 46)" fill="none" stroke={OL} strokeWidth={8} />
        <ellipse cx={168} cy={46} rx={36} ry={48} transform="rotate(-18 168 46)" fill="none" stroke="#E6F4FA" strokeWidth={3} opacity={0.8} />
        <ellipse cx={252} cy={46} rx={36} ry={48} transform="rotate(18 252 46)" fill="none" stroke="#E6F4FA" strokeWidth={3} opacity={0.8} />
        {!ripped ? (
          <g transform={`translate(${cx} ${y0}) scale(${wob} 1) translate(${-cx} ${-y0})`}>
            <path d={bodyPath} fill="rgba(214,238,250,0.6)" stroke={OL} strokeWidth={8} strokeLinejoin="round" />
            <g transform={`translate(0 ${-4})`}>
              <IceBlock x={cx} y={y0 + h - 78} scale={0.78 - 0.1 * st} />
            </g>
            <path d={`M ${cx - w + 22} ${y0 + h * 0.28} Q ${cx - w + 14} ${y0 + h * 0.5} ${cx - w + 34} ${y0 + h * 0.7}`} stroke="#FFFFFF" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.75} />
            {st > 0.45 && (
              <path d={`M ${cx - 26} ${y0 + 30} l -22 14 M ${cx + 26} ${y0 + 30} l 22 14 M ${cx - 20} ${y0 + 56} l -26 6 M ${cx + 20} ${y0 + 56} l 26 6`} stroke={OL} strokeWidth={5} strokeLinecap="round" />
            )}
          </g>
        ) : (
          <g>
            {/* sisa gagang & robekan plastik */}
            <path d={`M ${cx - 14} ${y0} L ${cx - 70} ${y0 + 72} L ${cx - 46} ${y0 + 92} L ${cx - 62} ${y0 + 124} L ${cx - 30} ${y0 + 112} L ${cx - 8} ${y0 + 150} L ${cx} ${y0 + 40} Z`} fill="rgba(214,238,250,0.65)" stroke={OL} strokeWidth={7} strokeLinejoin="round" transform={`rotate(${3 * Math.sin(frame * 0.2)} ${cx - 14} ${y0})`} />
            <path d={`M ${cx + 14} ${y0} L ${cx + 60} ${y0 + 64} L ${cx + 40} ${y0 + 84} L ${cx + 56} ${y0 + 110} L ${cx + 22} ${y0 + 100} L ${cx + 6} ${y0 + 36} Z`} fill="rgba(214,238,250,0.65)" stroke={OL} strokeWidth={7} strokeLinejoin="round" transform={`rotate(${-3 * Math.sin(frame * 0.23)} ${cx + 14} ${y0})`} />
            {rf >= 0 && rf < 10 && (
              <g opacity={1 - rf / 10} stroke={OL} strokeWidth={7} strokeLinecap="round">
                <path d={`M ${cx - 90} ${y0 + 190} l -40 20 M ${cx + 90} ${y0 + 190} l 40 20 M ${cx} ${y0 + 250} v 46`} />
              </g>
            )}
          </g>
        )}
        <circle cx={cx} cy={y0 + 2} r={17} fill="#E6F4FA" stroke={OL} strokeWidth={7} />
        {drips && !ripped &&
          [0, 1].map((i) => {
            const period = 56 - 14 * tension;
            const p = ((frame + i * (period / 2)) % period) / period;
            return (
              <path key={i} transform={`translate(${cx + (i ? 14 : -10)} ${y0 + h + 10 + p * 190}) scale(${0.9 + 0.2 * (1 - p)})`} d="M0 -16 C 10 -2 12 8 0 12 C -12 8 -10 -2 0 -16Z" fill="#7CCBF0" stroke={OL} strokeWidth={4} opacity={1 - p * 0.55} />
            );
          })}
      </g>
    </svg>
  );
};

// ------------------------------------------------------------------ tetes keringat dingin
export const Sweat: React.FC<{frame: number; x: number; y: number; mirror?: boolean; phase?: number}> = ({frame, x, y, mirror, phase = 0}) => {
  const p = ((frame + phase) % 36) / 36;
  return (
    <g transform={`translate(${x},${y + p * 46}) scale(${mirror ? -1 : 1},1)`} opacity={1 - p * 0.8}>
      <path d="M0 -26 C 16 -4 18 10 0 18 C -18 10 -16 -4 0 -26Z" fill="#8FD6F5" stroke={OL} strokeWidth={5} />
      <path d="M-5 -2 q 0 8 6 10" stroke="#FFFFFF" strokeWidth={4} fill="none" strokeLinecap="round" />
    </g>
  );
};

// ------------------------------------------------------------------ ayam kampung (lewat di C3)
export const Chicken: React.FC<{frame: number; x: number; y: number}> = ({frame, x, y}) => {
  const bob = 5 * Math.abs(Math.sin(frame * 0.6));
  const leg = 14 * Math.sin(frame * 0.6);
  return (
    <g transform={`translate(${x},${y - bob}) scale(-1.15,1.15)`} strokeLinejoin="round" strokeLinecap="round">
      <path d={`M-14 52 L${-14 + leg} 88 M14 52 L${14 - leg} 88`} stroke={OL} strokeWidth={8} fill="none" />
      <path d={`M${-14 + leg} 88 l -14 0 M${14 - leg} 88 l -14 0`} stroke="#E8A33A" strokeWidth={6} fill="none" />
      <path d="M-58 0 C -86 -20 -92 -52 -70 -66 C -66 -34 -50 -22 -36 -12 Z" fill="#B84A39" stroke={OL} strokeWidth={6} />
      <ellipse cx={0} cy={20} rx={58} ry={46} fill="#FFFFFF" stroke={OL} strokeWidth={7} />
      <path d="M-12 14 q 22 -6 34 12 q -18 22 -40 4 z" fill="#F1E6D2" stroke={OL} strokeWidth={5} />
      <circle cx={46} cy={-26} r={26} fill="#FFFFFF" stroke={OL} strokeWidth={7} />
      <path d="M34 -50 q 6 -20 18 -8 q 8 -16 18 0 q -6 12 -10 14 z" fill="#D0212A" stroke={OL} strokeWidth={5} />
      <path d="M68 -28 l 26 8 l -26 10 z" fill="#F4A93A" stroke={OL} strokeWidth={5} />
      <circle cx={54} cy={-32} r={5} fill={OL} />
      <path d="M52 -6 q 6 16 -6 20" fill="#D0212A" stroke={OL} strokeWidth={4} />
    </g>
  );
};

// ------------------------------------------------------------------ "BRET!" burst
export const BretBurst: React.FC<{frame: number; ripFrame: number; x: number; y: number}> = ({frame, ripFrame, x, y}) => {
  const f = frame - ripFrame;
  if (f < 0 || f > 52) return null;
  const pop = f < 6 ? ease(f / 6) * 1.25 : 1.25 - 0.25 * ease((f - 6) / 6);
  const fade = f > 42 ? 1 - (f - 42) / 10 : 1;
  const spikes = 14;
  const pts = Array.from({length: spikes * 2}).map((_, i) => {
    const a = (Math.PI * i) / spikes;
    const r = i % 2 ? 150 : 215;
    return `${Math.cos(a) * r},${Math.sin(a) * r * 0.72}`;
  }).join(' ');
  return (
    <g transform={`translate(${x},${y}) rotate(${-8 + 2 * Math.sin(f)}) scale(${pop})`} opacity={fade}>
      <polygon points={pts} fill="#FFD84A" stroke={OL} strokeWidth={10} strokeLinejoin="round" />
      <text x={0} y={30} textAnchor="middle" fontSize={128} fontWeight={900} fill="#D0212A" stroke={OL} strokeWidth={12} paintOrder="stroke" fontFamily="'Baloo 2','Segoe UI Black','Arial Black',sans-serif">
        BRET!
      </text>
    </g>
  );
};

// ------------------------------------------------------------------ jejak air di lantai saat es meluncur
export const WetTrail: React.FC<{x0: number; x1: number; y: number}> = ({x0, x1, y}) => {
  if (x1 - x0 < 8) return null;
  return (
    <g opacity={0.55}>
      <path d={`M ${x0} ${y + 40} L ${x1} ${y + 28} L ${x1} ${y + 52} L ${x0} ${y + 62} Z`} fill="#BFE6F6" />
      <path d={`M ${x0} ${y + 44} L ${x1 - 20} ${y + 36}`} stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" />
    </g>
  );
};
export {easeOutCubic};
