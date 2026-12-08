import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {talkPose} from '../poses';
import {Ball, Defs, Tag, Vignette, mouthAt, W, H, FPS, IMPACT} from '../common';
import {T} from '../timing';
import {speaking} from '../captions';
import {prog} from '../utils';

const T0 = 47.82;
const TX = 120, Y100 = 540, Y200 = 940, GYR = 1180;

/** ANS02-C6 — Hard cut climax: driving range; bola mulus jatuh di 100 yard, bola bercekungan melesat ke 200 yard */
export const Scene6: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const g = T0 + t;
  const relaxed = g >= T.s6.relax;
  const arc = (start: number, end: number, x1: number, peak: number) => {
    const p = Math.min(1, Math.max(0, (g - start) / (end - start)));
    return {p, x: TX + (x1 - TX) * p, y: GYR - 30 - 4 * peak * p * (1 - p)};
  };
  const s1 = arc(T.s6.launch1, T.s6.thud, Y100, 150);
  const s2 = arc(T.s6.launch2, 54.5, Y200 + 40, 330);
  const bounce = (p: number, dt: number) => (p >= 1 ? Math.abs(Math.sin(dt * 9)) * 26 * Math.exp(-dt * 3) : 0);

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <defs><linearGradient id="skyr" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#5ab6ff" /><stop offset="100%" stopColor="#d9f0ff" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#skyr)" />
      <path d={`M 0 ${GYR - 60} Q 300 ${GYR - 140} 600 ${GYR - 70} T 1080 ${GYR - 80} L 1080 ${H} L 0 ${H} Z`} fill="#4aa03a" />
      <rect y={GYR - 20} width={W} height={H - GYR + 20} fill="#3a8a2a" />
      <rect y={GYR + 40} width={W} height={20} fill="#2f7a22" />
      {/* tanda jarak */}
      {[[Y100, '100 YD'], [Y200, '200 YD']].map(([x, lb]) => (
        <g key={lb as string}>
          <line x1={x as number} y1={GYR - 20} x2={x as number} y2={GYR - 230} stroke="#fff" strokeWidth={8} />
          <rect x={(x as number) - 90} y={GYR - 330} width={180} height={100} rx={12} fill="#fff" stroke="#222" strokeWidth={6} />
          <text x={x as number} y={GYR - 262} textAnchor="middle" fontFamily={IMPACT} fontSize={52} fill="#222">{lb}</text>
        </g>
      ))}
      <rect x={TX - 8} y={GYR - 36} width={16} height={22} fill="#fff" stroke="#999" strokeWidth={2} />
      {/* bola mulus: jatuh cepat di 100 yard */}
      {g >= T.s6.launch1 && <Ball x={s1.x} y={s1.y - bounce(s1.p, g - T.s6.thud)} r={22} spin={f * (s1.p >= 1 ? 0 : 16)} />}
      {g >= T.s6.thud && <Tag x={Y100} y={GYR - 400} text="BERHENTI" size={52} fill="#ff6b5e" op={prog(g, T.s6.thud, T.s6.thud + 0.2)} />}
      {/* bola bercekungan: melesat ke 200 yard */}
      {g >= T.s6.launch2 && <Ball x={s2.x} y={s2.y} r={22} dimples spin={f * 18} />}
      {g >= T.s6.launch2 && g < 54.5 && <polyline points={Array.from({length: 12}, (_, i) => { const p = Math.max(0, s2.p - i * 0.03); return `${TX + (Y200 + 40 - TX) * p},${GYR - 30 - 4 * 330 * p * (1 - p)}`; }).join(' ')} fill="none" stroke="#7dffa8" strokeWidth={6} opacity={0.6} />}
      {g >= 54.5 && <Tag x={700} y={GYR - 560} text="2× LEBIH JAUH!" size={70} fill="#7dffa8" op={prog(g, 54.5, 54.8)} />}
      <Actor x={140} y={1450} s={0.95} contact>
        <Stickman pose={talkPose(f)} frame={f} mouth={relaxed ? 0 : mouthAt(speaking(g), f)} eye={relaxed ? 'happy' : 'normal'} smirk={false} />
      </Actor>
      <Vignette warm={0.05} />
      <Tag x={W / 2} y={200} text="UJI PUKUL" size={90} fill="#fff" op={prog(g, 48.2, 48.5) * (1 - prog(g, T.s6.thud, T.s6.thud + 0.2))} />
    </svg>
  );
};
