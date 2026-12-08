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

const kinds: Record<PropKind, (t: number, lt: number) => React.ReactNode> = {
  // 0–4s & 38–akhir (identik => loop mulus)
  trophy: (t) => (
    <g>
      {[...Array(10)].map((_, i) => (
        <line key={i} x1={180 + 70 * Math.cos((i * Math.PI) / 5 + t)} y1={100 + 70 * Math.sin((i * Math.PI) / 5 + t)} x2={180 + 96 * Math.cos((i * Math.PI) / 5 + t)} y2={100 + 96 * Math.sin((i * Math.PI) / 5 + t)} stroke="#FFD23F" strokeWidth={6} strokeLinecap="round" opacity={0.75} />
      ))}
      <g transform={`rotate(${4 * Math.sin(t * 3)} 180 100)`}>
        <path d="M130 30 H 230 V 80 Q 230 128 180 128 Q 130 128 130 80 Z" fill="#FFD23F" stroke={O} strokeWidth={7} strokeLinejoin="round" />
        <path d="M130 44 Q 96 44 100 78 Q 106 104 134 104 M230 44 Q 264 44 260 78 Q 254 104 226 104" fill="none" stroke={O} strokeWidth={7} strokeLinecap="round" />
        <rect x={166} y={128} width={28} height={26} fill="#E8B923" stroke={O} strokeWidth={6} />
        <rect x={138} y={154} width={84} height={22} rx={6} fill="#8B5E3C" stroke={O} strokeWidth={6} />
        <path d="M180 48 L 188 68 L 210 70 L 193 83 L 199 104 L 180 92 L 161 104 L 167 83 L 150 70 L 172 68 Z" fill="#FFF3C4" stroke={O} strokeWidth={3} strokeLinejoin="round" />
      </g>
      <Star x={74} y={50} r={14} rot={t * 140} />
      <Star x={298} y={150} r={12} rot={-t * 120} />
    </g>
  ),
  door: (t) => {
    const k = Math.sin(t * 24) * 3;
    return (
      <g>
        <rect x={120} y={8} width={120} height={176} rx={6} fill="#A5733F" stroke={O} strokeWidth={7} />
        <rect x={136} y={24} width={88} height={64} fill="#8B5E3C" stroke={O} strokeWidth={4} />
        <rect x={136} y={100} width={88} height={72} fill="#8B5E3C" stroke={O} strokeWidth={4} />
        <g transform={`rotate(${k} 214 102)`}><circle cx={214} cy={102} r={11} fill="#FFD66B" stroke={O} strokeWidth={4} /></g>
        <rect x={120} y={176} width={120} height={8} fill="#FFD66B" opacity={0.85} />
        <Txt x={290} y={60 + 4 * Math.sin(t * 6)} size={36} fill="#fff" rot={12}>klek!</Txt>
        <Drop x={84} y={44 + 4 * Math.sin(t * 6)} />
      </g>
    );
  },
  clock: (t) => (
    <g>
      <circle cx={180} cy={100} r={74} fill="#FFFDF5" stroke={O} strokeWidth={8} />
      {[...Array(12)].map((_, i) => <line key={i} x1={180 + 60 * Math.cos((i * Math.PI) / 6)} y1={100 + 60 * Math.sin((i * Math.PI) / 6)} x2={180 + 68 * Math.cos((i * Math.PI) / 6)} y2={100 + 68 * Math.sin((i * Math.PI) / 6)} stroke={O} strokeWidth={4} />)}
      <path d="M180 100 L 180 52" stroke={O} strokeWidth={8} strokeLinecap="round" />
      <path d="M180 100 L 160 120" stroke={O} strokeWidth={8} strokeLinecap="round" />
      <circle cx={180} cy={100} r={7} fill="#E5383B" />
      <Moon x={290} y={52 + 4 * Math.sin(t * 3)} />
      <Txt x={70} y={150} size={30} fill="#fff" rot={-10}>23.00</Txt>
      <Star x={300} y={140} r={10} rot={t * 100} />
    </g>
  ),
  phone: (t) => {
    const blink = 0.8 + 0.2 * Math.sin(t * 8);
    return (
      <g>
        <ellipse cx={180} cy={100} rx={110} ry={82} fill="#7FD0FF" opacity={0.28 * blink} />
        <Phone x={132} y={10} w={96} h={170} screen="#CFEFFF">
          {[0, 1, 2, 3].map((i) => {
            const y = ((i * 36 + t * 70) % 130) + 34;
            return <rect key={i} x={148} y={y} width={i % 2 ? 50 : 62} height={14} rx={7} fill={['#4FB0C6', '#F26D5B', '#7BC47F', '#FFC93C'][i]} />;
          })}
        </Phone>
        <Heart x={284} y={56 + 5 * Math.sin(t * 5)} s={0.9} />
        <Txt x={78} y={64} size={24} fill="#fff" rot={-12}>hehe</Txt>
      </g>
    );
  },
  steps: (t) => {
    const foot = (x: number, y: number, a: number, alpha: number) => (
      <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={alpha}>
        <ellipse cx={0} cy={0} rx={15} ry={26} fill="#5B6EE1" stroke={O} strokeWidth={5} />
        <ellipse cx={0} cy={-34} rx={12} ry={14} fill="#5B6EE1" stroke={O} strokeWidth={5} />
      </g>
    );
    const p = (t * 2.2) % 3;
    return (
      <g>
        {foot(100, 150, -14, p > 0.2 ? 1 : 0.2)}
        {foot(160, 112, 12, p > 0.9 ? 1 : 0.2)}
        {foot(220, 150, -14, p > 1.6 ? 1 : 0.2)}
        {foot(280, 112, 12, p > 2.3 ? 1 : 0.2)}
        <Txt x={190} y={44} size={30} fill="#fff" rot={-6}>tok tok tok</Txt>
        <Drop x={316} y={70 + 4 * Math.sin(t * 6)} />
      </g>
    );
  },
  timer: (t) => {
    const shake = 3 * Math.sin(t * 40);
    return (
      <g transform={`translate(${shake} 0)`}>
        <rect x={166} y={4} width={28} height={18} rx={5} fill="#8A93A6" stroke={O} strokeWidth={5} />
        <circle cx={180} cy={102} r={76} fill="#FFFDF5" stroke={O} strokeWidth={8} />
        <path d={`M180 102 L ${180 + 50 * Math.sin(t * 20)} ${102 - 50 * Math.cos(t * 20)}`} stroke="#E5383B" strokeWidth={7} strokeLinecap="round" />
        <text x={180} y={134} fontSize={40} fontFamily={FONT} fontWeight={700} fill={O} textAnchor="middle">0,2</text>
        <path d="M46 70 H 100 M30 100 H 90 M46 130 H 100" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.85} />
        <Star x={296} y={46} r={14} rot={t * 160} />
      </g>
    );
  },
  pillow: (t) => (
    <g>
      <rect x={90} y={64} width={180} height={96} rx={40} fill="#EDE7F6" stroke={O} strokeWidth={7} />
      <path d="M118 96 Q 180 78 242 96" fill="none" stroke="#CFC6E8" strokeWidth={6} strokeLinecap="round" />
      <g transform={`translate(${284 + 4 * Math.sin(t * 6)} 58)`}>
        <rect x={-14} y={-26} width={28} height={50} rx={6} fill="#202437" stroke={O} strokeWidth={4} />
        <rect x={-9} y={-20} width={18} height={38} rx={3} fill="#CFEFFF" />
      </g>
      <Txt x={150} y={44 + 4 * Math.sin(t * 3)} size={34} fill="#fff">Zzz</Txt>
      <Txt x={64} y={110} size={26} fill="#fff" rot={-12}>thump!</Txt>
    </g>
  ),
  zzz: (t) => (
    <g>
      <Moon x={90} y={64} s={1.3} />
      {[0, 1, 2].map((i) => {
        const k = (t * 0.6 + i / 3) % 1;
        return <Txt key={i} x={170 + i * 40 + k * 20} y={150 - k * 110} size={30 + i * 14} fill="#fff" rot={-8}>Z</Txt>;
      })}
      <path d={`M60 168 Q 120 ${150 + 14 * Math.sin(t * 2.6)} 180 168 T 300 168`} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.8} />
    </g>
  ),
  glow: (t) => {
    const f = 0.7 + 0.3 * Math.sin(t * 22);
    return (
      <g>
        {[...Array(12)].map((_, i) => <line key={i} x1={180 + 62 * Math.cos((i * Math.PI) / 6 + t * 2)} y1={100 + 62 * Math.sin((i * Math.PI) / 6 + t * 2)} x2={180 + 98 * Math.cos((i * Math.PI) / 6 + t * 2)} y2={100 + 98 * Math.sin((i * Math.PI) / 6 + t * 2)} stroke="#7FD0FF" strokeWidth={7} strokeLinecap="round" opacity={f} />)}
        <g transform={`translate(180 100) rotate(${5 * Math.sin(t * 20)})`}>
          <rect x={-30} y={-52} width={60} height={104} rx={11} fill="#202437" stroke={O} strokeWidth={5} />
          <rect x={-23} y={-44} width={46} height={86} rx={6} fill="#EAFBFF" opacity={f} />
          <circle cx={0} cy={-6} r={12} fill="#E5383B" /><text x={0} y={0} fontSize={18} fontFamily={FONT} fontWeight={700} fill="#fff" textAnchor="middle">1</text>
        </g>
        <Txt x={296} y={46} size={32} fill="#fff" rot={12}>ting!</Txt>
        <Txt x={64} y={150} size={26} fill="#fff" rot={-12}>ting!</Txt>
      </g>
    );
  },
  shh: (t) => (
    <g>
      <g transform={`translate(180 100) rotate(${4 * Math.sin(t * 4)})`}>
        <circle r={62} fill="#F2C09A" stroke={O} strokeWidth={7} />
        <path d="M-28 -12 Q -18 -26 -8 -12 M10 -12 Q 20 -26 30 -12" fill="none" stroke={O} strokeWidth={6} strokeLinecap="round" />
        <rect x={-8} y={18} width={16} height={72} rx={8} fill="#F2C09A" stroke={O} strokeWidth={6} />
        <path d="M-24 28 Q 0 38 24 28" fill="none" stroke={O} strokeWidth={5} strokeLinecap="round" />
      </g>
      <Txt x={300} y={60} size={34} fill="#fff" rot={12}>sst...</Txt>
      <Moon x={64} y={52} />
      <Star x={296} y={150} r={12} rot={t * 120} />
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
