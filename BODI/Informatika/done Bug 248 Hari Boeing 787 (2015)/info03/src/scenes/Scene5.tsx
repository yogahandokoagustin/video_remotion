import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {pointPose} from '../poses';
import {Defs, Tag, Vignette, hash, mouthAt, W, H, FPS} from '../common';
import {C5_FINAL, C5_STEP0, C5_STEPS, C5_STEP_GAP} from '../timing';
import {speaking} from '../captions';
import {prog} from '../utils';

const T0 = 37.36;
const MONO = "'Courier New',monospace";
const ease = (x: number) => x * x * (3 - 2 * x);

const Drum: React.FC<{x: number; y: number; pos: number}> = ({x, y, pos}) => {
  const base = Math.floor(pos);
  const fr = pos - base;
  const d0 = ((base % 10) + 10) % 10, d1 = (d0 + 1) % 10;
  const id = `dr${x}`;
  return (
    <g>
      <clipPath id={id}><rect x={x} y={y} width={120} height={170} /></clipPath>
      <rect x={x} y={y} width={120} height={170} fill="#f2efe6" stroke="#111" strokeWidth={5} />
      <g clipPath={`url(#${id})`}>
        <text x={x + 60} y={y + 125 - fr * 170} textAnchor="middle" fontFamily="Arial Black, Impact, sans-serif" fontSize={130} fill="#111">{d0}</text>
        <text x={x + 60} y={y + 125 + 170 - fr * 170} textAnchor="middle" fontFamily="Arial Black, Impact, sans-serif" fontSize={130} fill="#111">{d1}</text>
        <rect x={x} y={y} width={120} height={40} fill="#000" opacity={0.18} /><rect x={x} y={y + 130} width={120} height={40} fill="#000" opacity={0.18} />
      </g>
    </g>
  );
};

/** INFO03-C5 — Analogi sehari-hari: split-screen odometer 5 digit (atas) vs counter 32-bit (bawah) */
export const Scene5: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  // n = jumlah langkah (0..6), final = rollover
  let steps = 0;
  let frac = 0;
  for (let k = 0; k < C5_STEPS; k++) {
    const s = C5_STEP0 + k * C5_STEP_GAP;
    if (t >= s + 0.3) steps = k + 1;
    else if (t >= s) { steps = k; frac = ease((t - s) / 0.3); }
  }
  const finalP = t >= C5_FINAL ? ease(Math.min(1, (t - C5_FINAL) / 0.3)) : 0;
  const m = 99993 + steps; // bilangan bulat saat ini
  const allNines = m === 99999;
  const rolled = t >= C5_FINAL + 0.3;
  const posFor = (k: number) => {
    const digit = Math.floor(m / 10 ** k) % 10;
    if (k === 0) return digit + (steps < C5_STEPS || t < C5_FINAL ? frac : finalP);
    const lowerNines = m % 10 ** k === 10 ** k - 1;
    return digit + (lowerNines && frac > 0 && steps < C5_STEPS ? frac : lowerNines && allNines ? finalP : 0);
  };
  const bigV = 2147483641 + steps;
  const neg = t >= C5_FINAL + 0.25;
  const act = prog(t, 4.0, 4.5);
  const flash = t >= C5_FINAL + 0.3 && t < C5_FINAL + 1.6 ? 0.5 + 0.5 * Math.sin((t - C5_FINAL) * 18) : 0;
  const bits = (i: number) => (neg ? (i === 0 ? 1 : 0) : i === 0 ? 0 : 1);

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      {/* ===== atas: odometer mekanik ===== */}
      <rect width={W} height={960} fill="#d4c7ad" />
      <rect x={60} y={300} width={960} height={400} rx={30} fill="#23262c" stroke="#0a0b0d" strokeWidth={10} />
      <rect x={90} y={330} width={900} height={340} rx={18} fill="#14161a" />
      {[4, 3, 2, 1, 0].map((k, i) => <Drum key={k} x={130 + i * 160} y={415} pos={posFor(k)} />).map((e, i) => React.cloneElement(e, {key: i}))}
      <rect x={130 + 5 * 160 - 10} y={415} width={30} height={170} fill="#c0392b" opacity={0.0} />
      <text x={540} y={370} textAnchor="middle" fontFamily="Arial" fontWeight={700} fontSize={30} fill="#9aa5b2">KM</text>
      {/* roda gigi */}
      {[[130, 780], [320, 800]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${(steps * 40 + frac * 40 + finalP * 80) * (i ? -1 : 1)})`}>{Array.from({length: 10}, (_, j) => <rect key={j} x={-8} y={-62} width={16} height={26} fill="#8a97a6" transform={`rotate(${j * 36})`} />)}<circle r={46} fill="#6b7787" stroke="#222" strokeWidth={5} /><circle r={12} fill="#222" /></g>)}
      {/* ===== bawah: counter 32-bit ===== */}
      <rect y={960} width={W} height={960} fill="#05080e" />
      <rect y={960} width={W} height={960} fill="#ff2a1a" opacity={0.2 * flash} />
      <text x={540} y={1130} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={neg ? 92 : 100} fill={neg ? '#ff4a3a' : '#7dffa8'} stroke="#000" strokeWidth={8} paintOrder="stroke">{neg ? '−2,147,483,648' : `+${bigV.toLocaleString('en-US')}`}</text>
      {Array.from({length: 32}, (_, i) => {
        const col = i % 16, row = Math.floor(i / 16);
        const on = bits(i) === 1;
        return <rect key={i} x={60 + col * 59} y={1180 + row * 74} width={50} height={62} rx={6} fill={on ? (neg ? '#6a1a14' : '#0f3a52') : '#08121a'} stroke={i === 0 ? '#ff6b5e' : on ? (neg ? '#ff6b5e' : '#46d7ff') : '#1b2e3c'} strokeWidth={i === 0 ? 5 : 3} />;
      })}
      {Array.from({length: 32}, (_, i) => <text key={`t${i}`} x={85 + (i % 16) * 59} y={1224 + Math.floor(i / 16) * 74} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={36} fill={bits(i) ? '#dff7ff' : '#2a4558'}>{bits(i)}</text>)}
      <rect y={946} width={W} height={28} fill="#0c0c10" />
      <rect y={0} width={W} height={960} fill="#000" opacity={0.45 * (1 - act) * 0 + 0.0} />
      <Actor x={975} y={1000} s={0.72} flip={-1} contact>
        <Stickman pose={pointPose(f, 110)} frame={f} mouth={mouthAt(speaking(T0 + t), f)} />
      </Actor>
      <Vignette warm={0} />
      <Tag x={W / 2} y={190} text="ODOMETER 5 DIGIT" size={66} op={prog(f, 4, 14)} />
      <Tag x={W / 2} y={1790} text="INTEGER 32-BIT" size={66} op={prog(f, 4, 14)} />
      {rolled && <Tag x={W / 2} y={850} text="99.999 + 1 = 00000" size={72} fill="#ffd34d" op={prog(t, C5_FINAL + 0.4, C5_FINAL + 0.7)} />}
    </svg>
  );
};
