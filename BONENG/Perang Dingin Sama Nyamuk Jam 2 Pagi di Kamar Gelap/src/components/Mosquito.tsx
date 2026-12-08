import React from 'react';
const OL = '#2A1810';
/** Nyamuk jenaka: badan abu gelap bergaris, mata merah, seringai, belalai jarum, sayap mengepak. Menghadap kiri bila face=-1. */
export const Mosquito: React.FC<{x: number; y: number; s: number; rot: number; face: number; t: number}> = ({x, y, s, rot, face, t}) => {
  const flap = 0.35 + 0.65 * Math.abs(Math.sin(t * 90));
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * -face} ${s})`}>
      {/* kaki */}
      <path d="M-4,18 q-14,24 -30,30 M6,20 q-4,28 -14,42 M16,16 q10,22 26,30" stroke={OL} strokeWidth={4} strokeLinecap="round" fill="none" />
      {/* sayap */}
      <g opacity={0.8}>
        <ellipse cx={14} cy={-26} rx={34} ry={13 * flap + 3} fill="#DDF3FF" stroke={OL} strokeWidth={3} transform="rotate(-24 14 -26)" />
        <ellipse cx={34} cy={-20} rx={30} ry={11 * flap + 3} fill="#EAF8FF" stroke={OL} strokeWidth={3} transform="rotate(-10 34 -20)" />
      </g>
      {/* perut bergaris */}
      <path d="M20,0 Q64,-4 84,16 Q64,30 18,22Z" fill="#4D4B58" stroke={OL} strokeWidth={4} strokeLinejoin="round" />
      <path d="M38,2 q4,12 -2,22 M54,2 q4,12 0,26 M68,6 q2,10 -2,22" stroke="#EDEDF5" strokeWidth={4} fill="none" strokeLinecap="round" />
      {/* kepala + dada */}
      <ellipse cx={10} cy={8} rx={26} ry={22} fill="#5B5967" stroke={OL} strokeWidth={4.5} />
      <circle cx={-6} cy={0} r={9} fill="#E5322D" stroke={OL} strokeWidth={3} /><circle cx={-8} cy={-2} r={3} fill="#fff" />
      <path d="M-12,16 q10,10 22,2" stroke={OL} strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d="M-16,10 L-62,24" stroke={OL} strokeWidth={4} strokeLinecap="round" />
      <path d="M-4,-14 q-6,-16 -18,-18 M4,-16 q0,-16 -8,-24" stroke={OL} strokeWidth={3} fill="none" strokeLinecap="round" />
    </g>
  );
};
