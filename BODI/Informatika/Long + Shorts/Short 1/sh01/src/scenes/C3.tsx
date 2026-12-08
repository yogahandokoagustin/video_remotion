import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {IDLE} from '../poses';
import {clamp01, ease, track} from '../utils';
import {Cube, INK, Vignette} from '../world';
import {absSec, localFrame, talkAmount, wordAt} from '../data/clips';

const NEON = '#46d8ff';

/** SH01-C3 - Close-up: Bodi dengan papan hologram "24 ATM"; kubus beton voxel remuk oleh tekanan */
export const C3: React.FC = () => {
  const f = useCurrentFrame();
  const L = (s: number) => localFrame(2, s);
  const mouth = talkAmount(absSec(2, f));
  const tHolo = L(wordAt('mencatat'));
  const tPress = L(wordAt('tekanan'));
  const t24 = L(wordAt('24'));
  const tCrack = L(wordAt('tekanan', 2) + 0.2);
  const tShatter = L(wordAt('menghancurkan'));
  const holo = ease(clamp01((f - tHolo) / 12));
  const count = Math.round(24 * ease(clamp01((f - tPress) / (t24 - tPress + 6))));
  const crack = clamp01((f - tCrack) / (tShatter - tCrack));
  const shat = f >= tShatter ? (f - tShatter) / 40 : 0;
  const squeeze = f >= tPress ? clamp01((f - tPress) / 60) * 0.12 : 0;
  const pulse = 0.5 + 0.5 * Math.sin(f * 0.5);
  const bodiPose = {...IDLE, armR: 70, bendR: 15, armL: -8, bendL: 18};
  // pecahan voxel
  const debris = Array.from({length: 22}).map((_, i) => {
    const h = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
    const h2 = Math.abs(Math.sin(i * 78.233) * 12345.678) % 1;
    return {x: (h - 0.5) * 760, y: -(h2 * 420 + 60), r: (h - 0.5) * 900, s: 22 + h2 * 34};
  });
  const cx = 770;
  const cy = 1180;
  const S = 250;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{background: '#06222f'}}>
      <defs>
        <radialGradient id="c3bg" cx="50%" cy="45%" r="80%">
          <stop offset="0" stopColor="#0f6a86" />
          <stop offset="1" stopColor="#031019" />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#c3bg)" />
      {/* tetes air melayang */}
      {Array.from({length: 26}).map((_, i) => {
        const h = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
        const h2 = Math.abs(Math.sin(i * 4.1414) * 998.77) % 1;
        const y = 300 + ((h2 * 1200 - f * (0.4 + h * 0.5) + 2400) % 1200);
        return <circle key={i} cx={30 + h * 1020} cy={y} r={4 + h2 * 10} fill="#9fe8ff" opacity={0.28} />;
      })}
      {/* lantai grid */}
      {Array.from({length: 9}).map((_, i) => (
        <line key={i} x1={540} y1={1340} x2={-400 + i * 240} y2={1920} stroke="rgba(70,216,255,0.25)" strokeWidth={3} />
      ))}
      {Array.from({length: 5}).map((_, i) => (
        <line key={i} x1={0} y1={1340 + i * i * 36 + i * 14} x2={1080} y2={1340 + i * i * 36 + i * 14} stroke="rgba(70,216,255,0.25)" strokeWidth={3} />
      ))}
      {/* panah tekanan neon dari segala arah */}
      {f >= tPress - 6 && !shat &&
        [0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => {
          const r = (a * Math.PI) / 180;
          const d = 330 - 70 * pulse - 90 * squeeze * 8;
          const ax = cx + Math.cos(r) * d;
          const ay = cy - S / 2 + Math.sin(r) * d;
          return (
            <g key={i} transform={`translate(${ax} ${ay}) rotate(${a + 180})`} opacity={0.9}>
              <polygon points="-70,-16 10,-16 10,-38 62,0 10,38 10,16 -70,16" fill={NEON} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            </g>
          );
        })}
      {/* kubus beton */}
      {!shat && (
        <g transform={`translate(${cx} ${cy}) scale(${1 - squeeze} ${1 - squeeze * 0.8}) translate(${-cx} ${-cy})`}>
          <Cube x={cx - S / 2} y={cy - S} s={S} front="#9097a3" top="#b9bfca" side="#6f7581" />
          <g fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={500} strokeDashoffset={500 * (1 - crack)}>
            <polyline points={`${cx - 60},${cy - S} ${cx - 30},${cy - S * 0.7} ${cx - 80},${cy - S * 0.5} ${cx - 40},${cy - S * 0.2}`} />
            <polyline points={`${cx + 40},${cy - S} ${cx + 70},${cy - S * 0.6} ${cx + 20},${cy - S * 0.4} ${cx + 60},${cy - 20}`} />
            <polyline points={`${cx - 30},${cy - S * 0.7} ${cx + 20},${cy - S * 0.6}`} />
          </g>
        </g>
      )}
      {shat > 0 &&
        debris.map((d, i) => (
          <g key={i} transform={`translate(${cx + d.x * shat} ${cy - S / 2 + d.y * shat + 560 * shat * shat}) rotate(${d.r * shat})`} opacity={clamp01(1.4 - shat)}>
            <Cube x={-d.s / 2} y={-d.s / 2} s={d.s} front="#9097a3" top="#b9bfca" side="#6f7581" />
          </g>
        ))}
      {shat > 0 && shat < 0.4 && <circle cx={cx} cy={cy - S / 2} r={shat * 700} fill="none" stroke={NEON} strokeWidth={14} opacity={1 - shat * 2.5} />}
      {/* papan hologram 24 ATM */}
      <g transform={`translate(430 740) scale(${holo}) translate(-60 -150)`} opacity={holo}>
        <polygon points="0,0 420,0 450,300 -30,300" fill="rgba(70,216,255,0.16)" stroke={NEON} strokeWidth={6} strokeLinejoin="round" />
        {Array.from({length: 6}).map((_, i) => (
          <line key={i} x1={6 + i * 4} y1={i * 50} x2={414 + i * 6} y2={i * 50} stroke="rgba(70,216,255,0.35)" strokeWidth={2} />
        ))}
        <text x={210} y={190} textAnchor="middle" fontFamily="'Arial Black', Impact, monospace" fontSize={150} fill={count >= 24 ? '#fff' : NEON} stroke={INK} strokeWidth={10} paintOrder="stroke">
          {count}
        </text>
        <text x={210} y={262} textAnchor="middle" fontFamily="'Arial Black', Impact, sans-serif" fontSize={64} fill={NEON} stroke={INK} strokeWidth={8} paintOrder="stroke">
          ATM
        </text>
        <text x={210} y={56} textAnchor="middle" fontFamily="'Arial Black', Impact, sans-serif" fontSize={38} fill="#bff6ff">
          TEKANAN LAUT
        </text>
      </g>
      <Actor x={250} y={1500} s={1.25} contact>
        <Stickman pose={bodiPose} frame={f} mouth={mouth} eye={f >= tCrack ? 'wide' : 'normal'} />
        {/* kacamata lab: bingkai + tali di atas kacamata Bodi */}
        <g fill="none" stroke="#46d8ff" strokeWidth={6}>
          <rect x={-58} y={-316} width={116} height={46} rx={20} />
        </g>
        <rect x={-76} y={-306} width={152} height={12} rx={6} fill="#2a8fb8" stroke={INK} strokeWidth={3} opacity={0.75} />
      </Actor>
      <Vignette />
    </svg>
  );
};
