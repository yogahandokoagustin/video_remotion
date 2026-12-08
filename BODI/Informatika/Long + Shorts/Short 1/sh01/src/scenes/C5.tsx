import React from 'react';
import {useCurrentFrame, useVideoConfig, spring} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {IDLE, gaitSpeed, walkPose, walkY} from '../poses';
import {CS, clamp01, ease, lin, track} from '../utils';
import {Cube, Helmet, INK, IRON, IRON_D, IRON_L, Tag, Vignette, Worker} from '../world';
import {absSec, localFrame, talkAmount, wordAt} from '../data/clips';

const GROUT = '#d8ff4a';
const GROUT_D = '#35d07f';

/** SH01-C5 - Cutaway bulkhead: insinyur mundur, dinding beton raksasa, injeksi grouting membeku */
export const C5: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const L = (s: number) => localFrame(4, s);
  const mouth = talkAmount(absSec(4, f));
  const tRet0 = L(wordAt('mundur') - 0.9);
  const tRet1 = L(wordAt('meter', 2) + 0.25);
  const cols = [wordAt('membangun'), wordAt('dinding', 3), wordAt('penyekat'), wordAt('raksasa')].map(L);
  const tInj = L(wordAt('menyuntikkan'));
  const tFreeze = L(wordAt('membekukan'));
  const tThumb = L(wordAt('batu', 3));
  const g = ease(clamp01((f - tInj) / (tFreeze - tInj + 20)));
  const cry = ease(clamp01((f - tFreeze) / 26));
  const retreat = ease(clamp01((f - tRet0) / (tRet1 - tRet0)));
  const FLOOR = 1180;
  const bs = 0.78;
  const bx = 380 + 400 * retreat;
  const v = (400 / (tRet1 - tRet0)) * 1.4;
  const walking = f > tRet0 && f < tRet1;
  const sp = gaitSpeed(v * (CS / bs), 0.8);
  const walk = walking ? walkPose(f, sp, 0.8) : null;
  const wy = walking ? walkY(f, sp, 0.8) * (bs / CS) : 0;
  const thumbs = f >= tThumb - 6;
  const pose = thumbs ? {...IDLE, armR: 140, bendR: 30, armL: -8, bendL: 16} : walk ? {...walk} : {...IDLE, armR: 22, bendR: 30, armL: -8, bendL: 14};
  const crackLines = [
    'M 330 840 L 260 900 L 300 980 L 210 1060 L 250 1130',
    'M 330 960 L 400 1010 L 360 1090 L 430 1150',
    'M 300 560 L 340 640 L 280 720 L 330 800 L 300 840',
    'M 250 1180 L 300 1260 L 240 1340 L 300 1400',
    'M 120 900 L 200 940 L 210 1060',
  ];
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{background: '#0d0f16'}}>
      <defs>
        <linearGradient id="c5rock" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b3640" />
          <stop offset="1" stopColor="#1f1c25" />
        </linearGradient>
        <filter id="c5glow" filterUnits="userSpaceOnUse" x={-100} y={300} width={1300} height={1300}>
          <feGaussianBlur stdDeviation="9" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <g transform="translate(540 960) scale(1.3) translate(-560 -1010)">
      <rect x={-400} y={0} width={1900} height={2400} fill="url(#c5rock)" />
      {/* massa batu voxel */}
      {Array.from({length: 11}).map((_, r) =>
        Array.from({length: 17}).map((__, c) => (
          <Cube key={`${r}-${c}`} x={-340 + c * 90 + (r % 2) * 40} y={430 + r * 130} s={72} front={(r * 3 + c) % 4 ? '#4a4452' : '#575060'} top="#ffffff18" side="#00000030" stroke="#0c0b10" />
        )),
      )}
      {/* rongga terowongan */}
      <rect x={-400} y={760} width={1900} height={420} fill="#14161d" stroke={INK} strokeWidth={6} />
      <rect x={-400} y={1160} width={1900} height={22} fill="#59606e" />
      {Array.from({length: 26}).map((_, i) => (
        <rect key={i} x={-380 + i * 70} y={1170} width={24} height={10} fill="#6b5a3e" />
      ))}
      {/* muka batu retak + rembesan air (hilang saat grout membeku) */}
      <polygon points="0,430 360,430 330,760 0,760" fill="#3a3540" opacity={0.6} />
      <g fill="none" stroke="#06060a" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round">
        {crackLines.map((d, i) => <path key={i} d={d} />)}
      </g>
      {(1 - g) > 0.05 &&
        crackLines.map((d, i) => <path key={i} d={d} fill="none" stroke="#6fd8ff" strokeWidth={5} strokeDasharray="14 22" strokeDashoffset={-f * 4} opacity={(1 - g) * 0.9} />)}
      {/* grout bercahaya mengisi retakan */}
      <g filter="url(#c5glow)" fill="none" strokeLinecap="round" strokeLinejoin="round">
        {crackLines.map((d, i) => (
          <path key={i} d={d} stroke={cry > 0.4 ? GROUT : GROUT_D} strokeWidth={10 + 8 * cry} strokeDasharray={900} strokeDashoffset={900 * (1 - g)} opacity={g > 0 ? 1 : 0} />
        ))}
      </g>
      {/* kristal beku */}
      {cry > 0 &&
        crackLines.flatMap((_, i) =>
          [0, 1, 2].map((k) => {
            const px = [300, 250, 320, 280, 190][i] + k * 28 - 20;
            const py = [900, 1060, 700, 1260, 930][i] + k * 46;
            const sc = cry * (1 + 0.4 * Math.sin(f * 0.3 + i + k));
            return <polygon key={`${i}-${k}`} points={`${px},${py - 20 * sc} ${px + 12 * sc},${py} ${px},${py + 20 * sc} ${px - 12 * sc},${py}`} fill="#fffbd0" stroke={GROUT_D} strokeWidth={3} opacity={0.95} />;
          }),
        )}
      {/* pipa injeksi baja */}
      {[860, 970, 1090].map((y, i) => {
        const extend = ease(clamp01((f - (tInj - 20 + i * 6)) / 20));
        const x1 = 660 - 330 * extend;
        const pulse = f >= tInj ? Math.sin((f - tInj) * 0.55 + i) : 0;
        return (
          <g key={y}>
            <rect x={x1} y={y - 12} width={1100 - x1} height={24} rx={8} fill={IRON} stroke={INK} strokeWidth={5} />
            <rect x={x1} y={y - 12} width={1100 - x1} height={8} fill={IRON_L} />
            <rect x={x1 - 18} y={y - 18} width={26} height={36} rx={6} fill={IRON_D} stroke={INK} strokeWidth={5} />
            {f >= tInj && <circle cx={x1 - 24} cy={y} r={14 + 8 * pulse} fill={GROUT} opacity={0.9} filter="url(#c5glow)" />}
          </g>
        );
      })}
      {/* dinding penyekat beton raksasa: 4 kolom blok jatuh bergantian */}
      {cols.map((t, k) => {
        const p = f < t ? 0 : spring({frame: f - t, fps, config: {damping: 9, stiffness: 150, mass: 0.9}});
        if (f < t) return null;
        return (
          <g key={k} transform={`translate(0 ${(1 - p) * -760})`}>
            {Array.from({length: 7}).map((_, r) => (
              <Cube key={r} x={500 + k * 58} y={FLOOR - 58 * (r + 1) - 6} s={58} front={(r + k) % 2 ? '#b6bbc6' : '#a3a9b6'} top="#e1e5ec" side="#7d8391" />
            ))}
          </g>
        );
      })}
      {f >= cols[0] && <rect x={490} y={756} width={250} height={18} fill="#8a909e" stroke={INK} strokeWidth={4} />}
      {/* tim insinyur: mundur lalu berkumpul */}
      <Worker x={bx - 90} y={FLOOR - wy * 0.6 + 8} s={0.8} frame={f} hat="#ffc21a" vest="#ff7a1a" armL={walking ? -30 : -10} armR={walking ? 30 : 10} mouth={0} />
      <Worker x={bx + 110} y={FLOOR + 8} s={0.8} frame={f} hat="#ffffff" vest="#35d07f" armL={-10} armR={thumbs ? 140 : 10} mouth={0} />
      <Actor x={bx} y={FLOOR + 6 - wy} s={bs} contact>
        <Stickman pose={pose} frame={f} mouth={mouth} eye={thumbs ? 'happy' : 'normal'} />
        <Helmet />
        {thumbs && <rect x={70} y={-340} width={15} height={30} rx={7} fill="#e0a066" stroke={INK} strokeWidth={3} />}
      </Actor>
      {f < L(wordAt('meter', 2) + 1.2) && <Tag text="RATUSAN METER" at={L(wordAt('ratusan'))} x={560} y={690} w={500} color="#2a5fc8" />}
      </g>
      <Vignette />
    </svg>
  );
};
