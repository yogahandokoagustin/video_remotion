import React from 'react';
import {PROP_TOP, type PropKind} from './data';

const O = '#4A2C18';
const FONT = "'Poppins', 'Arial Rounded MT Bold', Arial, sans-serif";
const RED = '#EF4444';
const GREEN = '#34C759';

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const lerp = (t: number, a: number, b: number, x0: number, x1: number) => x0 + (x1 - x0) * clamp((t - a) / (b - a), 0, 1);

const Txt: React.FC<{x: number; y: number; size: number; fill: string; children: React.ReactNode; rot?: number; anchor?: 'middle' | 'start'}> = ({x, y, size, fill, children, rot = 0, anchor = 'middle'}) => (
  <text x={x} y={y} fontSize={size} fontFamily={FONT} fontWeight={700} fill={fill} stroke={O} strokeWidth={size * 0.14} paintOrder="stroke" strokeLinejoin="round" textAnchor={anchor} transform={`rotate(${rot} ${x} ${y})`}>
    {children}
  </text>
);

const Battery: React.FC<{x: number; y: number; w: number; h: number; level: number; color: string; label?: string; labelSize?: number}> = ({x, y, w, h, level, color, label, labelSize = 34}) => (
  <g>
    <rect x={x + w} y={y + h * 0.3} width={w * 0.07} height={h * 0.4} rx={4} fill={O} />
    <rect x={x} y={y} width={w} height={h} rx={h * 0.22} fill="#FFF8EC" stroke={O} strokeWidth={6} />
    <rect x={x + 6} y={y + 6} width={Math.max(5, (w - 12) * level)} height={h - 12} rx={h * 0.16} fill={color} />
    {label && <Txt x={x + w / 2} y={y + h / 2 + labelSize * 0.35} size={labelSize} fill="#fff">{label}</Txt>}
  </g>
);

const Drop: React.FC<{x: number; y: number}> = ({x, y}) => (
  <path d={`M${x} ${y} q -9 14 0 20 q 9 -6 0 -20 z`} fill="#7FD6FF" stroke={O} strokeWidth={3} />
);

const Phone: React.FC<{x: number; y: number; w: number; h: number; screen: string; children?: React.ReactNode}> = ({x, y, w, h, screen, children}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={20} fill="#2B2D42" stroke={O} strokeWidth={6} />
    <rect x={x + 10} y={y + 16} width={w - 20} height={h - 32} rx={9} fill={screen} />
    <rect x={x + w / 2 - 12} y={y + 5} width={24} height={5} rx={3} fill="#555A78" />
    {children}
  </g>
);

const Star: React.FC<{x: number; y: number; r: number; rot: number; fill?: string}> = ({x, y, r, rot, fill = '#FFD23F'}) => (
  <path d={`M0 ${-r} L ${r * 0.3} ${-r * 0.3} L ${r} 0 L ${r * 0.3} ${r * 0.3} L 0 ${r} L ${-r * 0.3} ${r * 0.3} L ${-r} 0 L ${-r * 0.3} ${-r * 0.3} Z`} transform={`translate(${x} ${y}) rotate(${rot})`} fill={fill} stroke={O} strokeWidth={3} strokeLinejoin="round" />
);

const Heart: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <path d="M0 8 C -26 -10 -14 -30 0 -16 C 14 -30 26 -10 0 8 Z" transform={`translate(${x} ${y}) scale(${s})`} fill="#FF5C8A" stroke={O} strokeWidth={3.5 / s} strokeLinejoin="round" />
);

const MomFace: React.FC<{x: number; y: number; laser?: number; t: number}> = ({x, y, laser = 0, t}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle cx={0} cy={-62} r={24} fill="#2A1810" stroke={O} strokeWidth={5} />
    <circle cx={0} cy={0} r={72} fill="#F2C09A" stroke={O} strokeWidth={7} />
    <path d="M-74 -8 Q -76 -66 0 -68 Q 76 -66 74 -8 Q 46 -40 0 -38 Q -46 -40 -74 -8 Z" fill="#2A1810" stroke={O} strokeWidth={6} />
    {laser > 0 ? (
      <>
        <ellipse cx={-28} cy={6} rx={13} ry={9} fill="#fff" stroke={O} strokeWidth={4} />
        <ellipse cx={28} cy={6} rx={13} ry={9} fill="#fff" stroke={O} strokeWidth={4} />
        <circle cx={-28} cy={6} r={7} fill="#E5383B" />
        <circle cx={28} cy={6} r={7} fill="#E5383B" />
      </>
    ) : (
      <>
        <circle cx={-28} cy={4} r={8} fill="#2A1810" />
        <circle cx={28} cy={4} r={8} fill="#2A1810" />
      </>
    )}
    <path d="M-20 32 Q 0 52 20 32" fill="none" stroke={O} strokeWidth={6} strokeLinecap="round" />
    <ellipse cx={-48} cy={26} rx={12} ry={7} fill="#F08A80" opacity={0.7} />
    <ellipse cx={48} cy={26} rx={12} ry={7} fill="#F08A80" opacity={0.7} />
  </g>
);

const Scissors: React.FC<{x: number; y: number; rot: number; alpha?: number; dotted?: boolean; s?: number}> = ({x, y, rot, alpha = 1, dotted = false, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={alpha}>
    {dotted ? (
      <g fill="none" stroke="#3B82F6" strokeWidth={4} strokeDasharray="6 6">
        <path d="M0 0 L 80 -16 M0 0 L 80 16" />
        <circle cx={-24} cy={-18} r={18} />
        <circle cx={-24} cy={18} r={18} />
      </g>
    ) : (
      <g>
        <path d="M0 0 L 84 -16 M0 0 L 84 16" stroke={O} strokeWidth={17} strokeLinecap="round" />
        <path d="M0 0 L 84 -16 M0 0 L 84 16" stroke="#DADFE8" strokeWidth={9} strokeLinecap="round" />
        <circle cx={-24} cy={-18} r={18} fill="none" stroke={O} strokeWidth={13} />
        <circle cx={-24} cy={-18} r={18} fill="none" stroke="#E5383B" strokeWidth={7} />
        <circle cx={-24} cy={18} r={18} fill="none" stroke={O} strokeWidth={13} />
        <circle cx={-24} cy={18} r={18} fill="none" stroke="#E5383B" strokeWidth={7} />
      </g>
    )}
  </g>
);

const Moon: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M10 -30 A 30 30 0 1 0 28 14 A 24 24 0 1 1 10 -30 Z" fill="#FFE7A0" stroke={O} strokeWidth={4} strokeLinejoin="round" />
  </g>
);

const PenBig: React.FC<{x: number; y: number; rot: number; kind: 'gel' | 'old'; s?: number}> = ({x, y, rot, kind, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {kind === 'gel' ? (
      <g>
        <rect x={-70} y={-12} width={130} height={26} rx={13} fill="#9B5DE5" stroke={O} strokeWidth={6} />
        <rect x={-90} y={-8} width={26} height={18} rx={6} fill="#FFD23F" stroke={O} strokeWidth={5} />
        <path d="M58 -10 L 86 1 L 58 12 Z" fill="#E8E8F0" stroke={O} strokeWidth={5} strokeLinejoin="round" />
        <rect x={-56} y={-6} width={100} height={6} rx={3} fill="#fff" opacity={0.65} />
      </g>
    ) : (
      <g>
        <rect x={-70} y={-11} width={128} height={22} rx={5} fill="#3B82F6" stroke={O} strokeWidth={6} />
        <path d="M58 -9 L 80 0 L 58 9 Z" fill="#C9CED8" stroke={O} strokeWidth={4} strokeLinejoin="round" />
        <rect x={-30} y={-12} width={26} height={24} fill="#FFF3C4" stroke={O} strokeWidth={3} />
        <path d="M-70 -6 q -10 6 0 12" fill="none" stroke={O} strokeWidth={4} />
      </g>
    )}
  </g>
);

const Hand: React.FC<{x: number; y: number; rot?: number; s?: number; flip?: number}> = ({x, y, rot = 0, s = 1, flip = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * flip} ${s})`}>
    {[-27, -9, 9, 27].map((fx, i) => <rect key={i} x={fx - 8} y={-76 + (i === 0 || i === 3 ? 12 : 0)} width={16} height={56} rx={8} fill="#F2C09A" stroke={O} strokeWidth={5} />)}
    <rect x={-40} y={-30} width={80} height={64} rx={28} fill="#F2C09A" stroke={O} strokeWidth={6} />
    <rect x={30} y={-22} width={16} height={40} rx={8} fill="#F2C09A" stroke={O} strokeWidth={5} transform="rotate(32 38 0)" />
    <rect x={-40} y={-30} width={80} height={64} rx={28} fill="#F2C09A" />
  </g>
);

const kinds: Record<PropKind, (t: number, lt: number) => React.ReactNode> = {
  rocket: (t) => (
    <g>
      <circle cx={282} cy={70} r={48} fill="#E5683B" stroke={O} strokeWidth={6} />
      <circle cx={266} cy={56} r={9} fill="#C4482A" /><circle cx={296} cy={88} r={12} fill="#C4482A" /><circle cx={300} cy={50} r={6} fill="#C4482A" />
      <g transform={`translate(${96 + 6 * Math.sin(t * 5)} ${112 - 6 * Math.sin(t * 4)}) rotate(38)`}>
        <path d="M0 -58 Q 26 -26 20 24 H -20 Q -26 -26 0 -58 Z" fill="#fff" stroke={O} strokeWidth={6} strokeLinejoin="round" />
        <circle cx={0} cy={-14} r={11} fill="#7FD6FF" stroke={O} strokeWidth={5} />
        <path d="M-20 12 L -38 34 L -20 28 Z M20 12 L 38 34 L 20 28 Z" fill="#EF4444" stroke={O} strokeWidth={5} strokeLinejoin="round" />
        <path d={`M-12 26 Q 0 ${58 + 12 * Math.sin(t * 25)} 12 26 Z`} fill="#FFB020" stroke={O} strokeWidth={4} />
      </g>
      <Star x={150} y={30} r={11} rot={t * 120} /><Star x={206} y={150} r={9} rot={-t * 90} />
    </g>
  ),
  vinyl: (t, lt) => (
    <g>
      <g transform={`translate(170 100) rotate(${(t * 360) % 360})`}>
        <circle r={74} fill="#2B2D42" stroke={O} strokeWidth={7} />
        {[26, 40, 54, 66].map((r) => <circle key={r} r={r} fill="none" stroke="#555A78" strokeWidth={3} />)}
        <circle r={20} fill="#F28BB6" stroke={O} strokeWidth={5} />
        <circle r={4} fill={O} />
      </g>
      <path d="M300 20 L 232 96" stroke={O} strokeWidth={9} strokeLinecap="round" />
      <path d="M300 20 L 232 96" stroke="#C9CED8" strokeWidth={4} strokeLinecap="round" />
      {[0, 1, 2].map((i) => <path key={i} d={`M${240 + i * 8} ${40 + i * 18} l -22 6`} stroke="#FFE14D" strokeWidth={6} strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(t * 30 + i)} />)}
      <Txt x={80} y={36} size={30} fill="#FFD23F" rot={-12}>skrrt!</Txt>
    </g>
  ),
  wavehand: (t) => (
    <g>
      <Hand x={150} y={140} rot={22 * Math.sin(t * 9)} s={1.15} />
      {[0, 1].map((i) => <path key={i} d={`M${60 - i * 18} ${70 - i * 6} q -14 ${22} 0 ${44}`} fill="none" stroke={O} strokeWidth={6} strokeLinecap="round" opacity={0.4 + 0.5 * Math.abs(Math.sin(t * 9 + i))} />)}
      <g transform="translate(290 54)"><rect x={-44} y={-26} width={88} height={46} rx={23} fill="#fff" stroke={O} strokeWidth={5} /><text x={0} y={8} fontSize={26} fontFamily={FONT} fontWeight={700} fill={O} textAnchor="middle">hai!</text></g>
      <Star x={300} y={140} r={12} rot={t * 130} />
    </g>
  ),
  globe: (t) => (
    <g>
      <circle cx={180} cy={96} r={62} fill="#4FA8E8" stroke={O} strokeWidth={7} />
      <path d="M140 70 q 20 -22 40 -4 q 10 18 -8 28 q -22 8 -34 -8 Z M190 112 q 22 -8 34 10 q -4 22 -26 18 q -16 -12 -8 -28 Z" fill="#5DB06F" stroke={O} strokeWidth={4} />
      {[[60, 40, 0], [304, 56, 1], [74, 150, 2], [296, 146, 3]].map(([x, y, i], k) => <Heart key={k} x={x} y={y + 7 * Math.sin(t * 5 + (i as number))} s={1.2} />)}
      <Star x={180} y={14} r={11} rot={t * 140} />
    </g>
  ),
  greet: (t, lt) => {
    const d = 62 - 48 * Math.min(1, lt / 0.35);
    return (
      <g>
        <Hand x={180 - d} y={150} rot={28} s={0.95} />
        <Hand x={180 + d} y={150} rot={-28} s={0.95} flip={-1} />
        {lt > 0.3 && <Star x={180} y={58 + 4 * Math.sin(t * 20)} r={26} rot={t * 200} />}
        {lt > 0.3 && <Txt x={180} y={30} size={30} fill="#FF5C8A">tos!</Txt>}
        <Txt x={310} y={160} size={26} fill="#fff" rot={8}>di belakangmu</Txt>
      </g>
    );
  },
  smooth: (t) => (
    <g>
      <g transform="translate(180 96)">
        <path d="M0 -70 Q 52 -40 40 30 Q 30 78 0 78 Q -30 78 -40 30 Q -52 -40 0 -70 Z" fill="#4E3426" stroke={O} strokeWidth={6} />
        <path d="M-14 -40 Q 10 -10 -8 40" fill="none" stroke="#6B4A38" strokeWidth={6} strokeLinecap="round" />
        <rect x={-30} y={-60} width={60} height={18} rx={9} fill="#D0212A" stroke={O} strokeWidth={5} />
      </g>
      <g transform={`translate(${180 + 8 * Math.sin(t * 6)} ${70 + 30 * Math.sin(t * 4)}) rotate(14)`}><Hand x={0} y={20} s={0.55} /></g>
      <Star x={90} y={44} r={11} rot={t * 140} /><Star x={290} y={64} r={13} rot={-t * 120} /><Star x={270} y={150} r={9} rot={t * 90} />
    </g>
  ),
  cool: (t) => (
    <g>
      <path d="M180 78 q 0 -10 0 0" stroke={O} strokeWidth={4} />
      <rect x={58} y={58} width={108} height={64} rx={26} fill="#1B1B2F" stroke={O} strokeWidth={7} />
      <rect x={194} y={58} width={108} height={64} rx={26} fill="#1B1B2F" stroke={O} strokeWidth={7} />
      <path d="M166 80 Q 180 70 194 80" fill="none" stroke={O} strokeWidth={8} strokeLinecap="round" />
      <path d="M74 72 l 26 0 M210 72 l 26 0" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.7} />
      <Star x={310 + 4 * Math.sin(t * 8)} y={40} r={14} rot={t * 160} /><Star x={44} y={140} r={11} rot={-t * 120} />
      <Txt x={180} y={170} size={34} fill="#FFD23F">keren!</Txt>
    </g>
  ),
  vs: (t) => (
    <g>
      <g transform="translate(82 96)">
        <path d="M0 -62 Q 40 -36 30 24 Q 22 62 0 62 Q -22 62 -30 24 Q -40 -36 0 -62 Z" fill="#4E3426" stroke={O} strokeWidth={6} />
        <rect x={-22} y={-52} width={44} height={14} rx={7} fill="#D0212A" stroke={O} strokeWidth={4} />
        <Star x={30} y={-52} r={10} rot={t * 140} />
      </g>
      <Txt x={180} y={108} size={42} fill="#fff">VS</Txt>
      <g transform="translate(278 98)">
        <circle r={50} fill="#F2C09A" stroke={O} strokeWidth={6} />
        <path d="M-40 -24 Q 0 -66 40 -24" fill="#4E3426" stroke={O} strokeWidth={5} />
        <g transform={`translate(${6 * Math.sin(t * 12)} -48) rotate(${10 * Math.sin(t * 12)})`}><Hand x={0} y={10} s={0.38} /></g>
        {[0, 1].map((i) => <path key={i} d={`M${-44 + i * 12} ${-58 - i * 4} l -8 -10`} stroke={O} strokeWidth={4} strokeLinecap="round" />)}
      </g>
    </g>
  ),
  comment: (t) => {
    const dots = Math.floor(t * 4) % 4;
    return (
      <g>
        <path d="M40 18 H 320 a 22 22 0 0 1 22 22 V 108 a 22 22 0 0 1 -22 22 H 130 L 90 168 L 96 130 H 40 a 22 22 0 0 1 -22 -22 V 40 a 22 22 0 0 1 22 -22 Z" fill="#fff" stroke={O} strokeWidth={7} strokeLinejoin="round" />
        {[0, 1, 2].map((i) => <circle key={i} cx={130 + i * 50} cy={74} r={13} fill={i < dots ? '#34C759' : '#CFCFCF'} stroke={O} strokeWidth={3} />)}
        <Heart x={300} y={54 + 3 * Math.sin(t * 6)} s={1.1} />
      </g>
    );
  },
};

export const Prop: React.FC<{kind: PropKind; t: number; lt: number}> = ({kind, t, lt}) => {
  const bob = 5 * Math.sin(t * 3.2);
  const pop = 1 + 0.18 * Math.exp(-lt * 10) * Math.cos(lt * 34); // pegas tiap ganti prop
  return (
    <div style={{position: 'absolute', left: 0, top: PROP_TOP, width: '100%', height: 200, display: 'flex', justifyContent: 'center', transform: `translateY(${bob}px) scale(${pop})`, transformOrigin: '50% 50%'}}>
      <svg width={336} height={177} viewBox="0 0 360 190" style={{overflow: 'visible'}}>
        {kinds[kind](t, lt)}
      </svg>
    </div>
  );
};
