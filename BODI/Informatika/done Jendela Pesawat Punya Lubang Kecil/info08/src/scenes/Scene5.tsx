import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {pointPose, talkPose} from '../poses';
import {Defs, Tag, Vignette, hash, mouthAt, W, H, FPS, IMPACT} from '../common';
import {T} from '../timing';
import {speaking} from '../captions';
import {lerp, prog} from '../utils';

const T0 = 35.01;
const XI = 330, XM = 560, XO = 800; // pane dalam, tengah, luar
const YT = 520, YB = 1280, HOLEY = 1120;

/** ANS03-C5 — Katup tekanan & embun: macro aliran udara; tekanan ditopang kaca luar, uap keluar lewat lubang, embun hilang */
export const Scene5: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const g = T0 + t;
  const arrows = g >= T.s5.arrows;
  const mist = g >= T.s5.mist;
  const frost = 1 - prog(g, T.s5.frost, T.s5.frost + 1.4);
  const nod = g >= T.s5.nod;
  const nodK = nod ? Math.max(0, Math.sin(Math.min(1, (g - T.s5.nod) / 0.5) * Math.PI)) : 0;
  const hiss = 0.5 + 0.5 * Math.sin(f * 0.3);

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <defs><linearGradient id="skyM" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#2f86e8" /><stop offset="100%" stopColor="#8fc8ff" /></linearGradient></defs>
      <rect width={W} height={H} fill="#0c1422" />
      <rect x={XO + 40} y={YT - 60} width={W - XO - 40} height={YB - YT + 120} fill="url(#skyM)" />
      <text x={W - 130} y={YT + 40} textAnchor="middle" fontFamily={IMPACT} fontSize={40} fill="#fff" stroke="#000" strokeWidth={7} paintOrder="stroke">LUAR</text>
      <rect x={30} y={YT - 60} width={XI - 70} height={YB - YT + 120} fill="#d9d2c0" />
      <text x={150} y={YT + 40} textAnchor="middle" fontFamily={IMPACT} fontSize={40} fill="#333">KABIN</text>
      {/* tiga panel */}
      <rect x={XI - 14} y={YT - 40} width={28} height={YB - YT + 80} fill="rgba(150,210,255,0.5)" stroke="#9ad8ff" strokeWidth={5} />
      <rect x={XM - 14} y={YT - 40} width={28} height={HOLEY - YT - 30 + 40} fill="rgba(110,180,255,0.6)" stroke="#9ad8ff" strokeWidth={5} />
      <rect x={XM - 14} y={HOLEY + 28} width={28} height={YB - HOLEY - 28 + 40} fill="rgba(110,180,255,0.6)" stroke="#9ad8ff" strokeWidth={5} />
      <rect x={XO - 30} y={YT - 40} width={60} height={YB - YT + 80} fill="rgba(70,140,220,0.6)" stroke="#9ad8ff" strokeWidth={7} />
      {['DALAM', 'TENGAH', 'LUAR'].map((n, i) => <text key={n} x={[XI, XM, XO][i]} y={YT - 70} textAnchor="middle" fontFamily={IMPACT} fontSize={34} fill="#cfe9ff">{n}</text>)}
      {/* embun di panel dalam */}
      {Array.from({length: 46}, (_, i) => <circle key={i} cx={XI + 18 + hash(i) * 14} cy={YT + hash(i + 7) * (YB - YT)} r={4 + 5 * hash(i + 3)} fill="#fff" opacity={0.75 * frost} />)}
      {/* panah tekanan kabin menekan kaca luar lewat lubang */}
      {arrows && [0, 1, 2, 3].map((i) => {
        const y = YT + 100 + i * 150;
        const p = (f * 0.03 + i * 0.25) % 1;
        return <g key={i} opacity={prog(g, T.s5.arrows + i * 0.12, T.s5.arrows + i * 0.12 + 0.3)}>
          <line x1={90} y1={y} x2={XI - 40 + 30 * p} y2={y} stroke="#ff9a4a" strokeWidth={14} strokeLinecap="round" />
          <polygon points={`${XI - 40 + 30 * p},${y - 22} ${XI - 40 + 30 * p},${y + 22} ${XI + 4 + 30 * p},${y}`} fill="#ff9a4a" />
          <line x1={XM + 30} y1={y} x2={XO - 50 + 20 * p} y2={y} stroke="#ff6b3a" strokeWidth={10} strokeLinecap="round" opacity={0.8} />
          <polygon points={`${XO - 52 + 20 * p},${y - 16} ${XO - 52 + 20 * p},${y + 16} ${XO - 18 + 20 * p},${y}`} fill="#ff6b3a" opacity={0.8} />
        </g>;
      })}
      <circle cx={XM} cy={HOLEY} r={16} fill="#02060c" stroke="#2ff7ff" strokeWidth={5} />
      <text x={XM} y={HOLEY + 70} textAnchor="middle" fontFamily={IMPACT} fontSize={36} fill="#2ff7ff">LUBANG</text>
      <text x={XO} y={YB + 90} textAnchor="middle" fontFamily={IMPACT} fontSize={40} fill="#ff9a8a">LUAR MENANGGUNG BEBAN</text>
      {/* uap air keluar lewat lubang */}
      {mist && Array.from({length: 14}, (_, i) => {
        const p = ((f * 0.025 + i / 14) % 1);
        return <circle key={i} cx={XI + 40 + (XO - XI - 80) * p * 0.8} cy={HOLEY - 30 * Math.sin(p * 6) + (i % 3) * 14 - 14} r={10 + 10 * p} fill="#fff" opacity={0.65 * (1 - p)} />;
      })}
      <Actor x={110} y={1450} s={0.95} contact>
        <Stickman pose={arrows && !nod ? pointPose(f, 100) : talkPose(f)} frame={f} mouth={mouthAt(speaking(g), f)} eye={nod ? 'happy' : 'normal'} />
      </Actor>
      <Vignette warm={0} />
      <Tag x={W / 2} y={180} text="TEKANAN KABIN" size={84} fill="#ffb27a" op={prog(g, T.s5.arrows, T.s5.arrows + 0.25) * (1 - prog(g, T.s5.mist - 0.3, T.s5.mist))} />
      <Tag x={W / 2} y={180} text="UAP KELUAR" size={90} fill="#ffffff" op={prog(g, T.s5.mist, T.s5.mist + 0.25) * (1 - prog(g, T.s5.frost - 0.3, T.s5.frost))} />
      <Tag x={W / 2} y={180} text="TIDAK BERUAP LAGI" size={80} fill="#7dffa8" op={prog(g, T.s5.frost, T.s5.frost + 0.3)} />
    </svg>
  );
};
