import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {IDLE} from '../poses';
import {clamp01, track} from '../utils';
import {Helmet, INK, Jet, Tag, Vignette} from '../world';
import {absSec, localFrame, talkAmount, wordAt} from '../data/clips';

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const OUT = {l: -60, t: 180, r: 1140, b: 1560};
const IN = {l: 300, t: 600, r: 780, b: 1000};
const ring = (k: number, n: number) => {
  const t = Math.pow(k / n, 1.5);
  return {l: lerp(OUT.l, IN.l, t), t: lerp(OUT.t, IN.t, t), r: lerp(OUT.r, IN.r, t), b: lerp(OUT.b, IN.b, t)};
};

/** SH01-C1 - Hook: 240 m di bawah laut, dinding terowongan jebol, Bodi syok menoleh ke kamera */
export const C1: React.FC = () => {
  const f = useCurrentFrame();
  const L = (s: number) => localFrame(0, s);
  const mouth = talkAmount(absSec(0, f));
  const tBig = L(wordAt('jebol'));
  const N = 8;
  const crack = clamp01(f / 14);
  const bigBurst = f >= tBig ? clamp01(1 - (f - tBig) / 70) : 0;
  const shakeAmp = 5 + 18 * (f < 16 ? 1 - f / 16 : 0) + 26 * bigBurst;
  const sx = Math.sin(f * 2.9) * shakeAmp * 0.6;
  const sy = Math.cos(f * 3.7) * shakeAmp * 0.5;
  const rise = track(f, [[0, 20], [tBig, 90], [269, 230]]);
  const flinch = f >= tBig ? clamp01((f - tBig) / 6) * clamp01(1 - (f - tBig - 14) / 30) : 0;
  const bodiPose = {...IDLE, armL: -28 - 25 * flinch, bendL: 40, armR: 28 + 25 * flinch, bendR: 40, lean: -4 * flinch, tilt: 3 * flinch};
  const rings = Array.from({length: N}, (_, k) => k);
  const jets = [
    {x: 440, y: 700, ang: 150, dist: 520, n: 22},
    {x: 640, y: 860, ang: 40, dist: 560, n: 22},
    {x: 540, y: 790, ang: 92, dist: 880, n: 30},
  ];
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{background: '#05070d'}}>
      <defs>
        <radialGradient id="c1glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#bdf3ff" stopOpacity="0.85" />
          <stop offset="1" stopColor="#2a8fb8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="c1water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4fc3e8" stopOpacity="0.88" />
          <stop offset="1" stopColor="#0d4c78" stopOpacity="0.95" />
        </linearGradient>
      </defs>
      <g transform={`translate(${sx} ${sy})`}>
        {/* terowongan voxel: cincin balok bergantian */}
        <rect x={IN.l} y={IN.t} width={IN.r - IN.l} height={IN.b - IN.t} fill="#2a2630" />
        {rings.map((k) => {
          const a = ring(k, N);
          const b = ring(k + 1, N);
          const shade = k % 2 ? 0 : 1;
          const wall = shade ? '#4a4452' : '#3d3846';
          const ceil = shade ? '#363140' : '#2d2935';
          const floor = shade ? '#5a4634' : '#4c3a2b';
          return (
            <g key={k} stroke={INK} strokeWidth={3} strokeLinejoin="round">
              <polygon points={`${a.l},${a.t} ${b.l},${b.t} ${b.l},${b.b} ${a.l},${a.b}`} fill={wall} />
              <polygon points={`${a.r},${a.t} ${b.r},${b.t} ${b.r},${b.b} ${a.r},${a.b}`} fill={wall} />
              <polygon points={`${a.l},${a.t} ${a.r},${a.t} ${b.r},${b.t} ${b.l},${b.t}`} fill={ceil} />
              <polygon points={`${a.l},${a.b} ${a.r},${a.b} ${b.r},${b.b} ${b.l},${b.b}`} fill={floor} />
            </g>
          );
        })}
        {/* rel */}
        {[-1, 1].map((s) => (
          <g key={s}>
            <line x1={540 + s * 190} y1={1560} x2={540 + s * 40} y2={1000} stroke="#8a8f9c" strokeWidth={10} />
            <line x1={540 + s * 190} y1={1560} x2={540 + s * 40} y2={1000} stroke="#3a3f4a" strokeWidth={3} />
          </g>
        ))}
        {/* retakan di dinding belakang */}
        <g fill="none" stroke="#0b0b10" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={600} strokeDashoffset={600 * (1 - crack)}>
          <polyline points="540,640 520,720 470,760 440,700" />
          <polyline points="470,760 500,860 560,900" />
          <polyline points="540,790 640,820 690,780 700,700" />
          <polyline points="640,820 650,900 610,960" />
        </g>
        <circle cx={540} cy={800} r={360} fill="url(#c1glow)" opacity={0.55 + 0.4 * bigBurst} />
        {/* semburan air */}
        {jets.map((j, i) => (
          <Jet key={i} {...j} f={f + i * 7} size={30 + 22 * bigBurst} dist={j.dist * (1 + 0.5 * bigBurst)} gravity={170} />
        ))}
        {bigBurst > 0 && <Jet x={540} y={800} ang={90} spread={60} dist={1100} f={f * 1.6} n={44} size={60} gravity={60} />}
        <Tag text="-240 M" at={L(wordAt('240'))} x={880} y={470} w={300} color="#2a8fb8" />
        {/* air naik di lantai */}
        <path d={`M -20 ${1920 - 360 - rise} ${Array.from({length: 24}).map((_, i) => `L ${i * 50} ${1920 - 360 - rise + Math.sin(i * 0.9 + f * 0.25) * 10}`).join(' ')} L 1100 1920 L -20 1920 Z`} fill="url(#c1water)" />
        {/* Bodi berhelm, syok menoleh ke kamera */}
        <g transform={`translate(${Math.sin(f * 1.7) * 2} 0)`}>
          <Actor x={400} y={1470} s={1.3} contact>
            <Stickman pose={bodiPose} frame={f} mouth={Math.max(mouth, 0.35 + 0.1 * Math.sin(f * 0.5))} eye="wide" />
            <Helmet />
          </Actor>
        </g>
        {[0, 1, 2].map((i) => {
          const u = ((f * 0.03 + i / 3) % 1);
          return <path key={i} d="M 0 -16 Q 11 0 0 12 Q -11 0 0 -16 Z" transform={`translate(${470 + i * 70} ${960 + u * 110}) scale(${1.3})`} fill="#7fe3ff" stroke={INK} strokeWidth={3} opacity={1 - u} />;
        })}
        <Vignette />
      </g>
    </svg>
  );
};
