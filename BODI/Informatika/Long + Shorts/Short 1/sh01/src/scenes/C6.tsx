import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {IDLE} from '../poses';
import {clamp01, ease, track} from '../utils';
import {GOLD, INK, Vignette} from '../world';
import {absSec, localFrame, talkAmount, wordAt} from '../data/clips';

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const OUT = {l: -80, t: 120, r: 1160, b: 1560};
const IN = {l: 470, t: 650, r: 610, b: 770};
const ring = (k: number, n: number) => {
  const t = Math.pow(k / n, 1.45);
  return {l: lerp(OUT.l, IN.l, t), t: lerp(OUT.t, IN.t, t), r: lerp(OUT.r, IN.r, t), b: lerp(OUT.b, IN.b, t)};
};
const NEON = '#ff3df0';
const CYAN = '#46f0ff';

/** SH01-C6 - Climax Shorts: terowongan kering megah, Bodi menunjuk ke bawah, panah neon berdenyut */
export const C6: React.FC = () => {
  const f = useCurrentFrame();
  const L = (s: number) => localFrame(5, s);
  const mouth = talkAmount(absSec(5, f));
  const tPoint = L(wordAt('lihat'));
  const tTrain = L(wordAt('terowongan', 2));
  const lean = ease(clamp01((f - tPoint) / 12));
  const zoom = track(f, [[0, 1.45], [58, 1.0], [344, 1.0]]);
  const trainP = ease(clamp01((f - tTrain) / 90));
  const pulse = 0.5 + 0.5 * Math.sin(f * 0.45);
  const N = 9;
  const rings = Array.from({length: N}, (_, k) => k);
  const bob = Math.sin(f * 0.3) * 6;
  const pose = {
    ...IDLE,
    armL: lerp(-10, -16, lean),
    bendL: lerp(14, 0, lean),
    armR: lerp(12, 16, lean),
    bendR: lerp(14, 0, lean),
  };
  const sc = lerp(0.05, 1, trainP);
  const tc = {x: 540 + 205 * sc, y: 700 + 470 * sc};
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{background: '#04101f'}}>
      <defs>
        <linearGradient id="c6glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0a5fa8" />
          <stop offset="1" stopColor="#6fd0ff" stopOpacity="0.4" />
        </linearGradient>
        <filter id="c6glow" filterUnits="userSpaceOnUse" x={-100} y={-100} width={1300} height={2200}>
          <feGaussianBlur stdDeviation="8" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <g transform={`translate(540 960) scale(${zoom}) translate(-540 -960)`}>
        <rect x={IN.l} y={IN.t} width={IN.r - IN.l} height={IN.b - IN.t} fill="#cfefff" />
        {rings.map((k) => {
          const a = ring(k, N);
          const b = ring(k + 1, N);
          const sh = k % 2;
          return (
            <g key={k} stroke="#0b1424" strokeWidth={3} strokeLinejoin="round">
              <polygon points={`${a.l},${a.t} ${b.l},${b.t} ${b.l},${b.b} ${a.l},${a.b}`} fill={sh ? '#d9dee8' : '#c4cad6'} />
              <polygon points={`${a.r},${a.t} ${b.r},${b.t} ${b.r},${b.b} ${a.r},${a.b}`} fill={sh ? '#d9dee8' : '#c4cad6'} />
              <polygon points={`${a.l},${a.t} ${a.r},${a.t} ${b.r},${b.t} ${b.l},${b.t}`} fill="url(#c6glass)" />
              <polygon points={`${a.l},${a.b} ${a.r},${a.b} ${b.r},${b.b} ${b.l},${b.b}`} fill={sh ? '#3a4152' : '#2f3544'} />
              {/* lampu dinding */}
              <rect x={lerp(a.l, b.l, 0.3) + 4} y={lerp(a.t, b.t, 0.5) + (a.b - a.t) * 0.35} width={Math.max(4, (b.r - b.l) * 0.02)} height={Math.max(6, (a.b - a.t) * 0.05)} fill="#fff6b0" />
            </g>
          );
        })}
        {/* ikan & gelembung di atas kaca langit-langit (palung laut) */}
        {Array.from({length: 7}).map((_, i) => {
          const x = ((i * 190 + f * (1.2 + (i % 3) * 0.5)) % 1500) - 200;
          const y = 190 + (i % 4) * 95 + Math.sin(f * 0.05 + i) * 12;
          return (
            <g key={i} transform={`translate(${x} ${y}) scale(${0.8 + (i % 3) * 0.35})`} opacity={0.75}>
              <ellipse rx={46} ry={20} fill="#061d3a" />
              <polygon points="-44,0 -78,-22 -78,22" fill="#061d3a" />
            </g>
          );
        })}
        {/* rel ganda */}
        {[-300, -150, 150, 300].map((dx, i) => (
          <line key={i} x1={540 + dx * 1.45} y1={1600} x2={540 + dx * 0.06} y2={772} stroke={i % 2 ? '#aab3c4' : '#d6dcea'} strokeWidth={i % 2 ? 9 : 11} />
        ))}
        {Array.from({length: 12}).map((_, i) => {
          const t = Math.pow(i / 12, 1.6);
          const y = lerp(780, 1560, t);
          const w = lerp(36, 760, t);
          return <line key={i} x1={540 - w / 2} y1={y} x2={540 + w / 2} y2={y} stroke="#5a4c3a" strokeWidth={lerp(2, 12, t)} />;
        })}
        {/* kereta peluru melaju mendekat di jalur kanan */}
        {trainP > 0 && (
          <g>
            <rect x={tc.x - 130 * sc} y={tc.y - 90 * sc} width={260 * sc} height={170 * sc} rx={46 * sc} fill="#f4f7ff" stroke="#0b1424" strokeWidth={Math.max(2, 6 * sc)} />
            <rect x={tc.x - 100 * sc} y={tc.y - 66 * sc} width={200 * sc} height={64 * sc} rx={24 * sc} fill="#1d3f7a" />
            <rect x={tc.x - 130 * sc} y={tc.y + 20 * sc} width={260 * sc} height={14 * sc} fill="#ff3d4a" />
            <circle cx={tc.x - 76 * sc} cy={tc.y + 52 * sc} r={14 * sc} fill="#fff6b0" />
            <circle cx={tc.x + 76 * sc} cy={tc.y + 52 * sc} r={14 * sc} fill="#fff6b0" />
          </g>
        )}
        <g transform={`translate(0 ${bob * 0.4})`}>
          <Actor x={420} y={1500 + 40 * lean} s={1.45 + 0.28 * lean} contact>
            <Stickman pose={pose} frame={f} mouth={Math.max(mouth, 0.1)} eye="happy" />
          </Actor>
        </g>
      </g>
      {/* panah neon berkedip menunjuk ke bawah (posisi tombol video terkait) */}
      {f >= L(wordAt('di', 4) - 0.2) &&
        [0, 1, 2].map((i) => {
          const ph = (f * 0.09 + i * 0.7) % (Math.PI * 2);
          const o = 0.35 + 0.65 * Math.max(0, Math.sin(ph));
          return (
            <g key={i} transform={`translate(540 ${1735 + i * 52 + pulse * 14})`} opacity={o} filter="url(#c6glow)">
              <polyline points="-110,-30 0,34 110,-30" fill="none" stroke={i % 2 ? CYAN : NEON} strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          );
        })}
      {[-420, 420].map((dx) => (
        <g key={dx} transform={`translate(${540 + dx} ${1760 + pulse * 20}) scale(0.8)`} opacity={f >= tPoint ? 0.95 : 0} filter="url(#c6glow)">
          <polygon points="-44,-70 44,-70 44,0 86,0 0,90 -86,0 -44,0" fill={GOLD} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        </g>
      ))}
      <Vignette />
    </svg>
  );
};
