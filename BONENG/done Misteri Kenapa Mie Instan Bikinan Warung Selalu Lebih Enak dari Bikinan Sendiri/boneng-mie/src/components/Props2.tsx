import React from 'react';
const OL = '#4A2C18';
const steamPath = (x: number, ph: number, h: number) => `M${x},${-60 - ph * h} q14,-18 0,-36 q-14,-18 0,-36`;

export const BowlProp: React.FC<{t: number; steam?: number; sad?: boolean}> = ({t, steam = 1, sad}) => (
  <g>
    {steam > 0 && [-34, 0, 34].map((x, i) => {
      const ph = (t * 0.8 + i / 3) % 1;
      return <path key={i} d={steamPath(x, ph, 40)} stroke={sad ? '#C9C9C9' : '#FFFFFF'} strokeWidth={9} fill="none" strokeLinecap="round" opacity={(1 - ph) * 0.9 * steam} />;
    })}
    <path d="M-92,-16 Q-92,66 0,66 Q92,66 92,-16Z" fill="#FFF4E3" stroke={OL} strokeWidth={8} />
    <path d="M-60,70 H60" stroke={OL} strokeWidth={8} strokeLinecap="round" />
    <ellipse cx={0} cy={-16} rx={92} ry={22} fill="#F2D27A" stroke={OL} strokeWidth={7} />
    <path d="M-66,-20 q14,-16 28,0 t28,0 t28,0 t28,0 t28,0" stroke="#D9A93A" strokeWidth={8} fill="none" strokeLinecap="round" />
    <g transform="translate(34 -22)"><circle r={19} fill="#fff" stroke={OL} strokeWidth={5} /><circle r={8} fill="#F6A82C" /></g>
    <path d="M-50,-30 l6,-8 M-30,-34 l6,-8" stroke="#6DBE6E" strokeWidth={6} strokeLinecap="round" />
  </g>
);

export const PackProp: React.FC<{t: number}> = ({t}) => (
  <g transform={`rotate(${Math.sin(t * 3) * 5})`}>
    <rect x={-70} y={-96} width={140} height={190} rx={12} fill="#F4B43A" stroke={OL} strokeWidth={8} />
    <rect x={-70} y={-96} width={140} height={52} rx={12} fill="#E5322D" stroke={OL} strokeWidth={8} />
    <text y={-58} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={40} fill="#FFF3C2">MIE</text>
    <path d="M-44,0 q22,-24 44,0 t44,0" stroke="#7A1816" strokeWidth={7} fill="none" strokeLinecap="round" />
    <circle cx={0} cy={50} r={26} fill="#fff" stroke={OL} strokeWidth={5} /><circle cx={0} cy={50} r={11} fill="#F6A82C" />
    <path d="M-70,-96 l10,-14 l10,14 l10,-14 l10,14 l10,-14 l10,14 l10,-14 l10,14 l10,-14 l10,14" stroke={OL} strokeWidth={5} fill="none" strokeLinejoin="round" />
  </g>
);

export const SachetProp: React.FC<{t: number}> = ({t}) => (
  <g>
    {[[-60, -6, -12], [0, 8, 4], [60, -4, 14]].map(([x, y, r], i) => (
      <g key={i} transform={`translate(${x} ${y + Math.sin(t * 3 + i) * 6}) rotate(${r})`}>
        <rect x={-34} y={-62} width={68} height={124} rx={6} fill={['#E5322D', '#F6C945', '#6DBE6E'][i]} stroke={OL} strokeWidth={7} />
        <path d="M-34,-62 l7,-9 l7,9 l7,-9 l7,9 l7,-9 l7,9 l7,-9" stroke={OL} strokeWidth={5} fill="none" strokeLinejoin="round" />
        <circle cy={0} r={18} fill="#fff" stroke={OL} strokeWidth={4} />
        <path d="M-8,0 h16 M0,-8 v16" stroke={['#E5322D', '#F28C28', '#2E7D32'][i]} strokeWidth={6} strokeLinecap="round" />
      </g>
    ))}
    <text y={108} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={40} fill="#E5322D" stroke="#fff" strokeWidth={8} paintOrder="stroke">sama!</text>
  </g>
);

export const TimerProp: React.FC<{t: number; t0: number}> = ({t, t0}) => {
  const u = Math.max(0, Math.min(1, (t - t0) / 1.6));
  const sec = Math.round(180 - u * 180);
  const m = Math.floor(sec / 60), s = sec % 60;
  return (
    <g transform={`rotate(${Math.sin(t * 20) * (u > 0.97 ? 5 : 0)})`}>
      <rect x={-18} y={-112} width={36} height={22} rx={6} fill="#B9C0C8" stroke={OL} strokeWidth={6} />
      <circle r={86} fill="#FFFDF2" stroke={OL} strokeWidth={8} />
      <circle r={70} fill="none" stroke="#E5322D" strokeWidth={5} strokeDasharray="8 10" />
      <text y={14} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={46} fill={OL}>{m}:{String(s).padStart(2, '0')}</text>
      <path d="M0,0 V-56" stroke="#E5322D" strokeWidth={6} strokeLinecap="round" transform={`rotate(${u * 1080})`} />
      <text y={52} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={700} fontSize={26} fill="#7A1816">3 menit</text>
    </g>
  );
};

export const PotProp: React.FC<{t: number}> = ({t}) => (
  <g>
    {[-30, 10, 50].map((x, i) => {
      const ph = (t * 0.9 + i / 3) % 1;
      return <path key={i} d={steamPath(x, ph, 40)} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={(1 - ph) * 0.9} />;
    })}
    <path d="M-86,-40 H86 L76,60 H-76Z" fill="#B9C0C8" stroke={OL} strokeWidth={8} strokeLinejoin="round" />
    <rect x={-96} y={-58} width={192} height={26} rx={12} fill="#D5DAE0" stroke={OL} strokeWidth={7} />
    <rect x={-140} y={-24} width={54} height={16} rx={8} fill="#6B4A32" stroke={OL} strokeWidth={5} />
    <rect x={86} y={-24} width={54} height={16} rx={8} fill="#6B4A32" stroke={OL} strokeWidth={5} />
    <path d="M-52,-20 v50" stroke="#E8EBEE" strokeWidth={9} strokeLinecap="round" opacity={0.75} />
  </g>
);

export const MagnifierProp: React.FC<{t: number; withPot?: boolean}> = ({t, withPot}) => (
  <g transform={`rotate(${Math.sin(t * 2.4) * 6})`}>
    {withPot && <g transform="translate(-30 10) scale(0.62)"><PotProp t={t} /></g>}
    <path d="M44,44 L100,100" stroke={OL} strokeWidth={26} strokeLinecap="round" />
    <path d="M44,44 L100,100" stroke="#8B4A2B" strokeWidth={14} strokeLinecap="round" />
    <circle cx={-6} cy={-6} r={64} fill="rgba(191,229,245,0.55)" stroke={OL} strokeWidth={10} />
    <circle cx={-6} cy={-6} r={64} fill="none" stroke="#D5DAE0" strokeWidth={4} transform="scale(0.88)" opacity={0.8} />
    <path d="M-40,-30 q10,-18 30,-22" stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.9} />
    {!withPot && <text x={-6} y={22} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={70} fill="#E5322D" stroke="#fff" strokeWidth={8} paintOrder="stroke">?</text>}
  </g>
);

export const AromaProp: React.FC<{t: number}> = ({t}) => (
  <g>
    <g transform="translate(0 30) scale(0.8)"><BowlProp t={t} steam={0} /></g>
    {[-60, 0, 60].map((x, i) => {
      const ph = (t * 1.1 + i / 3) % 1;
      return <path key={i} d={`M${x},${-10 - ph * 90} q26,-22 0,-44 q-26,-22 0,-44 q26,-22 0,-44`} stroke="#F6A82C" strokeWidth={11} fill="none" strokeLinecap="round" opacity={(1 - ph) * 0.95} />;
    })}
    <text y={-130} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={44} fill="#F28C28" stroke="#fff" strokeWidth={8} paintOrder="stroke">wangi!</text>
  </g>
);

export const RumbleProp: React.FC<{t: number; pop: number}> = ({t, pop}) => (
  <g transform={`scale(${pop}) rotate(${Math.sin(t * 36) * 4})`}>
    <circle r={92} fill="#FFD84A" stroke={OL} strokeWidth={8} />
    <path d="M-34,-40 Q-60,-10 -34,24 Q-10,56 22,44 Q56,30 48,-6 Q40,-44 0,-46 Q-16,-46 -34,-40Z" fill="#F9B7A5" stroke={OL} strokeWidth={6} />
    <path d="M-12,-14 q10,12 22,0 M-6,10 q12,14 26,0" stroke={OL} strokeWidth={6} fill="none" strokeLinecap="round" />
    <text y={-98} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={44} fill="#E5322D" stroke="#fff" strokeWidth={8} paintOrder="stroke">KRUYUK!</text>
  </g>
);

export const BubbleProp: React.FC<{t: number; pop: number}> = ({t, pop}) => (
  <g transform={`scale(${pop}) rotate(${Math.sin(t * 3) * 3})`}>
    <path d="M-150,-70 Q-150,-110 -110,-110 H110 Q150,-110 150,-70 V30 Q150,70 110,70 H40 L10,120 L-10,70 H-110 Q-150,70 -150,30Z" fill="#FFFDF2" stroke={OL} strokeWidth={8} strokeLinejoin="round" />
    <text y={-18} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={54} fill="#C8302F">minta dikit</text>
    <text y={42} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={54} fill="#C8302F">dong!</text>
  </g>
);

export const MagicProp: React.FC<{t: number}> = ({t}) => (
  <g>
    <path d="M-70,70 L50,-50" stroke={OL} strokeWidth={22} strokeLinecap="round" />
    <path d="M-70,70 L50,-50" stroke="#6B4A32" strokeWidth={10} strokeLinecap="round" />
    {[[60, -70, 1.6], [96, -20, 1.0], [10, -90, 1.0], [-20, -50, 0.7]].map(([x, y, s], i) => (
      <path key={i} d="M0,-14 L4,-4 L14,0 L4,4 L0,14 L-4,4 L-14,0 L-4,-4Z" transform={`translate(${x} ${y}) rotate(${t * 90 * (i % 2 ? -1 : 1)}) scale(${(s as number) * (1 + Math.sin(t * 6 + i) * 0.15)})`} fill="#FFD84A" stroke={OL} strokeWidth={2.4} strokeLinejoin="round" />
    ))}
    <circle cx={0} cy={0} r={96} fill="none" stroke="#E5322D" strokeWidth={13} opacity={0.9} />
    <path d="M-68,-68 L68,68" stroke="#E5322D" strokeWidth={13} strokeLinecap="round" opacity={0.9} />
  </g>
);
