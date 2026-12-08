import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {pointPose, talkPose} from '../poses';
import {Defs, PlaneWindow, SkyDefs, Tag, Vignette, mouthAt, W, H, FPS} from '../common';
import {T} from '../timing';
import {speaking} from '../captions';
import {lerp, prog} from '../utils';

const T0 = 0;
const WX = 540, WY = 760, RX = 250, RY = 370;
const HY = WY + RY * 0.78;

/** ANS03-C1 — Hook: extreme push-in ke lubang jarum jendela; Bodi menunjuk serius */
export const Scene1: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const g = T0 + t;
  const z = f < 66 ? lerp(1 - Math.pow(1 - f / 66, 3), 0, 1, 1.0, 8.0) : lerp(f, 66, 289, 8.0, 5.6);
  const glow = prog(f, 50, 80) * (0.7 + 0.3 * Math.sin(f * 0.2));
  const pointing = g >= T.s1.point;
  const shake = f > 66 ? 1.2 * Math.sin(f * 1.7) : 0;

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <SkyDefs />
      <rect width={W} height={H} fill="#cfc6b2" />
      <g transform={`translate(${shake} 0) translate(540 ${HY}) scale(${z}) translate(-540 ${-HY})`}>
        {Array.from({length: 6}, (_, i) => <rect key={i} x={20 + i * 190} y={0} width={4} height={H} fill="#b9b19a" opacity={0.5} />)}
        <rect x={0} y={1280} width={W} height={H - 1280} fill="#6f6a56" />
        <PlaneWindow cx={WX} cy={WY} rx={RX} ry={RY} f={f} holeGlow={glow} />
        {glow > 0 && <circle cx={WX} cy={HY} r={9} fill="none" stroke="#2ff7ff" strokeWidth={2} strokeDasharray="5 3" transform={`rotate(${f * 4} ${WX} ${HY})`} />}
      </g>
      <Actor x={160} y={1450} s={0.95} contact>
        <Stickman pose={pointing ? pointPose(f, 137) : talkPose(f)} frame={f} mouth={mouthAt(speaking(g), f)} brow={pointing ? 'focus' : 'none'} />
      </Actor>
      <Vignette warm={0} />
      <Tag x={W / 2} y={190} text="KETINGGIAN 11 KM" size={90} fill="#bfeaff" op={prog(g, T.s1.tag, T.s1.tag + 0.3) * (1 - prog(g, T.s1.point - 0.3, T.s1.point))} />
      <Tag x={W / 2} y={190} text="1 LUBANG JARUM" size={96} fill="#ffe14d" op={prog(g, T.s1.point, T.s1.point + 0.25)} />
    </svg>
  );
};
