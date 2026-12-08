import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {IDLE} from '../poses';
import {clamp01, ease, track} from '../utils';
import {Camera, Cube, GOLD, INK, Jet, Tag, Vignette, Worker} from '../world';
import {absSec, localFrame, talkAmount, wordAt} from '../data/clips';

/** ANS08-C2 - Wide shot konstruksi kolam dangkal 1,5 m; Bodi memegang blueprint & depth gauge dengan wajah khawatir */
export const C2: React.FC = () => {
  const f = useCurrentFrame();
  const L = (s: number) => localFrame(1, s);
  const mouth = talkAmount(absSec(1, f));
  const tJuta = L(wordAt('jutaan'));
  const tShallow = L(wordAt('hanya'));
  const camX = track(f, [[0, 520], [229, 980]]);
  const zoom = track(f, [[0, 1.0], [229, 1.08]]);
  const DECK = 860;
  const BASIN = {x0: 700, x1: 1560, y: 1260}; // kedalaman 1,5 m = 400 px
  const worried = f >= tShallow - 6;
  const pose = {...IDLE, armR: 30, bendR: 92, armL: -8, bendL: 14, tilt: worried ? -3 : 0};
  const sweat = worried ? ((f * 0.04) % 1) : -1;
  const pour = ease(clamp01((f - 20) / 20));
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{background: '#bfe3ff'}}>
      <defs>
        <linearGradient id="c2sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fcfff" />
          <stop offset="1" stopColor="#eaf6ff" />
        </linearGradient>
      </defs>
      <Camera cx={camX} cy={1000} zoom={zoom}>
        <rect x={-600} y={-300} width={3000} height={DECK + 300} fill="url(#c2sky)" />
        {/* rangka stadion baja */}
        <g stroke="#5a6478" strokeWidth={14} fill="none">
          <polyline points="-200,200 400,420 1000,200 1600,420 2200,200" />
          <polyline points="-200,380 400,600 1000,380 1600,600 2200,380" />
          {[-200, 400, 1000, 1600, 2200].map((x) => <line key={x} x1={x} y1={200} x2={x} y2={DECK} />)}
        </g>
        {/* derek */}
        <g>
          <rect x={1880} y={360} width={26} height={DECK - 360} fill="#ffb000" stroke={INK} strokeWidth={5} />
          <line x1={1893} y1={380} x2={1300} y2={380} stroke="#ffb000" strokeWidth={22} />
          <line x1={1380} y1={380} x2={1380} y2={600} stroke={INK} strokeWidth={5} />
          <Cube x={1340} y={600} s={80} front="#9aa3b5" top="#c9ced8" side="#6b7385" />
        </g>
        {/* dek beton + cekungan kolam dangkal */}
        <rect x={-600} y={DECK} width={BASIN.x0 + 600} height={420} fill="#b9bcc4" stroke={INK} strokeWidth={6} />
        <rect x={BASIN.x1} y={DECK} width={1200} height={420} fill="#b9bcc4" stroke={INK} strokeWidth={6} />
        <rect x={BASIN.x0} y={DECK} width={BASIN.x1 - BASIN.x0} height={BASIN.y - DECK} fill="#2b2e38" />
        <rect x={BASIN.x0} y={BASIN.y} width={BASIN.x1 - BASIN.x0} height={60} fill="#8a8f9c" stroke={INK} strokeWidth={6} />
        {Array.from({length: 22}).map((_, i) => <line key={`v${i}`} x1={BASIN.x0 + 20 + i * 40} y1={DECK + 20} x2={BASIN.x0 + 20 + i * 40} y2={BASIN.y} stroke="#c06a3a" strokeWidth={3} opacity={0.8} />)}
        {Array.from({length: 10}).map((_, i) => <line key={`h${i}`} x1={BASIN.x0} y1={DECK + 40 + i * 40} x2={BASIN.x1} y2={DECK + 40 + i * 40} stroke="#c06a3a" strokeWidth={3} opacity={0.8} />)}
        {/* pekerja & truk beton */}
        <Worker x={1640} y={DECK + 4} s={0.9} frame={f} hat="#ffc21a" vest="#ff7a1a" armL={-120} armR={50} mouth={0} />
        <Cube x={1760} y={DECK - 120} s={120} front="#e8c34a" top="#fff0a0" side="#a88a1a" />
        <polygon points={`1780,${DECK - 40} 1660,${DECK - 20 + pour * 30} 1680,${DECK - 4 + pour * 30} 1780,${DECK - 20}`} fill="#9aa0ae" stroke={INK} strokeWidth={4} />
        {pour > 0 && <Jet x={1620} y={DECK + 30} ang={95} spread={8} dist={320} f={f} n={22} size={14} gravity={40} color="#aab0c0" />}
        {/* depth gauge 1,5 m */}
        <g>
          <rect x={760} y={DECK - 70} width={26} height={BASIN.y - DECK + 70} fill="#ffd23f" stroke={INK} strokeWidth={5} />
          {Array.from({length: 7}).map((_, i) => <line key={i} x1={760} y1={DECK + i * 66} x2={i % 2 ? 774 : 786} y2={DECK + i * 66} stroke={INK} strokeWidth={4} />)}
        </g>
        <Tag text="1,5 M" at={tShallow} x={870} y={DECK + 200} w={250} color="#ff7a1a" />
        {/* Bodi khawatir memegang blueprint */}
        <Actor x={520} y={DECK - 6} s={1.0} contact>
          <Stickman pose={pose} frame={f} mouth={worried ? 0 : Math.max(mouth, 0.1)} eye={worried ? 'wide' : 'normal'} />
          <g transform="translate(110 -196) rotate(-14)">
            <rect x={-48} y={-34} width={96} height={68} fill="#2a6fe0" stroke={INK} strokeWidth={5} />
            {[-18, 0, 18].map((y) => <line key={y} x1={-36} y1={y} x2={36} y2={y} stroke="#bfe3ff" strokeWidth={3} />)}
            <rect x={-54} y={-38} width={14} height={76} rx={7} fill="#e8e4da" stroke={INK} strokeWidth={4} />
          </g>
        </Actor>
        {sweat >= 0 && <path d="M 0 -14 Q 10 0 0 10 Q -10 0 0 -14 Z" transform={`translate(${590} ${DECK - 330 + sweat * 80})`} fill="#7fe3ff" stroke={INK} strokeWidth={3} opacity={1 - sweat} />}
        {/* tetes air hemat: jutaan liter */}
        {f >= tJuta &&
          Array.from({length: 9}).map((_, i) => {
            const u = (((f - tJuta) * 0.018 + i / 9) % 1);
            return (
              <g key={i} transform={`translate(${760 + i * 90} ${300 + u * 420}) scale(${0.8 + (i % 3) * 0.25})`} opacity={1 - u * 0.7}>
                <path d="M 0 -34 Q 26 0 0 24 Q -26 0 0 -34 Z" fill="#4fc3e8" stroke={INK} strokeWidth={4} />
                <ellipse cx={-7} cy={-6} rx={5} ry={9} fill="#fff" opacity={0.7} />
              </g>
            );
          })}
        <Tag text="JUTAAN LITER" at={tJuta} x={1100} y={420} w={470} color="#1c7fe0" />
      </Camera>
      <Vignette />
    </svg>
  );
};
