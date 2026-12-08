import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {pointPose} from '../poses';
import {Defs, Tag, Vignette, mouthAt, W, H, FPS} from '../common';
import {C5_DROP, C5_FALL} from '../timing';
import {speaking} from '../captions';
import {lerp, prog} from '../utils';

const T0 = 37.5;

const Key: React.FC<{x: number; y: number; rot: number; s: number}> = ({x, y, rot, s}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <circle cx={0} cy={-46} r={26} fill="none" stroke="#d9a62e" strokeWidth={13} />
    <rect x={-6} y={-24} width={12} height={76} rx={4} fill="#e6b93f" stroke="#7a5a12" strokeWidth={3} />
    <rect x={6} y={30} width={20} height={9} fill="#e6b93f" stroke="#7a5a12" strokeWidth={3} />
    <rect x={6} y={44} width={14} height={9} fill="#e6b93f" stroke="#7a5a12" strokeWidth={3} />
  </g>
);

/** INFO02-C5 — Analogi sehari-hari: cutaway laci berlubang, kunci jatuh menembus */
export const Scene5: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const dF = C5_DROP * FPS;
  const fallP = Math.min(1, Math.max(0, (f - dF) / (C5_FALL * FPS)));
  const ease = fallP * fallP;
  const kx = 540 + 12 * Math.sin(fallP * 9);
  const ky = lerp(ease, 0, 1, 520, 1500);
  const ks = 1.5 - 0.95 * ease;
  const blink = Math.floor(f / 10) % 2 === 0;
  const gauge = prog(t, 5.7, 6.5);
  const hidden = ky > 1000 ? Math.max(0, 1 - (ky - 1000) / 400) : 1;

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <rect width={W} height={H} fill="#d8cdb6" />
      {/* lubang kehampaan di bawah laci (cutaway) */}
      <rect y={1030} width={W} height={H - 1030} fill="#07070b" />
      {[1, 2, 3, 4].map((i) => <ellipse key={i} cx={540} cy={1250} rx={150 + i * 120} ry={30 + i * 22} fill="none" stroke="#2a2a38" strokeWidth={4} opacity={0.7} />)}
      {/* potongan laci: dinding kiri, kanan, belakang; TANPA alas */}
      <rect x={160} y={720} width={760} height={310} fill="#c69a63" opacity={0.0} />
      <rect x={160} y={600} width={40} height={430} fill="#a8723f" stroke="#4a2f14" strokeWidth={6} />
      <rect x={880} y={600} width={40} height={430} fill="#a8723f" stroke="#4a2f14" strokeWidth={6} />
      <rect x={200} y={600} width={680} height={430} fill="#7a4d27" opacity={0.55} />
      {Array.from({length: 6}, (_, i) => <line key={i} x1={200} y1={640 + i * 70} x2={880} y2={640 + i * 70} stroke="#4a2f14" strokeWidth={3} opacity={0.6} />)}
      <rect x={160} y={1010} width={40} height={20} fill="#5a3a1c" />
      <rect x={880} y={1010} width={40} height={20} fill="#5a3a1c" />
      <path d="M200 1030 L880 1030" stroke="#ff3b2f" strokeWidth={6} strokeDasharray="18 14" opacity={0.9} />
      <Tag x={540} y={1100} text="TANPA ALAS" size={52} fill="#ff6b5e" op={prog(f, 40, 60) * (1 - prog(t, 5.2, 5.6))} />
      {/* depan laci (panel gagang) */}
      <rect x={140} y={560} width={800} height={64} rx={8} fill="#b8803f" stroke="#4a2f14" strokeWidth={6} />
      <rect x={470} y={578} width={140} height={22} rx={10} fill="#e6b93f" stroke="#7a5a12" strokeWidth={4} />
      {/* kunci cadangan */}
      <g opacity={hidden}><Key x={kx} y={f < dF ? 520 + 6 * Math.sin(f * 0.2) : ky} rot={fallP * 540} s={ks} /></g>
      {/* lampu OK hijau yang tetap berkedip */}
      <g transform="translate(540 330)">
        <rect x={-130} y={-70} width={260} height={140} rx={20} fill="#1d2b22" stroke="#0a120d" strokeWidth={8} />
        <circle cx={-60} cy={0} r={30} fill={blink ? '#46f08a' : '#1f6b3d'} />
        {blink && <circle cx={-60} cy={0} r={60} fill="#46f08a" opacity={0.3} />}
        <text x={30} y={20} fontFamily="Impact, sans-serif" fontSize={56} fill="#46f08a">OK</text>
      </g>
      {/* kartrid pita 4 GB penuh tanpa peringatan */}
      <g opacity={prog(t, 5.5, 6.0)} transform="translate(540 1270)">
        <rect x={-230} y={-60} width={460} height={110} rx={10} fill="#23262e" stroke="#000" strokeWidth={5} />
        <rect x={-210} y={-40} width={420} height={36} fill="#fff" stroke="#000" strokeWidth={3} />
        <rect x={-206} y={-36} width={412 * gauge} height={28} fill="#d94a3a" />
        <text x={0} y={34} textAnchor="middle" fontFamily="Courier New, monospace" fontWeight={700} fontSize={34} fill="#d9d3bd">4 GB / 4 GB — PENUH</text>
      </g>
      <Actor x={160} y={1000} s={0.8} contact>
        <Stickman pose={pointPose(f, 85)} frame={f} mouth={mouthAt(speaking(T0 + t), f)} />
      </Actor>
      <Vignette warm={0.05} />
    </svg>
  );
};
