import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Stickman} from '../Stickman';
import {pointPose, surprisePose} from '../poses';
import {Cam, Defs, Floor, Poly, P, Q, Tag, Vignette, WA, hash, mouthAt, W, H, FPS, IMPACT} from '../common';
import {speaking} from '../captions';
import {track} from '../utils';

const T0 = 0;
const PZ = 10; // dinding belakang (Panel F)
const cell = 0.18;

/** INFO01-C1 — Hook angka spesifik: Fast Push-In ke Panel F Relay #70 */
export const Scene1: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const e = 1 - Math.pow(1 - Math.min(1, f / 84), 3); // dorong cepat (ease-out)
  const shake = f >= 90 && f < 130 ? 12 * Math.exp(-(f - 90) / 8) : 0;
  const cam: Cam = {
    x: f < 84 ? 0.55 * e : track(f, [[84, 0.55], [300, 0.5], [429, 0.2]]),
    y: f < 84 ? 0.2 * e : track(f, [[84, 0.2], [429, 0.12]]),
    z: f < 84 ? -1.5 + 8.4 * e : track(f, [[84, 6.9], [250, 7.2], [429, 5.4]]),
  };
  const sx = shake * Math.sin(f * 2.3);
  const sy = shake * Math.cos(f * 3.1);

  // lampu relay berkedip liar sebelum gagal (f<90), lalu padam kecuali #70 merah
  const lamp = (n: number) => {
    if (f < 90) return hash(n * 7.1 + Math.floor(f / 2)) > 0.45;
    if (n === 70) return Math.floor(f / 6) % 2 === 0;
    return false;
  };

  const racks: React.ReactNode[] = [];
  for (const side of [-1, 1]) {
    const x = side * 1.7;
    for (let z = 9; z >= 1; z--) {
      if (z + 0.0 < cam.z + 0.3) continue;
      racks.push(<Poly key={`f${side}${z}`} c={cam} pts={[[x, -1.6, z], [x, -1.6, z + 1], [x, 1.5, z + 1], [x, 1.5, z]]} fill={side < 0 ? '#4b3a2c' : '#55422f'} stroke="#1f1710" sw={3} />);
      for (let r = 0; r < 6; r++)
        for (let c = 0; c < 2; c++) {
          const yc = -1.35 + r * 0.5;
          const zc = z + 0.3 + c * 0.4;
          racks.push(<Poly key={`r${side}${z}${r}${c}`} c={cam} pts={[[x, yc - 0.14, zc - 0.13], [x, yc - 0.14, zc + 0.13], [x, yc + 0.14, zc + 0.13], [x, yc + 0.14, zc - 0.13]]} fill="#b98b3e" stroke="#6b4a1e" sw={1.5} />);
        }
    }
  }
  const lights: React.ReactNode[] = [];
  for (let z = 1; z < 10; z += 2.5) {
    if (z < cam.z + 0.4) continue;
    const q = Q(cam, [[-0.55, -1.89, z], [0.55, -1.89, z], [0.55, -1.89, z + 0.7], [-0.55, -1.89, z + 0.7]]);
    const c = P(cam, 0, -1.85, z + 0.35);
    if (q && c) {
      lights.push(<circle key={`g${z}`} cx={c.x} cy={c.y} r={c.s * 1.1} fill="url(#glowWarm)" />);
      lights.push(<polygon key={`l${z}`} points={q} fill="#fff1cc" />);
    }
  }

  const panel: React.ReactNode[] = [];
  for (let r = 0; r < 8; r++)
    for (let c = 0; c < 10; c++) {
      const n = r * 10 + c + 1;
      const X = -0.9 + cell * (c + 0.5);
      const Y = -0.9 + cell * (r + 0.5);
      const a = P(cam, X - 0.065, Y - 0.065, PZ);
      const b = P(cam, X + 0.065, Y + 0.065, PZ);
      const l = P(cam, X, Y - 0.035, PZ);
      if (!a || !b || !l) continue;
      const on = lamp(n);
      const bad = n === 70;
      panel.push(
        <g key={n}>
          <rect x={a.x} y={a.y} width={b.x - a.x} height={b.y - a.y} rx={(b.x - a.x) * 0.15} fill={bad ? '#a9742c' : '#c89a46'} stroke="#5d3f17" strokeWidth={Math.max(1, l.s * 0.012)} />
          <rect x={a.x + (b.x - a.x) * 0.22} y={a.y + (b.y - a.y) * 0.45} width={(b.x - a.x) * 0.56} height={(b.y - a.y) * 0.4} fill="#6b3d17" />
          <circle cx={l.x} cy={l.y} r={l.s * 0.022} fill={on ? (bad ? '#ff3b2f' : '#8dff7a') : '#2a2a22'} />
        </g>,
      );
    }
  const r70 = P(cam, -0.9 + cell * 9.5, -0.9 + cell * 6.5, PZ);
  const showBodi = f >= 249;
  const pop = Math.min(1, (f - 249) / 10);
  const popK = showBodi ? Math.sin((pop * Math.PI) / 2) + 0.12 * Math.sin(pop * Math.PI) : 0;
  const talk = speaking(T0 + t);
  const pf = P(cam, -0.9, -1.05, PZ);

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <rect width={W} height={H} fill="#1a120c" />
      <g transform={`translate(${sx} ${sy})`}>
        <Poly c={cam} pts={[[-2.3, -1.9, PZ], [2.3, -1.9, PZ], [2.3, 1.5, PZ], [-2.3, 1.5, PZ]]} fill="#2b211b" />
        <Poly c={cam} pts={[[-2.3, -1.9, 1], [2.3, -1.9, 1], [2.3, -1.9, PZ], [-2.3, -1.9, PZ]]} fill="#241a14" />
        <Floor c={cam} x0={-2.3} x1={2.3} z1={PZ} a="#6a4a32" b="#5a3e2a" />
        {lights}
        {racks}
        {/* Panel F */}
        <Poly c={cam} pts={[[-1.0, -1.05, PZ - 0.02], [1.0, -1.05, PZ - 0.02], [1.0, 0.62, PZ - 0.02], [-1.0, 0.62, PZ - 0.02]]} fill="#3d3329" stroke="#17110c" sw={6} />
        {panel}
        {pf && <text x={pf.x} y={pf.y} textAnchor="middle" fontFamily={IMPACT} fontSize={pf.s * 0.2} fill="#e9d9b0" stroke="#000" strokeWidth={pf.s * 0.012} paintOrder="stroke">PANEL F</text>}
        {/* kilatan & percikan Relay #70 */}
        {r70 && f >= 60 && (
          <g>
            <circle cx={r70.x} cy={r70.y} r={r70.s * (f < 90 ? 0.16 + 0.1 * hash(f) : f < 130 ? 0.5 * Math.exp(-(f - 90) / 25) + 0.1 : 0.1 + 0.04 * Math.sin(f * 0.4))} fill="url(#glowAmber)" />
            {f >= 88 && f < 125 &&
              Array.from({length: 12}, (_, i) => {
                const ang = hash(i * 3.3 + Math.floor(f / 2)) * Math.PI * 2;
                const len = r70.s * (0.12 + 0.35 * hash(i + f * 0.7)) * Math.exp(-(f - 88) / 30);
                return <line key={i} x1={r70.x} y1={r70.y} x2={r70.x + Math.cos(ang) * len} y2={r70.y + Math.sin(ang) * len} stroke="#fff3b0" strokeWidth={4} strokeLinecap="round" />;
              })}
          </g>
        )}
        {/* Bodi muncul dari belakang kamera yang mundur */}
        {showBodi && (
          <WA c={cam} X={0.1} Z={9.7} k={popK}>
            <Stickman pose={f > 330 ? surprisePose(f) : pointPose(f, 112)} frame={f} mouth={mouthAt(talk, f)} eye={f > 330 ? 'wide' : 'normal'} />
          </WA>
        )}
      </g>
      <Vignette warm={0.1} />
      {r70 && f >= 100 && (
        <g opacity={Math.min(1, (f - 100) / 10)}>
          <circle cx={r70.x + sx} cy={r70.y + sy} r={r70.s * 0.15} fill="none" stroke="#ff3b2f" strokeWidth={7} strokeDasharray="22 14" transform={`rotate(${f * 3} ${r70.x + sx} ${r70.y + sy})`} />
          <Tag x={Math.min(900, Math.max(180, r70.x))} y={Math.max(260, r70.y - r70.s * 0.45)} text="RELAY #70" size={78} fill="#ffd34d" />
        </g>
      )}
      <Tag x={W / 2} y={250} text="9 SEPTEMBER 1947 • 15.45" size={62} op={Math.min(1, f / 8) * (1 - Math.min(1, Math.max(0, (f - 100) / 12)))} />
    </svg>
  );
};
