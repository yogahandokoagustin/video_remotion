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

const kinds: Record<PropKind, (t: number, lt: number) => React.ReactNode> = {
  // 0–3.6s & 36.99–akhir (identik => loop mulus)
  laser: (t) => {
    const g = 0.6 + 0.4 * Math.abs(Math.sin(t * 9));
    return (
      <g>
        <MomFace x={150} y={104} laser={1} t={t} />
        {[0, 1].map((i) => (
          <g key={i} opacity={g}>
            <path d={`M${178 - 56 + i * 56} 110 L ${350} ${60 + i * 80}`} stroke="#E5383B" strokeWidth={9} strokeLinecap="round" />
            <path d={`M${178 - 56 + i * 56} 110 L ${350} ${60 + i * 80}`} stroke="#FFD0D0" strokeWidth={3.5} strokeLinecap="round" />
          </g>
        ))}
        <Star x={338} y={52} r={14} rot={t * 150} />
        <Star x={338} y={150} r={11} rot={-t * 120} />
      </g>
    );
  },
  scissors: (t) => (
    <g>
      <Scissors x={150 + 6 * Math.sin(t * 2)} y={96} rot={-20 + 8 * Math.sin(t * 3)} s={1.1} />
      <path d="M250 130 q 20 20 40 0 t 40 0" fill="none" stroke="#fff" strokeWidth={5} strokeDasharray="4 10" strokeLinecap="round" />
      <Txt x={296} y={78 + 6 * Math.sin(t * 5)} size={60} fill="#fff" rot={12}>?</Txt>
      <Drop x={66} y={40 + 4 * Math.sin(t * 6)} />
    </g>
  ),
  timer: (t) => {
    const shake = 3 * Math.sin(t * 36);
    return (
      <g transform={`translate(${shake} 0)`}>
        <rect x={166} y={4} width={28} height={18} rx={5} fill="#8A93A6" stroke={O} strokeWidth={5} />
        <circle cx={180} cy={102} r={76} fill="#FFFDF5" stroke={O} strokeWidth={8} />
        {[...Array(12)].map((_, i) => (
          <line key={i} x1={180 + 62 * Math.cos((i * Math.PI) / 6)} y1={102 + 62 * Math.sin((i * Math.PI) / 6)} x2={180 + 70 * Math.cos((i * Math.PI) / 6)} y2={102 + 70 * Math.sin((i * Math.PI) / 6)} stroke={O} strokeWidth={4} />
        ))}
        <path d={`M180 102 L ${180 + 50 * Math.sin(t * 14)} ${102 - 50 * Math.cos(t * 14)}`} stroke="#E5383B" strokeWidth={7} strokeLinecap="round" />
        <text x={180} y={134} fontSize={46} fontFamily={FONT} fontWeight={700} fill={O} textAnchor="middle">2</text>
        <Star x={290} y={44} r={14} rot={t * 140} />
      </g>
    );
  },
  search: (t) => {
    const sw = 40 * Math.sin(t * 2.4);
    return (
      <g>
        <g transform={`translate(${180 + sw} ${96 + 8 * Math.sin(t * 4)}) rotate(${sw * 0.3})`}>
          <circle r={50} fill="#BEE6F2" opacity={0.7} stroke={O} strokeWidth={9} />
          <line x1={36} y1={36} x2={80} y2={80} stroke={O} strokeWidth={15} strokeLinecap="round" />
          <line x1={36} y1={36} x2={80} y2={80} stroke="#8B5E3C" strokeWidth={7} strokeLinecap="round" />
          <circle cx={-16} cy={-18} r={9} fill="#fff" opacity={0.8} />
        </g>
        {[0, 1, 2].map((i) => <circle key={i} cx={70 + i * 90} cy={150 - ((t * 20 + i * 8) % 22)} r={7 + i} fill="#D9D9E3" stroke={O} strokeWidth={3} />)}
        <Txt x={300} y={46} size={44} fill="#fff" rot={12}>?</Txt>
        <Txt x={62} y={60} size={34} fill="#fff" rot={-14}>?</Txt>
      </g>
    );
  },
  nihil: (t) => (
    <g>
      <circle cx={180} cy={100} r={72} fill="#FFFDF5" stroke={O} strokeWidth={8} />
      <text x={180} y={126} fontSize={84} fontFamily={FONT} fontWeight={700} fill="#E5383B" textAnchor="middle">0</text>
      <circle cx={180} cy={100} r={72} fill="none" stroke="#E5383B" strokeWidth={6} strokeDasharray="14 10" opacity={0.0} />
      <line x1={132} y1={148} x2={228} y2={52} stroke="#E5383B" strokeWidth={9} strokeLinecap="round" />
      <g transform={`translate(${((t * 50) % 420) - 30} 164) rotate(${t * 300})`}>
        <circle r={14} fill="#B8A58A" stroke={O} strokeWidth={4} />
        <path d="M-9 0 H 9 M0 -9 V 9 M-6 -6 L 6 6" stroke={O} strokeWidth={2.5} />
      </g>
      <Drop x={290} y={36 + 4 * Math.sin(t * 6)} />
    </g>
  ),
  ibu: (t) => {
    const p = 1 + 0.03 * Math.sin(t * 5);
    return (
      <g transform={`translate(180 100) scale(${p}) translate(-180 -100)`}>
        <MomFace x={180} y={104} t={t} />
        <Star x={288} y={44} r={16} rot={t * 120} />
        <Star x={70} y={148} r={12} rot={-t * 100} />
        <Txt x={80} y={50} size={26} fill="#fff" rot={-12}>ting!</Txt>
      </g>
    );
  },
  phrase: (t) => (
    <g transform={`translate(0 ${3 * Math.sin(t * 5)})`}>
      <path d="M50 20 H 310 a 22 22 0 0 1 22 22 V 118 a 22 22 0 0 1 -22 22 H 160 L 120 176 L 128 140 H 50 a 22 22 0 0 1 -22 -22 V 42 a 22 22 0 0 1 22 -22 Z" fill="#fff" stroke={O} strokeWidth={7} strokeLinejoin="round" />
      <text x={180} y={70} fontSize={30} fontFamily={FONT} fontWeight={700} fill={O} textAnchor="middle">kalau ketemu,</text>
      <text x={180} y={112} fontSize={34} fontFamily={FONT} fontWeight={700} fill="#E5383B" textAnchor="middle">mau diapain?</text>
    </g>
  ),
  spot: (t) => {
    const k = Math.min(1, (t - 22.23) / 0.4);
    const sc = k < 1 ? 0.4 + 0.6 * k + 0.2 * Math.sin(k * 3.14) : 1 + 0.04 * Math.sin(t * 8);
    return (
      <g>
        <path d="M130 0 H 230 L 290 190 H 70 Z" fill="#FFE27A" opacity={0.45} />
        <ellipse cx={180} cy={176} rx={96} ry={12} fill="#FFE27A" opacity={0.6} />
        <Scissors x={168} y={100} rot={-14 + 6 * Math.sin(t * 3)} s={1.25 * sc} />
        <Star x={84} y={60} r={16} rot={t * 140} />
        <Star x={286} y={50} r={14} rot={-t * 120} />
        <Star x={296} y={150} r={10} rot={t * 90} />
        <Txt x={64} y={150} size={26} fill="#fff" rot={-10}>ting!</Txt>
      </g>
    );
  },
  magnify: (t) => {
    const sw = 28 * Math.sin(t * 2.2);
    return (
      <g>
        <rect x={60} y={132} width={240} height={26} rx={7} fill="#CF9A62" stroke={O} strokeWidth={6} />
        <rect x={96} y={150} width={14} height={34} fill="#8B5E3C" stroke={O} strokeWidth={4} />
        <rect x={250} y={150} width={14} height={34} fill="#8B5E3C" stroke={O} strokeWidth={4} />
        <g transform={`translate(${180 + sw} 80) rotate(${sw * 0.4})`}>
          <circle r={56} fill="#BEE6F2" opacity={0.65} stroke={O} strokeWidth={9} />
          <line x1={40} y1={40} x2={86} y2={86} stroke={O} strokeWidth={15} strokeLinecap="round" />
          <line x1={40} y1={40} x2={86} y2={86} stroke="#8B5E3C" strokeWidth={7} strokeLinecap="round" />
          <Txt x={0} y={20} size={56} fill="#fff">?</Txt>
        </g>
        <Txt x={316} y={52} size={34} fill="#fff" rot={12}>?</Txt>
      </g>
    );
  },
  invisible: (t) => {
    const solid = Math.sin(t * 9) > 0;
    return (
      <g>
        <rect x={60} y={20} width={240} height={150} rx={14} fill="#3B82F6" opacity={0.18} stroke="#3B82F6" strokeWidth={3} strokeDasharray="8 8" />
        <Scissors x={168} y={96} rot={-12} dotted={!solid} alpha={solid ? 1 : 0.9} s={1.25} />
        <Txt x={296} y={50} size={26} fill="#fff" rot={10}>ssst...</Txt>
        <Star x={74} y={44} r={12} rot={t * 130} />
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
