import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Defs, HAND, Moth, Tag, Vignette, W, H} from '../common';
import {track, prog, lerp} from '../utils';

const SX = 540, SY = 760; // tempat ngengat ditempel pada halaman

const Line: React.FC<{x: number; y: number; text: string; size: number; reveal: number; w: number}> = ({x, y, text, size, reveal, w}) => (
  <g>
    <clipPath id={`c${y}`}>
      <rect x={x - 10} y={y - size * 1.2} width={w * reveal} height={size * 1.8} />
    </clipPath>
    <text x={x} y={y} fontFamily={HAND} fontSize={size} fill="#1b2a5e" clipPath={`url(#c${y})`}>{text}</text>
  </g>
);

/** INFO01-C6 — Hard cut climax: Top-Down buku log (Smithsonian) -> Hard Cut, zero CTA */
export const Scene6: React.FC = () => {
  const f = useCurrentFrame();
  const camZ = lerp(f, 0, 339, 1.0, 1.06);
  // tangan + pinset: masuk dari kanan atas, menaruh ngengat, lalu mundur
  const hx = track(f, [[0, 1250], [28, 700], [58, SX + 70], [70, SX + 70], [110, 1250]]);
  const hy = track(f, [[0, -250], [28, 380], [58, SY - 150], [70, SY - 150], [110, -250]]);
  const open = prog(f, 62, 70); // ujung pinset membuka -> ngengat lepas
  const held = f < 66;
  const tipX = hx - 150, tipY = hy + 230;
  const mothX = held ? tipX : SX;
  const mothY = held ? tipY : SY;
  // selotip menempel
  const tapeX = lerp(f, 72, 98, 1250, SX);
  const press = prog(f, 98, 106);
  // tulisan tangan
  const r1 = prog(f, 108, 135), r2 = prog(f, 135, 160), r3 = prog(f, 160, 205);
  // etalase museum
  const case_ = prog(f, 215, 250);
  const gloss = ((f - 215) / 120) % 1;

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <defs>
        <linearGradient id="desk" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3a2416" />
          <stop offset="100%" stopColor="#1f120a" />
        </linearGradient>
        <linearGradient id="paper" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f3e7c8" />
          <stop offset="100%" stopColor="#e2d1a6" />
        </linearGradient>
        <linearGradient id="tapeG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f6edb8" stopOpacity={0.8} />
          <stop offset="50%" stopColor="#fffbe0" stopOpacity={0.9} />
          <stop offset="100%" stopColor="#e3d48a" stopOpacity={0.75} />
        </linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fff" stopOpacity={0} />
          <stop offset="50%" stopColor="#fff" stopOpacity={0.35} />
          <stop offset="100%" stopColor="#fff" stopOpacity={0} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#desk)" />
      <g transform={`translate(540 960) scale(${camZ}) translate(-540 -960) rotate(-2 540 960)`}>
        {/* halaman buku log */}
        <rect x={110} y={210} width={860} height={1480} rx={14} fill="#00000066" transform="translate(14 18)" />
        <rect x={110} y={210} width={860} height={1480} rx={14} fill="url(#paper)" stroke="#a89466" strokeWidth={4} />
        <line x1={200} y1={210} x2={200} y2={1690} stroke="#c0392b" strokeWidth={4} opacity={0.7} />
        {Array.from({length: 26}, (_, i) => <line key={i} x1={112} y1={300 + i * 54} x2={968} y2={300 + i * 54} stroke="#9bb0c9" strokeWidth={2} opacity={0.7} />)}
        <text x={540} y={270} textAnchor="middle" fontFamily="Georgia, serif" fontSize={34} fill="#6b5a3a" letterSpacing={6}>LOG BOOK • MARK II</text>
        {/* ngengat */}
        <Moth x={mothX} y={mothY} s={held ? 0.55 : 0.55} rot={held ? 18 : -8} flap={held ? 0.6 : 0} />
        {/* selotip */}
        {f >= 72 && (
          <g transform={`translate(${tapeX} ${SY - 4}) rotate(6) scale(1 ${1 - 0.06 * press})`}>
            <rect x={-170} y={-52} width={340} height={104} fill="url(#tapeG)" stroke="#cdbb6a" strokeWidth={2} />
            <line x1={-170} y1={-52} x2={170} y2={-52} stroke="#fff" strokeWidth={3} opacity={0.5} />
          </g>
        )}
        {/* tulisan tangan tinta */}
        <Line x={230} y={1060} text="1545  Relay #70  Panel F" size={54} reveal={r1} w={760} />
        <Line x={230} y={1130} text="(moth) in relay." size={54} reveal={r2} w={760} />
        <Line x={230} y={1250} text="First actual case of" size={62} reveal={r3} w={760} />
        <Line x={230} y={1320} text="bug being found." size={62} reveal={Math.max(0, (r3 - 0.5) * 2)} w={760} />
        {r3 > 0.95 && <line x1={230} y1={1338} x2={230 + 700 * prog(f, 205, 222)} y2={1346} stroke="#1b2a5e" strokeWidth={5} strokeLinecap="round" />}
      </g>
      {/* tangan Bodi + pinset (dari atas) */}
      {hy > -240 && (
        <g>
          <polygon points={`${hx + 30},${hy - 60} ${hx + 700},${hy - 520} ${hx + 830},${hy - 330} ${hx + 140},${hy + 90}`} fill="#b5601f" stroke="#14141a" strokeWidth={6} />
          <rect x={hx - 40} y={hy - 70} width={120} height={150} rx={50} fill="#e0a066" stroke="#14141a" strokeWidth={5} transform={`rotate(-32 ${hx} ${hy})`} />
          <polygon points={`${hx - 20},${hy + 30} ${tipX - 4 - 10 * open},${tipY} ${tipX - 10 * open},${tipY} ${hx + 6},${hy + 40}`} fill="#c9ced6" stroke="#444a52" strokeWidth={3} />
          <polygon points={`${hx + 16},${hy + 10} ${tipX + 10 + 10 * open},${tipY} ${tipX + 14 + 10 * open},${tipY} ${hx + 36},${hy + 22}`} fill="#aeb4bc" stroke="#444a52" strokeWidth={3} />
        </g>
      )}
      {/* etalase museum: bingkai kaca + pelat */}
      {case_ > 0 && (
        <g opacity={case_}>
          <rect x={56} y={160} width={968} height={1580} rx={20} fill="none" stroke="#5a3a1c" strokeWidth={38} />
          <rect x={72} y={176} width={936} height={1548} rx={10} fill="none" stroke="#e9c97a" strokeWidth={4} opacity={0.6} />
          <polygon points={`${200 + 900 * gloss},160 ${360 + 900 * gloss},160 ${160 + 900 * gloss},1740 ${0 + 900 * gloss},1740`} fill="url(#glass)" />
          <rect x={200} y={1590} width={680} height={110} rx={10} fill="#b08a3c" stroke="#5d4416" strokeWidth={6} transform={`translate(0 ${(1 - case_) * 140})`} />
          <text x={540} y={1634} textAnchor="middle" fontFamily="Georgia, serif" fontSize={32} fill="#2a1d08" fontWeight={700}>SMITHSONIAN</text>
          <text x={540} y={1676} textAnchor="middle" fontFamily="Georgia, serif" fontSize={26} fill="#2a1d08">National Museum of American History</text>
        </g>
      )}
      <Vignette warm={0.05} />
    </svg>
  );
};
