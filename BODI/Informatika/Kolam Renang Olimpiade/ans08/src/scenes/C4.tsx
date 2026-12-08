import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {IDLE} from '../poses';
import {clamp01, ease, track} from '../utils';
import {Cube, INK, Tag, Vignette} from '../world';
import {Ring, Swimmer} from '../pool';
import {absSec, localFrame, talkAmount, wordAt} from '../data/clips';

const CYAN = '#5ff0ff';

/** ANS08-C4 - Jembatan 'You see...': gelombang kejut dari kayuhan merambat ke bawah menuju dasar kolam dangkal */
export const C4: React.FC = () => {
  const f = useCurrentFrame();
  const L = (s: number) => localFrame(3, s);
  const mouth = talkAmount(absSec(3, f));
  const tWave = L(wordAt('gelombang'));
  const tFloor = L(wordAt('dasar'));
  const FLOOR = 1230;
  const SY = 430;
  const PERIOD = 40;
  const shake = f < 14 ? Math.sin(f * 3.3) * (14 - f) * 1.2 : 0;
  const glint = f >= tWave ? clamp01((f - tWave) / 14) : -1;
  const bs = 0.85;
  const bx = 170;
  const by = FLOOR;
  const lens = [
    {cx: bx - 26 * bs, cy: by - 294 * bs},
    {cx: bx + 26 * bs, cy: by - 294 * bs},
  ];
  // setiap kayuhan memancarkan cincin yang merambat ke bawah
  const rings: {d: number; k: number}[] = [];
  for (let k = 0; k < 8; k++) {
    const age = f - k * PERIOD;
    if (age < 0 || age > 60) continue;
    rings.push({d: age * 13, k});
  }
  const hits = rings.filter((r) => SY + 40 + r.d >= FLOOR - 4);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{background: '#06295a'}}>
      <defs>
        <linearGradient id="c4w" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2aa6e8" />
          <stop offset="1" stopColor="#06295a" />
        </linearGradient>
        <clipPath id="c4l0"><rect x={lens[0].cx - 20 * bs} y={lens[0].cy - 16 * bs} width={40 * bs} height={32 * bs} rx={8} /></clipPath>
        <clipPath id="c4l1"><rect x={lens[1].cx - 20 * bs} y={lens[1].cy - 16 * bs} width={40 * bs} height={32 * bs} rx={8} /></clipPath>
      </defs>
      <g transform={`translate(${shake} ${shake * 0.5})`}>
        <rect width={1080} height={1920} fill="url(#c4w)" />
        {/* sinar dari permukaan */}
        {[160, 420, 700, 900].map((x, i) => <polygon key={i} points={`${x},0 ${x + 90},0 ${x + 260 + i * 30},${FLOOR} ${x + 100},${FLOOR}`} fill="#ffffff" opacity={0.07} />)}
        <rect x={0} y={150} width={1080} height={22} fill="#e8fbff" opacity={0.6} />
        {/* gelombang kejut menuju dasar */}
        {rings.map((r) => {
          const cy = SY + 40 + r.d;
          const o = clamp01(1 - r.d / 880) * (f >= tWave - 20 ? 1 : 0.7);
          return <Ring key={r.k} cx={560} cy={cy} rx={50 + r.d * 0.55} ry={14 + r.d * 0.14} color={CYAN} w={11} o={o} />;
        })}
        <Swimmer x={500} y={SY} s={1.5} f={f} speed={9} />
        {/* lantai dangkal 1,5 m */}
        {Array.from({length: 14}).map((_, c) => (
          <Cube key={c} x={-10 + c * 84} y={FLOOR} s={70} front={c % 2 ? '#6b7da0' : '#7d8fb0'} top="#a9bad6" side="#4c5c7c" stroke="#0a1730" />
        ))}
        {Array.from({length: 7}).map((_, r) => (
          <rect key={r} x={0} y={FLOOR + 70 + r * 100} width={1080} height={100} fill={r % 2 ? '#0d1c3a' : '#0a1730'} stroke="#06102a" strokeWidth={3} />
        ))}
        {hits.map((r) => (
          <g key={r.k}>
            <ellipse cx={560} cy={FLOOR} rx={80 + (r.d - (FLOOR - SY - 40)) * 6} ry={16} fill="none" stroke="#ffffff" strokeWidth={10} opacity={0.9} />
            {[-1, 0, 1].map((i) => <line key={i} x1={560 + i * 90} y1={FLOOR} x2={560 + i * 150} y2={FLOOR - 70} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.85} />)}
          </g>
        ))}
        <rect x={0} y={FLOOR - 6} width={1080} height={10} fill={CYAN} opacity={0.35 + 0.3 * Math.sin(f * 0.5)} />
        <Tag text="1,5 M" at={tFloor} x={900} y={FLOOR - 90} w={240} color="#ff7a1a" />
        {/* Bodi + kilau kacamata memantulkan sonar */}
        <Actor x={bx} y={by} s={bs} contact>
          <Stickman pose={{...IDLE, armR: 20, bendR: 24, armL: -8, bendL: 14}} frame={f} mouth={Math.max(mouth, 0.08)} eye={glint >= 0 ? 'wide' : 'normal'} />
        </Actor>
        {glint >= 0 &&
          lens.map((l, i) => (
            <g key={i} clipPath={`url(#c4l${i})`}>
              <polygon points={`${l.cx - 26 + glint * 50},${l.cy - 22} ${l.cx - 14 + glint * 50},${l.cy - 22} ${l.cx + 6 + glint * 50},${l.cy + 22} ${l.cx - 6 + glint * 50},${l.cy + 22}`} fill="#fff" opacity={0.95} />
              <ellipse cx={l.cx} cy={l.cy + 3} rx={12 * (1 - glint * 0.2)} ry={4} fill="none" stroke={CYAN} strokeWidth={2.5} />
            </g>
          ))}
        <Vignette />
      </g>
    </svg>
  );
};
