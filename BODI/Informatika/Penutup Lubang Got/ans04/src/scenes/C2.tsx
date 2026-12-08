import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {IDLE} from '../poses';
import {track} from '../utils';
import {Boom, Camera, Floor, GOLD, INK, IRON, IRON_D, IRON_L, Vignette} from '../world';
import {absSec, localFrame, talkAmount, wordAt} from '../data/clips';

const Slab: React.FC<{x: number; y: number; w?: number; t?: number; tone?: number}> = ({x, y, w = 210, t = 34, tone = 0}) => (
  <g>
    <rect x={x} y={y - t} width={w} height={t} fill={tone ? IRON : IRON_L} stroke={INK} strokeWidth={4} />
    <polygon points={`${x},${y - t} ${x + 70},${y - t - 34} ${x + w + 70},${y - t - 34} ${x + w},${y - t}`} fill="#9aa0ae" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <polygon points={`${x + w},${y - t} ${x + w + 70},${y - t - 34} ${x + w + 70},${y - 34} ${x + w},${y}`} fill={IRON_D} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
  </g>
);

/** ANS04-C2 - Wide shot pabrik cetakan; Bodi menggaruk dagu ragu menatap tumpukan tutup persegi */
export const C2: React.FC = () => {
  const f = useCurrentFrame();
  const L = (s: number) => localFrame(1, s);
  const mouth = talkAmount(absSec(1, f));
  const camX = track(f, [[0, 520], [168, 650]]);
  const zoom = track(f, [[0, 1.0], [168, 1.06]]);
  const glow = 0.75 + 0.25 * Math.sin(f * 0.2);
  const scratch = f > L(9.4) ? 6 * Math.sin(f * 0.9) : 0;
  const chin = {...IDLE, armR: -150 + scratch * 0.6, bendR: 215 + scratch, armL: -8, bendL: 20};
  const hl = f >= L(wordAt('persegi', 2));
  const stacks = [
    {x: 700, n: 8},
    {x: 940, n: 6},
    {x: 1180, n: 10},
  ];
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{background: '#150f0d'}}>
      <defs>
        <radialGradient id="c2glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ff9b3d" stopOpacity="0.95" />
          <stop offset="1" stopColor="#ff5a1a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <Camera cx={camX} cy={1000} zoom={zoom}>
        <rect x={-600} y={-200} width={3200} height={1330} fill="#2a1d19" />
        {Array.from({length: 12}).map((_, r) =>
          Array.from({length: 22}).map((__, c) => (
            <rect key={`${r}-${c}`} x={-600 + c * 150 + (r % 2) * 75} y={150 + r * 80} width={140} height={70} fill={(r + c) % 3 ? '#3a2823' : '#33221e'} />
          )),
        )}
        <circle cx={1280} cy={800} r={420 * glow} fill="url(#c2glow)" />
        <polygon points="1130,640 1430,640 1480,1000 1080,1000" fill="#1a1210" stroke={INK} strokeWidth={6} />
        <polygon points="1170,700 1390,700 1420,960 1140,960" fill="#ff8a2a" opacity={glow} />
        <line x1={300} y1={-200} x2={300} y2={330} stroke={INK} strokeWidth={8} />
        <polygon points="230,330 370,330 340,400 260,400" fill="#ffd36a" stroke={INK} strokeWidth={5} />
        <Floor y={1080} top="#4a4038" bottom="#241d19" />
        {/* cetakan persegi di lantai */}
        {[[110, 1180, 1], [330, 1230, 1], [90, 1330, 1.1]].map(([x, y, k], i) => (
          <g key={i}>
            <polygon points={`${x},${y} ${x + 250 * k},${y} ${x + 290 * k},${y + 80 * k} ${x - 40 * k},${y + 80 * k}`} fill="#1c1715" stroke={INK} strokeWidth={5} />
            <polygon points={`${x + 20},${y + 10} ${x + 230 * k},${y + 10} ${x + 255 * k},${y + 64 * k} ${x - 6},${y + 64 * k}`} fill="#0f0b0a" />
          </g>
        ))}
        {/* tumpukan tutup persegi */}
        {stacks.map((s, si) => (
          <g key={si}>
            <ellipse cx={s.x + 140} cy={1346} rx={190} ry={22} fill="rgba(0,0,0,0.35)" />
            {Array.from({length: s.n}).map((_, i) => (
              <Slab key={i} x={s.x} y={1340 - i * 38} tone={i % 2} />
            ))}
          </g>
        ))}
        {hl && (
          <g transform={`translate(0 ${Math.sin(f * 0.25) * 4})`}>
            <polygon points={`700,${1340 - 8 * 38 - 34} 770,${1340 - 8 * 38 - 68} 980,${1340 - 8 * 38 - 68} 910,${1340 - 8 * 38 - 34}`} fill="rgba(255,210,63,0.25)" stroke={GOLD} strokeWidth={8} strokeDasharray="22 12" />
          </g>
        )}
        <Actor x={330} y={1345} s={1.15} contact>
          <Stickman pose={chin} frame={f} mouth={mouth} eye={f > L(9.4) ? 'wide' : 'normal'} />
        </Actor>
        <Boom text="Clink!" at={L(8.45)} x={820} y={520} size={96} color="#cfd5e6" rot={7} />
        <Boom text="Hmm?" at={L(10.35)} x={500} y={820} size={118} rot={-9} />
      </Camera>
      <Vignette />
    </svg>
  );
};
