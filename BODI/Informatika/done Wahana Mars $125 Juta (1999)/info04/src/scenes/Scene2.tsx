import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {pointPose, talkPose} from '../poses';
import {Defs, Tag, Vignette, hash, mouthAt, W, H, FPS} from '../common';
import {S2} from '../timing';
import {speaking} from '../captions';
import {lerp, prog} from '../utils';

const T0 = 12.87;
const MONO = "'Courier New',monospace";
const GY = 1330;

const Desk: React.FC<{x: number; f: number; i: number}> = ({x, f, i}) => (
  <g transform={`translate(${x} 0)`}>
    <rect x={0} y={GY - 120} width={380} height={130} fill="#2a2f3a" stroke="#0d1017" strokeWidth={6} />
    <rect x={40} y={GY - 330} width={300} height={200} rx={10} fill="#1b1f27" stroke="#0a0c10" strokeWidth={6} />
    <rect x={54} y={GY - 316} width={272} height={172} fill="#03160a" />
    <polyline points={Array.from({length: 18}, (_, k) => `${60 + k * 15},${GY - 190 - 40 * Math.sin(k * 0.5 + i + f * 0.04) - 10 * hash(k + i)}`).join(' ')} fill="none" stroke="#39ff6a" strokeWidth={4} />
    <text x={64} y={GY - 292} fontFamily={MONO} fontSize={20} fill="#39ff6a">{`TRAJ ${i + 1}  OK`}</text>
    <Actor x={190} y={GY - 120} s={0.55} contact={false}>
      <Stickman role="engineer" pose={{armL: -20, armR: 25, bendL: 80, bendR: 80, legL: 0, legR: 0, kneeL: 0, kneeR: 0}} frame={f + i * 9} />
    </Actor>
  </g>
);

/** INFO04-C2 — Konteks perjalanan 286 hari: Wide pan ruang kontrol NASA JPL */
export const Scene2: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const pan = lerp(f, 0, 298, 0, -820);
  const pointing = t >= S2.point;
  const wink = t >= S2.wink;
  const approach = prog(f, 20, 270);
  const bx = 540, by = GY + 120;

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <rect width={W} height={H} fill="#0b0f16" />
      <rect y={GY - 10} width={W} height={H - GY + 10} fill="#161a22" />
      <g transform={`translate(${pan} 0)`}>
        <rect x={-100} y={300} width={2300} height={GY - 310} fill="#141922" />
        {/* layar besar lintasan */}
        <rect x={880} y={380} width={1000} height={620} rx={14} fill="#03160a" stroke="#2b3a2f" strokeWidth={12} />
        {Array.from({length: 9}, (_, i) => <line key={i} x1={880} y1={430 + i * 65} x2={1880} y2={430 + i * 65} stroke="#0f3a1c" strokeWidth={2} />)}
        <circle cx={1700} cy={720} r={150} fill="#b44420" stroke="#e8723f" strokeWidth={6} />
        <circle cx={1700} cy={720} r={190} fill="none" stroke="#39ff6a" strokeWidth={3} strokeDasharray="10 10" />
        <path d="M 920 880 Q 1300 420 1560 640" fill="none" stroke="#39ff6a" strokeWidth={6} strokeDasharray="14 10" />
        <circle cx={lerp(approach, 0, 1, 920, 1560)} cy={lerp(approach, 0, 1, 880, 640) - 120 * Math.sin(approach * Math.PI)} r={14} fill="#fff3b0" />
        <text x={900} y={430} fontFamily={MONO} fontWeight={700} fontSize={34} fill="#39ff6a">MCO • MARS INSERTION</text>
        <text x={1260} y={950} fontFamily={MONO} fontWeight={700} fontSize={44} fill="#ffd34d">TARGET ALT 226 KM</text>
        {[40, 440, 2000].map((x, i) => <Desk key={x} x={x} f={f} i={i} />)}
        {/* lampu langit-langit */}
        {Array.from({length: 6}, (_, i) => <rect key={i} x={i * 400} y={310} width={180} height={18} fill="#cfe9ff" opacity={0.5} />)}
      </g>
      <Actor x={bx} y={by} s={0.78} contact>
        <Stickman pose={pointing ? pointPose(f, 100) : talkPose(f)} frame={f} mouth={mouthAt(speaking(T0 + t), f)} eye={wink ? 'wink' : 'normal'} />
      </Actor>
      <Vignette warm={0} />
      <Tag x={W / 2} y={200} text="NASA JPL • 1999" size={64} op={prog(f, 6, 16) * (1 - prog(f, 120, 135))} />
      <Tag x={W / 2} y={200} text="286 HARI" size={110} fill="#ffd34d" op={prog(t, 2.0, 2.3) * (1 - prog(t, 5.0, 5.3))} />
      <Tag x={W / 2} y={200} text="226 KM" size={110} fill="#7dffa8" op={prog(t, 6.6, 6.9)} />
    </svg>
  );
};
