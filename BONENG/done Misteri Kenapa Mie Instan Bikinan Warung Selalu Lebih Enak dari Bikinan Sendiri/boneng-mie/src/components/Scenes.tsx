import React from 'react';
import {GROUND_Y} from '../lib/motion';
export const W = 1080;
export const H = 1920;
const OL = '#4A2C18';

const Floor: React.FC<{walk: string; band: string; tile?: string}> = ({walk, band, tile}) => (
  <g>
    <rect y={GROUND_Y - 52} width={W} height={106} fill={walk} />
    <rect y={GROUND_Y - 52} width={W} height={8} fill="rgba(0,0,0,0.12)" />
    <rect y={GROUND_Y + 54} width={W} height={H - GROUND_Y - 54} fill={band} />
    <rect y={GROUND_Y + 54} width={W} height={7} fill="rgba(0,0,0,0.18)" />
    {tile && Array.from({length: 10}).map((_, i) => <path key={i} d={`M${i * 130},${GROUND_Y + 60} L${i * 130 + (i % 2 ? 40 : -40)},${H}`} stroke={tile} strokeWidth={5} />)}
  </g>
);

const Steam: React.FC<{x: number; y: number; t: number; n?: number; k?: number}> = ({x, y, t, n = 3, k = 1}) => (
  <g>
    {Array.from({length: n}).map((_, i) => {
      const ph = ((t * 0.7 + i / n) % 1);
      return <path key={i} d={`M${x + i * 26 - 26},${y - ph * 120 * k} q14,-22 0,-44 q-14,-22 0,-44`} stroke="#FFFFFF" strokeWidth={9} fill="none" strokeLinecap="round" opacity={(1 - ph) * 0.8} />;
    })}
  </g>
);

export const Pot: React.FC<{x: number; y: number; r?: number; t: number; steam?: boolean}> = ({x, y, r = 1, t, steam = true}) => (
  <g transform={`translate(${x} ${y}) scale(${r})`}>
    <path d="M-95,-120 H95 L85,0 H-85Z" fill="#B9C0C8" stroke={OL} strokeWidth={6} strokeLinejoin="round" />
    <rect x={-105} y={-136} width={210} height={26} rx={12} fill="#D5DAE0" stroke={OL} strokeWidth={6} />
    <rect x={-150} y={-90} width={56} height={16} rx={8} fill="#6B4A32" stroke={OL} strokeWidth={5} />
    <path d="M-60,-100 v60" stroke="#E8EBEE" strokeWidth={9} strokeLinecap="round" opacity={0.7} />
    {steam && <Steam x={0} y={-140} t={t} n={3} />}
  </g>
);

/* ===== DAPUR RUMAH (variant 0: jendela, 1: meja bungkus mie, 2: kompor) ===== */
export const KitchenBG: React.FC<{f: number; t: number; variant: number}> = ({f, t, variant}) => (
  <g>
    <rect width={W} height={GROUND_Y - 50} fill="#FBE9C9" />
    {Array.from({length: 11}).map((_, i) => <path key={i} d={`M${i * 100},560 V990`} stroke="#EBCFA0" strokeWidth={3} />)}
    {Array.from({length: 5}).map((_, i) => <path key={i} d={`M0,${600 + i * 100} H${W}`} stroke="#EBCFA0" strokeWidth={3} />)}
    {/* lemari atas */}
    <rect x={0} y={170} width={W} height={20} fill="#B97A45" />
    <g>
      <rect x={20} y={190} width={400} height={290} rx={10} fill="#D9A066" stroke={OL} strokeWidth={6} />
      <path d="M220,190 V480" stroke={OL} strokeWidth={5} />
      <circle cx={196} cy={340} r={9} fill="#F6D58A" stroke={OL} strokeWidth={3} /><circle cx={244} cy={340} r={9} fill="#F6D58A" stroke={OL} strokeWidth={3} />
    </g>
    {/* jendela + tirai */}
    <g transform="translate(640 250)">
      <rect width={360} height={330} rx={12} fill="#BFE5F5" stroke={OL} strokeWidth={7} />
      <path d="M180,0 V330 M0,165 H360" stroke={OL} strokeWidth={5} />
      <circle cx={280} cy={80} r={34} fill="#FBE6A4" />
      <path d="M-20,-10 H70 Q50,170 70,340 H-20Z" fill="#E86B5A" stroke={OL} strokeWidth={5} opacity={0.95} />
      <path d="M380,-10 H290 Q310,170 290,340 H380Z" fill="#E86B5A" stroke={OL} strokeWidth={5} opacity={0.95} />
    </g>
    {/* rak toples */}
    <g transform="translate(450 520)">
      <rect width={170} height={14} rx={5} fill="#B97A45" stroke={OL} strokeWidth={4} />
      {[28, 78, 128].map((x, i) => <g key={i}><rect x={x - 16} y={-58} width={32} height={58} rx={9} fill={['#F6C945', '#F28FB8', '#8DD0A8'][i]} stroke={OL} strokeWidth={4} /><rect x={x - 12} y={-68} width={24} height={12} rx={4} fill="#fff" stroke={OL} strokeWidth={3} /></g>)}
    </g>
    {/* meja dapur */}
    <rect x={0} y={1000} width={W} height={252} fill="#E3B27C" stroke={OL} strokeWidth={6} />
    {[0, 1, 2, 3].map((i) => <g key={i}><rect x={30 + i * 262} y={1050} width={230} height={180} rx={10} fill="#D39A62" stroke={OL} strokeWidth={5} /><rect x={125 + i * 262} y={1085} width={40} height={10} rx={5} fill="#F6D58A" stroke={OL} strokeWidth={3} /></g>)}
    <rect x={-10} y={960} width={W + 20} height={50} rx={8} fill="#F4DEB6" stroke={OL} strokeWidth={6} />
    {variant === 0 && (
      <g>
        <g transform="translate(120 960)"><rect x={-50} y={-90} width={100} height={90} rx={16} fill="#F5F5F0" stroke={OL} strokeWidth={5} /><rect x={-34} y={-70} width={68} height={22} rx={6} fill="#E5322D" stroke={OL} strokeWidth={3} /><circle cx={0} cy={-26} r={9} fill="#FFD84A" stroke={OL} strokeWidth={3} /></g>
        <g transform="translate(880 960)"><path d="M-40,0 L40,0 L30,-80 L-30,-80Z" fill="#8CC6E4" stroke={OL} strokeWidth={5} /><rect x={-46} y={-98} width={92} height={22} rx={8} fill="#E5322D" stroke={OL} strokeWidth={5} /></g>
      </g>
    )}
    {variant === 1 && (
      <g>
        {/* bungkus mie & sachet di meja */}
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${640 + i * 130} ${960}) rotate(${(i - 1) * 7})`}>
            <rect x={-44} y={-118} width={88} height={118} rx={8} fill="#F4B43A" stroke={OL} strokeWidth={5} />
            <rect x={-44} y={-118} width={88} height={30} rx={8} fill="#E5322D" stroke={OL} strokeWidth={5} />
            <text y={-52} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={30} fill="#7A1816">MIE</text>
            <path d="M-26,-30 q13,-14 26,0 t26,0" stroke="#7A1816" strokeWidth={4} fill="none" />
          </g>
        ))}
        <Pot x={170} y={960} r={0.9} t={t} steam={false} />
      </g>
    )}
    {variant === 2 && (
      <g>
        <rect x={560} y={900} width={400} height={64} rx={12} fill="#434951" stroke={OL} strokeWidth={6} />
        <circle cx={650} cy={900} r={26} fill="#2E3238" stroke={OL} strokeWidth={4} /><circle cx={870} cy={900} r={26} fill="#2E3238" stroke={OL} strokeWidth={4} />
        <path d="M640,892 q10,-28 20,0 M860,892 q10,-28 20,0" stroke="#4FA3E8" strokeWidth={6} fill="none" />
        <Pot x={760} y={900} r={0.85} t={t} steam={false} />
        <g transform="translate(190 960)">
          <path d="M-90,0 Q-95,-52 -45,-60 H45 Q95,-52 90,0Z" fill="#FFF4E3" stroke={OL} strokeWidth={6} />
          <path d="M-70,-62 q14,-14 28,0 t28,0 t28,0 t28,0" stroke="#E8C26A" strokeWidth={7} fill="none" strokeLinecap="round" />
          <ellipse cx={0} cy={-62} rx={46} ry={12} fill="#F2D27A" stroke={OL} strokeWidth={4} />
        </g>
      </g>
    )}
    <Floor walk="#E1C79A" band="#B99B6D" tile="#9C8765" />
  </g>
);

/* ===== WARKOP ===== */
export const WarkopBG: React.FC<{f: number; t: number; front?: boolean}> = ({f, t, front}) => (
  <g>
    <rect width={W} height={GROUND_Y - 50} fill="#D9A56A" />
    {Array.from({length: 12}).map((_, i) => <path key={i} d={`M${i * 95},0 V${GROUND_Y - 50}`} stroke="#B9814A" strokeWidth={4} />)}
    <rect x={0} y={0} width={W} height={130} fill="#8B4A2B" stroke={OL} strokeWidth={5} />
    {/* papan nama (generik) */}
    <g transform="translate(640 440)">
      <rect width={400} height={120} rx={14} fill="#2F5D8A" stroke={OL} strokeWidth={7} />
      <text x={200} y={78} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={68} fill="#FFF3C2" stroke={OL} strokeWidth={6} paintOrder="stroke">WARKOP</text>
      <path d="M60,0 V-80 M340,0 V-80" stroke={OL} strokeWidth={6} />
    </g>
    {/* renceng sachet kopi */}
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <g key={i} transform={`translate(${60 + i * 78} 600) rotate(${Math.sin(t * 2 + i) * 2})`}>
        <path d="M0,-70 V0" stroke={OL} strokeWidth={3} />
        <rect x={-26} y={0} width={52} height={80} rx={5} fill={['#E5322D', '#F6C945', '#4FA3E8', '#6DBE6E', '#F28FB8', '#F28C28'][i]} stroke={OL} strokeWidth={4} />
        <path d="M-18,30 h36 M-18,46 h24" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.85} />
      </g>
    ))}
    {/* rak gelas */}
    <g transform="translate(60 820)">
      <rect width={430} height={16} rx={6} fill="#8B4A2B" stroke={OL} strokeWidth={5} />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${20 + i * 82},0 l6,-62 h50 l6,62Z`} fill="#CDEBF5" stroke={OL} strokeWidth={4} />)}
    </g>
    {/* counter + kompor */}
    <rect x={500} y={1000} width={600} height={252} fill="#A9622F" stroke={OL} strokeWidth={6} />
    <rect x={480} y={960} width={620} height={50} rx={8} fill="#E8C896" stroke={OL} strokeWidth={6} />
    {[0, 1, 2].map((i) => <rect key={i} x={520 + i * 190} y={1050} width={170} height={170} rx={8} fill="#B97A45" stroke={OL} strokeWidth={5} />)}
    {front ? (
      <g>
        {/* meja makan + mangkuk */}
        <rect x={560} y={900} width={470} height={26} rx={8} fill="#E9C58B" stroke={OL} strokeWidth={6} />
        <rect x={600} y={926} width={22} height={34} fill="#8B4A2B" /><rect x={970} y={926} width={22} height={34} fill="#8B4A2B" />
      </g>
    ) : (
      <g>
        <rect x={700} y={900} width={330} height={60} rx={12} fill="#434951" stroke={OL} strokeWidth={6} />
        <path d="M770,892 q10,-28 20,0 M930,892 q10,-28 20,0" stroke="#4FA3E8" strokeWidth={6} fill="none" />
      </g>
    )}
    <Floor walk="#C79A63" band="#8E6540" tile="#6F4D2F" />
  </g>
);
export {Steam};
