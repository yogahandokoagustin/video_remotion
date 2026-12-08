import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {thinkPose} from '../poses';
import {Defs, Tag, Vignette, hash, mouthAt, W, H, FPS, IMPACT} from '../common';
import {S4} from '../timing';
import {speaking} from '../captions';
import {lerp, prog} from '../utils';

const T0 = 30.2;
const MONO = "'Courier New',monospace";

/** INFO04-C4 — Jembatan 'You see...': X-ray pipa data, angka telanjang tanpa label satuan */
export const Scene4: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const dark = 0.55 * (1 - prog(f, 9, 24)); // hening 0.3 dtk, layar gelap lalu menyala
  const mult = lerp(f, 20, 170, 1.0, 4.45);
  const thinking = t >= S4.think;
  const NUMS = ['100', '2.3', '45', '8', '12.6', '300', '71'];
  const PX = (u: number) => 540 + 250 * Math.sin(u * Math.PI * 2) * (1 - u) * 0.9;
  const PY = (u: number) => 470 + u * 700;

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <rect width={W} height={H} fill="#060b14" />
      {Array.from({length: 16}, (_, i) => <line key={i} x1={0} y1={i * 130} x2={W} y2={i * 130} stroke="#0e1a2a" strokeWidth={2} />)}
      {/* kotak Tim A (atas) dan Tim B (bawah) */}
      <rect x={290} y={250} width={500} height={220} rx={20} fill="#10243a" stroke="#46d7ff" strokeWidth={8} />
      <text x={540} y={340} textAnchor="middle" fontFamily={IMPACT} fontSize={72} fill="#bfeaff">TIM A</text>
      <text x={540} y={420} textAnchor="middle" fontFamily={MONO} fontSize={34} fill="#5a8aa8">kirim angka</text>
      <rect x={290} y={1180} width={500} height={220} rx={20} fill="#2a1a10" stroke="#ffb347" strokeWidth={8} />
      <text x={540} y={1270} textAnchor="middle" fontFamily={IMPACT} fontSize={72} fill="#ffe0b0">TIM B</text>
      <text x={540} y={1350} textAnchor="middle" fontFamily={MONO} fontSize={34} fill="#a88a5a">terima angka</text>
      {/* pipa data tembus pandang (X-ray) */}
      <path d={Array.from({length: 40}, (_, i) => `${i ? 'L' : 'M'} ${PX(i / 39) + 0} ${PY(i / 39)}`).join(' ')} fill="none" stroke="#2a5a7a" strokeWidth={120} strokeLinecap="round" opacity={0.35} />
      <path d={Array.from({length: 40}, (_, i) => `${i ? 'L' : 'M'} ${PX(i / 39)} ${PY(i / 39)}`).join(' ')} fill="none" stroke="#7fe3ff" strokeWidth={6} strokeDasharray="16 12" />
      {/* angka telanjang melintas: tanpa label satuan */}
      {NUMS.map((n, k) => {
        const u = ((f * 0.011 + k / NUMS.length) % 1);
        return (
          <g key={k} transform={`translate(${PX(u)} ${PY(u)})`}>
            <rect x={-62} y={-34} width={124} height={68} rx={34} fill="#0c1c2c" stroke="#46d7ff" strokeWidth={5} />
            <text x={0} y={16} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={44} fill="#fff">{n}</text>
            <text x={78} y={14} fontFamily={IMPACT} fontSize={44} fill="#ff6b5e" opacity={0.85}>?</text>
          </g>
        );
      })}
      {/* pengali selisih 4,45x makin besar */}
      <text x={540} y={830} textAnchor="middle" fontFamily={IMPACT} fontSize={150} fill="#ff3b2f" stroke="#000" strokeWidth={14} paintOrder="stroke" opacity={prog(f, 20, 36)}>{`${mult.toFixed(2).replace('.', ',')}×`}</text>
      <rect width={W} height={H} fill="#000" opacity={dark} />
      <Actor x={170} y={1000} s={0.72} contact>
        <Stickman pose={thinking ? thinkPose(f) : {armL: -8, armR: 8, bendL: 8, bendR: 8, legL: 0, legR: 0, kneeL: 0, kneeR: 0}} frame={f} mouth={mouthAt(speaking(T0 + t), f)} />
      </Actor>
      {thinking && <Tag x={260} y={600} text="?" size={110} fill="#ffd34d" op={prog(t, S4.think, S4.think + 0.2)} />}
      <Vignette warm={0} />
      <Tag x={W / 2} y={160} text="TANPA LABEL SATUAN" size={72} fill="#ffd34d" op={prog(t, 3.5, 3.8)} />
    </svg>
  );
};
