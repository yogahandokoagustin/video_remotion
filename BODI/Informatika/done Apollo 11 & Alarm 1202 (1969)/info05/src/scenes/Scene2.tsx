import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {pointPose, surprisePose, talkPose, thinkPose} from '../poses';
import {BodiInset, Defs, Tag, Vignette, hash, mouthAt, W, H, FPS} from '../common';
import {T} from '../timing';
import {speaking} from '../captions';
import {lerp, prog} from '../utils';

const T0 = 13.59;
const COLS = 14, ROWS = 8, DX = 160, DY = 150;

/** INFO05-C2 — Konteks memori 4 KB & rajutan: extreme macro core rope memory */
export const Scene2: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const g = T0 + t;
  const pan = lerp(f, 0, 312, 60, -900);
  const needle = prog(f, 0, 300);
  const think = g >= T.s2.think && g < T.s2.surprised;
  const surprised = g >= T.s2.surprised && g < T.s2.wink;
  const wink = g >= T.s2.wink;
  const pop = prog(g, T.s2.popIn, T.s2.popIn + 0.3);
  const popK = pop * (1 + 0.12 * Math.sin(pop * Math.PI));
  // kawat tembaga: menembus ring baris demi baris (zigzag)
  const wirePts: [number, number][] = [];
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const cc = r % 2 ? COLS - 1 - c : c;
    wirePts.push([200 + cc * DX, 350 + r * DY]);
  }
  const path = wirePts.map(([x, y], i) => `${i ? 'L' : 'M'} ${x - 70 * (i % 2 ? -1 : 1)} ${y + (i % 2 ? 30 : -30)} L ${x + 70 * (i % 2 ? -1 : 1)} ${y + (i % 2 ? -30 : 30)}`).join(' ');
  const idx = Math.floor(needle * (wirePts.length - 1));
  const np = wirePts[idx];

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <defs>
        <radialGradient id="core" cx="35%" cy="30%"><stop offset="0%" stopColor="#5a5f68" /><stop offset="60%" stopColor="#15171c" /><stop offset="100%" stopColor="#050607" /></radialGradient>
        <linearGradient id="cu" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#ffb36b" /><stop offset="100%" stopColor="#a85a1f" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="#1b1410" />
      <rect width={W} height={H} fill="#2a1d12" opacity={0.6} />
      <g transform={`translate(${pan} 0)`}>
        <rect x={80} y={240} width={COLS * DX + 140} height={ROWS * DY + 120} rx={30} fill="#3a2a1a" stroke="#1a1209" strokeWidth={12} />
        {Array.from({length: ROWS}, (_, r) => Array.from({length: COLS}, (_, c) => (
          <g key={`${r}_${c}`} transform={`translate(${200 + c * DX} ${350 + r * DY})`}>
            <ellipse cx={0} cy={0} rx={62} ry={44} fill="url(#core)" stroke="#000" strokeWidth={4} />
            <ellipse cx={0} cy={0} rx={24} ry={15} fill="#1b1410" />
            <ellipse cx={-18} cy={-18} rx={16} ry={6} fill="#fff" opacity={0.18} />
          </g>
        )))}
        <path d={path} fill="none" stroke="url(#cu)" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
        <path d={path} fill="none" stroke="#ffe0b0" strokeWidth={2.5} strokeLinecap="round" opacity={0.7} />
        <circle cx={np[0]} cy={np[1]} r={30} fill="url(#glowAmber)" />
        <circle cx={np[0]} cy={np[1]} r={9} fill="#fff" />
      </g>
      <BodiInset x={190} y={1230} r={140} scale={popK} id="ins2" bg="#1b1410">
        <Actor x={190} y={1340} s={0.62} contact={false}>
          <Stickman pose={think ? thinkPose(f) : surprised ? surprisePose(f) : wink ? pointPose(f, 120) : talkPose(f)} frame={f} mouth={mouthAt(speaking(g), f)} eye={wink ? 'wink' : surprised ? 'wide' : 'normal'} />
        </Actor>
      </BodiInset>
      <Vignette warm={0.08} />
      <Tag x={W / 2} y={200} text="CORE ROPE MEMORY" size={70} op={prog(f, 6, 16) * (1 - prog(g, T.s2.kb - 0.2, T.s2.kb))} />
      <Tag x={W / 2} y={230} text="RAM ±4 KB" size={130} fill="#ffd34d" op={prog(g, T.s2.kb, T.s2.kb + 0.2) * (1 - prog(g, T.s2.surprised - 0.2, T.s2.surprised))} />
      <Tag x={W / 2} y={230} text="36.000 KATA" size={120} fill="#7fe3ff" op={prog(g, T.s2.surprised, T.s2.surprised + 0.2) * (1 - prog(g, T.s2.wink - 0.2, T.s2.wink))} />
      <Tag x={W / 2} y={230} text="DITENUN TANGAN" size={92} fill="#ffb36b" op={prog(g, T.s2.wink, T.s2.wink + 0.25)} />
    </svg>
  );
};
