import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Stickman} from '../Stickman';
import {pointPose, talkPose} from '../poses';
import {Cam, Defs, Floor, P, Poly, Tag, Vignette, WA, mouthAt, W, H, FPS} from '../common';
import {T} from '../timing';
import {speaking} from '../captions';
import {lerp, prog} from '../utils';

const T0 = 0;
const DASH0 = 4.2; // dash 3 m: z 4.2 -> 7.2 (sejajar dengan sedan)

/** ANS06-C1 — Hook: low-angle aspal & garis putih 3 m, fast push-in; Bodi membentangkan meteran 3 m di samping garis */
export const Scene1: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const g = T0 + t;
  const e = 1 - Math.pow(1 - Math.min(1, f / 70), 3);
  const cam: Cam = {x: -0.95, y: 1.05, z: f < 70 ? lerp(e, 0, 1, -3.2, 1.2) : lerp(f, 70, 226, 1.2, 2.2)};
  const pull = prog(g, T.c1.pull, T.c1.pull + 1.9);
  const snapped = g >= T.c1.snap;
  const tapeEnd = DASH0 + 3 * pull;
  const dashes: React.ReactNode[] = [];
  for (let k = -1; k < 6; k++) {
    const z0 = DASH0 + k * 9, z1 = z0 + 3;
    if (z1 <= cam.z + 0.5) continue;
    dashes.push(<Poly key={k} c={cam} pts={[[-0.08, 1.5, Math.max(z0, cam.z + 0.5)], [0.08, 1.5, Math.max(z0, cam.z + 0.5)], [0.08, 1.5, z1], [-0.08, 1.5, z1]]} fill="#fff" />);
  }
  const car = (pts: [number, number, number][], fill: string, stroke = '#1a0a08') => <Poly c={cam} pts={pts} fill={fill} stroke={stroke} sw={3} />;
  const wheel = (z: number) => { const p = P(cam, 0.9, 1.3, z); return p ? <ellipse cx={p.x} cy={p.y} rx={p.s * 0.1} ry={p.s * 0.3} fill="#111" stroke="#555" strokeWidth={3} /> : null; };
  const tk = (z: number) => P(cam, -0.3, 1.5, z);

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <defs><linearGradient id="skyR" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3a9bff" /><stop offset="100%" stopColor="#cfeaff" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#skyR)" />
      <rect y={700} width={W} height={130} fill="#6a8a6a" />
      <Floor c={cam} x0={-12} x1={12} z1={70} a="#3a3d46" b="#40444d" size={3} />
      <Poly c={cam} pts={[[-3.6, 1.5, cam.z + 0.5], [-3.4, 1.5, cam.z + 0.5], [-3.4, 1.5, 70], [-3.6, 1.5, 70]]} fill="#ffd34d" />
      {dashes}
      {/* sedan parkir di samping garis (panjang 4,5 m) */}
      {car([[0.9, 1.5, 3.0], [0.9, 1.5, 7.5], [0.9, 0.72, 7.5], [0.9, 0.72, 3.0]], '#c0392b')}
      {car([[0.9, 0.72, 3.7], [0.9, 0.72, 6.6], [0.9, 0.12, 6.2], [0.9, 0.12, 4.2]], '#8fc3e8')}
      {car([[0.9, 1.5, 3.0], [2.7, 1.5, 3.0], [2.7, 0.72, 3.0], [0.9, 0.72, 3.0]], '#a82e22')}
      {car([[0.9, 0.72, 3.7], [2.7, 0.72, 3.7], [2.7, 0.12, 4.2], [0.9, 0.12, 4.2]], '#7aaed0')}
      {wheel(3.9)}{wheel(6.7)}
      {/* meteran kuning terentang 3 m di sebelah garis */}
      {pull > 0 && car([[-0.4, 1.5, DASH0], [-0.2, 1.5, DASH0], [-0.2, 1.5, tapeEnd], [-0.4, 1.5, tapeEnd]], '#ffd34d', '#7a5a00')}
      {pull > 0.05 && [0, 1, 2, 3].map((m) => (DASH0 + m <= tapeEnd ? (() => { const a = P(cam, -0.4, 1.5, DASH0 + m), b = P(cam, -0.2, 1.5, DASH0 + m); return a && b ? <line key={m} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#222" strokeWidth={3} /> : null; })() : null))}
      <WA c={cam} X={-1.25} Z={DASH0 + 0.2} k={1}>
        <Stickman pose={snapped ? pointPose(f, 68) : pull > 0 ? {...pointPose(f, 60), armR: 55 + 10 * pull, bendR: 6} : talkPose(f)} frame={f} mouth={mouthAt(speaking(g), f)} eye={snapped ? 'wink' : 'normal'} smirk={snapped} />
      </WA>
      <Vignette warm={0.05} />
      <Tag x={W / 2} y={230} text="1 garis = 3 meter" size={96} fill="#ffe14d" op={prog(g, T.c1.snap, T.c1.snap + 0.25)} font="'Montserrat','Arial Black',sans-serif" />
    </svg>
  );
};
