import React from 'react';
const OL = '#4A2C18';
/** Mas Warkop (karakter pendukung). Origin = tengah pinggang di atas meja, menghadap kiri. */
export const Cook: React.FC<{t: number; look?: number}> = ({t, look = 0}) => {
  const stir = Math.sin(t * 7) * 12;
  const bob = Math.sin(t * 3.4) * 3;
  return (
    <g transform={`translate(0 ${bob})`}>
      <path d="M-70,0 Q-76,-100 -56,-150 H56 Q76,-100 70,0Z" fill="#F4F0E6" stroke={OL} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-46,-150 V-30 H46 V-150" fill="#C8302F" stroke={OL} strokeWidth={5} />
      {/* lengan mengaduk */}
      <path d={`M-52,-130 Q-120,-90 ${-140 + stir},-30`} stroke={OL} strokeWidth={34} fill="none" strokeLinecap="round" />
      <path d={`M-52,-130 Q-120,-90 ${-140 + stir},-30`} stroke="#D9A27A" strokeWidth={22} fill="none" strokeLinecap="round" />
      <path d={`M${-140 + stir},-30 L${-190 + stir * 1.8},40`} stroke="#B9C0C8" strokeWidth={10} strokeLinecap="round" />
      {/* kepala */}
      <g transform={`translate(${look * 6} -214)`}>
        <ellipse rx={66} ry={64} fill="#D9A27A" stroke={OL} strokeWidth={6} />
        <path d="M-62,-26 Q0,-96 62,-26 Q50,-52 0,-54 Q-50,-52 -62,-26Z" fill="#2B2B30" stroke={OL} strokeWidth={5} />
        <circle cx={-24 + look * 5} cy={0} r={8} fill="#2A1810" /><circle cx={24 + look * 5} cy={0} r={8} fill="#2A1810" />
        <path d="M-18,-16 q18,-10 36,0" stroke={OL} strokeWidth={5} fill="none" strokeLinecap="round" transform="translate(0 -4)" />
        <path d="M-30,24 Q0,12 30,24 Q0,34 -30,24Z" fill="#2B2B30" stroke={OL} strokeWidth={3} />
        <path d="M-12,40 Q0,48 12,40" stroke={OL} strokeWidth={4} fill="none" strokeLinecap="round" />
        <ellipse cx={-66} cy={6} rx={9} ry={13} fill="#D9A27A" stroke={OL} strokeWidth={4} /><ellipse cx={66} cy={6} rx={9} ry={13} fill="#D9A27A" stroke={OL} strokeWidth={4} />
      </g>
    </g>
  );
};

/** Teman Boneng makan mie (anak laki-laki). Origin = tanah di bawah kaki, menghadap kiri. slurp 0..1 */
export const Friend: React.FC<{t: number; slurp: number; eat: number}> = ({t, slurp, eat}) => {
  const bob = Math.sin(t * 3.1) * 3;
  const bowlUp = eat * 44;
  return (
    <g transform={`translate(0 ${bob * 0.4})`}>
      <ellipse cx={0} cy={4} rx={80} ry={10} fill="rgba(0,0,0,0.16)" />
      {[-18, 18].map((x, i) => (
        <g key={i}>
          <rect x={x - 11} y={-122} width={22} height={110} rx={9} fill="#D9A27A" stroke={OL} strokeWidth={5} />
          <path d={`M${x - 16},-12 h-34 q-8,0 -8,14 h50z`} fill="#4A9BE0" stroke={OL} strokeWidth={5} strokeLinejoin="round" />
        </g>
      ))}
      <path d="M-54,-136 H54 L50,-110 H-50Z" fill="#3A5A9B" stroke={OL} strokeWidth={5} />
      <path d="M-52,-250 Q-58,-190 -50,-130 H50 Q58,-190 52,-250 Q0,-266 -52,-250Z" fill="#4FA3E8" stroke={OL} strokeWidth={6} strokeLinejoin="round" />
      {/* mangkuk mie di pelukan */}
      <g transform={`translate(-72 ${-176 - bowlUp})`}>
        <path d="M-56,-10 Q-56,50 0,50 Q56,50 56,-10Z" fill="#FFF4E3" stroke={OL} strokeWidth={6} />
        <path d="M-44,-12 q10,-14 20,0 t20,0 t20,0 t20,0" stroke="#E8C26A" strokeWidth={7} fill="none" strokeLinecap="round" />
        <ellipse cx={0} cy={-12} rx={50} ry={12} fill="#F2D27A" stroke={OL} strokeWidth={4} />
        <circle cx={16} cy={-14} r={9} fill="#fff" stroke={OL} strokeWidth={3} /><circle cx={16} cy={-14} r={4} fill="#F6B73C" />
      </g>
      <path d="M-50,-230 Q-92,-190 -78,-170" stroke={OL} strokeWidth={30} fill="none" strokeLinecap="round" />
      <path d="M-50,-230 Q-92,-190 -78,-170" stroke="#4FA3E8" strokeWidth={18} fill="none" strokeLinecap="round" />
      <path d="M50,-230 Q64,-180 44,-150" stroke={OL} strokeWidth={28} fill="none" strokeLinecap="round" />
      <path d="M50,-230 Q64,-180 44,-150" stroke="#D9A27A" strokeWidth={16} fill="none" strokeLinecap="round" />
      {/* kepala */}
      <g transform="translate(-6 -318)">
        <ellipse rx={68} ry={64} fill="#D9A27A" stroke={OL} strokeWidth={6} />
        <path d="M-66,-10 Q-60,-80 0,-74 Q60,-80 66,-10 Q40,-44 0,-40 Q-40,-44 -66,-10Z" fill="#2B2B30" stroke={OL} strokeWidth={5} />
        <path d="M-12,-72 l-6,-26 l18,18 l8,-24 l8,28" fill="#2B2B30" stroke={OL} strokeWidth={4} strokeLinejoin="round" />
        {slurp > 0.5 ? (
          <><path d="M-26,0 q10,-10 20,0 M14,0 q10,-10 20,0" stroke={OL} strokeWidth={6} fill="none" strokeLinecap="round" /><ellipse cx={-14} cy={34} rx={13} ry={11} fill="#6B2A2A" stroke={OL} strokeWidth={4} /></>
        ) : (
          <><circle cx={-24} cy={2} r={9} fill="#2A1810" /><circle cx={24} cy={2} r={9} fill="#2A1810" /><path d="M-24,30 Q-12,42 4,30" stroke={OL} strokeWidth={5} fill="none" strokeLinecap="round" /></>
        )}
        <ellipse cx={-48} cy={22} rx={14} ry={9} fill="#F2857A" opacity={0.6} /><ellipse cx={30} cy={22} rx={14} ry={9} fill="#F2857A" opacity={0.6} />
      </g>
    </g>
  );
};
