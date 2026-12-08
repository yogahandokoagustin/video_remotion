import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman, handOf} from '../Stickman';
import {pointPose, talkPose} from '../poses';
import {Ball, Defs, Tag, Vignette, hash, mouthAt, W, H, FPS} from '../common';
import {T} from '../timing';
import {speaking} from '../captions';
import {lerp, prog} from '../utils';

const T0 = 8.09;

/** ANS02-C2 — Konteks 1848: wide shot bengkel, bola gutta-percha licin; Bodi mengintip dengan kaca pembesar */
export const Scene2: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const g = T0 + t;
  const pan = lerp(f, 0, 277, 80, -520);
  const curious = g >= T.s2.curious;
  const lean = prog(g, T.s2.curious, T.s2.curious + 0.6);
  const pose = curious ? {...pointPose(f, 80), armR: 70, bendR: 40, tilt: 12 * lean} : talkPose(f);
  const hr = handOf(pose, 'R');

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <defs><radialGradient id="lamp2"><stop offset="0%" stopColor="#ffe6b0" stopOpacity="0.9" /><stop offset="100%" stopColor="#ffb25a" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="#3a2a1c" />
      <rect y={0} width={W} height={900} fill="#4a3624" />
      {Array.from({length: 12}, (_, i) => <rect key={i} x={i * 110} y={0} width={8} height={900} fill="#2a1d12" opacity={0.6} />)}
      <g transform={`translate(${pan} 0)`}>
        {[200, 800, 1400].map((x, i) => <g key={i}><line x1={x} y1={0} x2={x} y2={250} stroke="#1a1209" strokeWidth={6} /><path d={`M ${x - 60} 250 Q ${x} 190 ${x + 60} 250 Z`} fill="#2a2a30" /><circle cx={x} cy={290} r={240} fill="url(#lamp2)" /></g>)}
        {/* rak peralatan latar */}
        {[[80, 520], [700, 560], [1300, 500]].map(([x, y], i) => <g key={i}><rect x={x} y={y} width={300} height={200} fill="#2a1d12" stroke="#120b06" strokeWidth={6} /><rect x={x + 20} y={y + 30} width={60} height={40} fill="#8a6a3a" /><rect x={x + 110} y={y + 60} width={80} height={30} fill="#5a4a30" /></g>)}
        {/* meja kerja + bola licin berjajar */}
        <rect x={-100} y={1000} width={2000} height={60} fill="#7a5a34" stroke="#2a1d12" strokeWidth={6} />
        <rect x={-100} y={1060} width={2000} height={500} fill="#5a3f24" />
        {Array.from({length: 22}, (_, i) => <g key={i}><Ball x={60 + i * 90} y={962 - (i % 3) * 6} r={34} /><ellipse cx={60 + i * 90} cy={1002} rx={34} ry={8} fill="#000" opacity={0.3} /></g>)}
        <text x={420} y={880} fontFamily="Impact, sans-serif" fontSize={56} fill="#e9d9b0" opacity={0.85}>GUTTA-PERCHA • LICIN</text>
      </g>
      <Actor x={300} y={1450} s={1.05} contact>
        <Stickman pose={pose} frame={f} mouth={mouthAt(speaking(g), f)} brow={curious ? 'raise' : 'none'} />
        {curious && (
          <g transform={`translate(${hr.x} ${hr.y})`}>
            <circle cx={30} cy={-40} r={46} fill="#cfe9ff" opacity={0.45} stroke="#7a5a2a" strokeWidth={8} />
            <line x1={0} y1={0} x2={22} y2={-26} stroke="#7a5a2a" strokeWidth={8} strokeLinecap="round" />
            <Ball x={30} y={-40} r={34} />
          </g>
        )}
      </Actor>
      <Vignette warm={0.15} />
      <Tag x={W / 2} y={200} text="TAHUN 1848" size={100} fill="#ffe0b0" op={prog(g, T.s2.tag, T.s2.tag + 0.3) * (1 - prog(g, T.s2.curious - 0.3, T.s2.curious))} />
      <Tag x={W / 2} y={200} text="LICIN = MEWAH?" size={90} fill="#ffe0b0" op={prog(g, T.s2.curious, T.s2.curious + 0.3)} />
    </svg>
  );
};
