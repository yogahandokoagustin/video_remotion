import React from 'react';
export const W = 1080;
export const H = 1920;
const OL = '#4A2C18';
const rr = (x: number, y: number, w: number, h: number, r: number, fill: string, sw = 6) => <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={OL} strokeWidth={sw} />;
const P = {
  bright: {wall: '#FFE7B0', stripe: '#FFD98F', ceil: '#FFF6DA', floor: '#C98B52', wood: '#B97B45', wood2: '#9C6234', pillow: '#FFFFFF', sheet: '#FFF3D6', blanket: '#5FA8D8', dot: '#FFFFFF', curtain: '#E5646A', sky: '#162052', glass: '#FFF6C4'},
  dark: {wall: '#27335F', stripe: '#2F3D70', ceil: '#202A52', floor: '#2D2748', wood: '#4C3B5E', wood2: '#3C2E4E', pillow: '#C9D2F0', sheet: '#9FA9D2', blanket: '#3B6A96', dot: '#B7C6EA', curtain: '#7E3E58', sky: '#0B1033', glass: '#E8EEFF'},
};
export const BedroomBG: React.FC<{t: number; bright: boolean; panX: number; panY: number}> = ({t, bright, panX, panY}) => {
  const c = bright ? P.bright : P.dark;
  return (
    <g>
      <g transform={`translate(${panX} ${panY})`}>
        {/* dinding + ceiling meluas untuk panning */}
        <rect x={-700} y={-700} width={2480} height={2700} fill={c.wall} />
        {Array.from({length: 22}).map((_, i) => <rect key={i} x={-700 + i * 120} y={-700} width={60} height={2700} fill={c.stripe} />)}
        <rect x={-700} y={-700} width={2480} height={880} fill={c.ceil} />
        <path d="M-700,180 H1780" stroke={OL} strokeWidth={8} />
        {/* lampu gantung (terlihat saat kamera mendongak) */}
        <g transform="translate(540 -150)">
          <path d="M0,-500 V60" stroke={OL} strokeWidth={6} />
          <path d="M-90,150 Q-80,70 0,62 Q80,70 90,150Z" fill={bright ? '#FFD84A' : '#7F86B0'} stroke={OL} strokeWidth={7} />
          <ellipse cy={152} rx={44} ry={12} fill={bright ? '#FFFBE0' : '#515883'} />
          {bright && <path d="M-90,150 L-420,780 H420 L90,150Z" fill="#FFF3A8" opacity={0.18} />}
        </g>
        <path d="M-60,180 q40,60 90,70 M1000,180 q-60,40 -100,110" stroke="#C9C9D6" strokeWidth={3} fill="none" opacity={0.7} />
        {/* jendela + tirai */}
        <g transform="translate(90 470)">
          {rr(0, 0, 280, 400, 14, c.sky, 9)}
          <circle cx={200} cy={110} r={44} fill={c.glass} /><circle cx={218} cy={100} r={40} fill={c.sky} />
          {[[60, 90], [120, 190], [70, 280], [210, 300]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3.5} fill={c.glass} opacity={0.5 + 0.5 * Math.sin(t * 3 + i)} />)}
          <path d="M140,0 V400 M0,200 H280" stroke={OL} strokeWidth={7} />
          {rr(-40, 0, 90, 440, 20, c.curtain, 7)}{rr(230, 0, 90, 440, 20, c.curtain, 7)}
          {rr(-30, 400, 340, 26, 8, c.wood, 6)}
        </g>
        {/* bingkai foto */}
        <g transform="translate(790 520)">
          {rr(0, 0, 210, 170, 10, '#B97B45', 8)}{rr(18, 18, 174, 134, 6, bright ? '#BFE6FF' : '#46608F', 4)}
          <circle cx={105} cy={70} r={24} fill="#FFD84A" opacity={bright ? 1 : 0.7} /><path d="M18,152 L80,100 L120,130 L160,90 L192,150Z" fill="#4FA66A" />
        </g>
        {/* jam dinding */}
        <g transform="translate(205 330)">
          <circle r={62} fill="#FFFDF2" stroke={OL} strokeWidth={8} />
          {Array.from({length: 12}).map((_, i) => <path key={i} d="M0,-52 V-44" stroke={OL} strokeWidth={4} transform={`rotate(${i * 30})`} />)}
          <path d="M0,0 V-34" stroke={OL} strokeWidth={6} strokeLinecap="round" /><path d="M0,0 H26" stroke={OL} strokeWidth={5} strokeLinecap="round" transform="rotate(-60)" /><circle r={6} fill={OL} />
        </g>
        {/* poster kiri (muncul saat pan) */}
        <g transform="translate(-420 560)">{rr(0, 0, 220, 300, 10, '#FFF', 8)}<circle cx={110} cy={120} r={60} fill="#FF8A5C" /><path d="M20,260 H200" stroke={OL} strokeWidth={8} strokeLinecap="round" /></g>
        {/* pintu kanan (muncul saat pan) + saklar */}
        <g transform="translate(1150 380)">{rr(0, 0, 340, 900, 12, c.wood, 9)}{rr(36, 60, 268, 360, 8, c.wood2, 5)}{rr(36, 480, 268, 340, 8, c.wood2, 5)}<circle cx={290} cy={500} r={16} fill="#FFD84A" stroke={OL} strokeWidth={5} /></g>
        <g transform="translate(1042 935)">{rr(-34, -62, 68, 124, 12, '#FFFFFF', 7)}<rect x={-16} y={-36} width={32} height={72} rx={7} fill={bright ? '#E5322D' : '#7A7A8A'} stroke={OL} strokeWidth={4} /><rect x={-16} y={bright ? -36 : 2} width={32} height={34} rx={7} fill={bright ? '#FF8A7A' : '#B5B5C5'} /></g>
      </g>
      {/* tempat tidur: papan kepala */}
      {rr(70, 720, 940, 640, 40, c.wood, 9)}{rr(120, 770, 840, 540, 30, c.wood2, 6)}
      {/* bantal */}
      <g>{rr(120, 1010, 360, 190, 56, c.pillow, 7)}{rr(600, 1010, 360, 190, 56, c.pillow, 7)}<path d="M180,1100 q90,-26 200,0 M660,1100 q90,-26 200,0" stroke={OL} strokeWidth={4} fill="none" opacity={0.35} /></g>
      {/* permukaan kasur + sisi depan */}
      <path d="M40,1345 L120,1285 H960 L1040,1345Z" fill={c.sheet} stroke={OL} strokeWidth={7} strokeLinejoin="round" />
      {rr(40, 1345, 1000, 170, 22, c.sheet, 8)}
      {rr(30, 1510, 1020, 140, 26, c.wood, 9)}
      <rect x={0} y={1650} width={W} height={270} fill={c.floor} />
    </g>
  );
};
/** selimut penutup (digambar di depan Boneng saat duduk) */
export const Blanket: React.FC<{top: number; bright: boolean}> = ({top, bright}) => {
  const c = bright ? P.bright : P.dark;
  const bot = 1515;
  const bump = [[150, 0], [330, -22], [520, -8], [720, -26], [900, -4]];
  return (
    <g>
      <path d={`M40,${bot} V${top + 30} Q60,${top} 150,${top} ${bump.map(([x, dy]) => `Q${x},${top + dy - 14} ${x + 60},${top + dy}`).join(' ')} Q1020,${top} 1040,${top + 30} V${bot} Z`} fill={c.blanket} stroke={OL} strokeWidth={8} strokeLinejoin="round" />
      {Array.from({length: 7}).map((_, r) => Array.from({length: 8}).map((__, k) => (top + 90 + r * 70 < bot - 20) ? <circle key={`${r}-${k}`} cx={110 + k * 120 + (r % 2) * 60} cy={top + 90 + r * 70} r={11} fill={c.dot} opacity={0.75} /> : null))}
      <path d={`M60,${top + 50} Q540,${top + 80} 1020,${top + 50}`} stroke={OL} strokeWidth={5} fill="none" opacity={0.35} />
    </g>
  );
};
export const BunchedBlanket: React.FC<{bright: boolean}> = ({bright}) => {
  const c = bright ? P.bright : P.dark;
  return (
    <g>
      <path d="M60,1340 Q60,1230 170,1240 Q260,1200 330,1270 Q380,1320 340,1346 Z" fill={c.blanket} stroke={OL} strokeWidth={8} strokeLinejoin="round" />
      <path d="M120,1300 q60,-40 140,-6" stroke={OL} strokeWidth={5} fill="none" opacity={0.4} />
      <path d="M80,1346 Q70,1430 90,1500" stroke={OL} strokeWidth={0} fill="none" />
    </g>
  );
};
