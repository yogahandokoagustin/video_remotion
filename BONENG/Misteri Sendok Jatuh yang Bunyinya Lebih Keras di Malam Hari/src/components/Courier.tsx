import React from 'react';
const OL = '#4A2C18';
/** Kurir paket (karakter pendukung sederhana, tanpa logo merek). Origin = tanah di bawah kaki. */
export const Courier: React.FC<{t: number; point: number}> = ({t, point}) => {
  const bob = Math.sin(t * 3.1) * 3;
  const pa = 118 + point * 18 + Math.sin(t * 6) * 4 * point;
  return (
    <g transform={`translate(0 ${bob * 0.4})`}>
      <ellipse cx={0} cy={4} rx={80} ry={10} fill="rgba(0,0,0,0.16)" />
      {/* kaki */}
      {[-18, 18].map((x, i) => (
        <g key={i}>
          <rect x={x - 11} y={-122} width={22} height={110} rx={9} fill="#2F3A4A" stroke={OL} strokeWidth={5} />
          <path d={`M${x - 16},-12 h${i ? 38 : -38} q8,0 8,14 h${i ? -46 : 46}z`} fill="#3B3B40" stroke={OL} strokeWidth={5} strokeLinejoin="round" transform={i ? '' : 'scale(1 1)'} />
        </g>
      ))}
      {/* badan jaket oranye */}
      <path d="M-52,-246 Q-58,-190 -50,-122 L50,-122 Q58,-190 52,-246 Q0,-262 -52,-246Z" fill="#F28C28" stroke={OL} strokeWidth={6} strokeLinejoin="round" />
      <rect x={-52} y={-182} width={104} height={14} fill="#FFE9B0" opacity={0.9} />
      <path d="M0,-250 V-122" stroke={OL} strokeWidth={4} />
      {/* kardus di pelukan kiri */}
      <g transform={`translate(-58 ${-176 + bob})`}>
        <rect x={-56} y={-30} width={112} height={90} rx={6} fill="#C99A5B" stroke={OL} strokeWidth={6} />
        <rect x={-10} y={-30} width={20} height={90} fill="#E6C58E" stroke={OL} strokeWidth={3} />
        <rect x={-34} y={14} width={44} height={30} fill="#FFFDF6" stroke={OL} strokeWidth={3} />
        <path d="M-28,24 h30 M-28,32 h22" stroke="#999" strokeWidth={3} />
      </g>
      <path d="M-50,-228 Q-96,-200 -70,-176" stroke={OL} strokeWidth={30} fill="none" strokeLinecap="round" />
      <path d="M-50,-228 Q-96,-200 -70,-176" stroke="#F28C28" strokeWidth={18} fill="none" strokeLinecap="round" />
      {/* lengan kanan menunjuk (ke tetangga) + kertas alamat */}
      {(() => {
        const sx = 52, sy = -232;
        const ex = sx + Math.sin((pa * Math.PI) / 180) * 54, ey = sy + Math.cos((pa * Math.PI) / 180) * 54;
        const wx = ex + Math.sin(((pa + 40) * Math.PI) / 180) * 50, wy = ey + Math.cos(((pa + 40) * Math.PI) / 180) * 50 - 12 * point;
        return (
          <g>
            <polyline points={`${sx},${sy} ${ex},${ey} ${wx},${wy}`} fill="none" stroke={OL} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" />
            <polyline points={`${sx},${sy} ${ex},${ey} ${wx},${wy}`} fill="none" stroke="#F28C28" strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" />
            <g transform={`translate(${wx} ${wy}) rotate(${-10 + Math.sin(t * 6) * 5 * point})`}>
              <rect x={-8} y={-52} width={50} height={64} rx={4} fill="#FFFDF6" stroke={OL} strokeWidth={4} />
              <path d="M0,-38 h30 M0,-28 h30 M0,-18 h20" stroke="#888" strokeWidth={3} />
              <circle r={13} fill="#D9A27A" stroke={OL} strokeWidth={4} />
              <rect x={-4} y={-20} width={9} height={22} rx={4.5} fill="#D9A27A" stroke={OL} strokeWidth={3} transform="rotate(30)" />
            </g>
          </g>
        );
      })()}
      {/* kepala + helm */}
      <g transform={`translate(0 ${-306 + bob * 0.6})`}>
        <ellipse cx={0} cy={0} rx={70} ry={66} fill="#D9A27A" stroke={OL} strokeWidth={6} />
        <path d="M-74,-8 Q-78,-80 0,-84 Q78,-80 74,-8 Q40,-38 0,-34 Q-40,-38 -74,-8Z" fill="#2F3640" stroke={OL} strokeWidth={6} strokeLinejoin="round" />
        <path d="M-30,-70 Q0,-84 30,-70" stroke="#6C7A89" strokeWidth={6} fill="none" strokeLinecap="round" />
        <ellipse cx={-26} cy={6} rx={8} ry={10} fill="#2A1810" /><ellipse cx={26} cy={6} rx={8} ry={10} fill="#2A1810" />
        <circle cx={-23} cy={2} r={3} fill="#fff" /><circle cx={29} cy={2} r={3} fill="#fff" />
        <path d="M-34,-12 Q-26,-18 -18,-13 M18,-13 Q26,-18 34,-12" stroke="#2A1810" strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d="M-12,34 Q0,42 12,34" stroke={OL} strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d="M-22,22 Q0,16 22,22" stroke="#2A1810" strokeWidth={6} fill="none" strokeLinecap="round" />
        <ellipse cx={-46} cy={22} rx={11} ry={7} fill="#F0907A" opacity={0.55} /><ellipse cx={46} cy={22} rx={11} ry={7} fill="#F0907A" opacity={0.55} />
      </g>
    </g>
  );
};
