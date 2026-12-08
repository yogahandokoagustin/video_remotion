import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {IDLE} from '../poses';
import {clamp01, ease, track} from '../utils';
import {Camera, Cube, INK, Jet, RED, Tag, Vignette} from '../world';
import {absSec, localFrame, talkAmount, wordAt} from '../data/clips';

/** SH01-C2 - Cross-section Selat Tsugaru: laut di atas, strata batuan, patahan merah, terowongan Seikan */
export const C2: React.FC = () => {
  const f = useCurrentFrame();
  const L = (s: number) => localFrame(1, s);
  const mouth = talkAmount(absSec(1, f));
  const tFault = L(wordAt('patahan'));
  const tFlow = L(wordAt('membuat'));
  const flow = clamp01((f - tFlow) / 20);
  const blink = f >= tFault ? 0.55 + 0.45 * Math.sin((f - tFault) * 0.6) : 0;
  const zoom = track(f, [[0, 1.0], [L(14.2), 1.0], [L(15.5), 1.16], [364, 1.2]]);
  const camX = track(f, [[0, 540], [L(14.2), 540], [L(15.5), 580], [364, 600]]);
  const camY = track(f, [[0, 900], [L(14.2), 900], [L(15.5), 1030], [364, 1060]]);
  const shipX = ((f * 1.6) % 1500) - 200;
  const wave = (x: number, a: number) => Math.sin(x * 0.02 + f * 0.12) * a;
  const waterTop = `M -300 ${540} ${Array.from({length: 40}).map((_, i) => `L ${-300 + i * 50} ${540 + wave(-300 + i * 50, 14)}`).join(' ')} L 1400 700 L -300 700 Z`;
  const strata = [
    {y: 640, c: '#c7a46a', d: '#a88650'},
    {y: 760, c: '#8a6b4c', d: '#6e5439'},
    {y: 900, c: '#6c6f7a', d: '#555862'},
    {y: 1080, c: '#4e4a55', d: '#3b3843'},
    {y: 1280, c: '#3a3540', d: '#2b2731'},
  ];
  const bodiPose = {...IDLE, armR: f >= tFault - 14 ? 82 : 20, bendR: 0, armL: -8, bendL: 16};
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{background: '#7ec8f0'}}>
      <defs>
        <linearGradient id="c2sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#35a6e0" />
          <stop offset="1" stopColor="#0d4f86" />
        </linearGradient>
        <linearGradient id="c2sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fd4ff" />
          <stop offset="1" stopColor="#d9f2ff" />
        </linearGradient>
      </defs>
      <Camera cx={camX} cy={camY} zoom={zoom}>
        <rect x={-400} y={-300} width={1900} height={860} fill="url(#c2sky)" />
        <path d={waterTop} fill="url(#c2sea)" />
        {/* kapal kargo blok */}
        <g transform={`translate(${shipX} ${500 + wave(shipX, 14)})`}>
          <polygon points="0,0 220,0 190,50 30,50" fill="#9a2f2f" stroke={INK} strokeWidth={5} />
          {[0, 1, 2].map((i) => (
            <Cube key={i} x={20 + i * 52} y={-46} s={46} front={['#ff7a1a', '#ffd23f', '#35d07f'][i]} top="#fff3" side="#0003" />
          ))}
          <rect x={170} y={-60} width={34} height={60} fill="#e8e8ee" stroke={INK} strokeWidth={4} />
        </g>
        {/* strata batuan bergerigi */}
        {strata.map((s, i) => (
          <polygon key={i} points={`-400,${s.y} ${Array.from({length: 20}).map((_, k) => `${-400 + k * 100},${s.y + ((k * 37 + i * 53) % 34) - 17}`).join(' ')} 1500,${s.y} 1500,1800 -400,1800`} fill={s.c} stroke={INK} strokeWidth={4} />
        ))}
        {strata.map((s, i) => Array.from({length: 7}).map((_, k) => <Cube key={`${i}-${k}`} x={-300 + k * 220 + (i % 2) * 90} y={s.y + 40 + (k % 3) * 22} s={22} front={s.d} top="#ffffff22" side="#00000033" />))}
        {/* patahan sesar merah */}
        <g opacity={0.35 + blink * 0.65}>
          <polyline points="250,700 380,900 470,1010 560,1130 640,1290 760,1480" fill="none" stroke={RED} strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" opacity={0.35} />
          <polyline points="250,700 380,900 470,1010 560,1130 640,1290 760,1480" fill="none" stroke="#ff6a5a" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
        </g>
        {/* terowongan melintang */}
        <rect x={-400} y={930} width={1900} height={230} fill="#12141b" stroke={INK} strokeWidth={6} />
        <rect x={-400} y={930} width={1900} height={22} fill="#3a3f4a" />
        {Array.from({length: 28}).map((_, i) => (
          <rect key={i} x={-380 + i * 70} y={1128} width={26} height={12} fill="#6b5a3e" />
        ))}
        <line x1={-400} y1={1126} x2={1500} y2={1126} stroke="#9aa0ae" strokeWidth={7} />
        {/* ekskavator voxel */}
        <g transform="translate(-30 0)">
          <Cube x={110} y={1020} s={86} front="#ffb000" top="#ffd96a" side="#c78500" />
          <Cube x={196} y={1056} s={50} front="#ffb000" top="#ffd96a" side="#c78500" />
          <rect x={92} y={1106} width={190} height={34} rx={12} fill="#2b2f3a" stroke={INK} strokeWidth={5} />
          <polyline points="250,1050 330,1000 400,1040" fill="none" stroke="#8a8f9c" strokeWidth={14} strokeLinecap="round" />
        </g>
        {/* air laut menyembur dari patahan ke terowongan */}
        {flow > 0 && (
          <g opacity={flow}>
            <polygon points={`560,1060 620,1060 ${620 - 280 * flow},1150 ${560 - 420 * flow},1150`} fill="#3fd0e0" opacity={0.85} />
            <Jet x={585} y={1060} ang={140} spread={28} dist={380} f={f * 1.3} n={26} size={22} gravity={90} color="#c6fbff" />
            <rect x={-400} y={1100 - 60 * flow} width={1900} height={60 * flow + 60} fill="#2fb7d0" opacity={0.55} />
          </g>
        )}
        <Actor x={430} y={1126} s={0.52} contact>
          <Stickman pose={bodiPose} frame={f} mouth={mouth} eye={f >= tFault ? 'wide' : 'normal'} />
        </Actor>
        <Tag text="1976" at={L(wordAt('1976'))} x={330} y={770} w={220} color="#ff7a1a" />
        <Tag text="TEROWONGAN SEIKAN" at={L(wordAt('Seikan'))} x={620} y={880} w={560} color="#2a5fc8" />
        <Tag text="SELAT TSUGARU" at={L(wordAt('Selat'))} x={470} y={590} w={460} color="#1c7f9e" />
        <Tag text="70 TON" at={L(wordAt('70'))} x={820} y={1230} w={260} color={RED} />
      </Camera>
      <Vignette />
    </svg>
  );
};
