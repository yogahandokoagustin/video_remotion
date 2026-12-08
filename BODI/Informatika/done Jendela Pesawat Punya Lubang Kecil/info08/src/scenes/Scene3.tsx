import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {jumpPose, talkPose} from '../poses';
import {Defs, PlaneWindow, SkyDefs, Tag, Vignette, mouthAt, W, H, FPS} from '../common';
import {T} from '../timing';
import {speaking} from '../captions';
import {lerp, prog} from '../utils';

const T0 = 18.08;
const HOLE = [600, 1010];

/** ANS03-C3 — Konflik selotip: close-up tangan petugas membawa selotip; Bodi melompat menahan pergelangan tangannya */
export const Scene3: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const g = T0 + t;
  const pan = 1 - prog(f, 0, 10);
  const grabbed = g >= T.s3.grab;
  const approach = prog(g, T.s3.tape, T.s3.jump + 0.4);
  // tangan + selotip bergerak ke lubang, berhenti saat dicengkeram
  const hx = lerp(approach, 0, 1, 1180, 770), hy = lerp(approach, 0, 1, 700, 1010);
  const jumpP = prog(g, T.s3.jump, T.s3.grab);
  const jumping = g >= T.s3.jump && !grabbed;
  const bx = lerp(jumpP, 0, 1, 170, 440);
  const by = 1450 - (jumping ? 260 * 4 * jumpP * (1 - jumpP) : 0);
  const laugh = g >= T.s3.laugh;
  const lt = Math.sin(f * 0.9);

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <SkyDefs />
      <defs><filter id="mb3"><feGaussianBlur stdDeviation={`${pan * 40} 0`} /></filter></defs>
      <rect width={W} height={H} fill="#cfc6b2" />
      <g transform={`translate(${pan * 1200} 0)`} filter={pan > 0.02 ? 'url(#mb3)' : undefined}>
        <PlaneWindow cx={600} cy={700} rx={300} ry={430} f={f} holeGlow={0.6} />
        <rect y={1280} width={W} height={H - 1280} fill="#6f6a56" />
        {/* penumpang terkekeh di belakang */}
        {[170, 540, 910].map((x, i) => (
          <Actor key={x} x={x} y={430} s={0.5} contact={false}>
            <Stickman role="passenger" pose={{armL: -8, armR: 8, bendL: 8, bendR: 8, legL: 0, legR: 0, kneeL: 0, kneeR: 0, tilt: laugh ? 6 * Math.sin(f * 0.8 + i) : 0}} frame={f + i * 13} mouth={laugh ? 0.4 + 0.6 * Math.abs(Math.sin(f * 0.8 + i)) : 0} eye={laugh ? 'happy' : 'normal'} />
          </Actor>
        ))}
        {laugh && <Tag x={540} y={300} text="HA HA HA" size={64} fill="#ffb347" rot={-5 + 5 * lt} />}
        {/* tangan petugas + selotip */}
        {g >= T.s3.tape && (
          <g transform={`translate(${hx} ${hy})`}>
            <polygon points="60,-70 520,-110 520,40 60,70" fill="#1c2a4a" stroke="#0a1018" strokeWidth={6} />
            <rect x={-60} y={-60} width={120} height={120} rx={46} fill="#e8b88a" stroke="#14141a" strokeWidth={5} />
            <g transform="translate(-92 0)"><circle r={54} fill="#c9ced6" stroke="#444a52" strokeWidth={8} /><circle r={26} fill="#cfc6b2" stroke="#444a52" strokeWidth={5} /><rect x={-40} y={46} width={80} height={14} fill="#c9ced6" stroke="#444a52" strokeWidth={4} /></g>
          </g>
        )}
        {/* Bodi melompat & menahan pergelangan */}
        <Actor x={grabbed ? 440 : bx} y={grabbed ? 1450 : by} s={1.0} contact={!jumping}>
          <Stickman pose={grabbed ? {armL: -8, bendL: 8, armR: 128, bendR: 4, legL: 0, legR: 0, kneeL: 0, kneeR: 0, tilt: 3} : jumping ? jumpPose(f) : talkPose(f)} frame={f} mouth={grabbed ? 0.6 : mouthAt(speaking(g), f)} eye={jumping || grabbed ? 'wide' : 'normal'} brow={grabbed ? 'focus' : 'none'} />
        </Actor>
      </g>
      <Vignette warm={0} />
      <Tag x={W / 2} y={190} text="JANGAN DITAMBAL!" size={92} fill="#ff6b5e" op={prog(g, T.s3.jump, T.s3.jump + 0.2)} />
    </svg>
  );
};
