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

const wave = (t: number, x: number, y: number, n: number, col: string, dir = 1) => (
  <g>
    {Array.from({length: n}).map((_, i) => {
      const ph = (t * 1.6 + i / n) % 1;
      return <path key={i} d={`M${x + dir * ph * 70} ${y - 16 - ph * 14} q ${dir * 14} ${16 + ph * 14} 0 ${32 + ph * 28}`} fill="none" stroke={col} strokeWidth={7} strokeLinecap="round" opacity={1 - ph * 0.7} />;
    })}
  </g>
);

const Head: React.FC<{x: number; y: number; r?: number; children?: React.ReactNode}> = ({x, y, r = 62, children}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle cx={0} cy={0} r={r} fill="#F2C09A" stroke={O} strokeWidth={6} />
    <circle cx={r - 6} cy={4} r={r * 0.2} fill="#F2C09A" stroke={O} strokeWidth={5} />
    <path d={`M${-r * 0.98} -8 Q ${-r * 1.18} 4 ${-r * 0.98} 14`} fill="none" stroke={O} strokeWidth={5} />
    <path d={`M${-r * 0.72} ${-r * 0.35} Q ${-r * 0.3} ${-r * 0.95} ${r * 0.55} ${-r * 0.7}`} fill="#4E3426" stroke={O} strokeWidth={5} />
    {children}
  </g>
);

const Mic: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-16} y={-44} width={32} height={56} rx={16} fill="#C9CED8" stroke={O} strokeWidth={6} />
    <path d="M-28 -4 Q -28 28 0 28 Q 28 28 28 -4" fill="none" stroke={O} strokeWidth={6} strokeLinecap="round" />
    <path d="M0 28 V 46 M-16 46 H 16" stroke={O} strokeWidth={6} strokeLinecap="round" />
  </g>
);

const kinds: Record<PropKind, (t: number, lt: number) => React.ReactNode> = {
  vn: (t) => (
    <g>
      <Phone x={118} y={6} w={124} h={178} screen="#E9F7EF">
        <g transform="translate(134 52)">
          <rect x={0} y={0} width={92} height={40} rx={20} fill="#34C759" stroke={O} strokeWidth={4} />
          <path d="M14 11 L 14 29 L 29 20 Z" fill="#fff" />
          {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={38 + i * 9} y={20 - (4 + 8 * Math.abs(Math.sin(t * 7 + i))) / 2} width={5} height={4 + 8 * Math.abs(Math.sin(t * 7 + i))} rx={2.5} fill="#fff" />)}
          <rect x={4} y={56} width={84} height={34} rx={17} fill="#fff" stroke={O} strokeWidth={4} />
          <text x={46} y={80} fontSize={20} fontFamily={FONT} fontWeight={700} fill={O} textAnchor="middle">suaraku?</text>
        </g>
      </Phone>
      <Txt x={60} y={78} size={64} fill="#FFD23F" rot={-14}>?</Txt>
      <Txt x={302} y={132} size={72} fill="#FF5C8A" rot={12}>!</Txt>
      <Star x={290} y={40} r={12} rot={t * 140} />
    </g>
  ),
  mic: (t) => (
    <g transform={`rotate(${3 * Math.sin(t * 5)} 180 95)`}>
      <Phone x={60} y={6} w={100} h={178} screen="#F4F1E6" />
      <Mic x={110} y={92} s={0.9} />
      <g transform="translate(110 92)">
        <path d="M-44 -44 L 44 44 M44 -44 L -44 44" stroke={RED} strokeWidth={12} strokeLinecap="round" />
      </g>
      <Txt x={262} y={92} size={38} fill="#fff">rusak?</Txt>
      <Txt x={262} y={140} size={34} fill="#FFD23F" rot={-6}>???</Txt>
    </g>
  ),
  shake: (t, lt) => {
    const blow = lt > 2.2;
    return (
      <g>
        <g transform={`translate(140 95) rotate(${(blow ? 4 : 16) * Math.sin(t * 24)}) translate(-140 -95)`}>
          <Phone x={92} y={6} w={96} h={178} screen="#E9F7EF">
            <rect x={118} y={160} width={44} height={6} rx={3} fill="#555A78" />
          </Phone>
        </g>
        {blow ? (
          <g>
            {[0, 1, 2].map((i) => <path key={i} d={`M${200 + ((t * 40 + i * 20) % 60)} ${150 + i * 10} h 30`} stroke="#7FD6FF" strokeWidth={7} strokeLinecap="round" opacity={0.8} />)}
            <Txt x={286} y={96} size={34} fill="#fff" rot={-8}>fuuuh~</Txt>
          </g>
        ) : (
          <g>
            <path d="M58 70 q -16 20 0 40 M36 56 q -26 34 0 68 M226 70 q 16 20 0 40 M248 56 q 26 34 0 68" fill="none" stroke={O} strokeWidth={6} strokeLinecap="round" />
            <Txt x={300} y={150} size={32} fill="#FFD23F" rot={10}>kriiing</Txt>
          </g>
        )}
      </g>
    );
  },
  ears: (t) => (
    <g>
      <Head x={250} y={96} r={60}>
        <circle cx={-10} cy={0} r={5} fill={O} /><circle cx={-34} cy={2} r={5} fill={O} />
      </Head>
      <g transform="translate(60 50)">
        <Mic x={0} y={46} s={0.55} />
        
      </g>
      {[0, 1, 2].map((i) => {
        const ph = (t * 1.4 + i / 3) % 1;
        return <path key={i} d={`M${100 + ph * 80} 96 q 14 -${26} 0 -52 M${100 + ph * 80} 96 q 14 26 0 52`} fill="none" stroke="#3B82F6" strokeWidth={7} strokeLinecap="round" opacity={1 - ph * 0.6} />;
      })}
      <Txt x={170} y={184} size={34} fill="#7FB4FF">lewat udara</Txt>
    </g>
  ),
  bone: (t) => (
    <g>
      <Head x={180} y={92} r={72}>
        <circle cx={-8} cy={-6} r={6} fill={O} /><circle cx={-36} cy={-4} r={6} fill={O} />
        {[0, 1, 2].map((i) => <circle key={i} cx={0} cy={0} r={26 + ((t * 40 + i * 14) % 42)} fill="none" stroke="#F5B800" strokeWidth={6} opacity={1 - ((t * 40 + i * 14) % 42) / 52} />)}
      </Head>
      <path d="M40 40 q 40 -20 80 0" fill="none" stroke="#3B82F6" strokeWidth={7} strokeLinecap="round" strokeDasharray="10 8" />
      <Txt x={58} y={26} size={32} fill="#7FB4FF">udara</Txt>
      <Txt x={296} y={34} size={32} fill="#FFD23F" rot={8}>tulang</Txt>
      <Star x={316} y={140} r={13} rot={t * 120} />
    </g>
  ),
  bass: (t) => {
    const b = 1 + 0.12 * Math.max(0, Math.sin(t * 9));
    return (
      <g>
        <g transform={`translate(180 92) scale(${b})`}>
          <Txt x={0} y={26} size={78} fill="#FF5C8A">BASS!</Txt>
        </g>
        <Txt x={44} y={52} size={46} fill="#9B5DE5" rot={-12}>♪</Txt>
        <Txt x={318} y={64} size={50} fill="#4A8B9C" rot={14}>♫</Txt>
        <Star x={300} y={150} r={13} rot={t * 150} /><Star x={60} y={150} r={11} rot={-t * 130} />
      </g>
    );
  },
  aironly: (t) => (
    <g>
      <Phone x={228} y={6} w={92} h={178} screen="#F4F1E6">
        <Mic x={274} y={92} s={0.72} />
      </Phone>
      {[0, 1, 2].map((i) => {
        const ph = (t * 1.3 + i / 3) % 1;
        return <path key={i} d={`M${70 + ph * 100} 96 q 14 -26 0 -52 M${70 + ph * 100} 96 q 14 26 0 52`} fill="none" stroke="#3B82F6" strokeWidth={7} strokeLinecap="round" opacity={0.3 + 0.7 * ph} />;
      })}
      <g transform="translate(46 96)">
        <circle r={26} fill="#F2C09A" stroke={O} strokeWidth={5} />
        <circle r={14} fill="none" stroke="#F5B800" strokeWidth={5} strokeDasharray="4 5" />
      </g>
      <Txt x={160} y={182} size={32} fill="#fff">cuma udara</Txt>
    </g>
  ),
  real: (t) => (
    <g>
      <path d="M40 18 H 320 a 22 22 0 0 1 22 22 V 100 a 22 22 0 0 1 -22 22 H 200 L 168 156 L 170 122 H 40 a 22 22 0 0 1 -22 -22 V 40 a 22 22 0 0 1 22 -22 Z" fill="#fff" stroke={O} strokeWidth={7} strokeLinejoin="round" />
      {Array.from({length: 17}).map((_, i) => <rect key={i} x={56 + i * 15} y={70 - (6 + 22 * Math.abs(Math.sin(t * 6 + i * 0.7))) / 2} width={8} height={6 + 22 * Math.abs(Math.sin(t * 6 + i * 0.7))} rx={4} fill="#3B82F6" />)}
      {[60, 150, 240].map((x, i) => (
        <g key={i} transform={`translate(${x + 20} ${160 + 3 * Math.sin(t * 4 + i)})`}>
          <circle r={14} fill="#F2C09A" stroke={O} strokeWidth={4} />
          <path d="M-6 3 Q 0 9 6 3" fill="none" stroke={O} strokeWidth={3} strokeLinecap="round" />
        </g>
      ))}
    </g>
  ),
  proud: (t) => (
    <g>
      <g transform={`translate(180 100) rotate(${6 * Math.sin(t * 4)})`}>
        <Mic x={0} y={0} s={1.5} />
      </g>
      <Star x={80} y={60} r={16} rot={t * 150} /><Star x={290} y={50} r={18} rot={-t * 130} /><Star x={300} y={150} r={12} rot={t * 100} />
      <Heart x={58} y={140 + 4 * Math.sin(t * 5)} s={1.1} />
      <Txt x={180} y={186} size={32} fill="#fff">tetap keren!</Txt>
    </g>
  ),
  sub: (t) => {
    const p = 1 + 0.07 * Math.sin(t * 8);
    return (
      <g>
        <g transform={`translate(180 82) scale(${p})`}>
          <rect x={-130} y={-34} width={260} height={68} rx={34} fill="#E5383B" stroke={O} strokeWidth={7} />
          <text x={0} y={11} fontSize={32} fontFamily={FONT} fontWeight={700} fill="#fff" textAnchor="middle">SUBSCRIBE</text>
        </g>
        <g transform={`translate(300 150) rotate(${14 * Math.sin(t * 9)})`}>
          <path d="M-18 14 Q -18 -22 0 -22 Q 18 -22 18 14 Z" fill="#FFC93C" stroke={O} strokeWidth={5} />
          <circle cx={0} cy={22} r={6} fill="#8B5E3C" stroke={O} strokeWidth={3} />
        </g>
        <path d={`M120 ${150 + 6 * Math.sin(t * 8)} l 0 -34 l 12 10 l 8 -16 l 10 5 l -8 16 l 16 2 Z`} fill="#fff" stroke={O} strokeWidth={4} strokeLinejoin="round" />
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
