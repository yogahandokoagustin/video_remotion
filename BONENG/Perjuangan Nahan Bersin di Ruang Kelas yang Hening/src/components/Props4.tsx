import React from 'react';
const OL = '#4A2C18';
const FONT = 'Poppins, sans-serif';
const label = (text: string, y = -104, size = 42, fill = '#E5322D') => (
  <text y={y} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={size} fill={fill} stroke="#fff" strokeWidth={9} paintOrder="stroke">{text}</text>
);

const Star: React.FC<{x: number; y: number; s: number; r: number}> = ({x, y, s, r}) => (
  <path d="M0,-14 L4,-4 L14,0 L4,4 L0,14 L-4,4 L-14,0 L-4,-4Z" transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} fill="#FFD84A" stroke={OL} strokeWidth={2.4} strokeLinejoin="round" />
);

/** hidung besar lucu. pinch = dicubit dua jari; twitch = bergetar */
export const NoseProp: React.FC<{t: number; pinch?: boolean; text: string}> = ({t, pinch, text}) => {
  const tw = Math.sin(t * 28) * (pinch ? 1.5 : 3.5);
  return (
    <g transform={`translate(${tw} 0)`}>
      <circle r={102} fill="#FFE9D2" stroke={OL} strokeWidth={9} />
      <path d={pinch ? 'M-34,-60 Q-24,10 -62,52 Q0,80 62,52 Q24,10 34,-60Z' : 'M-38,-60 Q-30,6 -70,48 Q0,86 70,48 Q30,6 38,-60Z'} fill="#E8A57E" stroke={OL} strokeWidth={8} strokeLinejoin="round" />
      <ellipse cx={-26} cy={46} rx={11} ry={15} fill="#7A3E24" /><ellipse cx={26} cy={46} rx={11} ry={15} fill="#7A3E24" />
      <ellipse cx={-70} cy={20} rx={22} ry={13} fill="#F2857A" opacity={0.65} /><ellipse cx={70} cy={20} rx={22} ry={13} fill="#F2857A" opacity={0.65} />
      <path d="M-18,-48 q8,-14 16,-8" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.7} />
      {pinch && (
        <g transform="translate(0 -14)">
          <path d="M-70,-46 L-12,-4 L-22,10 L-82,-30Z M70,-46 L12,-4 L22,10 L82,-30Z" fill="#E0AC84" stroke={OL} strokeWidth={6} strokeLinejoin="round" />
        </g>
      )}
      {!pinch && [0, 1, 2].map((i) => <path key={i} d={`M${-20 + i * 20},${-86 - ((t * 2 + i * 0.3) % 1) * 8} l0,-16`} stroke={OL} strokeWidth={5} strokeLinecap="round" opacity={0.5} />)}
      {label(text)}
    </g>
  );
};

export const ShhProp: React.FC<{t: number}> = ({t}) => (
  <g>
    <circle r={100} fill="#BFD9F2" stroke={OL} strokeWidth={9} />
    <ellipse cx={0} cy={-6} rx={58} ry={64} fill="#E0AC84" stroke={OL} strokeWidth={7} />
    <path d="M-26,34 q26,12 52,0" stroke={OL} strokeWidth={6} fill="none" strokeLinecap="round" />
    <path d="M-6,-14 L-6,50 Q-6,64 8,64 Q22,64 22,50 L22,-14Q22,-24 8,-24 Q-6,-24 -6,-14Z" fill="#E0AC84" stroke={OL} strokeWidth={6} transform="translate(0 6)" />
    <circle cx={-24} cy={-14} r={6} fill="#2A1810" /><circle cx={24} cy={-14} r={6} fill="#2A1810" />
    {[0, 1, 2].map((i) => <text key={i} x={70 + i * 6} y={-60 - i * 24 - Math.sin(t * 3 + i) * 4} fontFamily={FONT} fontWeight={800} fontSize={34 - i * 5} fill="#5A6B8C" opacity={0.9}>z</text>)}
    {label('SSST!')}
  </g>
);

export const PaperProp: React.FC<{t: number}> = ({t}) => (
  <g transform={`rotate(${Math.sin(t * 2) * 3})`}>
    <rect x={-84} y={-100} width={168} height={206} rx={10} fill="#FFFDF2" stroke={OL} strokeWidth={8} />
    <text y={-62} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill="#2F5D8A">UJIAN</text>
    {[-30, -4, 22, 48].map((y, i) => <path key={i} d={`M-56,${y} h${i % 2 ? 90 : 112}`} stroke="#9AA3AE" strokeWidth={6} strokeLinecap="round" />)}
    <g transform={`translate(${30 + Math.sin(t * 9) * 10} ${72 + Math.abs(Math.sin(t * 9)) * 3}) rotate(-35)`}>
      <rect x={-7} y={-64} width={14} height={78} rx={3} fill="#FFD84A" stroke={OL} strokeWidth={5} />
      <path d="M-7,14 L0,32 L7,14Z" fill="#F4D6B0" stroke={OL} strokeWidth={4} />
    </g>
    {label('ulangan!', -118, 40, '#2F5D8A')}
  </g>
);

export const FeatherProp: React.FC<{t: number}> = ({t}) => (
  <g>
    <g transform={`translate(${Math.sin(t * 7) * 26} ${Math.cos(t * 5) * 8}) rotate(${-30 + Math.sin(t * 7) * 18})`}>
      <path d="M0,90 Q-50,0 -6,-90 Q58,-20 0,90Z" fill="#8EC9F0" stroke={OL} strokeWidth={8} strokeLinejoin="round" />
      <path d="M0,96 L0,-72" stroke={OL} strokeWidth={6} strokeLinecap="round" />
      {[-40, -10, 20, 50].map((y, i) => <path key={i} d={`M0,${y} l-24,-12 M0,${y} l24,-14`} stroke="#5AA3D4" strokeWidth={5} strokeLinecap="round" />)}
    </g>
    {[[-80, -30], [86, 20], [-70, 60]].map(([x, y], i) => <path key={i} d={`M${x},${y} l14,-10 M${x},${y} l14,10`} stroke="#E5322D" strokeWidth={6} strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(t * 14 + i)} />)}
    {label('gatal!')}
  </g>
);

export const BombProp: React.FC<{t: number}> = ({t}) => {
  const sp = (t * 12) % 1;
  return (
    <g transform={`scale(${1 + Math.sin(t * 16) * 0.025})`}>
      <circle cy={16} r={78} fill="#3B3F4A" stroke={OL} strokeWidth={9} />
      <path d="M-36,-10 q-12,12 -8,32" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.5} />
      <rect x={-18} y={-72} width={36} height={22} rx={6} fill="#8B8F9A" stroke={OL} strokeWidth={6} />
      <path d="M0,-72 Q18,-100 40,-92" stroke="#8B5A2B" strokeWidth={8} fill="none" strokeLinecap="round" />
      <g transform="translate(44 -94)">
        <Star x={0} y={0} s={1.2 + sp} r={t * 300} />
        <Star x={14} y={-14} s={0.7} r={-t * 200} />
      </g>
      <text y={34} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill="#FFD84A" stroke={OL} strokeWidth={5} paintOrder="stroke">HATCHI</text>
      {label('tahan!', -122, 40)}
    </g>
  );
};

export const StopwatchProp: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const u = Math.max(0, Math.min(1, (t - t0) / (t1 - t0)));
  const sec = Math.ceil(10 - u * 10);
  const done = u >= 1;
  return (
    <g transform={`rotate(${done ? Math.sin(t * 30) * 4 : 0})`}>
      <rect x={-18} y={-116} width={36} height={22} rx={6} fill="#B9C0C8" stroke={OL} strokeWidth={6} />
      <circle r={90} fill="#FFFDF2" stroke={OL} strokeWidth={9} />
      <circle r={72} fill="none" stroke="#E5322D" strokeWidth={6} strokeDasharray="6 10" />
      <path d="M0,0 V-60" stroke="#E5322D" strokeWidth={7} strokeLinecap="round" transform={`rotate(${u * 360})`} />
      <text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={68} fill={done ? '#2E9E6B' : OL}>{done ? 0 : sec}</text>
      {label('10 detik', -126, 38)}
    </g>
  );
};

export const ReliefProp: React.FC<{t: number}> = ({t}) => (
  <g>
    <g transform={`translate(0 ${Math.sin(t * 2.4) * 6})`}>
      <path d="M-100,20 Q-120,-30 -70,-40 Q-60,-86 -10,-74 Q30,-100 66,-60 Q116,-56 106,-6 Q126,40 76,48 H-70 Q-100,50 -100,20Z" fill="#fff" stroke={OL} strokeWidth={8} strokeLinejoin="round" />
      <path d="M-40,6 q14,12 28,0 M12,6 q14,12 28,0" stroke={OL} strokeWidth={6} fill="none" strokeLinecap="round" />
    </g>
    {[0, 1, 2].map((i) => <Star key={i} x={-90 + i * 90} y={-96 + (i % 2) * 20} s={0.9 + (i % 2) * 0.3} r={t * 80 * (i % 2 ? -1 : 1)} />)}
    {label('fiuuh~', -118, 44, '#2E9E6B')}
  </g>
);

export const SqueakProp: React.FC<{t: number}> = ({t}) => (
  <g transform={`rotate(${Math.sin(t * 24) * 4}) scale(${1 + Math.max(0, 0.3 - ((t * 3) % 1)) * 0.2})`}>
    <circle cx={-56} cy={-44} r={30} fill="#CFCFD6" stroke={OL} strokeWidth={7} /><circle cx={56} cy={-44} r={30} fill="#CFCFD6" stroke={OL} strokeWidth={7} />
    <circle cx={-56} cy={-44} r={16} fill="#F28FB8" /><circle cx={56} cy={-44} r={16} fill="#F28FB8" />
    <ellipse cy={10} rx={80} ry={70} fill="#CFCFD6" stroke={OL} strokeWidth={8} />
    <circle cx={-28} cy={-2} r={10} fill="#2A1810" /><circle cx={28} cy={-2} r={10} fill="#2A1810" />
    <ellipse cy={22} rx={12} ry={9} fill="#F28FB8" stroke={OL} strokeWidth={3} />
    <path d="M-60,28 h-40 M-60,40 l-36,10 M60,28 h40 M60,40 l36,10" stroke={OL} strokeWidth={4} strokeLinecap="round" />
    {label('CIIIT!', -112, 46)}
  </g>
);

export const ChoiceProp: React.FC<{t: number}> = ({t}) => (
  <g>
    <g transform={`translate(-76 ${Math.sin(t * 3) * 4}) rotate(-6)`}>
      <rect x={-72} y={-70} width={144} height={140} rx={24} fill="#6FB1D6" stroke={OL} strokeWidth={8} />
      <text y={-6} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill="#fff" stroke={OL} strokeWidth={4} paintOrder="stroke">TAHAN</text>
      <path d="M-26,22 q26,22 52,0" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" />
    </g>
    <g transform={`translate(80 ${Math.sin(t * 3 + 1.5) * 4}) rotate(6)`}>
      <rect x={-72} y={-70} width={144} height={140} rx={24} fill="#F28C28" stroke={OL} strokeWidth={8} />
      <text y={-6} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={32} fill="#fff" stroke={OL} strokeWidth={4} paintOrder="stroke">HATCHI!</text>
      <ellipse cy={36} rx={16} ry={18} fill="#6B2A2A" stroke="#fff" strokeWidth={4} />
    </g>
    <text y={4} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill="#E5322D" stroke="#fff" strokeWidth={7} paintOrder="stroke">?</text>
  </g>
);
