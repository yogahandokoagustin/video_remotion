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

const kinds: Record<PropKind, (t: number, lt: number) => React.ReactNode> = {
  // 0–5.8s & 35.9–akhir (identik => loop mulus)
  pens: (t) => (
    <g>
      <PenBig x={96} y={84 + 3 * Math.sin(t * 3)} rot={-10} kind="old" s={0.9} />
      <Txt x={96} y={148} size={24} fill="#fff">setahun</Txt>
      <Txt x={96} y={44} size={22} fill="#FFD23F">Rp1.000</Txt>
      <g transform={`translate(${272 + 4 * Math.sin(t * 5)} 84)`}>
        {[...Array(8)].map((_, i) => <line key={i} x1={Math.cos((i * Math.PI) / 4 + t * 2) * 56} y1={Math.sin((i * Math.PI) / 4 + t * 2) * 56} x2={Math.cos((i * Math.PI) / 4 + t * 2) * 72} y2={Math.sin((i * Math.PI) / 4 + t * 2) * 72} stroke="#FFD23F" strokeWidth={5} strokeLinecap="round" opacity={0.8} />)}
        <PenBig x={0} y={0} rot={-10} kind="gel" s={0.8} />
      </g>
      <Txt x={272} y={148} size={24} fill="#fff">1 hari?</Txt>
      <Txt x={180} y={100} size={30} fill="#fff">vs</Txt>
      <Star x={338} y={30} r={12} rot={t * 120} />
    </g>
  ),
  gel: (t) => {
    const prog = (t * 0.7) % 1;
    return (
      <g>
        <PenBig x={150 + prog * 120} y={70 + 14 * Math.sin(prog * 12)} rot={-20} kind="gel" s={0.8} />
        <path d={`M40 130 q 20 -26 40 0 t 40 0 t 40 0 t 40 0 t 40 0`} fill="none" stroke="#9B5DE5" strokeWidth={8} strokeLinecap="round" strokeDasharray={`${prog * 300} 400`} />
        {[0, 1, 2].map((i) => <Star key={i} x={60 + i * 100} y={40 + 20 * Math.sin(t * 4 + i)} r={10 + i * 2} rot={t * 140 + i * 40} />)}
        <Txt x={296} y={150} size={26} fill="#fff" rot={-6}>halus~</Txt>
      </g>
    );
  },
  borrow: (t) => {
    const k = 0.5 + 0.5 * Math.sin(t * 3);
    return (
      <g>
        <PenBig x={150 + 60 * k} y={90} rot={-14} kind="gel" s={0.85} />
        <path d={`M60 150 Q 180 ${170 - 40 * k} 300 70`} fill="none" stroke="#fff" strokeWidth={6} strokeDasharray="8 10" strokeLinecap="round" />
        <path d="M290 54 L 306 72 L 282 82 Z" fill="#fff" stroke="#fff" strokeWidth={4} strokeLinejoin="round" />
        <Txt x={86} y={50} size={28} fill="#fff" rot={-10}>pinjam ya</Txt>
        <Drop x={324} y={110 + 4 * Math.sin(t * 6)} />
      </g>
    );
  },
  bell: (t) => {
    const sh = 10 * Math.sin(t * 46);
    return (
      <g transform={`translate(${sh} 0)`}>
        <path d="M130 130 Q 130 24 180 24 Q 230 24 230 130 Z" fill="#FFC93C" stroke={O} strokeWidth={8} strokeLinejoin="round" />
        <rect x={116} y={126} width={128} height={18} rx={9} fill="#E8B923" stroke={O} strokeWidth={6} />
        <circle cx={180} cy={158} r={13} fill="#8B5E3C" stroke={O} strokeWidth={5} />
        <path d="M96 60 q -22 28 0 56 M70 40 q -34 48 0 96 M264 60 q 22 28 0 56 M290 40 q 34 48 0 96" fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" />
        <Txt x={180} y={14} size={26} fill="#fff">teeeng!</Txt>
      </g>
    );
  },
  vanish: (t) => {
    const lt = Math.max(0, t < 8 ? t - 5.82 : t - 18.13);
    const k = Math.min(1, lt / 0.7);
    return (
      <g>
        <g opacity={1 - k}><PenBig x={180} y={96} rot={-12} kind="gel" /></g>
        <g opacity={k} fill="none" stroke="#3B82F6" strokeWidth={4} strokeDasharray="7 7"><rect x={110} y={84} width={140} height={26} rx={13} transform="rotate(-12 180 96)" /></g>
        {[[-60, -20, 22], [-20, -44, 28], [30, -30, 24], [64, 0, 20]].map(([x, y, r], i) => (
          <circle key={i} cx={180 + x * (0.4 + k)} cy={110 + y * (0.4 + k)} r={r * (0.6 + k * 0.6)} fill="#fff" stroke={O} strokeWidth={5} opacity={0.2 + 0.8 * Math.min(1, k * 2)} />
        ))}
        <Txt x={300} y={52 + 5 * Math.sin(t * 6)} size={54} fill="#fff" rot={12}>?</Txt>
        <Txt x={180} y={170} size={26} fill="#FFD23F">{t < 8 ? '1 hari' : 'poof!'}</Txt>
      </g>
    );
  },
  oldpen: (t) => (
    <g>
      {[...Array(12)].map((_, i) => <line key={i} x1={180 + 78 * Math.cos((i * Math.PI) / 6)} y1={98 + 78 * Math.sin((i * Math.PI) / 6)} x2={180 + 96 * Math.cos((i * Math.PI) / 6)} y2={98 + 96 * Math.sin((i * Math.PI) / 6)} stroke="#FFD23F" strokeWidth={6} strokeLinecap="round" opacity={0.7} />)}
      <PenBig x={180} y={98 + 3 * Math.sin(t * 3)} rot={-8} kind="old" s={1.05} />
      <g transform={`translate(296 ${50 + 4 * Math.sin(t * 3)})`}>
        <circle r={26} fill="#FFD23F" stroke={O} strokeWidth={5} />
        <path d="M0 -14 L 4 -4 L 15 -3 L 7 4 L 9 15 L 0 9 L -9 15 L -7 4 L -15 -3 L -4 -4 Z" fill="#fff" stroke={O} strokeWidth={3} strokeLinejoin="round" />
      </g>
      <Txt x={80} y={160} size={26} fill="#fff" rot={-8}>tanpa tutup</Txt>
    </g>
  ),
  portal: (t) => {
    const lt = t - 28.41;
    const k = Math.min(1, lt / 1.6);
    return (
      <g>
        <g transform={`translate(180 110) rotate(${t * 200})`}>
          {[70, 54, 38, 22].map((r, i) => <ellipse key={i} rx={r} ry={r * 0.5} fill="none" stroke={['#9B5DE5', '#C77DFF', '#7B2CBF', '#E0AAFF'][i]} strokeWidth={9} />)}
        </g>
        <g transform={`translate(${180 + (1 - k) * -10} ${40 + k * 70}) rotate(${-30 + k * 200}) scale(${1 - 0.75 * k})`} opacity={1 - 0.7 * k}>
          <PenBig x={0} y={0} rot={0} kind="gel" s={0.9} />
        </g>
        <Star x={64} y={40} r={12} rot={t * 150} /><Star x={300} y={160} r={14} rot={-t * 130} />
        <Txt x={296} y={54} size={26} fill="#fff" rot={12}>wuuush</Txt>
      </g>
    );
  },
  cta: (t) => (
    <g transform={`translate(0 ${3 * Math.sin(t * 5)})`}>
      <path d="M40 18 H 320 a 22 22 0 0 1 22 22 V 118 a 22 22 0 0 1 -22 22 H 200 L 160 176 L 168 140 H 40 a 22 22 0 0 1 -22 -22 V 40 a 22 22 0 0 1 22 -22 Z" fill="#fff" stroke={O} strokeWidth={7} strokeLinejoin="round" />
      <text x={180} y={70} fontSize={28} fontFamily={FONT} fontWeight={700} fill={O} textAnchor="middle">dipinjam siapa?</text>
      <text x={180} y={116} fontSize={36} fontFamily={FONT} fontWeight={700} fill="#E5383B" textAnchor="middle">A.B.C. ?</text>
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
