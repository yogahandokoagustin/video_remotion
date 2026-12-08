import React from 'react';
import {useCurrentFrame} from 'remotion';
import {SceneLayout} from '../SceneLayout';
import {Actor, Stickman, Pose, Eye} from '../Stickman';
import {walkPose, walkY, gaitSpeed, IDLE} from '../poses';
import {Strait, Boardroom, WindStreaks, FloorGrid} from '../Env';
import {Bridge, TwistDeck, Anemometer, PlateWall, Truss, Vortex, Fan, Clock, Spray, Notebook, hash} from '../Tacoma';
import {HoloPanel} from '../Holo';
import {Arrow} from '../Taipei';
import {handW} from '../layout';
import {FONT} from '../font';
import {GROUND_Y, lerp, lin, prog, track} from '../utils';

export const Scene5: React.FC = () => {
  const f = useCurrentFrame();
  const Ar = track(f, [[0, 0.15], [100, 0.15], [306, 0.785]]);
  const om = 0.2;
  const s = 0.95;
  const hx = 430 + s * (32 + 110 * Math.sin((95 * Math.PI) / 180));
  const hy = 700 + s * (-210 + 110 * Math.cos((95 * Math.PI) / 180));
  const ribbonPhi = (x: number) => Ar * Math.sin(0.02 * (x - hx) - om * f);
  const ribbonY = (x: number) => 45 * Ar * Math.sin(0.015 * (x - hx) - om * f + 1) * ((x - hx) / 435);
  const deckPhi = (x: number) => Ar * Math.sin((2 * Math.PI * (x - 60)) / 960) * Math.sin(om * f);
  const prot = prog(f, 270, 290);
  const cam = {fx: 540, fy: 960, z: 1};
  return (
    <SceneLayout index={4} cam={cam}>
      <rect x={-1300} y={-900} width={4800} height={3400} fill="#0e1420" />
      <defs>
        <clipPath id="clipT">
          <rect x={30} y={60} width={1020} height={660} rx={26} />
        </clipPath>
        <clipPath id="clipB">
          <rect x={30} y={760} width={1020} height={660} rx={26} />
        </clipPath>
      </defs>
      <g clipPath="url(#clipT)">
        <rect x={30} y={60} width={1020} height={660} fill="#d9e6ef" />
        <rect x={30} y={700} width={1020} height={20} fill="#9aa8b6" />
        <Fan x={130} y={440} frame={f} />
        {[390, 440, 490, 540].map((y, i) => (
          <line key={y} x1={230} y1={y} x2={1010} y2={y + 10 * Math.sin(f * 0.2 + i)} stroke="#ffffff" strokeWidth={6} strokeDasharray="30 24" strokeDashoffset={-f * 14} opacity={0.85} />
        ))}
        <TwistDeck x0={hx} x1={1000} y0={hy} w={44} k={8} phi={ribbonPhi} yOff={ribbonY} top="#e8484f" bot="#8a1f26" dashes={false} n={44} />
        <Actor x={430} y={700} s={s} contact>
          <Stickman pose={{armL: -6, bendL: 8, armR: 95, bendR: 0, legL: 0, legR: 0}} eye={f > 210 ? 'wide' : 'normal'} mouth={0.2 + 0.2 * Math.sin(f * 0.4)} frame={f} />
        </Actor>
      </g>
      <rect x={30} y={60} width={1020} height={660} rx={26} fill="none" stroke="#7fd8ff" strokeWidth={6} />
      <g clipPath="url(#clipB)">
        <rect x={30} y={760} width={1020} height={660} fill="#8fa3b4" />
        <rect x={30} y={1300} width={1020} height={120} fill="#3f6b82" />
        {[200, 880].map((x) => (
          <g key={x}>
            <rect x={x - 14} y={800} width={28} height={500} fill="#8c4a2a" stroke="#4a2410" strokeWidth={3} />
            <path d={`M ${x} 800 Q ${x + (x < 540 ? 330 : -330)} 1160 ${x < 540 ? 540 : 540} 1060`} fill="none" stroke="#2a2f38" strokeWidth={6} />
          </g>
        ))}
        <TwistDeck x0={60} x1={1020} y0={1060} w={72} k={12} phi={deckPhi} n={44} />
        <g opacity={prot} transform="translate(900 1220)">
          <path d="M 0 0 L 100 0 A 100 100 0 0 0 70.7 70.7 Z" fill="rgba(255,210,63,0.25)" stroke="#ffd23f" strokeWidth={5} />
          <text x={-10} y={-20} fontFamily={FONT} fontWeight={800} fontSize={54} fill="#ffd23f">
            45°
          </text>
        </g>
      </g>
      <rect x={30} y={760} width={1020} height={660} rx={26} fill="none" stroke="#7fd8ff" strokeWidth={6} />
    </SceneLayout>
  );
};
