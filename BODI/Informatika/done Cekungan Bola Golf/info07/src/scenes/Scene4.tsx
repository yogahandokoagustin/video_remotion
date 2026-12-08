import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {talkPose} from '../poses';
import {Defs, Tag, Vignette, mouthAt, W, H, FPS, IMPACT} from '../common';
import {T} from '../timing';
import {speaking} from '../captions';
import {lerp, prog} from '../utils';

const T0 = 28.15;
const CX = 400, CY = 1170, R = 120;

/** ANS02-C4 — Jembatan 'You see...': macro terowongan angin; kilau & pusaran merah di kacamata Bodi */
export const Scene4: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const g = T0 + t;
  const dark = 0.6 * (1 - prog(f, 9, 24)); // hening 0,3 dtk
  const gl = (t0: number) => ((g - t0) / 0.6 >= 0 && (g - t0) / 0.6 <= 1 ? (g - t0) / 0.6 : -1);
  const glint = Math.max(gl(T.s4.glint1), gl(T.s4.glint2));
  const sweep = f * 6;
  const lanes = [-4, -3, -2, -1, 1, 2, 3, 4];
  const pull = 0.5 + 0.5 * Math.sin(f * 0.25);

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <defs><radialGradient id="spot4" cx="50%" cy="21%" r="45%"><stop offset="0%" stopColor="#fff" stopOpacity="0.18" /><stop offset="100%" stopColor="#000" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="#060a12" />
      <Actor x={540} y={470 + 294 * 4.4} s={4.4} contact={false}>
        <Stickman pose={talkPose(f)} frame={f} mouth={mouthAt(speaking(g), f)} glint={glint} />
        {/* pusaran merah terpantul di lensa */}
        {[-26, 26].map((lx, k) => (
          <g key={k}>
            <clipPath id={`rl${k}`}><rect x={lx - 20} y={-310} width={40} height={32} rx={9} /></clipPath>
            <g clipPath={`url(#rl${k})`} opacity={0.8}>
              <rect x={lx - 20} y={-310} width={40} height={32} fill="#ff3b2f" opacity={0.18} />
              <g transform={`translate(${lx} -294) rotate(${f * 6 * (k ? -1 : 1)})`}>
                {[0, 1, 2].map((i) => <path key={i} d={`M ${4 + i * 5} 0 A ${4 + i * 5} ${4 + i * 5} 0 1 1 ${-(4 + i * 5)} 0`} fill="none" stroke="#ff5a4a" strokeWidth={3} />)}
              </g>
            </g>
          </g>
        ))}
      </Actor>
      <rect width={W} height={H} fill="url(#spot4)" />
      {/* terowongan angin */}
      <rect x={40} y={900} width={1000} height={560} rx={20} fill="#0a1424" stroke="#1d3a5a" strokeWidth={8} />
      {Array.from({length: 8}, (_, i) => <line key={i} x1={40} y1={940 + i * 66} x2={1040} y2={940 + i * 66} stroke="#0f2238" strokeWidth={2} />)}
      {lanes.map((h) => {
        const sgn = h > 0 ? 1 : -1, a = Math.abs(h);
        const yTop = CY + sgn * (R + 14 + a * 16);
        const yOut = CY + sgn * (R + 90 + a * 34);
        return <path key={h} d={`M 60 ${CY + h * 60} L ${CX - R * 1.5} ${CY + h * 60} Q ${CX - R * 0.2} ${CY + sgn * (R * 1.05 + a * 10)} ${CX + R * 0.35} ${yTop} Q ${CX + R * 1.1} ${yOut} 1020 ${yOut + sgn * 10}`} fill="none" stroke="#4aa8ff" strokeWidth={5} strokeDasharray="30 14" strokeDashoffset={-sweep} opacity={0.9} />;
      })}
      {/* bola mulus + ruang hisap merah di belakang */}
      <ellipse cx={CX + R * 1.55} cy={CY} rx={170} ry={R * 0.95} fill="#ff2a1a" opacity={0.18 + 0.12 * pull} />
      {[0, 1, 2].map((i) => <circle key={i} cx={CX + R * 1.5 + 30 * Math.cos(f * 0.2 + i * 2)} cy={CY + 40 * Math.sin(f * 0.2 + i * 2) - 30 + i * 30} r={40 - i * 8} fill="none" stroke="#ff3b2f" strokeWidth={6} strokeDasharray="14 10" strokeDashoffset={f * 3} />)}
      <circle cx={CX} cy={CY} r={R} fill="#f4f6fa" stroke="#9aa5b2" strokeWidth={8} />
      <ellipse cx={CX - 40} cy={CY - 46} rx={34} ry={18} fill="#fff" />
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${CX + R * 0.9 + 90 + i * 70 - 30 * pull} ${CY - 40 + i * 40})`} opacity={0.6 + 0.4 * pull}><line x1={50} y1={0} x2={-20} y2={0} stroke="#ff3b2f" strokeWidth={10} strokeLinecap="round" /><polygon points="-20,-18 -52,0 -20,18" fill="#ff3b2f" /></g>)}
      <text x={540} y={1430} textAnchor="middle" fontFamily={IMPACT} fontSize={44} fill="#8ab4d8">BOLA MULUS: ALIRAN TERLEPAS CEPAT</text>
      <rect y={1450} width={W} height={H - 1450} fill="#060a12" />
      <rect width={W} height={H} fill="#000" opacity={dark} />
      <Vignette warm={0} />
      <Tag x={W / 2} y={880} text="RUANG HISAP" size={96} fill="#ff6b5e" op={prog(g, T.s4.tag, T.s4.tag + 0.25)} />
    </svg>
  );
};
