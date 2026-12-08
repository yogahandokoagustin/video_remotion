import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {talkPose} from '../poses';
import {Defs, PlaneWindow, SkyDefs, Tag, Vignette, hash, mouthAt, W, H, FPS} from '../common';
import {T} from '../timing';
import {speaking} from '../captions';
import {prog} from '../utils';

const T0 = 9.63;

/** ANS03-C2 — Konteks kepanikan: medium shot lorong kabin; penumpang panik, Bodi tenang */
export const Scene2: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const g = T0 + t;
  const panic = g >= T.s2.panic;
  const calm = g >= T.s2.calm;
  const sh = panic ? Math.sin(f * 1.6) : 0;
  const pPose = panic ? {armL: 140 + 20 * sh, bendL: 10, armR: 100 - 25 * sh, bendR: 20, legL: 0, legR: 0, kneeL: 0, kneeR: 0, tilt: 5 * sh} : {armL: -8, bendL: 8, armR: 8, bendR: 8, legL: 0, legR: 0, kneeL: 0, kneeR: 0};
  const bPose = calm ? {...talkPose(f), armR: 8, bendR: 8, tilt: -9} : talkPose(f);

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <SkyDefs />
      <rect width={W} height={H} fill="#d9d2c0" />
      <rect y={0} width={W} height={300} fill="#c9c2b0" />
      {/* dinding kabin + deretan jendela */}
      {[190, 540, 890].map((x, i) => <PlaneWindow key={x} cx={x} cy={560} rx={i === 1 ? 130 : 95} ry={i === 1 ? 190 : 140} f={f + i * 30} hole holeGlow={i === 1 && panic ? 1 : 0} />)}
      {panic && <g transform="translate(540 730)"><path d="M 0 0 L 0 -40" stroke="#ff3b2f" strokeWidth={8} /><Tag x={0} y={-60} text="LUBANG!" size={64} fill="#ff6b5e" rot={-4} /></g>}
      <rect y={1180} width={W} height={H - 1180} fill="#3a4a66" />
      <rect y={1180} width={W} height={20} fill="#6f7a96" />
      {[0, 1].map((i) => <rect key={i} x={i * 640 - 20} y={1000} width={460} height={260} rx={40} fill="#2a5aa0" stroke="#10203a" strokeWidth={8} />)}
      {/* penumpang panik + keringat */}
      <Actor x={840} y={1450} s={1.1} contact>
        <Stickman role="passenger" pose={pPose} frame={f} mouth={panic ? 0.5 + 0.5 * Math.abs(sh) : 0.1} eye={panic ? 'wide' : 'normal'} />
        {panic && Array.from({length: 4}, (_, i) => <path key={i} d={`M ${-90 + i * 60} ${-420 - ((f * 6 + i * 25) % 80)} q 10 18 0 28 q -10 -10 0 -28 Z`} fill="#6ac4ff" opacity={0.9} />)}
      </Actor>
      {panic && <Tag x={800} y={880} text="!!!" size={110} fill="#ff6b5e" rot={6 * sh} />}
      {/* Bodi tenang menoleh */}
      <Actor x={240} y={1450} s={1.1} contact>
        <Stickman pose={bPose} frame={f} mouth={mouthAt(speaking(g), f)} brow={calm ? 'raise' : 'none'} />
      </Actor>
      <Vignette warm={0} />
      <Tag x={W / 2} y={200} text="PENUMPANG PANIK!" size={90} fill="#ff6b5e" op={prog(g, T.s2.panic, T.s2.panic + 0.25) * (1 - prog(g, T.s2.bocor - 0.3, T.s2.bocor))} />
      <Tag x={W / 2} y={200} text="KIRA KABIN BOCOR" size={86} fill="#ffe14d" op={prog(g, T.s2.bocor, T.s2.bocor + 0.3)} />
    </svg>
  );
};
