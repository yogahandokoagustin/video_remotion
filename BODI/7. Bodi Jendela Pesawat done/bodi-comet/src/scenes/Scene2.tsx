import React from 'react';
import {useCurrentFrame} from 'remotion';
import {SceneLayout} from '../SceneLayout';
import {Actor, Stickman, Pose, Eye} from '../Stickman';
import {walkPose, walkY, gaitSpeed, IDLE} from '../poses';
import {SkyScroll, Cabin, DraftStudio, FloorGrid} from '../Env';
import {Comet, hash} from '../Jet';
import {HoloPanel} from '../Holo';
import {Arrow} from '../Taipei';
import {handW} from '../layout';
import {FONT} from '../font';
import {GROUND_Y, lerp, lin, prog, track} from '../utils';

export const Scene2: React.FC = () => {
  const f = useCurrentFrame();
  const WX = [40, 330, 620];
  const corner = prog(f, 113, 140);
  const curtain = prog(f, 224, 250);
  const pose: Pose = {armL: -6, bendL: 8, armR: 95 + 3 * Math.sin(f * 0.2), bendR: 0, legL: 0, legR: 0};
  const cam = {fx: track(f, [[0, 560], [291, 500]]), fy: 1000, z: track(f, [[0, 1.0], [291, 1.2]])};
  return (
    <SceneLayout index={1} cam={cam}>
      <defs>
        {WX.map((x, i) => (
          <clipPath key={i} id={`wc${i}`}>
            <rect x={x} y={700} width={230} height={230} />
          </clipPath>
        ))}
      </defs>
      <Cabin />
      {WX.map((x, i) => (
        <g key={x}>
          <rect x={x - 14} y={686} width={258} height={258} fill="#3a2716" />
          <g clipPath={`url(#wc${i})`}>
            <g transform={`translate(0 ${-i * 30})`}>
              <SkyScroll frame={f} speed={3} />
            </g>
          </g>
          <g opacity={corner} stroke="#5de6ff" strokeWidth={7} fill="none" strokeLinecap="round">
            <path d={`M ${x} ${700 + 36} L ${x} 700 L ${x + 36} 700`} />
            <path d={`M ${x + 230 - 36} 700 L ${x + 230} 700 L ${x + 230} ${700 + 36}`} />
            <path d={`M ${x} ${930 - 36} L ${x} 930 L ${x + 36} 930`} />
            <path d={`M ${x + 230 - 36} 930 L ${x + 230} 930 L ${x + 230} ${930 - 36}`} />
          </g>
          <g opacity={curtain}>
            <polygon points={`${x - 40},690 ${x + 34},690 ${x + 20},960 ${x - 40},960`} fill="#a8323a" stroke="#5a1418" strokeWidth={4} />
            <polygon points={`${x + 196},690 ${x + 270},690 ${x + 270},960 ${x + 210},960`} fill="#a8323a" stroke="#5a1418" strokeWidth={4} />
            {[0, 1].map((k) => (
              <line key={k} x1={x - 20 + k * 20} y1={700} x2={x - 24 + k * 18} y2={950} stroke="#7a1f26" strokeWidth={3} />
            ))}
          </g>
        </g>
      ))}
      <Actor x={900} y={GROUND_Y} flip={-1} contact>
        <Stickman pose={pose} eye="normal" mouth={0.3 + 0.2 * Math.sin(f * 0.4)} frame={f} />
      </Actor>
      <g>
        <rect x={760} y={1010} width={270} height={330} rx={26} fill="#b5623a" stroke="#6b3418" strokeWidth={6} />
        {Array.from({length: 12}).map((_, i) => (
          <polygon key={i} points={`${810 + (i % 4) * 56},${1090 + Math.floor(i / 4) * 70} ${838 + (i % 4) * 56},${1110 + Math.floor(i / 4) * 70} ${810 + (i % 4) * 56},${1130 + Math.floor(i / 4) * 70} ${782 + (i % 4) * 56},${1110 + Math.floor(i / 4) * 70}`} fill="#e8c46a" opacity={0.8} />
        ))}
        <rect x={800} y={1000} width={190} height={44} rx={10} fill="#f4efe0" stroke="#b9b19a" strokeWidth={3} />
      </g>
    </SceneLayout>
  );
};
