import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {IDLE} from '../poses';
import {clamp01, ease} from '../utils';
import {Cube, INK, Vignette} from '../world';
import {Fam, GoldStars, Star} from '../fam';
import {absSec, localFrame, talkAmount, wordAt} from '../data/clips';

const Flame: React.FC<{x: number; y: number; f: number; i: number}> = ({x, y, f, i}) => {
  const fl = 1 + 0.18 * Math.sin(f * 0.6 + i * 1.7);
  return (
    <g transform={`translate(${x} ${y}) scale(${fl} ${1 + (fl - 1) * 2})`}>
      <ellipse cx={0} cy={-8} rx={26} ry={36} fill="#ffcf5a" opacity={0.35} />
      <path d="M 0 -52 Q 18 -24 0 0 Q -18 -24 0 -52 Z" fill="#ffb02e" stroke="#ff7a1a" strokeWidth={2} />
      <path d="M 0 -34 Q 8 -16 0 -2 Q -8 -16 0 -34 Z" fill="#fff6b0" />
    </g>
  );
};

/** BEAT 5 [arms_cheerful, eyes_happy_arc, brows_cheerful] - Ayah, Teteh, Dede (dan Bodi) mengelilingi kue voxel bertingkat, berdoa */
export const C5: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const L = (s: number) => localFrame(4, s);
  const mouth = talkAmount(absSec(4, f));
  const tCandle = L(wordAt('Ayah', 2));
  const tPray = L(wordAt('berdoa'));
  const tBless = L(wordAt('berkah'));
  const gather = ease(clamp01((f - 0) / 24));
  const lit = spring({frame: f - tCandle, fps, config: {damping: 12, stiffness: 120, mass: 0.7}});
  const swell = clamp01((f - tPray) / 40);
  const pray = f >= tPray - 10;
  const prayArm: [number, number] = [35, -152];
  const bob = Math.sin(f * 0.12) * 4;
  const candles = [-70, -35, 0, 35, 70];
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{background: '#2a1220'}}>
      <defs>
        <linearGradient id="c5bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b1730" />
          <stop offset="1" stopColor="#8a4a38" />
        </linearGradient>
        <radialGradient id="c5glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffd98a" stopOpacity="0.95" />
          <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#c5bg)" />
      {/* bokeh lampu hangat */}
      {Array.from({length: 22}).map((_, i) => {
        const h = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
        const h2 = Math.abs(Math.sin(i * 4.1414) * 998.77) % 1;
        return <circle key={i} cx={h * 1080} cy={150 + h2 * 800} r={14 + h * 40} fill="#ffd98a" opacity={0.1 + 0.12 * Math.abs(Math.sin(f * 0.04 + i))} />;
      })}
      <rect x={-20} y={1200} width={1120} height={720} fill="#6a3a2a" />
      <circle cx={540} cy={900} r={560 * (0.7 + 0.3 * lit) * (1 + 0.3 * swell)} fill="url(#c5glow)" opacity={0.55 + 0.4 * lit} />
      <GoldStars f={f} n={24} y0={100} y1={1200} />
      <g transform="translate(540 1260) scale(1.18) translate(-540 -1260)">
      {/* keluarga mengelilingi kue */}
      <Fam kind="ayah" x={170 + 40 * (1 - gather)} y={1330 + bob} s={1.08} armL={pray ? prayArm : [12, 14]} armR={pray ? prayArm : [12, 14]} eye="happy" />
      <g transform={`translate(${-60 * (1 - gather)} 0)`}>
        <Actor x={330} y={1345} s={0.95} contact>
          <Stickman pose={{...IDLE, armL: -45, bendL: 20, armR: 45, bendR: 20, legL: 5, legR: -5}} frame={f} mouth={Math.max(mouth, 0.1)} eye="happy" />
        </Actor>
      </g>
      <Fam kind="dede" x={770 - 40 * (1 - gather)} y={1340 + bob} s={0.78} armL={pray ? prayArm : [12, 14]} armR={pray ? prayArm : [12, 14]} eye="happy" />
      <Fam kind="teteh" x={915 - 40 * (1 - gather)} y={1330 - bob} s={0.98} armL={pray ? prayArm : [12, 14]} armR={pray ? prayArm : [12, 14]} eye="happy" />
      {/* meja */}
      <polygon points="60,1240 1020,1240 1080,1420 0,1420" fill="#d49a5c" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <rect x={0} y={1420} width={1080} height={120} fill="#a86f3a" stroke={INK} strokeWidth={7} />
      {/* kue voxel bertingkat */}
      <g>
        <ellipse cx={540} cy={1252} rx={250} ry={26} fill="#fff" stroke={INK} strokeWidth={5} />
        {[
          {w: 330, y: 1130, h: 118, c: '#ffb3cf', c2: '#ff80ab'},
          {w: 250, y: 1020, h: 112, c: '#fff1c8', c2: '#ffd98a'},
          {w: 170, y: 920, h: 102, c: '#ffb3cf', c2: '#ff80ab'},
        ].map((t, i) => (
          <g key={i}>
            <rect x={540 - t.w / 2} y={t.y} width={t.w} height={t.h} rx={8} fill={t.c} stroke={INK} strokeWidth={6} />
            <rect x={540 - t.w / 2} y={t.y + t.h * 0.55} width={t.w} height={t.h * 0.45} fill={t.c2} opacity={0.55} />
            <path d={`M ${540 - t.w / 2} ${t.y} ${Array.from({length: 9}).map((_, k) => `Q ${540 - t.w / 2 + (k + 0.5) * (t.w / 9)} ${t.y + 34} ${540 - t.w / 2 + (k + 1) * (t.w / 9)} ${t.y}`).join(' ')} Z`} fill="#fff" stroke={INK} strokeWidth={4} />
            {Array.from({length: 4 - i}).map((_, k) => <circle key={k} cx={540 - t.w / 2 + 40 + k * ((t.w - 80) / (3 - i + 0.001)) * (i === 3 ? 0 : 1)} cy={t.y + t.h * 0.55} r={11} fill="#ff4d6d" stroke={INK} strokeWidth={3} />)}
          </g>
        ))}
        <rect x={540 - 85} y={906} width={170} height={20} rx={8} fill="#fff" stroke={INK} strokeWidth={5} />
        {candles.map((x, i) => (
          <g key={i}>
            <rect x={540 + x - 7} y={846} width={14} height={62} fill={['#ff4d6d', '#46d8ff', '#ffd23f', '#35d07f', '#b388ff'][i]} stroke={INK} strokeWidth={4} />
            {lit > 0.05 && <g transform={`scale(${clamp01(lit)})`} style={{transformOrigin: `${540 + x}px 846px`}}><Flame x={540 + x} y={842} f={f} i={i} /></g>}
          </g>
        ))}
      </g>
      </g>
      {f >= tCandle && candles.map((x, i) => <Star key={i} x={540 + x * 1.6 + Math.sin(f * 0.2 + i) * 14} y={760 - ((f * 1.3 + i * 18) % 120)} R={7 + (i % 3) * 3} opacity={0.5 + 0.5 * Math.abs(Math.sin(f * 0.3 + i))} rot={f * 4} />)}
      {f >= tBless && [0, 1, 2, 3, 4, 5].map((i) => <Star key={i} x={150 + i * 156} y={700 - ((f - tBless) * 2 + i * 30) % 360} R={12} opacity={0.8} rot={f * 3} />)}
      <Vignette />
    </svg>
  );
};
