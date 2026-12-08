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

const WXS = [330, 490, 650, 810];
const heatCol = (s: number) => `rgb(${Math.round(60 + 195 * s)},${Math.round(130 - 100 * s)},${Math.round(255 - 205 * s)})`;

export const Scene4: React.FC = () => {
  const f = useCurrentFrame();
  const br = Math.sin(f * 0.105);
  const b01 = (br + 1) / 2;
  const sx = 1 + 0.03 * br;
  const sy = 1 + 0.05 * br;
  const stress = prog(f, 60, 240) * (0.55 + 0.45 * b01);
  const u = prog(f, 13, 116);
  const arr = prog(f, 130, 150);
  const cam = {fx: 640, fy: 940, z: track(f, [[0, 1.0], [256, 1.15]]), r: 2 * Math.sin(f * 0.02)};
  return (
    <SceneLayout index={3} cam={cam}>
      <defs>
        <linearGradient id="vb7" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#081428" />
          <stop offset="1" stopColor="#12305a" />
        </linearGradient>
      </defs>
      <rect x={-1300} y={-900} width={4800} height={3400} fill="url(#vb7)" />
      <g transform={`translate(640 930) scale(${sx} ${sy}) translate(-640 -930)`}>
        <rect x={240} y={760} width={800} height={340} rx={110} fill="#dde2ea" stroke="#8b95a3" strokeWidth={8} />
        <rect x={250} y={960} width={780} height={12} fill="#2b6cb0" opacity={0.8} />
        {WXS.map((x) => (
          <g key={x}>
            <rect x={x} y={850} width={100} height={100} fill="#2b3a52" stroke="#6b7480" strokeWidth={5} />
            {[[x, 850], [x + 100, 850], [x, 950], [x + 100, 950]].map(([cx, cy], k) => (
              <g key={k}>
                <circle cx={cx} cy={cy} r={14 + 26 * stress} fill={heatCol(stress)} opacity={0.35 + 0.5 * stress} />
                <circle cx={cx} cy={cy} r={6 + 8 * stress} fill={heatCol(Math.min(1, stress + 0.2))} />
              </g>
            ))}
          </g>
        ))}
      </g>
      {[[490, 850, -1, -1], [590, 850, 1, -1], [490, 950, -1, 1], [590, 950, 1, 1]].map(([cx, cy, dx, dy], k) => (
        <Arrow key={k} x1={cx + dx * 80} y1={cy + dy * 80} x2={cx + dx * 18} y2={cy + dy * 18} color="#ff4d4d" w={9} a={arr} />
      ))}
      <Arrow x1={640} y1={780} x2={640} y2={710} color="#5de6ff" w={10} a={b01} />
      <Arrow x1={640} y1={1080} x2={640} y2={1150} color="#5de6ff" w={10} a={b01} />
      <Actor x={200} y={GROUND_Y} contact>
        <Stickman pose={{armL: -6, bendL: 8, armR: 95 + 3 * Math.sin(f * 0.2), bendR: 0, legL: 0, legR: 0}} eye="normal" mouth={0.3 + 0.3 * Math.sin(f * 0.5)} frame={f} />
      </Actor>
      <g opacity={0.35 + 0.35 * stress}>
        <circle cx={161} cy={889} r={22} fill="#ff4d4d" />
        <circle cx={239} cy={889} r={22} fill="#ff4d4d" />
        <path d="M 148 889 l 18 -8 m -18 8 l 18 8" stroke="#ffffff" strokeWidth={3} fill="none" />
        <path d="M 226 889 l 18 -8 m -18 8 l 18 8" stroke="#ffffff" strokeWidth={3} fill="none" />
      </g>
      <HoloPanel x={40} y={300} w={300} h={140} a={prog(f, 140, 160)}>
        <text x={150} y={96} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={52} fill="#5cff9d">
          8,25 PSI
        </text>
      </HoloPanel>
      <HoloPanel x={700} y={300} w={320} h={190} a={prog(f, 13, 30) * (1 - prog(f, 116, 130))}>
        <path d="M 30 150 Q 160 -10 290 150" fill="none" stroke="#5de6ff" strokeWidth={5} strokeDasharray="10 8" />
        <polygon points={`${30 + 260 * u + 14},${150 - 110 * Math.sin(Math.PI * u)} ${30 + 260 * u - 10},${150 - 110 * Math.sin(Math.PI * u) - 8} ${30 + 260 * u - 10},${150 - 110 * Math.sin(Math.PI * u) + 8}`} fill="#ffffff" />
      </HoloPanel>
    </SceneLayout>
  );
};
