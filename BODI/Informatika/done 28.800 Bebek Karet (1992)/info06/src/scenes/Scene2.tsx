import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman, handOf} from '../Stickman';
import {talkPose, writePose} from '../poses';
import {Defs, Duck, Tag, Vignette, hash, mouthAt, W, H, FPS} from '../common';
import {T} from '../timing';
import {speaking} from '../captions';
import {lerp, prog} from '../utils';

const T0 = 12.14;
const bell = (g: number, t0: number) => Math.max(0, Math.sin(Math.PI * Math.min(1, Math.max(0, (g - t0) / 0.4))));

/** ANS01-C2 — Konteks badai: wide panning ombak & kapal; Bodi mencatat '28.800' dengan alis fokus */
export const Scene2: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const g = T0 + t;
  const pan = lerp(f, 0, 234, 0, -720);
  const focus = g >= T.s2.focus;
  const nod = Math.max(bell(g, T.s2.nod1), bell(g, T.s2.nod2));
  const pose = focus ? writePose(f, nod) : talkPose(f);
  const wave = (k: number, amp: number, y0: number, col: string, par = 1) => {
    const pts = Array.from({length: 40}, (_, i) => `${i * 60 - 60 + pan * par},${y0 + amp * Math.sin(i * 0.8 + f * 0.08 * k)}`).join(' L ');
    return <path d={`M ${pts} L ${2400 + pan * par},2000 L ${-60 + pan * par},2000 Z`} fill={col} />;
  };
  const cl = handOf(pose, 'L');
  const tilt = Math.sin(f * 0.05) * 7;

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <defs><linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2a3544" /><stop offset="100%" stopColor="#6a7a8c" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#sky2)" />
      {wave(0.8, 18, 760, '#2a4a66', 0.5)}
      {/* kapal kargo miring dihantam ombak */}
      <g transform={`translate(${520 + pan} 780) rotate(${tilt})`}>
        <polygon points="-340,60 340,60 280,170 -290,170" fill="#1a1d24" stroke="#000" strokeWidth={6} />
        <rect x={-300} y={20} width={600} height={40} fill="#8a2a1a" />
        {Array.from({length: 6}, (_, i) => <rect key={i} x={-280 + i * 90} y={-60 + (i % 2) * 40} width={80} height={80 - (i % 2) * 40} fill={['#c4492f', '#2f6fc4', '#d9a62e', '#3a9a5a', '#c4492f', '#6a4ac4'][i]} stroke="#000" strokeWidth={4} />)}
        <rect x={200} y={-140} width={90} height={160} fill="#e9e2d0" stroke="#000" strokeWidth={5} />
      </g>
      {/* bebek hanyut melintasi layar */}
      {Array.from({length: 30}, (_, i) => <Duck key={i} x={700 + i * 85 + pan + 20 * Math.sin(f * 0.08 + i)} y={1000 + (i % 4) * 36 + 30 * Math.sin(f * 0.1 + i)} s={0.55} rot={14 * Math.sin(f * 0.07 + i)} />)}
      {wave(1.3, 30, 1060, '#2a5a7a', 1)}
      {wave(1.7, 36, 1200, '#1a3f60', 1.15)}
      {/* dek + Bodi mencatat */}
      <rect y={1360} width={W} height={H - 1360} fill="#3a4048" />
      <rect y={1360} width={W} height={18} fill="#5a626e" />
      <Actor x={190} y={1445} s={0.88} contact>
        <Stickman pose={pose} frame={f} mouth={mouthAt(speaking(g), f)} brow={focus ? 'focus' : 'none'} />
        {focus && (
          <g transform={`translate(${cl.x} ${cl.y}) rotate(-14)`}>
            <rect x={-6} y={-96} width={118} height={150} rx={8} fill="#a8723f" stroke="#3a2418" strokeWidth={4} />
            <rect x={6} y={-82} width={94} height={124} fill="#f4efdf" />
            <rect x={36} y={-104} width={34} height={16} rx={5} fill="#c9ced6" stroke="#222" strokeWidth={3} />
            <clipPath id="noteclip"><rect x={8} y={-70} width={90 * prog(g, T.s2.note, T.s2.note + 0.9)} height={40} /></clipPath>
            <text x={12} y={-44} fontFamily="'Segoe Script','Bradley Hand',cursive" fontSize={25} fill="#1b2a5e" clipPath="url(#noteclip)">28.800</text>
            <clipPath id="noteclip2"><rect x={8} y={-26} width={90 * prog(g, T.s2.scrib2, T.s2.scrib2 + 1.0)} height={40} /></clipPath>
            <text x={12} y={0} fontFamily="'Segoe Script','Bradley Hand',cursive" fontSize={22} fill="#1b2a5e" clipPath="url(#noteclip2)">ribuan!</text>
          </g>
        )}
      </Actor>
      <Vignette warm={0} />
      <Tag x={W / 2} y={200} text="BADAI HEBAT" size={80} op={prog(f, 5, 15) * (1 - prog(g, T.s2.note, T.s2.note + 0.3))} />
      <Tag x={W / 2} y={200} text="HONG KONG → LAUT" size={70} fill="#ffd21f" op={prog(g, T.s2.note + 0.4, T.s2.note + 0.7)} />
    </svg>
  );
};
