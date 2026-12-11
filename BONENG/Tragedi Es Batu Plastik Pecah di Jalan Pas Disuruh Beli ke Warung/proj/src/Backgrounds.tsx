import React from 'react';
import {OL, mod} from './utils';

/** Semua latar = vektor Chibi 2D bergaya kampung Indonesia, TANPA karakter (9:16). Kanvas digambar lebih lebar
 *  (-200..1280 x -200..2120) agar aman saat kamera zoom/miring. */
const SVGBox: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg width={1480} height={2320} viewBox="-200 -200 1480 2320" style={{position: 'absolute', left: -200, top: -200}}>
    {children}
  </svg>
);

const PER = 1440; // periode pola berulang untuk scroll

const Cloud: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} fill="#FFFFFF" stroke="#E4EEF2" strokeWidth={4}>
    <ellipse cx={0} cy={0} rx={90} ry={34} />
    <ellipse cx={-50} cy={-22} rx={46} ry={34} />
    <ellipse cx={26} cy={-34} rx={56} ry={40} />
  </g>
);

const Coconut: React.FC<{x: number; y: number; sc?: number}> = ({x, y, sc = 1}) => (
  <g transform={`translate(${x},${y}) scale(${sc})`}>
    <path d="M0 0 C 8 -90 -10 -170 6 -260" stroke={OL} strokeWidth={30} fill="none" strokeLinecap="round" />
    <path d="M0 0 C 8 -90 -10 -170 6 -260" stroke="#A8743F" strokeWidth={17} fill="none" strokeLinecap="round" />
    {[-110, -70, -35, 0, 35, 70, 110].map((a, i) => (
      <g key={i} transform={`translate(6,-262) rotate(${a - 90})`}>
        <path d="M0 0 C 40 -36 112 -36 152 8 C 112 -12 40 -6 0 0Z" fill={i % 2 ? '#3E8E41' : '#4FA24A'} stroke={OL} strokeWidth={5} strokeLinejoin="round" />
      </g>
    ))}
    <circle cx={-6} cy={-250} r={11} fill="#7A4B26" stroke={OL} strokeWidth={4} />
    <circle cx={16} cy={-246} r={11} fill="#7A4B26" stroke={OL} strokeWidth={4} />
  </g>
);

const House: React.FC<{x: number; y: number; w?: number; h?: number; wall: string; roof: string}> = ({x, y, w = 210, h = 150, wall, roof}) => (
  <g transform={`translate(${x},${y})`} strokeLinejoin="round">
    <rect x={0} y={-h} width={w} height={h} fill={wall} stroke={OL} strokeWidth={6} />
    <path d={`M -16 ${-h} L ${w / 2} ${-h - 78} L ${w + 16} ${-h} Z`} fill={roof} stroke={OL} strokeWidth={6} />
    <path d={`M ${w * 0.18} ${-h - 18} L ${w * 0.82} ${-h - 18}`} stroke="#00000022" strokeWidth={5} />
    <rect x={w * 0.14} y={-h * 0.62} width={w * 0.26} height={h * 0.62} fill="#8B5A2B" stroke={OL} strokeWidth={5} />
    <rect x={w * 0.55} y={-h * 0.72} width={w * 0.28} height={h * 0.34} fill="#CFEFF7" stroke={OL} strokeWidth={5} />
    <path d={`M ${w * 0.69} ${-h * 0.72} V ${-h * 0.38} M ${w * 0.55} ${-h * 0.55} H ${w * 0.83}`} stroke={OL} strokeWidth={4} />
  </g>
);

const Warung: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x},${y})`} strokeLinejoin="round">
    <rect x={0} y={-170} width={300} height={170} fill="#E3B676" stroke={OL} strokeWidth={6} />
    <rect x={24} y={-120} width={252} height={70} fill="#7A4B26" stroke={OL} strokeWidth={5} />
    {/* rak jajanan */}
    {[0, 1, 2, 3, 4, 5, 6].map((i) => (
      <rect key={i} x={36 + i * 33} y={-112} width={22} height={34} rx={4} fill={['#D0212A', '#F4D03F', '#4A8BD6', '#F277A8', '#3E8E41', '#FFFFFF', '#DAA53E'][i]} stroke={OL} strokeWidth={3} />
    ))}
    <rect x={14} y={-52} width={272} height={16} fill="#B84A39" stroke={OL} strokeWidth={5} />
    {/* kanopi belang */}
    <path d="M -18 -170 L 318 -170 L 296 -226 L 4 -226 Z" fill="#FFFFFF" stroke={OL} strokeWidth={6} />
    {[0, 2, 4].map((i) => (
      <path key={i} d={`M ${4 + i * 58.4} -226 L ${4 + (i + 1) * 58.4} -226 L ${-18 + (i + 1) * 67.2} -170 L ${-18 + i * 67.2} -170 Z`} fill="#D0212A" />
    ))}
    <rect x={70} y={-262} width={160} height={36} rx={10} fill="#FFF7E0" stroke={OL} strokeWidth={5} />
    <text x={150} y={-235} textAnchor="middle" fontSize={26} fontWeight={900} fill={OL} fontFamily="'Baloo 2','Segoe UI',Arial,sans-serif">WARUNG</text>
  </g>
);

export const RoadBg: React.FC<{t: number; speed: number; variant: 'warung' | 'street' | 'low'}> = ({t, speed, variant}) => {
  const far = mod(t * speed * 0.15, PER);
  const mid = mod(t * speed * 0.45, PER);
  const gnd = mod(t * speed, PER);
  const cloud = (base: number) => mod(base + t * 0.5, 1800) - 360;
  const pebbles: [number, number, number, number][] = [
    [90, 1330, 14, 8], [210, 1480, 9, 6], [350, 1760, 16, 9], [470, 1390, 8, 5], [610, 1540, 12, 7], [720, 1800, 18, 10], [840, 1350, 10, 6],
    [980, 1690, 13, 8], [1100, 1450, 9, 6], [1210, 1830, 15, 9], [1320, 1580, 11, 7], [260, 1700, 7, 5], [560, 1260, 7, 4], [930, 1560, 8, 5],
  ];
  const k = variant === 'low' ? 1.9 : 1;
  return (
    <SVGBox>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8FD3F0" />
          <stop offset="1" stopColor="#FFF0C9" />
        </linearGradient>
      </defs>
      <rect x={-200} y={-200} width={1480} height={1260} fill="url(#sky)" />
      <circle cx={880} cy={230} r={92} fill="#FFE27A" stroke="#F3C73A" strokeWidth={8} />
      <Cloud x={cloud(100)} y={200} s={1.1} />
      <Cloud x={cloud(900)} y={360} s={0.8} />
      <Cloud x={cloud(1500)} y={140} s={0.9} />
      {/* bukit jauh */}
      {[-1, 0, 1].map((c) => (
        <g key={c} transform={`translate(${c * PER - far},0)`}>
          <path d="M0 1030 Q 160 840 340 1000 Q 470 900 620 1010 Q 800 810 980 1010 Q 1160 900 1300 1000 Q 1380 960 1440 1030 L1440 1100 L0 1100Z" fill="#8FBF8A" stroke="#6FA06C" strokeWidth={5} />
        </g>
      ))}
      {/* rumah & pohon kelapa */}
      {[-1, 0, 1].map((c) => (
        <g key={c} transform={`translate(${c * PER - mid},0)`}>
          {variant === 'warung' && c === 0 && <Warung x={80} y={1070} />}
          <House x={variant === 'warung' ? 470 : 90} y={1068} wall="#F7E4B8" roof="#C65A3B" />
          <Coconut x={variant === 'warung' ? 440 : 380} y={1076} sc={0.95} />
          <House x={760} y={1068} wall="#CFE8D2" roof="#B84A39" w={230} h={160} />
          <Coconut x={1040} y={1076} sc={1.05} />
          <House x={1150} y={1068} wall="#F2C9A5" roof="#A8452F" w={200} h={140} />
        </g>
      ))}
      {/* tepi rumput */}
      <rect x={-200} y={1060} width={1480} height={140} fill="#7DBB5C" />
      <rect x={-200} y={1060} width={1480} height={10} fill="#5E9C44" />
      {[-1, 0, 1].map((c) => (
        <g key={c} transform={`translate(${c * PER - gnd * 0.9},0)`}>
          {[60, 200, 330, 470, 590, 720, 860, 980, 1110, 1250, 1380].map((x, i) => (
            <path key={i} d={`M ${x} 1190 q -6 -44 -22 -56 q 18 8 24 28 q 4 -34 18 -48 q -4 34 -2 76 z`} fill={i % 2 ? '#3E8E41' : '#4FA24A'} stroke={OL} strokeWidth={3} />
          ))}
        </g>
      ))}
      {/* jalan aspal */}
      <rect x={-200} y={1190} width={1480} height={930} fill="#6E6E78" />
      <rect x={-200} y={1190} width={1480} height={16} fill="#4A4A52" />
      <rect x={-200} y={1206} width={1480} height={26} fill="#E9E2CF" opacity={0.9} />
      {[-1, 0, 1].map((c) => (
        <g key={c} transform={`translate(${c * PER - gnd},0)`}>
          {/* garis putus-putus tengah jalan */}
          {Array.from({length: 6}).map((_, i) => (
            <rect key={i} x={i * 240 + 20} y={1892} width={140} height={20} rx={8} fill="#F6F1DE" />
          ))}
          {/* tambalan & retak */}
          <path d="M120 1420 q 60 -20 120 6" stroke="#55555D" strokeWidth={5} fill="none" strokeLinecap="round" />
          <path d="M860 1520 q 50 14 110 -8 q 20 -10 40 4" stroke="#55555D" strokeWidth={5} fill="none" strokeLinecap="round" />
          <rect x={470} y={1650} width={170} height={56} rx={18} fill="#60606A" />
          {pebbles.map(([x, y, rx, ry], i) => (
            <g key={i}>
              <ellipse cx={x} cy={y + ry * 0.8 * k} rx={rx * k * 1.1} ry={ry * k * 0.4} fill="#00000022" />
              <ellipse cx={x} cy={y} rx={rx * k} ry={ry * k} fill={i % 3 ? '#B7B3A8' : '#9C9890'} stroke="#3C3A36" strokeWidth={3} />
            </g>
          ))}
          {variant === 'low' &&
            [[300, 1860], [790, 1880], [1190, 1850]].map(([x, y], i) => (
              <path key={i} d={`M ${x} ${y} l 22 -50 l 18 50 z`} fill="#8E8A82" stroke="#3C3A36" strokeWidth={4} strokeLinejoin="round" />
            ))}
        </g>
      ))}
    </SVGBox>
  );
};

// ------------------------------------------------------------------ TERAS RUMAH (C4 & C5)
const Chair: React.FC<{part: 'back' | 'front'}> = ({part}) =>
  part === 'back' ? (
    <g stroke={OL} strokeWidth={6} strokeLinejoin="round">
      <rect x={812} y={1190} width={24} height={300} fill="#A8743F" />
      <rect x={996} y={1190} width={24} height={300} fill="#A8743F" />
      {[1210, 1280, 1350].map((y) => (
        <rect key={y} x={836} y={y} width={160} height={44} rx={8} fill="#C58B4E" />
      ))}
      <rect x={824} y={1500} width={18} height={92} fill="#8B5A2B" />
      <rect x={990} y={1500} width={18} height={92} fill="#8B5A2B" />
    </g>
  ) : (
    <g stroke={OL} strokeWidth={6} strokeLinejoin="round">
      <rect x={786} y={1466} width={268} height={40} rx={10} fill="#D79A58" />
      <rect x={796} y={1506} width={26} height={134} rx={6} fill="#A8743F" />
      <rect x={1018} y={1506} width={26} height={134} rx={6} fill="#A8743F" />
    </g>
  );
export const PorchChairFront = () => (
  <SVGBox>
    <Chair part="front" />
  </SVGBox>
);

export const PorchBg: React.FC = () => {
  const vx = 540;
  const vy = 700;
  const topY = 1140;
  const botY = 2120;
  const ys = [1140, 1215, 1305, 1410, 1535, 1680, 1850, 2060];
  return (
    <SVGBox>
      <rect x={-200} y={-200} width={1480} height={1350} fill="#F4E4C1" />
      <rect x={-200} y={-200} width={1480} height={150} fill="#C65A3B" />
      <rect x={-200} y={-52} width={1480} height={26} fill="#8B4A2B" stroke={OL} strokeWidth={5} />
      {/* panel bawah dinding */}
      <rect x={-200} y={880} width={1480} height={270} fill="#E7C98F" stroke={OL} strokeWidth={5} />
      {/* pintu */}
      <rect x={20} y={380} width={310} height={770} fill="#9B6B3E" stroke={OL} strokeWidth={8} />
      <rect x={58} y={420} width={110} height={300} fill="#B8814C" stroke={OL} strokeWidth={5} />
      <rect x={182} y={420} width={110} height={300} fill="#B8814C" stroke={OL} strokeWidth={5} />
      <rect x={58} y={760} width={234} height={330} fill="#B8814C" stroke={OL} strokeWidth={5} />
      <circle cx={286} cy={790} r={14} fill="#DAA53E" stroke={OL} strokeWidth={4} />
      {/* jendela */}
      <rect x={640} y={380} width={320} height={420} fill="#CFEFF7" stroke="#7A4B26" strokeWidth={14} />
      <path d="M800 380 V800 M640 590 H960" stroke="#7A4B26" strokeWidth={10} />
      <path d="M650 390 L760 390 L650 520 Z" fill="#FFFFFF" opacity={0.45} />
      <path d="M626 372 q 40 120 8 440 h 60 q 0 -280 -20 -440 z" fill="#F277A8" stroke={OL} strokeWidth={5} />
      {/* tanaman pot */}
      <g stroke={OL} strokeWidth={5} strokeLinejoin="round">
        <path d="M372 1040 Q 380 1010 420 1010 Q 460 1010 468 1040 L 456 1140 L 384 1140 Z" fill="#B84A39" />
        <path d="M420 1010 C 380 940 340 930 330 880 C 380 900 410 940 420 1010Z M420 1010 C 430 930 470 900 500 860 C 490 920 460 960 420 1010Z M420 1010 C 420 940 430 890 420 840 C 450 890 450 950 420 1010Z" fill="#3E8E41" />
      </g>
      {/* lantai keramik berperspektif */}
      <rect x={-200} y={topY} width={1480} height={botY - topY + 100} fill="#EBDDBC" />
      <rect x={-200} y={topY} width={1480} height={14} fill="#B59E6E" />
      {Array.from({length: 13}).map((_, i) => {
        const xb = -740 + i * 220;
        const xt = vx + (xb - vx) * ((topY - vy) / (botY - vy));
        return <line key={i} x1={xt} y1={topY} x2={xb} y2={botY} stroke="#CDBE9B" strokeWidth={5} />;
      })}
      {ys.map((y) => (
        <line key={y} x1={-200} y1={y} x2={1280} y2={y} stroke="#CDBE9B" strokeWidth={5} />
      ))}
      {/* keset */}
      <rect x={310} y={1745} width={460} height={110} rx={16} fill="#9C5B3B" stroke={OL} strokeWidth={6} />
      <path d="M340 1775 H740 M340 1800 H740 M340 1825 H740" stroke="#C99264" strokeWidth={6} strokeLinecap="round" />
      <Chair part="back" />
    </SVGBox>
  );
};
