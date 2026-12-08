import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {talkPose} from '../poses';
import {Defs, Tag, Vignette, mouthAt, W, H, FPS} from '../common';
import {T} from '../timing';
import {speaking} from '../captions';
import {lerp, prog} from '../utils';

const T0 = 23.53;

/** ANS06-C4 — Jembatan 'You see...': extreme close-up kacamata Bodi; grid jalan gelap, panah kompresi memendekkan garis */
export const Scene4: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const g = T0 + t;
  const dark = 0.6 * (1 - prog(f, 9, 24)); // hening 0,3 dtk
  const gl = (t0: number) => ((g - t0) / 0.6 >= 0 && (g - t0) / 0.6 <= 1 ? (g - t0) / 0.6 : -1);
  const glint = Math.max(gl(T.c4.glint1), gl(T.c4.glint2));
  const sq = prog(g, T.c4.squeeze, T.c4.glint2 + 0.8);
  const L = lerp(sq, 0, 1, 800, 270);
  const z = lerp(f, 0, 177, 4.4, 4.7);
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <rect width={W} height={H} fill="#060a12" />
      <Actor x={540} y={470 + 294 * z} s={z} contact={false}>
        <Stickman pose={talkPose(f)} frame={f} mouth={mouthAt(speaking(g), f)} glint={glint} />
      </Actor>
      {/* panel grid jalan gelap */}
      <rect x={0} y={900} width={W} height={620} fill="#080e18" />
      {Array.from({length: 10}, (_, i) => <line key={i} x1={0} y1={940 + i * 62} x2={W} y2={940 + i * 62} stroke="#10223a" strokeWidth={2} />)}
      {Array.from({length: 10}, (_, i) => <line key={`v${i}`} x1={i * 120} y1={900} x2={i * 120} y2={1520} stroke="#10223a" strokeWidth={2} />)}
      <rect x={540 - L / 2} y={1190} width={L} height={30} rx={6} fill="#fff" style={{filter: 'drop-shadow(0 0 14px #9fd0ff)'}} />
      {/* panah kompresi dari kedua ujung */}
      {[-1, 1].map((s) => (
        <g key={s} transform={`translate(${540 + s * (L / 2 + 70)} 1205)`} opacity={sq > 0 ? 1 : 0.4}>
          <line x1={0} y1={0} x2={-s * 80} y2={0} stroke="#ff6b5e" strokeWidth={14} strokeLinecap="round" />
          <polygon points={`${-s * 80},-26 ${-s * 80},26 ${-s * 124},0`} fill="#ff6b5e" />
        </g>
      ))}
      <text x={540} y={1330} textAnchor="middle" fontFamily="Montserrat, Arial Black, sans-serif" fontWeight={900} fontSize={44} fill="#9fd0ff">panjang yang tampak di mata</text>
      <rect y={1500} width={W} height={H - 1500} fill="#060a12" />
      <rect width={W} height={H} fill="#000" opacity={dark} />
      <Vignette warm={0} />
      <Tag x={W / 2} y={860} text="ilusi optik" size={100} fill="#ffe14d" op={prog(g, 26.3, 26.6)} font="'Montserrat','Arial Black',sans-serif" />
    </svg>
  );
};
