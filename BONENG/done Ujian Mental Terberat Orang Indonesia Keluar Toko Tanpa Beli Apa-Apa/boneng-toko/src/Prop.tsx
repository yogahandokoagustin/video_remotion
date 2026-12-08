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

const kinds: Record<PropKind, (t: number, lt: number) => React.ReactNode> = {
  // 0–3.8s & 35–akhir (identik => loop mulus)
  exam: (t) => (
    <g>
      <g transform={`rotate(${-5 + 2 * Math.sin(t * 3)} 180 100)`}>
        <rect x={112} y={6} width={136} height={178} rx={10} fill="#FFFDF5" stroke={O} strokeWidth={6} />
        <text x={180} y={44} fontSize={26} fontFamily={FONT} fontWeight={700} fill="#E5383B" textAnchor="middle">UJIAN</text>
        {[66, 88, 110].map((y) => <line key={y} x1={128} y1={y} x2={232} y2={y} stroke="#C9CED8" strokeWidth={5} strokeLinecap="round" />)}
        <circle cx={180} cy={146} r={26} fill="none" stroke="#E5383B" strokeWidth={6} />
        <text x={180} y={158} fontSize={36} fontFamily={FONT} fontWeight={700} fill="#E5383B" textAnchor="middle">?</text>
      </g>
      <Drop x={268} y={36 + 4 * Math.sin(t * 6)} />
      <Txt x={96} y={72 + 6 * Math.sin(t * 5)} size={44} fill="#fff" rot={-14}>?</Txt>
    </g>
  ),
  exit: (t) => {
    const g = 0.7 + 0.3 * Math.sin(t * 6);
    return (
      <g>
        <rect x={64} y={44} width={232} height={92} rx={14} fill="#2E9B5B" stroke={O} strokeWidth={6} opacity={g} />
        <text x={162} y={104} fontSize={44} fontFamily={FONT} fontWeight={700} fill="#fff" textAnchor="middle">KELUAR</text>
        <path d="M262 74 L 284 90 L 262 106 M240 90 H 280" fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" transform={`translate(${5 * Math.sin(t * 8)} 0)`} />
        <Drop x={300} y={30 + 3 * Math.sin(t * 7)} />
        <Txt x={58} y={36} size={34} fill="#fff" rot={-12}>!</Txt>
      </g>
    );
  },
  basket: (t) => (
    <g transform={`rotate(${3 * Math.sin(t * 3)} 180 120)`}>
      <path d="M118 80 Q 180 10 242 80" fill="none" stroke={O} strokeWidth={16} strokeLinecap="round" />
      <path d="M118 80 Q 180 10 242 80" fill="none" stroke="#F3D9B5" strokeWidth={8} strokeLinecap="round" />
      <path d="M96 84 H 264 L 244 170 H 116 Z" fill="#F26D5B" stroke={O} strokeWidth={6} strokeLinejoin="round" />
      {[130, 160, 190, 220].map((x) => <line key={x} x1={x} y1={90} x2={x - 4 + (x - 180) * 0.05} y2={164} stroke={O} strokeWidth={3.5} opacity={0.5} />)}
      <g transform={`translate(${290 + 8 * Math.sin(t * 2)} 50)`}>
        <circle r={22} fill="#BEE6F2" stroke={O} strokeWidth={6} />
        <line x1={16} y1={16} x2={38} y2={38} stroke={O} strokeWidth={9} strokeLinecap="round" />
      </g>
    </g>
  ),
  shelf: (t) => (
    <g>
      <rect x={64} y={30} width={232} height={150} rx={8} fill="#9C6A3F" stroke={O} strokeWidth={6} />
      <rect x={76} y={42} width={208} height={126} fill="#6F4A2B" />
      <rect x={70} y={96} width={220} height={12} fill="#E4B27A" stroke={O} strokeWidth={4} />
      <rect x={70} y={164} width={220} height={12} fill="#E4B27A" stroke={O} strokeWidth={4} />
      <g transform={`rotate(${10 * Math.sin(t * 4)} 180 32)`}>
        <line x1={180} y1={30} x2={180} y2={50} stroke={O} strokeWidth={4} />
        <rect x={134} y={50} width={92} height={36} rx={6} fill="#E5383B" stroke={O} strokeWidth={5} />
        <text x={180} y={76} fontSize={24} fontFamily={FONT} fontWeight={700} fill="#fff" textAnchor="middle">HABIS</text>
      </g>
      <circle cx={((t * 70) % 260) + 50} cy={158} r={9} fill="#B8A58A" stroke={O} strokeWidth={3} />
    </g>
  ),
  cashier: (t) => {
    const p = 1 + 0.04 * Math.sin(t * 6);
    return (
      <g transform={`translate(180 100) scale(${p}) translate(-180 -100)`}>
        <circle cx={180} cy={104} r={74} fill="#F2C09A" stroke={O} strokeWidth={7} />
        <path d="M106 96 Q 104 30 180 30 Q 256 30 254 96 Q 220 70 180 74 Q 140 70 106 96 Z" fill="#2A1810" stroke={O} strokeWidth={6} />
        <path d="M144 100 Q 156 82 168 100 M192 100 Q 204 82 216 100" fill="none" stroke={O} strokeWidth={7} strokeLinecap="round" />
        <path d="M138 124 Q 180 176 222 124 Z" fill="#fff" stroke={O} strokeWidth={6} strokeLinejoin="round" />
        <ellipse cx={122} cy={124} rx={16} ry={10} fill="#F08A80" opacity={0.7} />
        <ellipse cx={238} cy={124} rx={16} ry={10} fill="#F08A80" opacity={0.7} />
        <Star x={284} y={50} r={16} rot={t * 120} />
        <Star x={70} y={150} r={12} rot={-t * 100} />
      </g>
    );
  },
  robot: (t) => (
    <g transform={`translate(${3 * Math.sin(t * 14)} 0)`}>
      <line x1={180} y1={22} x2={180} y2={48} stroke={O} strokeWidth={6} />
      <circle cx={180} cy={18} r={11} fill={Math.sin(t * 10) > 0 ? '#FF5C5C' : '#FFD23F'} stroke={O} strokeWidth={4} />
      <rect x={110} y={48} width={140} height={110} rx={18} fill="#B9C2D0" stroke={O} strokeWidth={6} />
      <rect x={130} y={72} width={38} height={32} rx={6} fill="#3DDC97" stroke={O} strokeWidth={4} />
      <rect x={192} y={72} width={38} height={32} rx={6} fill="#3DDC97" stroke={O} strokeWidth={4} />
      <rect x={140} y={124} width={80} height={20} rx={5} fill="#4A4E69" />
      {[154, 170, 186, 202].map((x) => <line key={x} x1={x} y1={124} x2={x} y2={144} stroke="#B9C2D0" strokeWidth={4} />)}
      <rect x={92} y={84} width={18} height={40} rx={6} fill="#8A93A6" stroke={O} strokeWidth={4} />
      <rect x={250} y={84} width={18} height={40} rx={6} fill="#8A93A6" stroke={O} strokeWidth={4} />
      <Txt x={296} y={44} size={24} fill="#fff" rot={10}>bip</Txt>
      <Txt x={62} y={60} size={22} fill="#fff" rot={-10}>bop</Txt>
    </g>
  ),
  pocket: (t) => (
    <g transform={`translate(0 ${3 * Math.sin(t * 4)})`}>
      <path d="M104 40 H 256 V 118 Q 256 176 180 176 Q 104 176 104 118 Z" fill="#4A78B8" stroke={O} strokeWidth={6} strokeLinejoin="round" />
      <path d="M116 52 H 244 V 116 Q 244 164 180 164 Q 116 164 116 116 Z" fill="none" stroke="#B8D0F0" strokeWidth={3.5} strokeDasharray="8 7" />
      <path d="M104 40 H 256" stroke={O} strokeWidth={9} strokeLinecap="round" />
      <ellipse cx={180} cy={66} rx={34} ry={26} fill="#E0AC84" stroke={O} strokeWidth={6} />
      <path d="M160 58 Q 180 48 200 58" fill="none" stroke={O} strokeWidth={4} strokeLinecap="round" />
      <Drop x={282} y={46 + 4 * Math.sin(t * 6)} />
      <Txt x={70} y={72} size={28} fill="#fff" rot={-12}>santai</Txt>
    </g>
  ),
  busy: (t) => (
    <g>
      <Phone x={128} y={8} w={104} h={174} screen="#FFFBE6">
        {[0, 1, 2, 3, 4].map((i) => {
          const y = ((i * 30 + t * 90) % 150) + 34;
          return <rect key={i} x={146} y={y} width={i % 2 ? 56 : 68} height={14} rx={7} fill={['#4FB0C6', '#F26D5B', '#7BC47F', '#FFC93C', '#9B8CE0'][i]} />;
        })}
      </Phone>
      <Drop x={256} y={34 + 4 * Math.sin(t * 6)} />
      <Drop x={268} y={60 + 4 * Math.sin(t * 6 + 1)} />
      <Txt x={86} y={80} size={26} fill="#fff" rot={-14}>sibuk</Txt>
      <Txt x={300} y={150} size={44} fill="#fff" rot={12}>?</Txt>
    </g>
  ),
  guilt: (t) => (
    <g transform={`translate(${3 * Math.sin(t * 30)} 0)`}>
      <path d="M180 14 L 274 172 H 86 Z" fill="#FFD23F" stroke={O} strokeWidth={7} strokeLinejoin="round" />
      <text x={180} y={146} fontSize={92} fontFamily={FONT} fontWeight={700} fill={O} textAnchor="middle">!</text>
      <Drop x={66} y={60 + 12 * ((t * 2) % 1)} />
      <Drop x={296} y={50 + 12 * ((t * 2 + 0.5) % 1)} />
      <Drop x={316} y={96 + 12 * ((t * 2 + 0.2) % 1)} />
    </g>
  ),
  empty: (t) => {
    const f = 4 * Math.sin(t * 5);
    return (
      <g>
        <path d="M130 30 H 230 V 96 Q 230 130 180 130 Q 130 130 130 96 Z" fill="#4A78B8" stroke={O} strokeWidth={6} strokeLinejoin="round" />
        <path d={`M130 70 Q 96 ${96 + f} 112 ${150 + f} Q 138 160 150 118 Z`} fill="#FFFDF5" stroke={O} strokeWidth={5} strokeLinejoin="round" />
        <path d={`M230 70 Q 264 ${96 - f} 248 ${150 - f} Q 222 160 210 118 Z`} fill="#FFFDF5" stroke={O} strokeWidth={5} strokeLinejoin="round" />
        <path d="M130 30 H 230" stroke={O} strokeWidth={9} strokeLinecap="round" />
        {[0, 1, 2].map((i) => <circle key={i} cx={150 + i * 30 + ((t * 40) % 20)} cy={170 - ((t * 25 + i * 9) % 30)} r={5 + i} fill="#D9D9E3" stroke={O} strokeWidth={2.5} />)}
        <Txt x={180} y={186} size={26} fill="#fff">kosong</Txt>
      </g>
    );
  },
  uturn: (t) => (
    <g transform={`translate(180 100) rotate(${(t * 220) % 360}) translate(-180 -100)`}>
      <circle cx={180} cy={100} r={76} fill="#3B82F6" stroke={O} strokeWidth={7} />
      <path d="M156 138 V 88 Q 156 62 180 62 Q 204 62 204 88 V 100" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M182 90 L 204 118 L 226 90 Z" fill="#fff" stroke="#fff" strokeWidth={6} strokeLinejoin="round" />
    </g>
  ),
  candy: (t) => {
    const w = 1 + 0.06 * Math.sin(t * 8);
    return (
      <g>
        <g transform={`translate(180 100) rotate(${6 * Math.sin(t * 4)}) scale(${w}) translate(-180 -100)`}>
          <path d="M112 100 L 82 70 L 88 130 Z M248 100 L 278 70 L 272 130 Z" fill="#F48FB1" stroke={O} strokeWidth={5} strokeLinejoin="round" />
          <ellipse cx={180} cy={100} rx={74} ry={46} fill="#FF6FA3" stroke={O} strokeWidth={6} />
          {[-40, -14, 12, 38].map((x) => <path key={x} d={`M${180 + x} 58 q 14 42 -10 82`} fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.85} />)}
        </g>
        <Star x={66} y={46} r={14} rot={t * 130} />
        <Star x={300} y={156} r={16} rot={-t * 110} />
        <Star x={296} y={40} r={10} rot={t * 90} />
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
