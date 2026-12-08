import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {IDLE} from '../poses';
import {clamp01, ease, track} from '../utils';
import {Camera, Cube, INK, Jet, Tag, Vignette} from '../world';
import {DepthRuler, Swimmer, Wake} from '../pool';
import {absSec, localFrame, talkAmount, wordAt} from '../data/clips';

/** ANS08-C1 - Hook: split depth 1,5 m vs 3,0 m; Bodi menunjuk angka '3 METER' */
export const C1: React.FC = () => {
  const f = useCurrentFrame();
  const L = (s: number) => localFrame(0, s);
  const mouth = talkAmount(absSec(0, f));
  const t3 = L(wordAt('3', 1));
  const tShallow = L(wordAt('dangkal', 1));
  const zoom = 0.74 + 0.3 * ease(clamp01(f / 36)) + 0.02 * clamp01(f / 245);
  const PPM = 266; // piksel per meter
  const DECK = 640;
  const swimL = ((f * 3.0) % 900) - 150;
  const swimR = ((f * 8.5) % 900) + 540 - 150;
  const point = {...IDLE, armR: f >= t3 - 8 ? 66 + 6 * Math.sin(f * 0.6) : 24, bendR: 0, armL: -8, bendL: 14};
  const splash = f < 40;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{background: '#9fd9ff'}}>
      <defs>
        <linearGradient id="c1sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7cc8ff" />
          <stop offset="1" stopColor="#d9f2ff" />
        </linearGradient>
        <linearGradient id="c1wl" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6fd4ff" />
          <stop offset="1" stopColor="#1d8fc2" />
        </linearGradient>
        <linearGradient id="c1wr" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#52bff2" />
          <stop offset="1" stopColor="#073d7a" />
        </linearGradient>
        <clipPath id="c1lane0"><rect x={-300} y={DECK} width={840} height={PPM * 1.5} /></clipPath>
        <clipPath id="c1lane1"><rect x={540} y={DECK} width={840} height={PPM * 3} /></clipPath>
      </defs>
      <Camera cx={540} cy={1000} zoom={zoom}>
        <rect x={-600} y={-300} width={2280} height={DECK + 300} fill="url(#c1sky)" />
        {/* tribun voxel */}
        {Array.from({length: 9}).map((_, r) =>
          Array.from({length: 22}).map((__, c) => (
            <Cube key={`${r}-${c}`} x={-500 + c * 70 + r * 16} y={DECK - 60 - r * 44} s={34} front={(r + c) % 4 ? '#ff7a5a' : (r + c) % 3 ? '#ffd23f' : '#4aa3ff'} top="#ffffff44" side="#00000033" stroke="#1a1a28" />
          )),
        )}
        {/* dek */}
        <rect x={-600} y={DECK - 12} width={2280} height={26} fill="#e9e4da" stroke={INK} strokeWidth={5} />
        {/* dua kolam: 1,5 m (kiri) vs 3,0 m (kanan) */}
        <rect x={-300} y={DECK} width={840} height={PPM * 1.5} fill="url(#c1wl)" />
        <rect x={540} y={DECK} width={840} height={PPM * 3} fill="url(#c1wr)" />
        {[0.5, 1.0, 1.5].map((m) => <line key={m} x1={-300} y1={DECK + m * PPM} x2={540} y2={DECK + m * PPM} stroke="rgba(255,255,255,0.18)" strokeWidth={3} />)}
        {[0.5, 1, 1.5, 2, 2.5, 3].map((m) => <line key={m} x1={540} y1={DECK + m * PPM} x2={1380} y2={DECK + m * PPM} stroke="rgba(255,255,255,0.14)" strokeWidth={3} />)}
        <g clipPath="url(#c1lane0)">
          <Wake x={swimL} y={DECK + 110} f={f} len={170} />
          <Swimmer x={swimL} y={DECK + 110} s={1.15} f={f} speed={6} />
        </g>
        <g clipPath="url(#c1lane1)">
          <Wake x={swimR} y={DECK + 130} f={f * 1.6} len={380} />
          <Swimmer x={swimR} y={DECK + 130} s={1.15} f={f} speed={16} />
        </g>
        {/* dinding beton & dasar */}
        <rect x={-300} y={DECK + PPM * 1.5} width={840} height={60} fill="#8a8f9c" stroke={INK} strokeWidth={6} />
        <rect x={540} y={DECK + PPM * 3} width={840} height={60} fill="#8a8f9c" stroke={INK} strokeWidth={6} />
        <rect x={530} y={DECK} width={20} height={PPM * 3} fill="#c9ced8" stroke={INK} strokeWidth={5} />
        <rect x={-340} y={DECK} width={44} height={PPM * 1.5 + 60} fill="#c9ced8" stroke={INK} strokeWidth={5} />
        <rect x={1380} y={DECK} width={44} height={PPM * 3 + 60} fill="#c9ced8" stroke={INK} strokeWidth={5} />
        <rect x={-300} y={DECK + PPM * 1.5 + 60} width={840} height={PPM * 1.5} fill="#5b5f6c" />
        <DepthRuler x={560} y0={DECK} ppm={PPM} to={3} />
        {/* marka kedalaman */}
        <Tag text="1,5 M" at={tShallow} x={260} y={DECK + PPM * 1.5 - 70} w={240} color="#ff7a1a" />
        <Tag text="3 METER" at={t3} x={850} y={DECK + PPM * 3 - 90} w={340} color="#e63946" />
        {f >= t3 && (
          <polygon points={`850,${DECK + PPM * 3 - 36} 820,${DECK + PPM * 3 - 6} 880,${DECK + PPM * 3 - 6}`} fill="#fff" stroke={INK} strokeWidth={4} transform={`translate(0 ${Math.sin(f * 0.4) * 6})`} />
        )}
        {splash && <Jet x={790} y={DECK} ang={-90} spread={34} dist={380} f={f * 1.4} n={34} size={34} gravity={260} />}
        {/* Bodi menunjuk marka 3 METER */}
        <Actor x={250} y={DECK - 8} s={0.95} contact>
          <Stickman pose={point} frame={f} mouth={Math.max(mouth, 0.1)} eye={f >= t3 - 8 ? 'happy' : 'normal'} />
        </Actor>
      </Camera>
      <Vignette />
    </svg>
  );
};
