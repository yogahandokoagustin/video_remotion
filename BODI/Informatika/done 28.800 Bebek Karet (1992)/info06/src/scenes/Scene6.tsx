import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {foldPose, talkPose} from '../poses';
import {Defs, Duck, Tag, Vignette, hash, mouthAt, W, H, FPS} from '../common';
import {T} from '../timing';
import {speaking} from '../captions';
import {prog} from '../utils';

const T0 = 46.75;
const MX = 40, MY = 500, MW = 1000, MH = 500;
const P = (lon: number, lat: number): [number, number] => [MX + ((lon + 180) / 360) * MW, MY + ((90 - lat) / 180) * MH];
const poly = (pts: number[][]) => pts.map(([a, b]) => P(a, b).join(',')).join(' ');
const LAND = [
  [[-168, 66], [-140, 70], [-120, 72], [-95, 75], [-80, 70], [-62, 60], [-55, 50], [-67, 45], [-80, 32], [-97, 26], [-105, 22], [-117, 32], [-125, 42], [-130, 52], [-150, 60]],
  [[-55, 60], [-20, 70], [-30, 82], [-60, 80]],
  [[-80, 10], [-60, 10], [-35, -6], [-40, -22], [-58, -38], [-68, -54], [-75, -45], [-72, -20], [-80, -5]],
  [[-10, 36], [-9, 43], [0, 50], [10, 56], [28, 60], [40, 56], [30, 42], [20, 38], [5, 38]],
  [[-17, 15], [-5, 35], [10, 37], [32, 31], [43, 12], [51, 11], [40, -12], [33, -27], [20, -35], [12, -17], [8, 4], [-8, 5]],
  [[30, 42], [40, 56], [60, 70], [100, 76], [140, 72], [180, 66], [160, 55], [142, 46], [122, 30], [120, 22], [105, 8], [100, 15], [80, 10], [72, 20], [58, 24], [45, 30], [36, 36]],
  [[114, -22], [130, -12], [142, -11], [153, -27], [146, -39], [135, -34], [116, -33]],
  [[-6, 50], [1, 51], [-2, 58], [-6, 56]],
];
const PINS: [number, number, string, number, number][] = [[-165, 33, 'PASIFIK', 95, 100], [-148, 63, 'ALASKA', 110, 48], [-100, 80, 'ARKTIK', 150, -36], [-3, 54, 'INGGRIS', 0, 52]];

/** ANS01-C6 — Hard cut climax: peta dunia, pin bebek menyebar; Bodi tersenyum bangga -> hard cut */
export const Scene6: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const g = T0 + t;
  const fold = g >= T.s6.fold;
  const smirk = g >= T.s6.smirk;
  const routePts = PINS.map(([lo, la]) => P(lo, la));
  const shown = T.s6.pin.filter((x) => g >= x).length;
  const draw = (k: number) => { const [a, b] = [routePts[k - 1], routePts[k]]; return `M ${a[0]} ${a[1]} Q ${(a[0] + b[0]) / 2} ${Math.min(a[1], b[1]) - 50} ${b[0]} ${b[1]}`; };

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <rect width={W} height={H} fill="#0e2a44" />
      {Array.from({length: 10}, (_, i) => <line key={i} x1={0} y1={MY + i * 56} x2={W} y2={MY + i * 56} stroke="#14405f" strokeWidth={2} />)}
      <rect x={MX} y={MY} width={MW} height={MH} fill="#1b5a8a" stroke="#3a8ac0" strokeWidth={8} />
      {LAND.map((p, i) => <polygon key={i} points={poly(p)} fill="#6a9a4a" stroke="#3a5a2a" strokeWidth={3} strokeLinejoin="round" />)}
      {/* rute bebek */}
      {PINS.map((_, k) => k > 0 && g >= T.s6.pin[k] - 0.4 && <path key={k} d={draw(k)} fill="none" stroke="#ffd21f" strokeWidth={6} strokeDasharray="14 10" strokeLinecap="round" opacity={prog(g, T.s6.pin[k] - 0.4, T.s6.pin[k] + 0.1)} />)}
      {PINS.map(([lo, la, nm, ldx, ldy], k) => {
        if (g < T.s6.pin[k]) return null;
        const [x, y] = P(lo, la);
        const p = prog(g, T.s6.pin[k], T.s6.pin[k] + 0.3);
        const sc = p * (1 + 0.25 * Math.sin(p * Math.PI));
        return (
          <g key={k} transform={`translate(${x} ${y}) scale(${sc * 1.25})`}>
            <circle r={50} fill="#ffd21f" opacity={0.25} />
            <line x1={0} y1={0} x2={0} y2={-20} stroke="#fff" strokeWidth={4} />
            <Duck x={0} y={-52} s={0.55} />
            <text x={ldx} y={ldy} textAnchor="middle" fontFamily="Impact, sans-serif" fontSize={34} fill="#fff" stroke="#000" strokeWidth={6} paintOrder="stroke">{nm}</text>
          </g>
        );
      })}
      <Actor x={540} y={1430} s={0.95} contact>
        <Stickman pose={fold ? foldPose(f) : talkPose(f)} frame={f} mouth={smirk ? 0 : mouthAt(speaking(g), f)} eye={fold ? 'happy' : 'normal'} smirk={smirk} />
      </Actor>
      <Vignette warm={0} />
      <Tag x={W / 2} y={200} text="PETA ARUS DUNIA" size={80} fill="#ffd21f" op={prog(g, 47.0, 47.3)} />
    </svg>
  );
};
