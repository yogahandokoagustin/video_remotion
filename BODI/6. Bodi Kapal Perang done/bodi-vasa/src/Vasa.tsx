import React from 'react';
import {hash} from './Env';

export {hash};

const MASTS: [number, number][] = [[-300, -1250], [-20, -1400], [240, -1050]];

/** Kapal perang Vasa 1628, tampak samping: haluan di kiri, kastil buritan tinggi di kanan. Titik (0,0) = garis air di tengah lambung. */
export const Vasa: React.FC<{x: number; y: number; s?: number; heel?: number; sink?: number; sails?: number; frame?: number; a?: number}> = ({x, y, s = 1, heel = 0, sink = 0, sails = 0, frame = 0, a = 1}) => {
  const ports = (py: number, x0: number, x1: number) => {
    const els: React.ReactNode[] = [];
    for (let px = x0; px <= x1; px += 74) {
      els.push(
        <g key={px}>
          <rect x={px - 20} y={py} width={40} height={40} rx={4} fill="#1a0d0a" stroke="#d2a82f" strokeWidth={4} />
          <circle cx={px} cy={py + 20} r={11} fill="#b87333" stroke="#5a3a1a" strokeWidth={3} />
        </g>,
      );
    }
    return els;
  };
  const sail = (mx: number, top: number, w: number, h: number, k: number) => (
    <g key={`${mx}${top}`}>
      <rect x={mx - w / 2 - 6} y={top - 8} width={w + 12} height={14} fill="#5a3a1e" />
      <path d={`M ${mx - w / 2} ${top} L ${mx + w / 2} ${top} L ${mx + w / 2 - 8} ${top + h * sails} Q ${mx} ${top + h * sails + 30 * sails + 6 * Math.sin(frame * 0.1 + k)} ${mx - w / 2 + 8} ${top + h * sails} Z`} fill="#f4efe0" stroke="#b9b19a" strokeWidth={4} opacity={sails > 0.02 ? 1 : 0} />
      <path d={`M ${mx - w / 2 + 8} ${top + h * sails} L ${mx + w / 2 - 8} ${top + h * sails}`} stroke="#b9b19a" strokeWidth={0} />
    </g>
  );
  return (
    <g opacity={a} transform={`translate(${x} ${y + sink}) rotate(${heel}) scale(${s})`}>
      {MASTS.map(([mx, top], i) => (
        <g key={i}>
          <line x1={mx} y1={-330} x2={mx} y2={top} stroke="#5a3a1e" strokeWidth={16} />
          {sail(mx, top + 150, 300 - i * 30, 300, i)}
          {sail(mx, top + 520, 380 - i * 30, 330, i + 3)}
          <polygon points={`${mx},${top} ${mx + 110},${top + 22 + 8 * Math.sin(frame * 0.2 + i)} ${mx},${top + 52}`} fill={i % 2 ? '#f2c230' : '#2b6cb0'} stroke="#222" strokeWidth={3} />
        </g>
      ))}
      <polygon points="-590,-60 -570,-210 -520,-330 280,-340 320,-520 420,-700 540,-700 540,-560 520,-200 430,-60 300,0 -300,0" fill="#9a2f26" stroke="#4a1410" strokeWidth={7} />
      <polyline points="-560,-60 440,-60" fill="none" stroke="#d2a82f" strokeWidth={10} />
      <polyline points="-540,-300 270,-300" fill="none" stroke="#d2a82f" strokeWidth={10} />
      {ports(-250, -440, 230)}
      {ports(-150, -470, 270)}
      <rect x={340} y={-640} width={150} height={190} rx={8} fill="#7a2a22" stroke="#d2a82f" strokeWidth={6} />
      {[0, 1].map((i) => (
        <rect key={i} x={360 + i * 66} y={-610} width={44} height={60} rx={4} fill="#bfe3f5" stroke="#d2a82f" strokeWidth={4} />
      ))}
      <circle cx={420} cy={-500} r={26} fill="#d2a82f" stroke="#7a5e10" strokeWidth={4} />
      <polygon points="-600,-110 -570,-170 -520,-140 -540,-90" fill="#d2a82f" stroke="#7a5e10" strokeWidth={4} />
      <circle cx={-545} cy={-135} r={9} fill="#7a2a22" />
    </g>
  );
};

/** Warga pelabuhan berbusana era 1600-an, melambai (ringan) */
export const Crowd: React.FC<{y: number; x0: number; x1: number; step: number; s: number; frame: number; seed?: number; wave?: number}> = ({y, x0, x1, step, s, frame, seed = 1, wave = 1}) => {
  const els: React.ReactNode[] = [];
  let i = 0;
  for (let x = x0; x <= x1; x += step) {
    const h = hash(i, seed);
    const col = ['#2b6cb0', '#c0392b', '#2f855a', '#b7791f', '#6b46c1', '#d69e2e'][Math.floor(h * 6)];
    const ph = frame * 0.3 + i * 1.3;
    const armY = -150 - 26 * wave * Math.abs(Math.sin(ph));
    els.push(
      <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
        <ellipse cx={0} cy={2} rx={26} ry={7} fill="rgba(0,0,0,0.22)" />
        <polygon points="-24,0 24,0 16,-130 -16,-130" fill={col} stroke="#2a2a2a" strokeWidth={3} />
        <line x1={14} y1={-120} x2={36} y2={armY} stroke={col} strokeWidth={9} strokeLinecap="round" />
        <circle cx={0} cy={-156} r={22} fill="#e8bc90" stroke="#2a2a2a" strokeWidth={3} />
        {i % 3 === 0 ? <rect x={-26} y={-186} width={52} height={16} rx={6} fill="#2a2a2a" /> : <polygon points="-24,-170 24,-170 0,-212" fill="#7a5a3a" />}
        {i % 4 === 0 && (
          <g>
            <line x1={36} y1={armY} x2={36} y2={armY - 60} stroke="#5a3a1e" strokeWidth={4} />
            <polygon points={`36,${armY - 60} ${70 + 6 * Math.sin(ph)},${armY - 48} 36,${armY - 36}`} fill="#f2c230" stroke="#222" strokeWidth={2} />
          </g>
        )}
      </g>,
    );
    i++;
  }
  return <g>{els}</g>;
};

/** Pelaut berlari (ringan) */
export const Sailor: React.FC<{x: number; y: number; s?: number; ph: number; dir: number}> = ({x, y, s = 0.8, ph, dir}) => {
  const sn = Math.sin(ph);
  const leg = (side: number) => {
    const th = side * 36 * sn * (Math.PI / 180);
    const kn = -(30 + 60 * Math.max(0, side * Math.cos(ph))) * (Math.PI / 180);
    const hx = side * 8;
    const kx = hx + Math.sin(th) * 50;
    const ky = -110 + Math.cos(th) * 50;
    const fx = kx + Math.sin(th + kn) * 50;
    const fy = ky + Math.cos(th + kn) * 50;
    return (
      <g key={side}>
        <polyline points={`${hx},-110 ${kx},${ky} ${fx},${fy}`} fill="none" stroke="#2b4a7a" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx={fx + 6} cy={fy - 2} rx={16} ry={7} fill="#1b1b1b" />
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${dir * s} ${s})`}>
      {leg(-1)}
      {leg(1)}
      <rect x={-24} y={-190} width={48} height={84} rx={8} fill="#f1ede0" stroke="#6b6a60" strokeWidth={3} />
      <line x1={0} y1={-186} x2={22 * Math.cos(ph)} y2={-130} stroke="#f1ede0" strokeWidth={10} strokeLinecap="round" />
      <circle cx={0} cy={-212} r={24} fill="#e8bc90" stroke="#2a2a2a" strokeWidth={3} />
      <rect x={-22} y={-244} width={44} height={14} rx={6} fill="#b5473a" />
    </g>
  );
};
