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

const Bolt: React.FC<{x: number; y: number; s: number; rot?: number}> = ({x, y, s, rot = 0}) => (
  <path d="M0 -26 L -14 4 L -2 4 L -8 28 L 16 -8 L 3 -8 L 10 -26 Z" transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} fill="#FFE14D" stroke={O} strokeWidth={4 / s} strokeLinejoin="round" />
);
const Ant: React.FC<{x: number; y: number; rot: number; s?: number}> = ({x, y, rot, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <circle cx={-9} cy={0} r={5} fill="#2A1810" /><circle cx={0} cy={0} r={4.5} fill="#2A1810" /><circle cx={9} cy={0} r={5.5} fill="#2A1810" />
    <path d="M-4 -3 l -4 -7 M0 -3 l 0 -8 M4 -3 l 5 -7 M-4 3 l -4 7 M0 3 l 0 8 M4 3 l 5 7" stroke="#2A1810" strokeWidth={2} strokeLinecap="round" />
  </g>
);
/** kaki kartun (betis + sepatu) */
const Leg: React.FC<{x: number; y: number; rot?: number; s?: number}> = ({x, y, rot = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-17} y={-70} width={34} height={90} rx={15} fill="#E0AC84" stroke={O} strokeWidth={6} />
    <rect x={-18} y={4} width={36} height={22} rx={8} fill="#fff" stroke={O} strokeWidth={5} />
    <path d="M-22 26 H 30 Q 38 26 38 38 H -22 Z" fill="#4A8BD6" stroke={O} strokeWidth={5} strokeLinejoin="round" />
  </g>
);
const Brain: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-34 4 Q -42 -22 -18 -28 Q -6 -44 12 -30 Q 38 -32 36 -6 Q 44 16 20 22 Q 6 36 -14 24 Q -36 24 -34 4 Z" fill="#FF9EB5" stroke={O} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-12 -6 q 10 -10 20 0 M-8 10 q 10 8 20 -2" fill="none" stroke={O} strokeWidth={3.5} strokeLinecap="round" />
  </g>
);

const kinds: Record<PropKind, (t: number, lt: number) => React.ReactNode> = {
  legs: (t) => {
    const j = 3 * Math.sin(t * 24);
    return (
      <g>
        <Leg x={180 + j} y={96} s={1.15} />
        {[[110, 40, -20], [250, 56, 14], [120, 150, 24], [248, 140, -16]].map(([x, y, r], i) => <Bolt key={i} x={x} y={y} s={0.9 + 0.2 * Math.sin(t * 20 + i)} rot={r} />)}
        {[[70, 100], [300, 110], [90, 176], [278, 176]].map(([x, y], i) => <Ant key={i} x={x + 8 * Math.sin(t * 4 + i)} y={y} rot={40 * Math.sin(t * 3 + i)} s={1.1} />)}
      </g>
    );
  },
  cards: (t) => (
    <g>
      {[[-24, 110, '#F28BB6'], [0, 96, '#FFC93C'], [22, 110, '#4A8B9C']].map(([r, y, c], i) => (
        <g key={i} transform={`translate(${130 + i * 50} ${y + 4 * Math.sin(t * 3 + i)}) rotate(${r})`}>
          <rect x={-34} y={-52} width={68} height={92} rx={10} fill="#FFFDF5" stroke={O} strokeWidth={6} />
          <circle cx={0} cy={-6} r={18} fill={c as string} stroke={O} strokeWidth={4} />
        </g>
      ))}
      <Txt x={286} y={64} size={72} fill="#FFD23F" rot={12}>?</Txt>
      <Star x={300} y={140} r={13} rot={t * 130} />
    </g>
  ),
  plug: (t) => (
    <g>
      <path d="M30 150 Q 90 40 150 120 T 250 70" fill="none" stroke={O} strokeWidth={14} strokeLinecap="round" />
      <path d="M30 150 Q 90 40 150 120 T 250 70" fill="none" stroke="#E5383B" strokeWidth={7} strokeLinecap="round" />
      <rect x={246} y={52} width={54} height={36} rx={8} fill="#2B2D42" stroke={O} strokeWidth={5} transform={`rotate(-16 270 70)`} />
      {[0, 1, 2, 3].map((i) => <Bolt key={i} x={296 + 18 * Math.sin(t * 22 + i * 2)} y={50 + i * 26} s={0.7 + 0.25 * Math.abs(Math.sin(t * 18 + i))} rot={i * 25} />)}
      <Txt x={110} y={176} size={34} fill="#FFE14D">bzzzt!</Txt>
    </g>
  ),
  ants: (t) => (
    <g>
      {[[90, 90], [180, 70], [270, 100], [140, 150], [240, 150]].map(([x, y], i) => <Ant key={i} x={x} y={y + 4 * Math.sin(t * 4 + i)} rot={30 * Math.sin(t * 2 + i)} s={1.5} />)}
      <circle cx={180} cy={100} r={78} fill="none" stroke={RED} strokeWidth={14} />
      <path d="M126 46 L 234 154" stroke={RED} strokeWidth={14} strokeLinecap="round" />
    </g>
  ),
  nerve: (t) => {
    const squeeze = 6 + 2 * Math.sin(t * 6);
    return (
      <g>
        {/* lutut: dua tulang menjepit pipa saraf kuning */}
        <rect x={150} y={8} width={60} height={70 - squeeze} rx={20} fill="#FFFDF5" stroke={O} strokeWidth={6} />
        <rect x={150} y={112 + squeeze} width={60} height={70 - squeeze} rx={20} fill="#FFFDF5" stroke={O} strokeWidth={6} />
        <path d="M20 95 H 140 L 150 95 H 210 H 220 H 340" fill="none" stroke={O} strokeWidth={26} strokeLinecap="round" />
        <path d="M20 95 H 340" fill="none" stroke="#FFD23F" strokeWidth={14} strokeLinecap="round" />
        <path d="M20 128 H 340" fill="none" stroke="#E5383B" strokeWidth={8} strokeLinecap="round" opacity={0.0} />
        {/* sinyal tertahan */}
        {[0, 1, 2].map((i) => <circle key={i} cx={40 + ((t * 40 + i * 30) % 100)} cy={95} r={7} fill="#7FD6FF" stroke={O} strokeWidth={3} />)}
        <Txt x={182} y={188} size={28} fill="#fff">terjepit!</Txt>
      </g>
    );
  },
  free: (t) => (
    <g>
      <path d="M20 150 H 200 Q 250 150 250 110 V 60" fill="none" stroke={O} strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M20 150 H 200 Q 250 150 250 110 V 60" fill="none" stroke="#FFD23F" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const p = ((t * 0.9 + i / 6) % 1) * 300;
        const x = p < 180 ? 20 + p : p < 230 ? 200 + (p - 180) : 250;
        const y = p < 230 ? 150 - (p > 200 ? (p - 200) * 0.2 : 0) : 150 - (p - 230) * 1.2;
        return <circle key={i} cx={Math.min(x, 250)} cy={Math.max(40, y)} r={8} fill={['#FF5C8A', '#7FD6FF', '#9B5DE5', '#34C759'][i % 4]} stroke={O} strokeWidth={3} />;
      })}
      <Brain x={288} y={44} s={1.0} />
    </g>
  ),
  halo: (t) => (
    <g>
      <Brain x={180} y={150} s={1.25} />
      {[[70, 50, 'halo!', -8], [180, 24, 'halo!', 4], [290, 56, 'halo!', 10], [110, 100, 'halo!', 6], [250, 104, 'halo!', -6]].map(([x, y, s, r], i) => {
        const pulse = 1 + 0.18 * Math.max(0, Math.sin(t * 9 + i * 1.5));
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${pulse})`}>
            <rect x={-38} y={-18} width={76} height={34} rx={17} fill="#fff" stroke={O} strokeWidth={4} />
            <text x={0} y={7} fontSize={20} fontFamily={FONT} fontWeight={700} fill={O} textAnchor="middle">{s as string}</text>
          </g>
        );
      })}
      <Bolt x={56} y={150} s={0.9} rot={-10} /><Bolt x={316} y={146} s={0.9} rot={12} />
    </g>
  ),
  freeze: (t) => {
    const n = Math.max(1, Math.ceil(10 - ((t - 29.36) / (32.07 - 29.36)) * 10));
    return (
      <g>
        <circle cx={180} cy={96} r={72} fill="#fff" stroke={O} strokeWidth={8} />
        <path d={`M180 96 L 180 ${96 - 44}`} stroke={O} strokeWidth={6} strokeLinecap="round" />
        <text x={180} y={118} fontSize={62} fontFamily={FONT} fontWeight={700} fill="#4A8BD6" stroke={O} strokeWidth={5} paintOrder="stroke" textAnchor="middle">{n}</text>
        <Star x={74} y={40} r={12} rot={t * 90} fill="#BFE9FF" /><Star x={300} y={150} r={13} rot={-t * 90} fill="#BFE9FF" />
        <Txt x={296} y={52} size={30} fill="#7FD6FF" rot={10}>brrr</Txt>
      </g>
    );
  },
  vs: (t) => (
    <g>
      <g transform={`translate(78 98) rotate(${5 * Math.sin(t * 22)})`}>
        <Leg x={0} y={0} s={0.85} />
        <Bolt x={-42} y={-30} s={0.6} rot={-14} /><Bolt x={44} y={-20} s={0.6} rot={16} />
      </g>
      <Txt x={180} y={112} size={46} fill="#fff">VS</Txt>
      <g transform="translate(282 100)">
        <path d="M-46 36 H 46 V 6 H -46 Z" fill="#E3B57A" stroke={O} strokeWidth={6} strokeLinejoin="round" />
        <rect x={-34} y={36} width={14} height={40} fill="#C4895A" stroke={O} strokeWidth={5} />
        <Star x={52} y={-10} r={18} rot={t * 160} /><Star x={-50} y={-14} r={12} rot={-t * 130} />
        <Txt x={0} y={-6} size={22} fill="#FF5C8A">aduh!</Txt>
      </g>
    </g>
  ),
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
