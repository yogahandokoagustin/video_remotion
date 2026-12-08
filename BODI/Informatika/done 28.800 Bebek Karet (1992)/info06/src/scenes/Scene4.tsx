import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {talkPose} from '../poses';
import {Defs, Tag, Vignette, hash, mouthAt, W, H, FPS} from '../common';
import {T} from '../timing';
import {speaking} from '../captions';
import {lerp, prog} from '../utils';

const T0 = 28.03;
const BUOYS: [number, number][] = [[170, 520], [880, 1160], [840, 380]];

/** ANS01-C4 — Jembatan 'You see...': extreme close-up kacamata Bodi, kilau putih, peta laut gelap dengan 3 pelampung redup */
export const Scene4: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const g = T0 + t;
  const dark = 0.6 * (1 - prog(f, 9, 24)); // hening 0.3 dtk
  const z = lerp(f, 0, 246, 6.0, 6.5);
  const gl = (t0: number) => ((g - t0) / 0.6 >= 0 && (g - t0) / 0.6 <= 1 ? (g - t0) / 0.6 : -1);
  const glint = Math.max(gl(T.s4.glint1), gl(T.s4.glint2));

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <defs><radialGradient id="spot4" cx="50%" cy="43%" r="55%"><stop offset="0%" stopColor="#bfeaff" stopOpacity="0.28" /><stop offset="100%" stopColor="#000" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="#050a14" />
      {/* peta laut gelap + grid */}
      {Array.from({length: 14}, (_, i) => <line key={i} x1={0} y1={i * 140} x2={W} y2={i * 140} stroke="#0e1d30" strokeWidth={2} />)}
      {Array.from({length: 9}, (_, i) => <line key={`v${i}`} x1={i * 140} y1={0} x2={i * 140} y2={H} stroke="#0e1d30" strokeWidth={2} />)}
      {[[200, 300, 260, 120], [800, 1500, 300, 140], [520, 1700, 240, 100]].map(([x, y, w, h], i) => <ellipse key={i} cx={x} cy={y} rx={w} ry={h} fill="#0b1626" />)}
      {/* 3 pelampung riset redup berkedip lemah */}
      {BUOYS.map(([x, y], i) => (
        <g key={i} opacity={0.25 + 0.45 * Math.max(0, Math.sin(f * 0.09 + i * 2))}>
          <circle cx={x} cy={y} r={30} fill="#ff8a4a" opacity={0.25} />
          <circle cx={x} cy={y} r={9} fill="#ffb27a" />
        </g>
      ))}
      <rect width={W} height={H} fill="url(#spot4)" />
      {/* wajah Bodi, skala ekstrem: fokus pada kacamata */}
      <Actor x={540} y={820 + 294 * z} s={z} contact={false}>
        <Stickman pose={talkPose(f)} frame={f} mouth={mouthAt(speaking(g), f)} glint={glint} />
      </Actor>
      <rect width={W} height={H} fill="#000" opacity={dark} />
      <Vignette warm={0} />
      <Tag x={W / 2} y={190} text="HANYA 3 PELAMPUNG" size={78} fill="#ffb27a" op={prog(g, T.s4.buoys - 0.4, T.s4.buoys - 0.1)} />
    </svg>
  );
};
