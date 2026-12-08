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
  // 0–1.33 & 33.5–akhir (identik => loop mulus)
  phone1: (t) => {
    const blink = 0.55 + 0.45 * Math.abs(Math.sin(t * 7));
    return (
      <g>
        <Phone x={130} y={6} w={100} h={178} screen="#151827">
          <rect x={146} y={52} width={54} height={26} rx={6} fill="none" stroke={RED} strokeWidth={4} />
          <rect x={202} y={59} width={5} height={12} rx={2} fill={RED} />
          <rect x={149} y={55} width={5} height={20} rx={2} fill={RED} opacity={blink} />
          <text x={180} y={134} fontSize={44} fontFamily={FONT} fontWeight={700} fill={RED} textAnchor="middle" opacity={blink}>1%</text>
        </Phone>
        <Txt x={272} y={74 + 6 * Math.sin(t * 5)} size={58} fill="#fff" rot={12}>?</Txt>
        <Txt x={92} y={96 + 6 * Math.sin(t * 5 + 2)} size={44} fill="#fff" rot={-14}>?</Txt>
        <Drop x={240} y={30 + 4 * Math.sin(t * 6)} />
      </g>
    );
  },
  versus: (t) => {
    const pulse = 1 + 0.05 * Math.sin(t * 9);
    return (
      <g>
        <g transform={`translate(88 100) scale(${pulse}) translate(-88 -100)`}>
          {[...Array(8)].map((_, i) => (
            <line key={i} x1={88} y1={100} x2={88 + 84 * Math.cos((i * Math.PI) / 4 + t * 2)} y2={100 + 84 * Math.sin((i * Math.PI) / 4 + t * 2)} stroke="#FFD23F" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
          ))}
          <circle cx={88} cy={100} r={56} fill="#FFF3DC" />
          <Battery x={30} y={74} w={104} h={52} level={0.02} color={RED} label="1%" />
          <Star x={88} y={48} r={18} rot={t * 90} />
        </g>
        <Txt x={180} y={106} size={26} fill="#fff">vs</Txt>
        <g transform="rotate(10 272 118)">
          <Battery x={206} y={92} w={104} h={52} level={1} color={GREEN} label="100%" labelSize={26} />
          <Txt x={304} y={78 - 4 * Math.sin(t * 3)} size={24} fill="#fff">zzz</Txt>
        </g>
      </g>
    );
  },
  drain: (t) => {
    const level = t < 8.5 ? lerp(t, 5.58, 8.5, 1, 0.22) : lerp(t, 8.5, 9.17, 0.22, 0.1);
    const col = level > 0.5 ? GREEN : level > 0.25 ? '#FFB020' : RED;
    return (
      <g>
        <Battery x={50} y={58} w={230} h={96} level={level} color={col} />
        <Txt x={165} y={50} size={46} fill="#fff">{`${Math.round(level * 100)}%`}</Txt>
        {[0, 1, 2].map((i) => (
          <line key={i} x1={14 - ((t * 120 + i * 40) % 40)} y1={84 + i * 26} x2={40 - ((t * 120 + i * 40) % 40)} y2={84 + i * 26} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.8} />
        ))}
        <g transform={`translate(318 40) rotate(${t * 520})`}>
          <circle r={24} fill="#fff" stroke={O} strokeWidth={5} />
          <path d="M0 0 V -16 M0 0 L 11 5" stroke={O} strokeWidth={5} strokeLinecap="round" />
        </g>
      </g>
    );
  },
  survival: (t) => {
    const s = 1 + 0.12 * Math.abs(Math.sin(t * 6));
    return (
      <g>
        <circle cx={180} cy={110} r={82} fill="none" stroke="#fff" strokeWidth={9} strokeDasharray="22 22" transform={`rotate(${t * 60} 180 110)`} opacity={0.9} />
        <circle cx={180} cy={110} r={82} fill="none" stroke={RED} strokeWidth={9} strokeDasharray="22 22" strokeDashoffset={22} transform={`rotate(${t * 60} 180 110)`} />
        <g transform={`translate(${2 * Math.sin(t * 40)} 0)`}>
          <Battery x={92} y={82} w={150} h={64} level={0.02} color={RED} label="1%" labelSize={38} />
        </g>
        <Heart x={180} y={50} s={s * 1.2} />
        <Star x={60} y={60} r={14} rot={t * 120} />
        <Star x={304} y={150} r={12} rot={-t * 100} />
      </g>
    );
  },
  dim: (t) => {
    const k = lerp(t, 14.46, 17.2, 0, 1);
    const mix = (a: number, b: number) => Math.round(a + (b - a) * k);
    const screen = `rgb(${mix(255, 14)},${mix(233, 16)},${mix(168, 32)})`;
    return (
      <g>
        <Phone x={125} y={6} w={110} h={178} screen={screen}>
          <rect x={141} y={40} width={78} height={9} rx={4} fill="#fff" opacity={0.65} />
          <circle cx={141 + 78 * (1 - k)} cy={44} r={9} fill="#fff" stroke={O} strokeWidth={3} />
          <text x={180} y={128} fontSize={30} fontFamily={FONT} fontWeight={700} fill={RED} textAnchor="middle">1%</text>
        </Phone>
        <g opacity={1 - k} transform={`translate(62 70) scale(${1 - 0.5 * k})`}>
          {[...Array(8)].map((_, i) => (
            <line key={i} x1={Math.cos((i * Math.PI) / 4) * 32} y1={Math.sin((i * Math.PI) / 4) * 32} x2={Math.cos((i * Math.PI) / 4) * 46} y2={Math.sin((i * Math.PI) / 4) * 46} stroke="#FFD23F" strokeWidth={6} strokeLinecap="round" />
          ))}
          <circle r={24} fill="#FFD23F" stroke={O} strokeWidth={4} />
        </g>
        <g opacity={k} transform="translate(298 66)">
          <path d="M10 -30 A 30 30 0 1 0 28 14 A 24 24 0 1 1 10 -30 Z" fill="#FFE7A0" stroke={O} strokeWidth={4} strokeLinejoin="round" />
        </g>
        <Drop x={256} y={30 + 3 * Math.sin(t * 7)} />
      </g>
    );
  },
  tiptoe: (t) => (
    <g>
      <g transform={`rotate(${3 * Math.sin(t * 5)} 180 100)`}>
        <Phone x={132} y={14} w={96} h={166} screen="#0E1020">
          <text x={180} y={112} fontSize={28} fontFamily={FONT} fontWeight={700} fill={RED} textAnchor="middle" opacity={0.7}>1%</text>
        </Phone>
      </g>
      <g transform={`translate(266 52) scale(${1 + 0.04 * Math.sin(t * 6)})`}>
        <path d="M-52 -30 H 52 a 12 12 0 0 1 12 12 V 18 a 12 12 0 0 1 -12 12 H 0 L -18 48 L -16 30 H -52 a 12 12 0 0 1 -12 -12 V -18 a 12 12 0 0 1 12 -12 Z" fill="#fff" stroke={O} strokeWidth={5} strokeLinejoin="round" />
        <text x={0} y={8} fontSize={28} fontFamily={FONT} fontWeight={700} fill={O} textAnchor="middle">shh...</text>
      </g>
      <Txt x={92} y={70 - 6 * Math.sin(t * 3)} size={30} fill="#fff">z</Txt>
      <Txt x={64} y={44 - 6 * Math.sin(t * 3 + 1)} size={22} fill="#fff">z</Txt>
    </g>
  ),
  home: (t) => {
    const p = lerp(t, 23.24, 27.15, 0, 1);
    const x = 40 + 200 * p;
    const y = 160 - 10 * Math.sin(p * Math.PI * 3) * 0.5;
    const hs = t > 27.5 ? 1 : 1 + 0.04 * Math.sin(t * 6);
    return (
      <g>
        <path d="M30 168 H 250" stroke="#fff" strokeWidth={6} strokeDasharray="4 14" strokeLinecap="round" />
        <g transform={`translate(262 0) scale(${hs})`}>
          <rect x={20} y={80} width={86} height={80} fill="#F6C7B6" stroke={O} strokeWidth={5} />
          <path d="M6 82 L 63 28 L 120 82 Z" fill="#C0503A" stroke={O} strokeWidth={5} strokeLinejoin="round" />
          <rect x={34} y={100} width={26} height={26} fill="#FFE27A" stroke={O} strokeWidth={4} />
          <rect x={70} y={112} width={24} height={48} fill="#8B5E3C" stroke={O} strokeWidth={4} />
        </g>
        <g transform={`translate(${x} ${y - 38})`}>
          <rect x={-16} y={0} width={32} height={46} rx={7} fill="#2B2D42" stroke={O} strokeWidth={4} />
          <text x={0} y={30} fontSize={14} fontFamily={FONT} fontWeight={700} fill={RED} textAnchor="middle">1%</text>
        </g>
        {p > 0.7 && <Heart x={x + 8} y={y - 54 - 6 * Math.sin(t * 6)} s={0.8} />}
      </g>
    );
  },
  charger: (t) => {
    const gap = lerp(t, 28.46, 31.1, 110, 22);
    const tipX = 190 - gap;
    return (
      <g>
        <rect x={190} y={52} width={150} height={84} rx={18} fill="#2B2D42" stroke={O} strokeWidth={6} />
        <rect x={198} y={60} width={134} height={68} rx={9} fill="#151827" />
        <text x={268} y={108} fontSize={30} fontFamily={FONT} fontWeight={700} fill={RED} textAnchor="middle">1%</text>
        <rect x={185} y={86} width={8} height={16} rx={3} fill="#0A0A12" />
        <path d={`M${tipX - 80} 150 C ${tipX - 50} 150 ${tipX - 60} 96 ${tipX - 34} 94`} fill="none" stroke={O} strokeWidth={14} strokeLinecap="round" />
        <path d={`M${tipX - 80} 150 C ${tipX - 50} 150 ${tipX - 60} 96 ${tipX - 34} 94`} fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" />
        <rect x={tipX - 36} y={78} width={34} height={32} rx={9} fill="#fff" stroke={O} strokeWidth={5} />
        <rect x={tipX - 4} y={86} width={22} height={16} rx={3} fill="#C9CED8" stroke={O} strokeWidth={4} />
        <path d={`M${tipX + 18} 130 V 142 H 190 V 130`} fill="none" stroke="#fff" strokeWidth={4} />
        <Txt x={(tipX + 18 + 190) / 2} y={172} size={22} fill="#FFD23F">1 cm</Txt>
      </g>
    );
  },
  dead: (t) => {
    const lt = t - 31.35;
    const shake = lt < 0.5 ? 4 * Math.sin(lt * 90) : 0;
    return (
      <g transform={`translate(${shake} 0)`}>
        <rect x={190} y={52} width={150} height={84} rx={18} fill="#1A1A22" stroke={O} strokeWidth={6} />
        <rect x={198} y={60} width={134} height={68} rx={9} fill="#050507" />
        <text x={268} y={104} fontSize={30} fontFamily={FONT} fontWeight={700} fill="#8A8FA8" textAnchor="middle">x_x</text>
        <rect x={185} y={86} width={8} height={16} rx={3} fill="#0A0A12" />
        <path d="M110 150 C 140 150 130 96 156 94" fill="none" stroke={O} strokeWidth={14} strokeLinecap="round" />
        <path d="M110 150 C 140 150 130 96 156 94" fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" />
        <rect x={154} y={78} width={34} height={32} rx={9} fill="#fff" stroke={O} strokeWidth={5} />
        <rect x={168} y={86} width={22} height={16} rx={3} fill="#C9CED8" stroke={O} strokeWidth={4} transform="translate(-6 0)" />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={262 + i * 22} cy={36 - ((lt * 30 + i * 12) % 36)} r={9 + i * 2} fill="#D9D9E3" opacity={0.7 - i * 0.15} stroke={O} strokeWidth={3} />
        ))}
        <Txt x={276} y={178} size={22} fill="#fff">0%</Txt>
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
