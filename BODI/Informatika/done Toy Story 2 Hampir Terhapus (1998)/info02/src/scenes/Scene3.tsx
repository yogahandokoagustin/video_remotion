import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {surprisePose, talkPose} from '../poses';
import {Defs, Tag, Vignette, hash, mouthAt, W, H, FPS} from '../common';
import {C3_EJECT, C3_PLUG} from '../timing';
import {speaking} from '../captions';
import {lerp, prog} from '../utils';

const T0 = 19.64;
const GY = 1380; // lantai

/** INFO02-C3 — Bencana & backup gagal: Whip pan ke ruang server & tape drive */
export const Scene3: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const pan = 1 - prog(f, 0, 12); // whip pan: geser + blur
  const plugF = C3_PLUG * FPS;
  const ejF = C3_EJECT * FPS;
  const power = f < plugF ? 1 : Math.max(0, 1 - (f - plugF) / 14);
  const eject = prog(f, ejF - 20, ejF + 12);
  const dim = 1 - 0.5 * (1 - power);
  const z = lerp(f, 12, 292, 1.0, 1.07);
  const led = (i: number) => (power > 0.3 ? (hash(i * 3.1) > 0.12 ? '#ff2a1a' : '#ff2a1a') : '#3a1410');
  const talk = speaking(T0 + t);
  const plugPull = prog(f, plugF - 6, plugF + 8);

  const rack = (x: number, k: number) => (
    <g key={k}>
      <rect x={x} y={420} width={290} height={900} rx={8} fill="#2b303a" stroke="#0e1015" strokeWidth={6} />
      {Array.from({length: 9}, (_, i) => (
        <g key={i}>
          <rect x={x + 16} y={440 + i * 96} width={258} height={84} fill="#3a4150" stroke="#0e1015" strokeWidth={3} />
          <rect x={x + 30} y={470 + i * 96} width={150} height={22} fill="#14171d" />
          <circle cx={x + 230} cy={482 + i * 96} r={11} fill={led(k * 9 + i)} />
          {power > 0.3 && <circle cx={x + 230} cy={482 + i * 96} r={26} fill="url(#glowAmber)" opacity={0.45} style={{mixBlendMode: 'screen'}} />}
        </g>
      ))}
    </g>
  );

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <defs><filter id="mb"><feGaussianBlur stdDeviation={`${pan * 40} 0`} /></filter></defs>
      <rect width={W} height={H} fill="#07090e" />
      <g transform={`translate(${pan * 1300} 0)`} filter={pan > 0.02 ? 'url(#mb)' : undefined}>
        <g transform={`translate(540 800) scale(${z}) translate(-540 -800)`}>
          <rect y={GY - 20} width={W} height={H - GY + 20} fill="#10121a" />
          {[60, 395, 730].map((x, k) => rack(x, k))}
          {/* tumpukan kartrid pita 4GB di lantai kiri-tengah */}
          {Array.from({length: 4}, (_, i) => (
            <g key={i} transform={`translate(${430 + (i % 2) * 6} ${GY - 54 - i * 52})`}>
              <rect width={170} height={48} rx={5} fill="#23262e" stroke="#000" strokeWidth={3} />
              <rect x={12} y={10} width={100} height={26} fill="#d9d3bd" /><text x={20} y={30} fontFamily="Arial" fontWeight={900} fontSize={20} fill="#222">4GB DAT</text>
              <circle cx={140} cy={24} r={12} fill="#555" />
            </g>
          ))}
          {/* tape drive utama dengan kartrid yang diejeksi */}
          <rect x={430} y={600} width={230} height={70} fill="#0b0d12" />
          <g transform={`translate(${400 + eject * 240} 592)`}>
            <rect width={190} height={86} rx={6} fill="#d9d3bd" stroke="#000" strokeWidth={4} />
            <circle cx={58} cy={43} r={26} fill="#222" /><circle cx={58} cy={43} r={10} fill="#d9d3bd" />
            <circle cx={132} cy={43} r={26} fill="#222" /><circle cx={132} cy={43} r={10} fill="#d9d3bd" />
            {eject > 0.6 && <text x={95} y={-12} textAnchor="middle" fontFamily="Impact, sans-serif" fontSize={34} fill="#ff3b2f" stroke="#000" strokeWidth={5} paintOrder="stroke">KOSONG</text>}
          </g>
          {/* teknisi mencabut kabel listrik */}
          <Actor x={880} y={GY + 40} s={0.95} contact>
            <Stickman role="engineer" pose={{...talkPose(f), armR: 95 - 60 * plugPull, bendR: 20, armL: -8, bendL: 10}} frame={f} />
            <g transform={`translate(${52 + 40 * plugPull} ${-190 + 20 * plugPull})`}>
              <rect x={-12} y={-10} width={32} height={26} rx={4} fill="#111" stroke="#555" strokeWidth={3} />
              <path d={`M-12 3 Q ${-80 - 60 * plugPull} ${60} ${-210} ${180}`} fill="none" stroke="#111" strokeWidth={7} strokeLinecap="round" />
              {plugPull > 0.2 && plugPull < 0.9 && <circle cx={0} cy={3} r={22} fill="url(#glowAmber)" />}
            </g>
          </Actor>
          {/* Bodi panik di kiri */}
          <Actor x={150} y={GY + 40} s={0.95} contact>
            <Stickman pose={f > plugF ? surprisePose(f) : talkPose(f)} frame={f} mouth={mouthAt(talk, f)} eye={f > plugF ? 'wide' : 'normal'} />
          </Actor>
        </g>
      </g>
      <rect width={W} height={H} fill="#000" opacity={1 - dim} />
      {power < 0.5 && f > plugF + 10 && <rect width={W} height={H} fill="#ff1e1e" opacity={0.1 + 0.1 * Math.sin(f * 0.7)} />}
      <Vignette warm={0} />
      <Tag x={W / 2} y={230} text="BACKUP GAGAL: 1 BULAN" size={64} fill="#ff6b5e" op={prog(t, 7.0, 7.4)} />
    </svg>
  );
};
