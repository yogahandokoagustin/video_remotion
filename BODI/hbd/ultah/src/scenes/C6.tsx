import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {IDLE} from '../poses';
import {clamp01, ease} from '../utils';
import {Floor, INK, Vignette} from '../world';
import {Confetti, Fam, GoldStars, Heart, Star} from '../fam';
import {absSec, localFrame, talkAmount, wordAt} from '../data/clips';

/** BEAT 6 [arms_jump, eyes_wink, brows_cheerful] - Bodi, Ayah, Teteh, Dede melompat di bawah hujan konfeti, spanduk SELAMAT ULANG TAHUN! */
export const C6: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const L = (s: number) => localFrame(5, s);
  const mouth = talkAmount(absSec(5, f));
  const t0 = L(wordAt('Selamat'));
  const ban = spring({frame: f - t0, fps, config: {damping: 8, stiffness: 120, mass: 0.9}});
  const PERIOD = 24;
  const jf = Math.max(0, f - t0);
  const jump = (ph: number) => {
    const j = Math.sin((((jf + ph) % PERIOD) / PERIOD) * Math.PI);
    return Math.pow(Math.abs(j), 0.85) * 120;
  };
  const sq = (ph: number) => {
    const j = Math.sin((((jf + ph) % PERIOD) / PERIOD) * Math.PI);
    return j < 0.12 ? 0.08 * (1 - j / 0.12) : 0;
  };
  const wob = Math.sin(f * 0.12);
  const bodiPose = {...IDLE, armL: -132, bendL: 26, armR: 132, bendR: 26, legL: 14, legR: -14};
  const heartT = L(wordAt('sayang', 2));
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{background: '#7a2f9c'}}>
      <defs>
        <linearGradient id="c6bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5a2a9c" />
          <stop offset="0.55" stopColor="#d9568a" />
          <stop offset="1" stopColor="#ffb347" />
        </linearGradient>
        <linearGradient id="c6rib" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff5a7a" />
          <stop offset="1" stopColor="#c21a3a" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#c6bg)" />
      <g transform={`translate(540 700) rotate(${f * 0.3})`} opacity={0.22}>
        {Array.from({length: 14}).map((_, i) => (
          <polygon key={i} points="0,0 -70,-1300 70,-1300" fill="#fff6c8" transform={`rotate(${(i * 360) / 14})`} />
        ))}
      </g>
      <Floor y={1230} top="#f6c28a" bottom="#b8743f" line="rgba(0,0,0,0.14)" />
      <GoldStars f={f} n={36} y0={60} y1={1350} />
      {/* bendera segitiga */}
      <path d="M -20 150 Q 540 300 1100 150" fill="none" stroke={INK} strokeWidth={6} />
      {Array.from({length: 12}).map((_, i) => {
        const x = 20 + i * 92;
        const y = 150 + Math.sin((x / 1080) * Math.PI) * 120 * 0.97 * 0.5 * 2 * 0.5;
        return <polygon key={i} points={`${x},${y} ${x + 60},${y} ${x + 30},${y + 70}`} fill={['#ffd23f', '#46d8ff', '#35d07f', '#ff4d6d', '#b388ff'][i % 5]} stroke={INK} strokeWidth={4} strokeLinejoin="round" />;
      })}
      {/* spanduk mengambang */}
      <g transform={`translate(540 ${560 - 26 * wob}) rotate(${wob * 2}) scale(${ban})`} opacity={clamp01(ban * 2)}>
        <path d="M -470 -150 Q 0 -200 470 -150 L 470 150 Q 0 100 -470 150 Z" fill="url(#c6rib)" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
        <path d="M -470 -150 Q 0 -200 470 -150 L 470 -118 Q 0 -168 -470 -118 Z" fill="#ffd23f" stroke={INK} strokeWidth={6} />
        <path d="M -470 118 Q 0 68 470 118 L 470 150 Q 0 100 -470 150 Z" fill="#ffd23f" stroke={INK} strokeWidth={6} />
        <text textAnchor="middle" y={-18} fontFamily="'Arial Black', Impact, sans-serif" fontWeight={900} fontSize={134} fill="#ffffff" stroke={INK} strokeWidth={22} paintOrder="stroke" strokeLinejoin="round">SELAMAT</text>
        <text textAnchor="middle" y={96} fontFamily="'Arial Black', Impact, sans-serif" fontWeight={900} fontSize={96} fill="#ffd23f" stroke={INK} strokeWidth={18} paintOrder="stroke" strokeLinejoin="round">ULANG TAHUN!</text>
      </g>
      {/* semua melompat ceria */}
      <Fam kind="teteh" x={170} y={1360 - jump(0)} s={0.98} armL={[165, 8]} armR={[165, 8]} eye="wink" mouth="open" squash={sq(0)} />
      <Fam kind="ayah" x={930} y={1360 - jump(5)} s={1.08} armL={[165, 8]} armR={[165, 8]} eye="wink" mouth="open" squash={sq(5)} />
      <Fam kind="dede" x={700} y={1360 - jump(10)} s={0.78} armL={[165, 8]} armR={[165, 8]} eye="wink" mouth="open" squash={sq(10)} />
      <Actor x={430} y={1390 - jump(14)} s={1.15} contact>
        <Stickman pose={bodiPose} frame={f} mouth={Math.max(mouth, 0.25)} eye="wink" />
      </Actor>
      {f >= heartT && [0, 1, 2, 3].map((i) => {
        const u = (((f - heartT) * 0.012 + i / 4) % 1);
        return <Heart key={i} x={250 + i * 190} y={1100 - u * 520} r={30} opacity={1 - u} />;
      })}
      <Confetti f={f} start={t0 - 4} n={170} />
      <Vignette />
    </svg>
  );
};
