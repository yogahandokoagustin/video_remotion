import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Defs, Tag, Vignette, W, H, FPS, IMPACT} from '../common';
import {lerp, prog} from '../utils';

const MONO = "'Courier New',monospace";
const MAXV = 2147483647;

/** INFO03-C4 — Jembatan 'You see...': Macro penghitung biner 32-bit @100 Hz mendekati 2.147.483.647 */
export const Scene4: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const dim = 1 - 0.5 * (1 - prog(f, 0, 9));
  const p = prog(f, 20, 290);
  const v = Math.min(MAXV, Math.floor(MAXV * Math.pow(p, 3)));
  const bit = (i: number) => (v >>> (31 - i)) & 1; // i=0 -> bit 31 (tanda)
  const z = lerp(f, 0, 313, 1.0, 1.28);
  const shake = p > 0.97 ? 5 * Math.sin(f * 3) : 0;
  const BS = 92, GAP = 12, X0 = (W - (8 * BS + 7 * GAP)) / 2;
  const fmt = (n: number) => n.toLocaleString('en-US');

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <defs><filter id="bg"><feGaussianBlur stdDeviation="6" /></filter></defs>
      <rect width={W} height={H} fill="#03060b" />
      <g transform={`translate(${shake} 0) translate(540 850) scale(${z}) translate(-540 -850)`} opacity={0.35 + 0.65 * prog(f, 9, 24)}>
        {/* matriks latar */}
        {Array.from({length: 28}, (_, i) => <text key={i} x={20 + (i % 7) * 160} y={100 + Math.floor(i / 7) * 120 + ((f * 3) % 120)} fontFamily={MONO} fontSize={60} fill="#0c2a3a" opacity={0.5}>{(i * 7 + f) % 3 ? '1' : '0'}</text>)}
        <text x={540} y={430} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={50} fill="#46d7ff">{`uptime (satuan 0,01 detik)`}</text>
        {Array.from({length: 32}, (_, i) => {
          const row = Math.floor(i / 8), col = i % 8;
          const x = X0 + col * (BS + GAP), y = 500 + row * (BS + GAP);
          const on = bit(i) === 1;
          return (
            <g key={i}>
              {on && <rect x={x - 10} y={y - 10} width={BS + 20} height={BS + 20} rx={16} fill="#46d7ff" opacity={0.28} filter="url(#bg)" />}
              <rect x={x} y={y} width={BS} height={BS} rx={12} fill={on ? '#0f3a52' : '#08121a'} stroke={i === 0 ? '#ff6b5e' : on ? '#46d7ff' : '#1b2e3c'} strokeWidth={i === 0 ? 7 : 4} />
              <text x={x + BS / 2} y={y + 64} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={56} fill={on ? '#dff7ff' : '#2a4558'}>{on ? 1 : 0}</text>
            </g>
          );
        })}
        <text x={540} y={1000} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={92} fill="#fff" stroke="#000" strokeWidth={10} paintOrder="stroke">{fmt(v)}</text>
        <text x={540} y={1060} textAnchor="middle" fontFamily={MONO} fontSize={34} fill="#7d9bb0">{`bit 31 = tanda (+/−)  •  100 Hz`}</text>
        {p > 0.98 && <text x={540} y={1130} textAnchor="middle" fontFamily={IMPACT} fontSize={58} fill="#ff6b5e">MAKS. 2.147.483.647</text>}
      </g>
      <rect width={W} height={H} fill="#000" opacity={1 - dim - 0.5 > 0 ? 1 - dim - 0.5 : 0} />
      <Vignette warm={0} />
      <Tag x={W / 2} y={230} text="32-BIT" size={150} fill="#46d7ff" op={prog(t, 3.0, 3.4) * (1 - prog(t, 6.0, 6.4))} />
      <Tag x={W / 2} y={170} text="1 TIK = 0,01 DETIK" size={78} fill="#ffd34d" op={prog(t, 6.6, 7.0)} />
    </svg>
  );
};
