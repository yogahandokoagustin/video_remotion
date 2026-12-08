import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {pointPose, surprisePose} from '../poses';
import {Defs, Tag, Vignette, hash, mouthAt, W, H, FPS, IMPACT} from '../common';
import {S5} from '../timing';
import {speaking} from '../captions';
import {lerp, prog} from '../utils';

const T0 = 36.58;
const MONO = "'Courier New',monospace";
const SPEED = 131; // px/dtk mobil tampak atas

/** INFO04-C5 — Analogi sehari-hari: cutaway GPS mobil (100 m vs 100 cm) */
export const Scene5: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const act = prog(t, S5.act, S5.act + 0.4); // 0 = GPS aktif, 1 = penggaris aktif
  // mobil tampak atas
  const startT = S5.start;
  let cx = 540, cy = 1850, rot = 0;
  if (t >= startT) {
    const run = Math.min(t, S5.screech) - startT;
    cy = 1850 - SPEED * run;
    if (t > S5.screech) {
      const u = Math.min(1, (t - S5.screech) / (S5.thud - S5.screech));
      cx = 540 + 190 * u; cy = 1850 - SPEED * (S5.screech - startT) - 90 * u; rot = 70 * u;
    }
  }
  const hit = t >= S5.thud;
  const wide = t >= S5.wide;
  const shake = hit && t < S5.thud + 0.3 ? 8 * Math.sin(f * 4) : 0;
  const yEarly = 1850 - SPEED * (S5.screech - startT);

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      {/* ===== atas: dasbor + GPS ===== */}
      <rect width={W} height={960} fill="#8fb4d8" />
      <rect y={520} width={W} height={440} fill="#2a2d35" />
      <rect y={520} width={W} height={20} fill="#4a4f5a" />
      <rect x={250} y={560} width={580} height={340} rx={26} fill="#0d1218" stroke="#000" strokeWidth={10} />
      <rect x={270} y={580} width={540} height={300} rx={14} fill="#12301f" />
      <path d="M 540 860 L 540 700 L 700 640" fill="none" stroke="#7dffa8" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
      <polygon points="700,610 740,650 690,670" fill="#7dffa8" />
      <text x={540} y={640} textAnchor="middle" fontFamily={IMPACT} fontSize={74} fill="#fff" opacity={1 - 0.7 * act}>BELOK 100 M!</text>
      {/* penggaris 100 cm */}
      <g opacity={act} transform={`translate(0 ${(1 - act) * 40})`}>
        <rect x={280} y={820} width={520} height={50} fill="#f4d34d" stroke="#6b5608" strokeWidth={5} />
        {Array.from({length: 21}, (_, i) => <line key={i} x1={290 + i * 25} y1={820} x2={290 + i * 25} y2={i % 5 ? 842 : 858} stroke="#222" strokeWidth={3} />)}
        <text x={540} y={800} textAnchor="middle" fontFamily={IMPACT} fontSize={60} fill="#ffd34d" stroke="#000" strokeWidth={10} paintOrder="stroke">100 CM?</text>
      </g>
      <rect x={110} y={700} width={110} height={26} rx={10} fill="#46d7ff" opacity={prog(t, 5.6, 5.9)} />
      <Tag x={165} y={690} text="lbf·s" size={40} fill="#46d7ff" op={prog(t, 5.6, 5.9)} />
      <Tag x={915} y={690} text="N·s" size={40} fill="#ffb347" op={prog(t, 5.8, 6.1)} />
      <rect width={W} height={960} fill="#000" opacity={0.4 * act} />
      {/* ===== bawah: peta tampak atas ===== */}
      <g transform={`translate(${shake} 0)`}>
        <rect y={960} width={W} height={960} fill="#4f8a3f" />
        <rect x={470} y={960} width={140} height={960} fill="#3a3d46" />
        <rect x={470} y={1090} width={560} height={140} fill="#3a3d46" />
        {Array.from({length: 12}, (_, i) => <rect key={i} x={536} y={970 + i * 80} width={8} height={40} fill="#f4efd0" />)}
        <line x1={540} y1={1850} x2={540} y2={1160} stroke="#7dffa8" strokeWidth={8} strokeDasharray="22 14" />
        <line x1={540} y1={1160} x2={900} y2={1160} stroke="#7dffa8" strokeWidth={8} strokeDasharray="22 14" />
        <text x={650} y={1300} fontFamily={IMPACT} fontSize={52} fill="#7dffa8" stroke="#000" strokeWidth={8} paintOrder="stroke">BELOK DI SINI</text>
        {t >= S5.screech && <path d={`M 540 ${yEarly} Q 600 ${yEarly - 20} 730 ${yEarly - 100}`} fill="none" stroke="#ff3b2f" strokeWidth={8} strokeDasharray="22 14" />}
        <circle cx={790} cy={yEarly - 120} r={46} fill="#2d6a2d" /><rect x={782} y={yEarly - 90} width={16} height={36} fill="#5a3a1a" />
        <g transform={`translate(${cx} ${cy}) rotate(${rot})`}>
          <rect x={-34} y={-62} width={68} height={124} rx={16} fill="#d94a3a" stroke="#000" strokeWidth={5} />
          <rect x={-24} y={-40} width={48} height={30} rx={6} fill="#bfe3ff" /><rect x={-24} y={14} width={48} height={24} rx={6} fill="#bfe3ff" />
        </g>
        {hit && <Tag x={cx + 20} y={cy - 100} text="BRAK!" size={90} fill="#ffd34d" op={1 - prog(t, S5.thud + 0.6, S5.thud + 0.9)} />}
      </g>
      {hit && <Tag x={W / 2} y={1090} text="4,45× MELESET" size={96} fill="#ff6b5e" op={prog(t, S5.thud, S5.thud + 0.2)} />}
      <rect y={946} width={W} height={28} fill="#0c0c10" />
      <Actor x={95} y={960} s={0.62} contact={false}>
        <Stickman pose={wide ? surprisePose(f) : pointPose(f, 100)} frame={f} mouth={mouthAt(speaking(T0 + t), f)} eye={wide ? 'wide' : 'normal'} />
      </Actor>
      <Vignette warm={0} />
      <Tag x={W / 2} y={190} text="GPS: 100 M" size={70} fill="#7dffa8" op={prog(f, 4, 14) * (1 - act)} />
      <Tag x={W / 2} y={190} text="OTAK: 100 CM" size={70} fill="#ffd34d" op={act} />
    </svg>
  );
};
