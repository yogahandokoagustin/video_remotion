import React from 'react';
import {GROUND_Y} from '../lib/motion';
export const W = 1080;
export const H = 1920;
const OL = '#4A2C18';
export type KMode = 'day' | 'night' | 'dark' | 'bright';
const PAL = {
  day: {wall: '#FFF0CC', tile: '#FFD99A', floor: '#D9A066', floor2: '#C98B52', cab: '#E8B97C', sky: '#9AD8F5'},
  night: {wall: '#34467E', tile: '#3E5290', floor: '#4B4470', floor2: '#40395F', cab: '#5C6AA8', sky: '#141B3F'},
  dark: {wall: '#262F5C', tile: '#2E3A6E', floor: '#3A3560', floor2: '#322E54', cab: '#46538A', sky: '#0E1330'},
  bright: {wall: '#FFF3C8', tile: '#FFE2A0', floor: '#DDA566', floor2: '#CC8F54', cab: '#EDBE80', sky: '#9AD8F5'},
};
/** posisi sendok: {x,y,rot,show} */
export const SPOON_REST = {x: 742, y: 947};
export const SPOON_FLOOR = {x: 640, y: 1292};
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const ease = (x: number) => 0.5 - 0.5 * Math.cos(Math.PI * clamp(x, 0, 1));
export const FALLS: [number, number][] = [[1.95, 2.55], [4.25, 4.95], [12.95, 14.75]];
export function spoonAt(t: number) {
  const R = {x: SPOON_REST.x, y: SPOON_REST.y, rot: 0};
  // jatuh: percepatan; di lantai: memantul kecil lalu diam
  for (const [a, b] of FALLS) {
    const nudge = a === 12.95 ? clamp((t - 12.45) / 0.5, 0, 1) : 0;
    if (a === 12.95 && t >= 12.45 && t < a) return {x: lerp(R.x, R.x - 38, ease(nudge)), y: R.y + 4 * ease(nudge), rot: -22 * ease(nudge)};
    if (t >= a && t < b) {
      const u = (t - a) / (b - a);
      const e = a === 12.95 ? Math.pow(u, 1.8) : u * u;
      const x0 = a === 12.95 ? R.x - 38 : R.x;
      return {x: lerp(x0, SPOON_FLOOR.x + 40, e), y: lerp(R.y, SPOON_FLOOR.y, e), rot: lerp(a === 12.95 ? -22 : 0, -460, e)};
    }
    const resumeOnCounter = a === 1.95 ? 4.1 : a === 4.25 ? 8.75 : 35.6;
    if (t >= b && t < resumeOnCounter) {
      const k = t - b, bounce = k < 0.38 ? Math.abs(Math.sin(k * 8.3)) * 46 * Math.exp(-k * 5) : 0;
      return {x: SPOON_FLOOR.x + 40 - Math.min(1, k * 2) * 26, y: SPOON_FLOOR.y - bounce, rot: -460 - 40 * Math.min(1, k * 3)};
    }
  }
  return R;
}
export const Spoon: React.FC<{x: number; y: number; rot: number}> = ({x, y, rot}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(1.35)`}>
    <rect x={-2} y={-8} width={92} height={13} rx={6.5} fill="#D7DDE6" stroke={OL} strokeWidth={4} />
    <ellipse cx={-26} cy={-2} rx={30} ry={19} fill="#E6EBF2" stroke={OL} strokeWidth={4.5} />
    <ellipse cx={-33} cy={-8} rx={12} ry={6} fill="#fff" opacity={0.75} />
  </g>
);

export const Ibu: React.FC<{x: number; y: number; s: number; t: number}> = ({x, y, s, t}) => {
  const sw = Math.sin(t * 9) * 5;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={2} rx={110} ry={16} fill="rgba(0,0,0,0.28)" />
      <rect x={-34} y={-70} width={26} height={70} rx={10} fill="#E0AC84" stroke={OL} strokeWidth={6} />
      <rect x={10} y={-70} width={26} height={70} rx={10} fill="#E0AC84" stroke={OL} strokeWidth={6} />
      <path d="M-86,-60 Q-100,-330 -60,-420 H60 Q100,-330 86,-60 Q0,-30 -86,-60Z" fill="#E8789A" stroke={OL} strokeWidth={7} />
      {[[-40, -300], [30, -250], [-20, -180], [50, -340], [-50, -130], [40, -110]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={9} fill="#FFE9F0" />)}
      {/* lengan kiri turun, lengan kanan angkat sandal */}
      <path d="M-70,-380 Q-120,-300 -96,-230" stroke="#E0AC84" strokeWidth={30} strokeLinecap="round" fill="none" />
      <path d="M-70,-380 Q-120,-300 -96,-230" stroke={OL} strokeWidth={4} strokeLinecap="round" fill="none" opacity={0} />
      <g transform={`rotate(${sw} 70 -380)`}>
        <path d="M70,-380 Q150,-440 140,-520" stroke="#E0AC84" strokeWidth={30} strokeLinecap="round" fill="none" />
        <g transform="translate(140 -548) rotate(-18)">
          <ellipse rx={30} ry={52} fill="#F59A2F" stroke={OL} strokeWidth={6} />
          <path d="M-18,-6 Q0,-34 18,-6" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" />
        </g>
      </g>
      <g transform="translate(0 -500)">
        <circle cx={0} cy={-70} r={46} fill="#3A2A22" stroke={OL} strokeWidth={6} />
        <ellipse rx={80} ry={76} fill="#E0AC84" stroke={OL} strokeWidth={7} />
        <path d="M-80,-12 Q-70,-84 0,-84 Q70,-84 80,-12 Q50,-48 0,-50 Q-50,-48 -80,-12Z" fill="#3A2A22" stroke={OL} strokeWidth={5} />
        <circle cx={-30} cy={6} r={14} fill="#fff" stroke={OL} strokeWidth={4} /><circle cx={30} cy={6} r={14} fill="#fff" stroke={OL} strokeWidth={4} />
        <circle cx={-26} cy={8} r={6} fill="#2A1810" /><circle cx={26} cy={8} r={6} fill="#2A1810" />
        <path d="M-52,-14 L-14,-2 M52,-14 L14,-2" stroke={OL} strokeWidth={8} strokeLinecap="round" />
        <path d="M-22,46 Q0,34 22,46" stroke={OL} strokeWidth={6} fill="none" strokeLinecap="round" />
        <ellipse cx={-56} cy={28} rx={14} ry={9} fill="#F2857A" opacity={0.55} /><ellipse cx={56} cy={28} rx={14} ry={9} fill="#F2857A" opacity={0.55} />
        <path d="M-4,-40 l4,-12 l4,12" stroke="#FFD84A" strokeWidth={0} />
      </g>
    </g>
  );
};

export const ShockRings: React.FC<{t: number; t0: number; cx: number; cy: number; col?: string}> = ({t, t0, cx, cy, col = '#FFFFFF'}) => {
  const k = t - t0;
  if (k < 0 || k > 1.5) return null;
  return (
    <g>
      {[0, 0.16, 0.32].map((d, i) => {
        const u = clamp((k - d) / 1.1, 0, 1);
        if (u <= 0 || u >= 1) return null;
        return <ellipse key={i} cx={cx} cy={cy} rx={40 + u * 620} ry={(40 + u * 620) * 0.7} fill="none" stroke={col} strokeWidth={22 * (1 - u) + 2} opacity={0.75 * (1 - u)} />;
      })}
    </g>
  );
};

export const KitchenBG: React.FC<{t: number; mode: KMode}> = ({t, mode}) => {
  const p = PAL[mode];
  const night = mode === 'night' || mode === 'dark';
  const sp = spoonAt(t);
  const clockA = night ? 0 : 0;
  const bikeX = ((t * 160) % 520) - 100;
  return (
    <g>
      <rect width={W} height={GROUND_Y - 50} fill={p.wall} />
      {/* keramik dinding */}
      {Array.from({length: 7}).map((_, r) => Array.from({length: 10}).map((__, c) => (
        <rect key={`${r}-${c}`} x={c * 112 - (r % 2) * 56} y={640 + r * 88} width={108} height={84} rx={6} fill={p.tile} opacity={0.9} />
      )))}
      <rect x={0} y={0} width={W} height={36} fill={p.cab} stroke={OL} strokeWidth={5} />
      {/* lampu gantung */}
      <g transform="translate(300 0)">
        <path d="M0,0 V74" stroke={OL} strokeWidth={5} />
        <path d="M-62,150 Q-56,86 0,80 Q56,86 62,150Z" fill={mode === 'bright' ? '#FFD84A' : '#8D93B8'} stroke={OL} strokeWidth={6} />
        {mode === 'bright' && <path d="M-62,150 L-300,1250 H300 L62,150Z" fill="#FFF3A8" opacity={0.2} />}
        <ellipse cx={0} cy={152} rx={30} ry={9} fill={mode === 'bright' ? '#FFFBE0' : '#5B6190'} />
      </g>
      {/* jam dinding */}
      <g transform="translate(130 300)">
        <circle r={58} fill="#FFFDF2" stroke={OL} strokeWidth={7} />
        {Array.from({length: 12}).map((_, i) => <path key={i} d="M0,-48 V-41" stroke={OL} strokeWidth={3} transform={`rotate(${i * 30})`} />)}
        <path d="M0,0 V-30" stroke={OL} strokeWidth={5} strokeLinecap="round" transform={`rotate(${night ? 0 : 0})`} />
        <path d="M0,0 V-40" stroke="#E5322D" strokeWidth={3} strokeLinecap="round" transform={`rotate(${(t * 6 * (night ? 1 : 0)) % 360})`} />
        <circle r={5} fill={OL} />
      </g>
      {/* jendela */}
      <g transform="translate(730 300)">
        <rect width={300} height={290} rx={12} fill={p.sky} stroke={OL} strokeWidth={8} />
        {night ? (
          <>
            <circle cx={220} cy={84} r={40} fill="#FFF6C4" /><circle cx={236} cy={74} r={36} fill={p.sky} />
            {[[50, 60], [110, 130], [160, 50], [80, 200], [250, 190]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3 + (i % 2)} fill="#FFF6C4" opacity={0.6 + 0.4 * Math.sin(t * 3 + i)} />)}
            <path d="M0,240 H300 V290 H0Z" fill="#0B0F2A" /><rect x={30} y={200} width={50} height={60} fill="#0B0F2A" /><rect x={200} y={180} width={60} height={80} fill="#0B0F2A" />
          </>
        ) : (
          <>
            <circle cx={225} cy={78} r={36} fill="#FFD84A" />
            <ellipse cx={80} cy={90} rx={56} ry={20} fill="#fff" />
            <path d="M0,230 H300 V290 H0Z" fill="#8C8C98" /><path d="M0,258 H300" stroke="#fff" strokeWidth={5} strokeDasharray="30 22" />
            <g transform={`translate(${bikeX} 214)`}><circle cx={0} cy={22} r={14} fill="#333" /><circle cx={50} cy={22} r={14} fill="#333" /><rect x={6} y={-8} width={44} height={26} rx={8} fill="#E5322D" stroke={OL} strokeWidth={3} /></g>
          </>
        )}
        <path d="M150,0 V290 M0,145 H300" stroke={OL} strokeWidth={6} />
        <rect x={-14} y={290} width={328} height={20} rx={6} fill={p.cab} stroke={OL} strokeWidth={5} />
      </g>
      {/* lantai */}
      <rect y={GROUND_Y - 50} width={W} height={H - GROUND_Y + 50} fill={p.floor} />
      {Array.from({length: 12}).map((_, i) => <path key={i} d={`M0,${GROUND_Y + i * 62}H${W}`} stroke={p.floor2} strokeWidth={5} opacity={0.6} />)}
      {Array.from({length: 7}).map((_, i) => <path key={i} d={`M${i * 190 - 40},${GROUND_Y - 50}V${H}`} stroke={p.floor2} strokeWidth={5} opacity={0.35} />)}
      <rect y={GROUND_Y - 62} width={W} height={16} fill={p.cab} stroke={OL} strokeWidth={4} />
      {/* kulkas */}
      <g transform={`translate(0 ${GROUND_Y - 50 - 610})`}>
        <rect x={-20} width={250} height={610} rx={16} fill={night ? '#B7C3DA' : '#E8EEF2'} stroke={OL} strokeWidth={7} />
        <path d="M-20,230 H230" stroke={OL} strokeWidth={6} />
        <rect x={188} y={60} width={14} height={110} rx={7} fill="#8892A6" stroke={OL} strokeWidth={3} /><rect x={188} y={270} width={14} height={160} rx={7} fill="#8892A6" stroke={OL} strokeWidth={3} />
        <rect x={40} y={70} width={52} height={52} rx={8} fill="#FFD84A" stroke={OL} strokeWidth={4} /><circle cx={130} cy={110} r={22} fill="#E5322D" stroke={OL} strokeWidth={4} />
      </g>
      {/* meja dapur */}
      <g>
        <rect x={690} y={960} width={400} height={GROUND_Y - 50 - 960} fill={p.cab} stroke={OL} strokeWidth={7} />
        <rect x={720} y={1010} width={160} height={190} rx={8} fill="none" stroke={OL} strokeWidth={5} /><rect x={900} y={1010} width={160} height={190} rx={8} fill="none" stroke={OL} strokeWidth={5} />
        <rect x={676} y={934} width={420} height={28} rx={8} fill={night ? '#8A94C4' : '#F4E3C0'} stroke={OL} strokeWidth={7} />
        <g transform="translate(930 934)"><ellipse cy={-20} rx={52} ry={10} fill="#fff" stroke={OL} strokeWidth={4} /><rect x={-34} y={-86} width={68} height={66} rx={12} fill="#E5322D" stroke={OL} strokeWidth={5} /><rect x={-22} y={-100} width={44} height={16} rx={6} fill="#FFD84A" stroke={OL} strokeWidth={4} /></g>
        <g transform="translate(1030 934)"><path d="M-22,0 V-52 H22 V0Z" fill="#8CC7E8" stroke={OL} strokeWidth={4} /></g>
      </g>
      {mode === 'night' && <path d="M730,590 L560,1250 L1010,1250 L1000,590Z" fill="#CFE0FF" opacity={0.07} />}
      <Spoon x={sp.x} y={sp.y} rot={sp.rot} />
      {night && <rect width={W} height={H} fill={mode === 'dark' ? 'rgba(8,10,40,0.28)' : 'rgba(10,16,60,0.14)'} />}
    </g>
  );
};
