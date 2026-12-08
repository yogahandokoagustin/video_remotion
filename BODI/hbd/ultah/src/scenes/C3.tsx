import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {IDLE} from '../poses';
import {clamp01, ease} from '../utils';
import {INK, Vignette, Floor} from '../world';
import {Fam, Heart, Star, starPts, GoldStars} from '../fam';
import {absSec, localFrame, talkAmount, wordAt} from '../data/clips';

/** BEAT 3 [arms_cheerful, eyes_happy_arc, brows_cheerful] - Teteh & Dede melompat kompak mengangkat papan bintang IBU TERHEBAT */
export const C3: React.FC = () => {
  const f = useCurrentFrame();
  const L = (s: number) => localFrame(2, s);
  const mouth = talkAmount(absSec(2, f));
  const t0 = L(wordAt('Kata'));
  const jf = f - t0;
  const PERIOD = 26;
  const j = jf >= 0 ? Math.sin(((jf % PERIOD) / PERIOD) * Math.PI) : 0;
  const air = Math.pow(j, 0.85);
  const land = jf >= 0 && j < 0.12 ? 0.1 * (1 - j / 0.12) : 0;
  const hop = air * 110;
  const lit = clamp01((f - L(wordAt('pahlawan'))) / 8);
  const bodiHop = Math.abs(Math.sin(f * 0.19)) * 70;
  const rays = Array.from({length: 16});
  const boardY = 790 - hop;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{background: '#ff9ec0'}}>
      <defs>
        <radialGradient id="c3bg" cx="50%" cy="38%" r="80%">
          <stop offset="0" stopColor="#fff0b0" />
          <stop offset="0.5" stopColor="#ffb3cf" />
          <stop offset="1" stopColor="#d9568a" />
        </radialGradient>
        <radialGradient id="c3glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#fff6b0" stopOpacity="0.95" />
          <stop offset="1" stopColor="#fff6b0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#c3bg)" />
      <g transform={`translate(540 800) rotate(${f * 0.25})`} opacity={0.35}>
        {rays.map((_, i) => (
          <polygon key={i} points="0,0 -60,-1300 60,-1300" fill="#fffbe0" transform={`rotate(${(i * 360) / 16})`} />
        ))}
      </g>
      <Floor y={1220} top="#f6c28a" bottom="#b8743f" line="rgba(0,0,0,0.14)" />
      <GoldStars f={f} n={30} y0={100} y1={1300} />
      {/* Teteh & Dede melompat kompak */}
      <Fam kind="teteh" x={400} y={1350 - hop} s={0.98} armL={[162, 8]} armR={[162, 8]} eye="happy" mouth="open" squash={land} />
      <Fam kind="dede" x={690} y={1350 - hop} s={0.78} armL={[162, 8]} armR={[162, 8]} eye="happy" mouth="open" squash={land} />
      {/* papan bintang IBU TERHEBAT (rata tengah, bebas meluber) */}
      <g transform={`translate(540 ${boardY}) rotate(${Math.sin(f * 0.2) * 3})`}>
        <circle r={420} fill="url(#c3glow)" opacity={lit} />
        <polygon points={starPts(330, 150)} fill="#ffc21a" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
        <polygon points={starPts(290, 132)} fill="#ffd95a" />
        <text textAnchor="middle" y={-6} fontFamily="'Arial Black', Impact, sans-serif" fontWeight={900} fontSize={128} fill="#ffffff" stroke={INK} strokeWidth={22} paintOrder="stroke" strokeLinejoin="round">
          IBU
        </text>
        <text textAnchor="middle" y={112} fontFamily="'Arial Black', Impact, sans-serif" fontWeight={900} fontSize={118} fill="#ff4d6d" stroke={INK} strokeWidth={22} paintOrder="stroke" strokeLinejoin="round">
          TERHEBAT
        </text>
      </g>
      {Array.from({length: 6}).map((_, i) => {
        const a = f * 0.05 + i * 1.05;
        return <Star key={i} x={540 + Math.cos(a) * 420} y={boardY + Math.sin(a) * 300} R={16 + (i % 3) * 5} opacity={0.4 + 0.6 * Math.abs(Math.sin(f * 0.15 + i)) * lit} rot={f * 3} />;
      })}
      {f >= L(wordAt('sebaik')) && [260, 540, 820].map((x, i) => <Heart key={i} x={x} y={1100 - ((f - L(wordAt('sebaik')) + i * 12) * 3) % 400} r={30} opacity={0.9} />)}
      {/* Bodi ikut bersorak */}
      <Actor x={930} y={1400 - bodiHop} s={0.95} contact>
        <Stickman pose={{...IDLE, armL: -140, bendL: 20, armR: 140, bendR: 20, legL: 10, legR: -10}} frame={f} mouth={Math.max(mouth, 0.2)} eye="happy" />
      </Actor>
      <Vignette />
    </svg>
  );
};
