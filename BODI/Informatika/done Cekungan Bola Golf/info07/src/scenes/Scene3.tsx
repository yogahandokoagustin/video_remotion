import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman, handOf} from '../Stickman';
import {foldPose, holdUpPose, talkPose} from '../poses';
import {Ball, Defs, Tag, Vignette, mouthAt, W, H, FPS} from '../common';
import {T} from '../timing';
import {speaking} from '../captions';
import {prog} from '../utils';

const T0 = 17.33;

/** ANS02-C3 — Ejekan: Bodi memegang bola 336 cekungan; dua pengrajin tertawa; Bodi melipat tangan & eye-roll */
export const Scene3: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const g = T0 + t;
  const pan = 1 - prog(f, 0, 10);
  const holding = g >= T.s3.hold && g < T.s3.fold;
  const folded = g >= T.s3.fold;
  const rollP = g >= T.s3.roll ? (g - T.s3.roll) / 0.8 : -1;
  const laughing = g >= T.s3.laugh;
  const lt = laughing ? Math.sin(f * 0.9) : 0;
  const pose = folded ? foldPose(f) : holding ? holdUpPose(f) : talkPose(f);
  const hr = handOf(pose, 'R');
  const craft = (tilt: number) => ({armL: 75, bendL: 5, armR: -20, bendR: 10, legL: 0, legR: 0, kneeL: 0, kneeR: 0, tilt});

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <defs><filter id="mb3"><feGaussianBlur stdDeviation={`${pan * 40} 0`} /></filter></defs>
      <rect width={W} height={H} fill="#3a2a1c" />
      <g transform={`translate(${pan * 1200} 0)`} filter={pan > 0.02 ? 'url(#mb3)' : undefined}>
        <rect y={0} width={W} height={1100} fill="#5a4630" />
        {Array.from({length: 10}, (_, i) => <rect key={i} x={i * 120} y={0} width={8} height={1100} fill="#3a2a1c" opacity={0.6} />)}
        <rect x={120} y={260} width={380} height={300} fill="#2a1d12" stroke="#120b06" strokeWidth={8} />
        <text x={310} y={340} textAnchor="middle" fontFamily="Impact, sans-serif" fontSize={44} fill="#e9d9b0">RUANG UJI</text>
        <circle cx={310} cy={440} r={50} fill="#fff" opacity={0.9} />
        <rect y={1100} width={W} height={H - 1100} fill="#6a4a2a" />
        <rect y={1100} width={W} height={24} fill="#8a6a3a" />
        {/* dua pengrajin menertawakan */}
        <Actor x={620} y={1450} s={1.1} contact>
          <Stickman role="engineer" pose={craft(laughing ? -8 + 3 * lt : 0)} frame={f} mouth={laughing ? 0.4 + 0.6 * Math.abs(lt) : 0} eye={laughing ? 'happy' : 'normal'} />
        </Actor>
        <Actor x={900} y={1450} s={1.1} flip={-1} contact>
          <Stickman role="engineer" pose={craft(laughing ? 8 - 3 * lt : 0)} frame={f + 17} mouth={laughing ? 0.4 + 0.6 * Math.abs(Math.sin(f * 0.8)) : 0} eye={laughing ? 'happy' : 'normal'} />
        </Actor>
        {folded && <Ball x={380} y={1086} r={36} dimples />}
        {laughing && <Tag x={760} y={880} text="HA HA HA!" size={64} fill="#ffb347" rot={-6 + 6 * lt} />}
        {/* Bodi + prototipe bercekungan */}
        <Actor x={220} y={1450} s={1.1} contact>
          <Stickman pose={pose} frame={f} mouth={mouthAt(speaking(g), f)} roll={rollP} />
          {holding && <Ball x={hr.x + 6} y={hr.y - 48} r={42} dimples spin={0} />}
        </Actor>
      </g>
      <Vignette warm={0.12} />
      <Tag x={W / 2} y={200} text="336 CEKUNGAN" size={100} fill="#ffe0b0" op={prog(g, T.s3.tag, T.s3.tag + 0.3) * (1 - prog(g, T.s3.laugh - 0.3, T.s3.laugh))} />
      <Tag x={W / 2} y={200} text="DITERTAWAKAN!" size={86} fill="#ff6b5e" op={prog(g, T.s3.laugh, T.s3.laugh + 0.25)} />
    </svg>
  );
};
