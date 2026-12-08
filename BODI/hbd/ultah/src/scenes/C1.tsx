import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {IDLE} from '../poses';
import {clamp01, ease, track} from '../utils';
import {Cube, Floor, INK, Vignette} from '../world';
import {Fam, GoldStars, Heart} from '../fam';
import {absSec, localFrame, talkAmount, wordAt} from '../data/clips';

/** BEAT 1 [arms_wave, eyes_happy_arc, brows_cheerful] - Bodi melambai di panggung voxel; Teteh & Dede mengintip */
export const C1: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const L = (s: number) => localFrame(0, s);
  const mouth = talkAmount(absSec(0, f));
  const appear = spring({frame: f - 2, fps, config: {damping: 9, stiffness: 150, mass: 0.8}});
  const peekT = L(wordAt('Hari'));
  const peekD = peekT + 12;
  const pT = ease(clamp01((f - peekT) / 12));
  const pD = ease(clamp01((f - peekD) / 12));
  const tTiga = L(wordAt('tiga'));
  const heartP = spring({frame: f - tTiga, fps, config: {damping: 8, stiffness: 160, mass: 0.6}});
  const wave = 112 + 9 * Math.sin(f * 0.45);
  const pose = {...IDLE, armR: wave, bendR: 48 + 26 * Math.sin(f * 0.45 + 1), armL: -10, bendL: 14};
  const zoom = 1 + 0.06 * clamp01(f / 296);
  const folds = Array.from({length: 14});
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{background: '#2a0f1a'}}>
      <defs>
        <linearGradient id="c1bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4a1624" />
          <stop offset="1" stopColor="#8a3a2a" />
        </linearGradient>
        <linearGradient id="c1spot" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff3b0" stopOpacity="0.7" />
          <stop offset="1" stopColor="#fff3b0" stopOpacity="0.05" />
        </linearGradient>
        <linearGradient id="c1cur" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7a0f22" />
          <stop offset="0.5" stopColor="#c21a3a" />
          <stop offset="1" stopColor="#7a0f22" />
        </linearGradient>
      </defs>
      <g transform={`translate(540 960) scale(${zoom}) translate(-540 -960)`}>
        <rect width={1080} height={1920} fill="url(#c1bg)" />
        {/* tirai belakang berlipat */}
        {folds.map((_, i) => (
          <rect key={i} x={i * 80 - 10} y={0} width={80} height={1200} fill={i % 2 ? '#a3142e' : '#8a1026'} />
        ))}
        <rect x={0} y={0} width={1080} height={120} fill="#5a0a18" />
        {Array.from({length: 9}).map((_, i) => (
          <path key={i} d={`M ${i * 140 - 30} 120 Q ${i * 140 + 40} 230 ${i * 140 + 110} 120`} fill="#ffd23f" stroke={INK} strokeWidth={4} />
        ))}
        <polygon points="320,0 760,0 980,1250 100,1250" fill="url(#c1spot)" />
        <Floor y={1180} top="#d99a55" bottom="#7a4a25" line="rgba(0,0,0,0.18)" />
        {/* balok panggung voxel */}
        {[120, 260, 820, 960].map((x, i) => (
          <Cube key={i} x={x - 40} y={1180 - (i % 2 ? 64 : 80)} s={i % 2 ? 64 : 80} front="#ffb347" top="#ffd98a" side="#c77a1a" />
        ))}
        <GoldStars f={f} n={44} />
        {/* Teteh & Dede mengintip dari balik tirai */}
        <Fam kind="teteh" x={246 - 90 * (1 - pT)} y={1330} s={0.95} armL={[150 + 10 * Math.sin(f * 0.4), 10]} armR={[14, 14]} eye="happy" mouth="open" lean={-6 * pT} />
        <Fam kind="dede" x={830 + 90 * (1 - pD)} y={1340} s={0.72} armR={[150 + 10 * Math.sin(f * 0.4 + 1), 10]} armL={[14, 14]} eye="happy" mouth="open" lean={6 * pD} />
        {/* tirai samping */}
        <polygon points="-120,0 176,0 150,1320 -120,1320" fill="url(#c1cur)" stroke={INK} strokeWidth={6} />
        <polygon points="1200,0 904,0 930,1330 1200,1330" fill="url(#c1cur)" stroke={INK} strokeWidth={6} />
        {[0, 1, 2, 3].map((i) => (
          <React.Fragment key={i}>
            <line x1={40 + i * 50} y1={20} x2={30 + i * 48} y2={1300} stroke="rgba(0,0,0,0.25)" strokeWidth={6} />
            <line x1={1040 - i * 46} y1={20} x2={1050 - i * 46} y2={1310} stroke="rgba(0,0,0,0.25)" strokeWidth={6} />
          </React.Fragment>
        ))}
        {/* Bodi muncul */}
        <g transform={`translate(0 ${(1 - appear) * -160})`} opacity={clamp01(appear * 2)}>
          <Actor x={540} y={1400} s={1.3} contact>
            <Stickman pose={pose} frame={f} mouth={Math.max(mouth, 0.12)} eye="happy" />
          </Actor>
        </g>
        {/* tiga hati untuk tiga orang tersayang */}
        {f >= tTiga &&
          [246, 540, 830].map((x, i) => (
            <Heart key={i} x={x} y={540 - Math.sin(f * 0.12 + i) * 10 + (i === 1 ? 160 : 0)} r={(i === 1 ? 54 : 42) * heartP} rot={Math.sin(f * 0.1 + i) * 8} />
          ))}
        <Vignette />
      </g>
    </svg>
  );
};
