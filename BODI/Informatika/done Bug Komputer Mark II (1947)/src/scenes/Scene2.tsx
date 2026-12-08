import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Stickman} from '../Stickman';
import {walkPose, walkY} from '../poses';
import {Cam, Defs, Floor, Poly, P, Tag, Vignette, WA, hash, mouthAt, W, H, FPS} from '../common';
import {handOf} from '../Stickman';
import {speaking} from '../captions';

const T0 = 14.3;
const V = 1.1; // m/dtk (cocok dengan walkPose speed 0.21 -> tanpa kaki meluncur)
const SPD = 0.213;

const Rack: React.FC<{cam: Cam; i: number; f: number}> = ({cam, i, f}) => {
  const x0 = i * 1.4;
  const Z = 7;
  const els: React.ReactNode[] = [
    <Poly key="b" c={cam} pts={[[x0, -1.7, Z], [x0 + 1.2, -1.7, Z], [x0 + 1.2, 1.5, Z], [x0, 1.5, Z]]} fill={i % 2 ? '#56626b' : '#4d5963'} stroke="#222a30" sw={4} />,
  ];
  [-1.05, -0.15, 0.75].forEach((y, k) => {
    const c = P(cam, x0 + 0.6, y, Z);
    if (!c) return;
    const spin = (f * 0.05 * (k % 2 ? 1 : -1)) + i;
    els.push(
      <g key={`r${k}`}>
        <circle cx={c.x} cy={c.y} r={c.s * 0.3} fill="#cfc8b4" stroke="#222" strokeWidth={4} />
        <circle cx={c.x} cy={c.y} r={c.s * 0.08} fill="#222" />
        <line x1={c.x} y1={c.y} x2={c.x + Math.cos(spin) * c.s * 0.26} y2={c.y + Math.sin(spin) * c.s * 0.26} stroke="#7d7767" strokeWidth={3} />
        {hash(i * 3 + k) > 0.4 && <path d={`M ${c.x + c.s * 0.3} ${c.y} Q ${c.x + c.s * 0.5} ${c.y + c.s * 0.8} ${c.x + c.s * 0.35} ${c.y + c.s * (1.5 - y) * 0.95}`} fill="none" stroke="#f4efe0" strokeWidth={c.s * 0.05} />}
        {[0, 1, 2, 3].map((j) => (
          <circle key={j} cx={c.x - c.s * 0.4 + j * c.s * 0.27} cy={c.y + c.s * 0.37} r={c.s * 0.03} fill={hash(i * 9 + k * 4 + j + Math.floor(f / 7)) > 0.5 ? '#ffcf4a' : '#333'} />
        ))}
      </g>,
    );
  });
  // kabel melengkung ke rak sebelah
  const a = P(cam, x0 + 1.2, -1.5, Z - 0.2);
  const b = P(cam, x0 + 1.4, -1.5, Z - 0.2);
  if (a && b) {
    const col = ['#7a1f1f', '#1b1b1b', '#c9a227'][i % 3];
    els.push(<path key="c" d={`M ${a.x} ${a.y} Q ${(a.x + b.x) / 2} ${a.y + a.s * 0.9} ${b.x} ${b.y}`} fill="none" stroke={col} strokeWidth={a.s * 0.05} strokeLinecap="round" />);
  }
  return <g>{els}</g>;
};

/** INFO01-C2 — Konteks masalah: Wide Tracking Shot Teknisi & Kabel */
export const Scene2: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const bx = -1.0 + V * t;
  const cam: Cam = {x: bx + 0.35, y: -0.12 + 0.02 * Math.sin(f * 0.21), z: 0};
  const talk = speaking(T0 + t);
  const i0 = Math.floor((cam.x - 5) / 1.4);
  const racks = Array.from({length: 10}, (_, k) => i0 + k);

  const walker = (off: number, amp: number) => {
    const fo = f + off;
    return {pose: walkPose(fo, SPD, amp), fo};
  };
  const eng1 = walker(11, 0.95);
  const eng2 = walker(19, 0.9);
  const bodi = walker(0, 1);
  const hc = handOf(eng1.pose, 'R');
  const hp = handOf(eng2.pose, 'R');

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <rect width={W} height={H} fill="#7e8a8c" />
      <rect y={0} width={W} height={760} fill="#8d9a9a" />
      <Poly c={cam} pts={[[cam.x - 9, -2.4, 7.4], [cam.x + 9, -2.4, 7.4], [cam.x + 9, 1.5, 7.4], [cam.x - 9, 1.5, 7.4]]} fill="#9aa5a2" />
      <Floor c={cam} x0={cam.x - 8} x1={cam.x + 8} z1={7.4} a="#6b6358" b="#776e60" />
      {racks.map((i) => <Rack key={i} cam={cam} i={i} f={f} />)}
      {/* kabel lantai & printout kertas */}
      {Array.from({length: 9}, (_, k) => {
        const x = Math.floor(cam.x) - 4 + k * 1.3;
        const a = P(cam, x, 1.5, 5.8);
        const b = P(cam, x + 1.0, 1.5, 6.3);
        if (!a || !b) return null;
        return k % 2 ? <rect key={k} x={a.x} y={a.y - 4} width={(b.x - a.x) * 0.8} height={a.s * 0.05} fill="#f1ecd9" stroke="#b9b29a" strokeWidth={2} transform={`rotate(${(k % 3) * 2 - 2} ${a.x} ${a.y})`} /> : <path key={k} d={`M ${a.x} ${a.y} Q ${(a.x + b.x) / 2} ${a.y + 30} ${b.x} ${b.y}`} fill="none" stroke={k % 4 ? '#222' : '#7a1f1f'} strokeWidth={a.s * 0.05} strokeLinecap="round" />;
      })}
      {/* teknisi 2 (jauh), teknisi 1, Bodi (dekat) */}
      <WA c={cam} X={bx - 1.0} Z={5.4}>
        <g transform={`translate(0 ${walkY(eng2.fo, SPD, 0.9) / 1.5})`}>
          <Stickman role="engineer" pose={eng2.pose} frame={f + 19} />
          <g transform={`translate(${hp.x} ${hp.y})`}>
            <path d="M -6 -4 L 52 6 L 60 60 L 4 70 Z" fill="#f4efdf" stroke="#8a826c" strokeWidth={3} />
            {[14, 28, 42].map((y) => <line key={y} x1={8} y1={y} x2={50} y2={y + 4} stroke="#c0392b" strokeWidth={3} />)}
          </g>
        </g>
      </WA>
      <WA c={cam} X={bx + 1.3} Z={4.6}>
        <g transform={`translate(0 ${walkY(eng1.fo, SPD, 0.95) / 1.5})`}>
          <Stickman role="engineer" pose={eng1.pose} frame={f + 11} />
          <g transform={`translate(${hc.x} ${hc.y})`}>
            <rect x={-4} y={-14} width={50} height={64} rx={4} fill="#8a5a2b" stroke="#3a2418" strokeWidth={3} />
            <rect x={2} y={-6} width={38} height={50} fill="#f4efdf" />
            {[6, 18, 30].map((y) => <line key={y} x1={8} y1={y} x2={34} y2={y} stroke="#555" strokeWidth={2} />)}
          </g>
        </g>
      </WA>
      <WA c={cam} X={bx} Z={3.2}>
        <g transform={`translate(0 ${walkY(bodi.fo, SPD, 1) / 1.5})`}>
          <Stickman pose={bodi.pose} frame={f} mouth={mouthAt(talk, f)} />
        </g>
      </WA>
      <Vignette warm={0.08} />
      <Tag x={W / 2} y={250} text="HARVARD • MARK II" size={64} op={Math.min(1, f / 8) * (1 - Math.min(1, Math.max(0, (f - 130) / 12)))} />
    </svg>
  );
};
