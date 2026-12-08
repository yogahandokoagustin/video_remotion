import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {IDLE} from '../poses';
import {clamp01} from '../utils';
import {Cube, Floor, INK, Vignette} from '../world';
import {Fam, Heart, GoldStars} from '../fam';
import {absSec, localFrame, talkAmount, wordAt} from '../data/clips';

/** BEAT 4 [arms_thinking, eyes_open, brows_neutral] - Ayah di samping kalender hati & kopi hangat; Bodi menatap penuh syukur */
export const C4: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const L = (s: number) => localFrame(3, s);
  const mouth = talkAmount(absSec(3, f));
  const tIn = L(wordAt('Kedua'));
  const tCal = L(wordAt('tulus'));
  const tThanks = L(wordAt('Terima', 2));
  const tFriend = L(wordAt('sahabat'));
  const pIn = spring({frame: f - tIn, fps, config: {damping: 10, stiffness: 140, mass: 0.8}});
  const cal = spring({frame: f - tCal, fps, config: {damping: 7, stiffness: 180, mass: 0.6}});
  const breathe = Math.sin(f * 0.1) * 3;
  const chin = {...IDLE, armR: -150, bendR: 215 + Math.sin(f * 0.25) * 4, armL: -8, bendL: 16};
  const days = Array.from({length: 35});
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{background: '#ffcf9c'}}>
      <defs>
        <linearGradient id="c4wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd9ab" />
          <stop offset="1" stopColor="#f2a56b" />
        </linearGradient>
        <radialGradient id="c4lamp" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#fff0b0" stopOpacity="0.85" />
          <stop offset="1" stopColor="#fff0b0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={1080} height={1250} fill="url(#c4wall)" />
      <circle cx={820} cy={420} r={460} fill="url(#c4lamp)" />
      {/* jendela senja */}
      <rect x={640} y={250} width={320} height={420} fill="#ff9e6b" stroke={INK} strokeWidth={8} />
      <rect x={640} y={250} width={320} height={210} fill="#ffc27a" />
      <line x1={800} y1={250} x2={800} y2={670} stroke={INK} strokeWidth={7} />
      <circle cx={720} cy={430} r={46} fill="#fff1a8" />
      <Floor y={1230} top="#d9a366" bottom="#8a5a30" line="rgba(0,0,0,0.15)" />
      <rect x={-20} y={1215} width={1120} height={22} fill="#fff1d6" stroke={INK} strokeWidth={4} />
      {/* kalender hati di dinding */}
      <g transform={`translate(230 700) scale(${0.6 + 0.4 * cal}) rotate(${(1 - cal) * -10})`}>
        <rect x={-170} y={-230} width={340} height={430} rx={14} fill="#ffffff" stroke={INK} strokeWidth={8} />
        <rect x={-170} y={-230} width={340} height={80} rx={14} fill="#ff4d6d" stroke={INK} strokeWidth={8} />
        <text textAnchor="middle" y={-170} fontFamily="'Arial Black', Impact, sans-serif" fontSize={46} fill="#fff" stroke={INK} strokeWidth={7} paintOrder="stroke">KALENDER</text>
        {days.map((_, i) => {
          const c = i % 7;
          const r = Math.floor(i / 7);
          return <rect key={i} x={-150 + c * 43} y={-130 + r * 56} width={34} height={44} fill="#fff6e6" stroke="#c9b79a" strokeWidth={2} />;
        })}
        <Heart x={-150 + 3 * 43 + 17} y={-130 + 2 * 56 + 24} r={22 + 4 * Math.sin(f * 0.25)} />
        {[-110, 110].map((x) => <rect key={x} x={x - 8} y={-250} width={16} height={46} rx={8} fill="#8a8f9c" stroke={INK} strokeWidth={4} />)}
      </g>
      {/* meja kecil + kopi hangat */}
      <Cube x={720} y={1120} s={110} front="#c98a4b" top="#e8b074" side="#8a5a30" />
      <rect x={690} y={1110} width={190} height={26} fill="#a96a35" stroke={INK} strokeWidth={5} />
      <g transform="translate(790 1076)">
        <rect x={-42} y={-64} width={84} height={72} rx={10} fill="#ffffff" stroke={INK} strokeWidth={6} />
        <path d="M 42 -50 q 32 0 32 24 q 0 24 -32 24" fill="none" stroke={INK} strokeWidth={8} />
        <rect x={-42} y={-64} width={84} height={14} fill="#7a4a2a" stroke={INK} strokeWidth={4} />
        <Heart x={0} y={-24} r={14} />
        {[0, 1, 2].map((i) => {
          const u = ((f * 0.025 + i / 3) % 1);
          return <path key={i} d={`M ${(i - 1) * 22} ${-70 - u * 70} q 12 -20 0 -40`} fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={(1 - u) * 0.8} />;
        })}
      </g>
      {/* Ayah penuh syukur */}
      <g transform={`translate(${(1 - pIn) * 120} 0)`} opacity={clamp01(pIn * 2)}>
        <Fam kind="ayah" x={480} y={1360} s={1.12} armL={[30, -128]} armR={[16, 14]} eye="happy" mouth="smile" lean={breathe * 0.3} />
      </g>
      {/* hati syukur melayang dari Ayah */}
      {f >= tThanks &&
        [0, 1, 2, 3].map((i) => {
          const u = (((f - tThanks) * 0.014 + i / 4) % 1);
          return <Heart key={i} x={480 + Math.sin(u * 6 + i * 2) * 110 + (i - 1.5) * 40} y={880 - u * 500} r={26 + (i % 2) * 8} opacity={1 - u} />;
        })}
      {f >= tFriend && [0, 1].map((i) => <Heart key={i} x={330 + i * 330} y={900 - ((f - tFriend + i * 14) * 2.2) % 300} r={24} opacity={0.85} />)}
      <GoldStars f={f} n={14} y0={150} y1={1150} />
      {/* Bodi berpikir menatap Ayah */}
      <Actor x={160} y={1420} s={0.85} contact>
        <Stickman pose={chin} frame={f} mouth={Math.max(mouth, 0.08)} eye="normal" />
      </Actor>
      <Vignette />
    </svg>
  );
};
