import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {leanBackPose, talkPose} from '../poses';
import {Defs, PlaneWindow, SkyDefs, Tag, Vignette, hash, mouthAt, W, H, FPS} from '../common';
import {T} from '../timing';
import {speaking} from '../captions';
import {prog} from '../utils';

const T0 = 43.95;

/** ANS03-C6 — Hard cut climax: jendela oval cerah, awan keemasan di atas sayap; Bodi bersandar santai -> hard cut */
export const Scene6: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const g = T0 + t;
  const relax = g >= T.s6.relax;
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <SkyDefs />
      <rect width={W} height={H} fill="#cfc6b2" />
      <g>
        <ellipse cx={560} cy={650} rx={340} ry={470} fill="#d9d2c0" stroke="#8a826c" strokeWidth={8} />
        <clipPath id="w6"><ellipse cx={560} cy={650} rx={300} ry={430} /></clipPath>
        <g clipPath="url(#w6)">
          <rect x={200} y={200} width={720} height={900} fill="url(#skyG)" />
          <circle cx={700} cy={470} r={90} fill="#fff6d0" opacity={0.9} />
          {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={((f * (0.6 + i * 0.25) + i * 190) % 1000) - 100 + 100} cy={380 + i * 120} rx={200 - i * 14} ry={46 + i * 4} fill={i % 2 ? '#ffd27a' : '#fff0c0'} opacity={0.9} />)}
          <polygon points="220,900 820,760 920,820 920,1100 220,1100" fill="#dfe3ea" stroke="#9aa5b2" strokeWidth={4} />
          <polygon points="620,770 760,740 790,800 640,830" fill="#c9d1da" />
        </g>
        <ellipse cx={560} cy={650} rx={300} ry={430} fill="none" stroke="#6f6a56" strokeWidth={8} />
        <circle cx={560} cy={650 + 430 * 0.78} r={3} fill="#10131a" />
        <rect x={0} y={1150} width={W} height={H - 1150} fill="#6f6a56" />
      </g>
      {/* kursi + Bodi bersandar */}
      <rect x={20} y={900} width={300} height={560} rx={60} fill="#2a5aa0" stroke="#10203a" strokeWidth={8} />
      <Actor x={170} y={1450} s={1.0} contact>
        <Stickman pose={relax ? leanBackPose(f) : talkPose(f)} frame={f} mouth={relax ? 0 : mouthAt(speaking(g), f)} eye={relax ? 'happy' : 'normal'} />
      </Actor>
      {relax && <g opacity={0.8 * (1 - prog(g, T.s6.relax + 1.0, T.s6.relax + 1.6))}><ellipse cx={300} cy={1040 - 40 * prog(g, T.s6.relax, T.s6.relax + 1.2)} rx={50} ry={26} fill="#fff" opacity={0.7} /></g>}
      <Vignette warm={0.1} />
      <Tag x={W / 2} y={200} text="LUBANG JARUM = AMAN" size={78} fill="#7dffa8" op={prog(g, 47.4, 47.7)} />
    </svg>
  );
};
