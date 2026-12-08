import React from 'react';
const OL = '#4A2C18';
const T: React.CSSProperties = {};
/** Properti melayang (top:255px). Semua digambar di kotak 200x200, pusat (0,0). */
export const Radar: React.FC<{t: number}> = ({t}) => {
  const a = (t * 140) % 360;
  const blip = (Math.sin(t * 2.4) + 1) / 2;
  return (
    <g>
      <circle r={96} fill="#17392D" stroke={OL} strokeWidth={7} />
      {[30, 62, 92].map((r) => <circle key={r} r={r} fill="none" stroke="#5FE08B" strokeWidth={2.5} opacity={0.7} />)}
      <path d="M-96,0 H96 M0,-96 V96" stroke="#5FE08B" strokeWidth={2} opacity={0.5} />
      <g transform={`rotate(${a})`}>
        <path d="M0,0 L96,0 A96,96 0 0 0 68,-68 Z" fill="#5FE08B" opacity={0.45} />
        <path d="M0,0 H96" stroke="#9CFFB8" strokeWidth={4} />
      </g>
      <g transform="translate(40 -30)" opacity={0.5 + blip * 0.5}>
        <circle r={14 + blip * 6} fill="none" stroke="#FFD84A" strokeWidth={3} />
        <rect x={-9} y={-9} width={18} height={18} rx={2} fill="#C99A5B" stroke={OL} strokeWidth={2.5} />
      </g>
    </g>
  );
};
export const Clock: React.FC<{t: number}> = ({t}) => (
  <g>
    <circle r={92} fill="#FFFDF2" stroke={OL} strokeWidth={8} />
    {Array.from({length: 12}).map((_, i) => <path key={i} d="M0,-80 V-66" stroke={OL} strokeWidth={5} transform={`rotate(${i * 30})`} strokeLinecap="round" />)}
    <path d="M0,0 V-52" stroke={OL} strokeWidth={9} strokeLinecap="round" transform={`rotate(${(t - 7.3) * 220})`} />
    <path d="M0,0 V-36" stroke="#D63A33" strokeWidth={10} strokeLinecap="round" transform={`rotate(${(t - 7.3) * 18})`} />
    <circle r={9} fill={OL} />
  </g>
);
export const Shampoo: React.FC<{t: number}> = ({t}) => (
  <g transform={`rotate(${Math.sin(t * 5) * 6})`}>
    <rect x={-42} y={-34} width={84} height={120} rx={22} fill="#F28FB8" stroke={OL} strokeWidth={7} />
    <rect x={-24} y={-70} width={48} height={40} rx={8} fill="#FFF3F8" stroke={OL} strokeWidth={6} />
    <rect x={-16} y={-92} width={40} height={24} rx={8} fill="#FFF3F8" stroke={OL} strokeWidth={6} />
    <rect x={-30} y={4} width={60} height={48} rx={10} fill="#FFF3F8" stroke={OL} strokeWidth={4} />
    <path d="M-14,28 q7,-14 14,0 t14,0" stroke="#4A9BE0" strokeWidth={5} fill="none" strokeLinecap="round" />
    {[[-70, -50, 18], [64, -64, 24], [78, 20, 14], [-76, 40, 12]].map(([x, y, r], i) => (
      <circle key={i} cx={x} cy={y + Math.sin(t * 3 + i) * 8} r={r} fill="#FFFFFF" stroke="#9FD0E6" strokeWidth={4} />
    ))}
  </g>
);
export const Horn: React.FC<{t: number; pop: number}> = ({t, pop}) => (
  <g transform={`scale(${pop}) rotate(${Math.sin(t * 40) * 3})`}>
    <circle r={92} fill="#FFD84A" stroke={OL} strokeWidth={8} />
    <path d="M-40,-20 H-10 L36,-52 V52 L-10,20 H-40Z" fill="#E5322D" stroke={OL} strokeWidth={7} strokeLinejoin="round" />
    {[0, 1, 2].map((i) => <path key={i} d={`M${50 + i * 14},${-22 - i * 12} Q${70 + i * 14},0 ${50 + i * 14},${22 + i * 12}`} stroke={OL} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.4 + 0.6 * ((Math.sin(t * 22 - i * 1.2) + 1) / 2)} />)}
    <text y={-98} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={46} fill="#E5322D" stroke="#fff" strokeWidth={8} paintOrder="stroke">TIN TIN!</text>
  </g>
);
export const Alarm: React.FC<{t: number}> = ({t}) => (
  <g transform={`rotate(${Math.sin(t * 38) * 6})`}>
    <circle cx={-52} cy={-70} r={26} fill="#E5322D" stroke={OL} strokeWidth={6} /><circle cx={52} cy={-70} r={26} fill="#E5322D" stroke={OL} strokeWidth={6} />
    <circle r={78} fill="#FFFDF2" stroke={OL} strokeWidth={8} />
    <circle r={64} fill="none" stroke="#E5322D" strokeWidth={5} />
    <path d="M0,0 V-42" stroke={OL} strokeWidth={8} strokeLinecap="round" transform={`rotate(${t * 500})`} />
    <path d="M0,0 V-28" stroke={OL} strokeWidth={9} strokeLinecap="round" transform={`rotate(${t * 40})`} />
    {[-1, 1].map((s) => [0, 1].map((i) => <path key={s + '' + i} d={`M${s * (96 + i * 16)},${-30 + i * 24} l${s * 16},${-8 + i * 10}`} stroke={OL} strokeWidth={6} strokeLinecap="round" />))}
  </g>
);
export const Parcel: React.FC<{t: number}> = ({t}) => (
  <g transform={`rotate(${Math.sin(t * 3) * 4})`}>
    <rect x={-92} y={-62} width={184} height={128} rx={10} fill="#C99A5B" stroke={OL} strokeWidth={8} />
    <rect x={-14} y={-62} width={28} height={128} fill="#E6C58E" stroke={OL} strokeWidth={4} />
    <g transform="translate(-60 -22)">
      <rect width={96} height={58} rx={5} fill="#FFFDF6" stroke={OL} strokeWidth={4} />
      <text x={32} y={40} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={30} fill="#B8483A">No.7</text>
      <path d="M62,30 h20 m-8,-9 l9,9 l-9,9" stroke="#2E7D32" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </g>
);
export const Question: React.FC<{t: number}> = ({t}) => (
  <g transform={`rotate(${Math.sin(t * 4) * 6})`}>
    <circle r={88} fill="#FFD84A" stroke={OL} strokeWidth={8} />
    <text y={36} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={120} fill="#E5322D" stroke="#fff" strokeWidth={10} paintOrder="stroke">?</text>
  </g>
);
export const Pill: React.FC<{text: string; pop: number}> = ({text, pop}) => (
  <g transform={`translate(540 150) scale(${pop})`}>
    <foreignObject x={-480} y={-60} width={960} height={120} style={{overflow: 'visible'}}>
      <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', height: 120}}>
        <div style={{background: '#C8302F', color: '#fff', fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 54, padding: '10px 52px', borderRadius: 999, border: '7px solid #7A1816', whiteSpace: 'nowrap', boxShadow: '0 8px 0 rgba(0,0,0,0.18)', letterSpacing: 0.5}}>{text}</div>
      </div>
    </foreignObject>
  </g>
);
