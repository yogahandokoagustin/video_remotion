import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {IDLE} from '../poses';
import {clamp01, ease, track} from '../utils';
import {Cube, Floor, INK, Vignette, Worker, RED} from '../world';
import {Swimmer} from '../pool';
import {absSec, localFrame, talkAmount, wordAt} from '../data/clips';

/** ANS08-C3 - Medium shot tepi kolam: panitia tertawa, Bodi tenang dengan sketsa galian 3 meter */
export const C3: React.FC = () => {
  const f = useCurrentFrame();
  const L = (s: number) => localFrame(2, s);
  const mouth = talkAmount(absSec(2, f));
  const tDig = L(wordAt('digali'));
  const tPenuh = L(wordAt('penuh'));
  const tLaugh = L(wordAt('panitia', 2));
  const laugh = f >= tLaugh;
  const bob = laugh ? Math.sin(f * 1.3) * 8 : 0;
  const blink = f >= tPenuh + 6 && f < tPenuh + 12;
  const arrow = ease(clamp01((f - tDig) / 24));
  const zoom = 1 + 0.07 * clamp01(f / 250);
  const gesture = f >= tLaugh - 10 && f < L(wordAt('permukaan') + 1.2) ? -70 + Math.sin(f * 0.5) * 14 : -10;
  const pose = {...IDLE, armR: 18, bendR: 24, armL: -8, bendL: 14};
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{background: '#cfeeff'}}>
      <defs>
        <linearGradient id="c3sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fd0ff" />
          <stop offset="1" stopColor="#e3f5ff" />
        </linearGradient>
        <linearGradient id="c3wat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5fd0ff" />
          <stop offset="1" stopColor="#1d8fc2" />
        </linearGradient>
      </defs>
      <g transform={`translate(540 1000) scale(${zoom}) translate(-540 -1000)`}>
        <rect width={1080} height={1000} fill="url(#c3sky)" />
        {/* tribun */}
        {Array.from({length: 5}).map((_, r) =>
          Array.from({length: 14}).map((__, c) => (
            <Cube key={`${r}-${c}`} x={-40 + c * 82 + r * 14} y={420 + r * 60} s={40} front={(r + c) % 4 ? '#ff7a5a' : (r + c) % 3 ? '#ffd23f' : '#4aa3ff'} top="#ffffff44" side="#00000033" stroke="#1a1a28" />
          )),
        )}
        {/* kolam di belakang: perenang di permukaan */}
        <rect x={0} y={780} width={1080} height={250} fill="url(#c3wat)" />
        {Array.from({length: 18}).map((_, i) => <circle key={i} cx={30 + i * 60} cy={790} r={13} fill={i % 2 ? '#fff' : '#e63946'} stroke={INK} strokeWidth={3} />)}
        <Swimmer x={((f * 4.5) % 1400) - 150} y={850} s={0.55} f={f} speed={14} />
        <Swimmer x={((f * 3.6 + 500) % 1400) - 150} y={940} s={0.55} f={f} speed={12} />
        <rect x={0} y={1020} width={1080} height={24} fill="#e9e4da" stroke={INK} strokeWidth={5} />
        <Floor y={1044} top="#d8d2c6" bottom="#8f897c" line="rgba(0,0,0,0.12)" />
        {/* Bodi tenang dengan sketsa galian 3 m */}
        <Actor x={260} y={1380} s={1.15} contact>
          <Stickman pose={pose} frame={f} mouth={Math.max(mouth, 0.08)} eye={blink ? 'happy' : 'normal'} />
        </Actor>
        <g transform="translate(470 1130)">
          <rect x={-120} y={-170} width={240} height={290} rx={8} fill="#ffffff" stroke={INK} strokeWidth={7} />
          <rect x={-120} y={-170} width={240} height={36} fill="#2a6fe0" />
          <text textAnchor="middle" y={-142} fontFamily="'Arial Black', Impact, sans-serif" fontSize={26} fill="#fff">GALI 3 M</text>
          <rect x={-90} y={-110} width={180} height={50} fill="#bfe3ff" stroke={INK} strokeWidth={4} />
          <rect x={-90} y={-60} width={180} height={150} fill="#c9b79a" stroke={INK} strokeWidth={4} />
          <rect x={-56} y={-60} width={112} height={150 * arrow} fill="#4fc3e8" opacity={0.8} />
          <line x1={74} y1={-60} x2={74} y2={-60 + 150 * arrow} stroke={RED} strokeWidth={8} strokeLinecap="round" />
          {arrow > 0.9 && <polygon points="74,92 56,66 92,66" fill={RED} stroke={INK} strokeWidth={3} />}
          <text x={-84} y={20} fontFamily="'Arial Black', Impact, sans-serif" fontSize={34} fill={INK} opacity={arrow}>3 M</text>
        </g>
        {/* panitia tertawa & menunjuk permukaan air */}
        <Worker x={830} y={1380 + bob} s={1.3} frame={f} hat="#ffffff" vest="#24365a" armL={gesture} armR={laugh ? 130 + Math.sin(f * 1.3) * 8 : 10} mouth={laugh ? 0.5 + 0.5 * Math.abs(Math.sin(f * 1.3)) : mouth} lean={laugh ? Math.sin(f * 1.3) * 3 : 0} />
        <Vignette />
      </g>
    </svg>
  );
};
