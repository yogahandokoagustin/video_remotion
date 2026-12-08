import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {IDLE} from '../poses';
import {clamp01, ease, lin, track} from '../utils';
import {Cube, GOLD, INK, Tag, Vignette} from '../world';
import {DepthRuler, Swimmer, Wake} from '../pool';
import {Star} from '../starfx';
import {absSec, localFrame, talkAmount, wordAt} from '../data/clips';

/** ANS08-C6 - Hard cut climax: perenang menyentuh dinding, papan skor WORLD RECORD, Bodi menekan stopwatch bangga */
export const C6: React.FC = () => {
  const f = useCurrentFrame();
  const L = (s: number) => localFrame(5, s);
  const mouth = talkAmount(absSec(5, f));
  const tIt = L(wordAt('Itulah'));
  const tTouch = L(wordAt('rekor'));
  const tPop = L(wordAt('terpecahkan'));
  const DECK = 780;
  const PPM = 233; // 3 m = 700 px
  const sx = lin(f, 0, tTouch, 60, 900);
  const touched = f >= tTouch;
  const flash = touched ? (Math.floor((f - tTouch) / 5) % 2 === 0 ? 1 : 0.35) : 0;
  const pressed = f >= tIt + 9;
  const zoom = 1 + 0.05 * clamp01(f / 200);
  const bs = 0.82;
  const bx = 210;
  const pose = {...IDLE, armR: pressed ? 104 : 120, bendR: 40, armL: -8, bendL: 14};
  const hx = bx + 111 * bs;
  const hy = DECK - 276 * bs;
  const secs = touched ? 46.4 : Math.min(46.4, (f / Math.max(1, tTouch)) * 46.4);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{background: '#10162e'}}>
      <defs>
        <linearGradient id="c6w" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9f6ff" />
          <stop offset="1" stopColor="#4fc3e8" />
        </linearGradient>
        <linearGradient id="c6bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1a2250" />
          <stop offset="1" stopColor="#3a3a78" />
        </linearGradient>
        <clipPath id="c6pool"><rect x={60} y={DECK} width={960} height={PPM * 3} /></clipPath>
      </defs>
      <g transform={`translate(540 1000) scale(${zoom}) translate(-540 -1000)`}>
        <rect width={1080} height={1920} fill="url(#c6bg)" />
        {/* tribun penonton */}
        {Array.from({length: 4}).map((_, r) => Array.from({length: 16}).map((__, c) => <circle key={`${r}-${c}`} cx={20 + c * 70 + (r % 2) * 30} cy={610 + r * 40} r={16} fill={['#ffd23f', '#ff7a5a', '#4aa3ff', '#ffffff'][(r + c) % 4]} opacity={0.85} />))}
        {/* papan skor */}
        <g>
          <rect x={90} y={90} width={900} height={400} rx={26} fill="#07091a" stroke="#8a90b0" strokeWidth={12} />
          <rect x={110} y={110} width={860} height={360} rx={16} fill="#0c1230" />
          <text x={540} y={170} textAnchor="middle" fontFamily="'Arial Black', Impact, sans-serif" fontSize={44} fill="#8fd0ff">OLYMPIC GAMES · FINAL</text>
          <text x={540} y={300} textAnchor="middle" fontFamily="'Arial Black', Impact, sans-serif" fontSize={touched ? 92 : 56} fill={touched ? (flash > 0.5 ? GOLD : '#fff7c0') : '#8fd0ff'} stroke={touched ? '#ff7a1a' : 'none'} strokeWidth={touched ? 6 : 0} paintOrder="stroke" opacity={touched ? flash : 1}>
            {touched ? 'WORLD RECORD' : 'LANE 4'}
          </text>
          <text x={540} y={420} textAnchor="middle" fontFamily="'Arial Black', Impact, sans-serif" fontSize={104} fill="#46f08a">{`${secs.toFixed(2)}`}</text>
          {touched && <circle cx={150} cy={150} r={0} />}
        </g>
        {/* kolam 3 m jernih */}
        <rect x={40} y={DECK - 12} width={1000} height={26} fill="#e9e4da" stroke={INK} strokeWidth={5} />
        <rect x={60} y={DECK} width={960} height={PPM * 3} fill="url(#c6w)" />
        {[1, 2, 3].map((m) => <line key={m} x1={60} y1={DECK + m * PPM} x2={1020} y2={DECK + m * PPM} stroke="rgba(255,255,255,0.35)" strokeWidth={3} />)}
        {Array.from({length: 12}).map((_, i) => <polygon key={i} points={`${100 + i * 80},${DECK} ${150 + i * 80},${DECK} ${60 + i * 80 + 200},${DECK + PPM * 3} ${i * 80 + 150},${DECK + PPM * 3}`} fill="#fff" opacity={0.06} />)}
        <g clipPath="url(#c6pool)">
          <Wake x={sx} y={DECK + 120} f={f * 1.5} len={320} />
          <Swimmer x={sx} y={DECK + 120} s={1.1} f={touched ? tTouch : f} speed={14} />
        </g>
        <rect x={1020} y={DECK} width={50} height={PPM * 3 + 50} fill="#c9ced8" stroke={INK} strokeWidth={6} />
        <rect x={1006} y={DECK + 70} width={22} height={120} fill={GOLD} stroke={INK} strokeWidth={5} />
        <rect x={20} y={DECK} width={44} height={PPM * 3 + 50} fill="#c9ced8" stroke={INK} strokeWidth={6} />
        <rect x={20} y={DECK + PPM * 3} width={1050} height={50} fill="#8a8f9c" stroke={INK} strokeWidth={6} />
        <DepthRuler x={90} y0={DECK} ppm={PPM} to={3} />
        {f >= L(wordAt('3', 4)) && <Tag text="3 METER" at={L(wordAt('3', 4))} x={620} y={DECK + PPM * 3 - 80} w={340} color="#e63946" />}
        {touched && [0, 1, 2, 3, 4, 5, 6, 7].map((i) => <Star key={i} x={540 + Math.cos(i * 0.8 + f * 0.04) * (330 + (f - tTouch) * 2)} y={290 + Math.sin(i * 0.8 + f * 0.04) * 160} R={14 + (i % 3) * 6} opacity={clamp01(1 - (f - tTouch) / 110)} rot={f * 5} />)}
        {/* Bodi menekan stopwatch dengan senyum bangga */}
        <Actor x={bx} y={DECK - 6} s={bs} contact>
          <Stickman pose={pose} frame={f} mouth={0} eye="happy" />
        </Actor>
        <g transform={`translate(${hx} ${hy - 22})`}>
          <rect x={-8} y={-40} width={16} height={14} fill="#c9ced8" stroke={INK} strokeWidth={4} />
          <circle r={30} fill="#fff" stroke={INK} strokeWidth={6} />
          <text textAnchor="middle" y={8} fontFamily="'Arial Black', Impact, monospace" fontSize={20} fill={INK}>{secs.toFixed(1)}</text>
          {pressed && f < tIt + 22 && <circle r={44} fill="none" stroke={GOLD} strokeWidth={6} opacity={0.8} />}
        </g>
        <Vignette />
      </g>
    </svg>
  );
};
