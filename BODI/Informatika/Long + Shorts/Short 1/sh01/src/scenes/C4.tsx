import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {IDLE} from '../poses';
import {clamp01, ease, track} from '../utils';
import {Cube, INK, IRON, IRON_D, IRON_L, Jet, Vignette} from '../world';
import {absSec, localFrame, talkAmount, wordAt} from '../data/clips';

/** SH01-C4 - Komikal: Bodi menahan semburan air dengan tutup panci kecil, lalu terpental */
export const C4: React.FC = () => {
  const f = useCurrentFrame();
  const L = (s: number) => localFrame(3, s);
  const mouth = talkAmount(absSec(3, f));
  const tStart = L(wordAt('Mencoba'));
  const tBlast = L(wordAt('hanya'));
  const blown = f >= tBlast;
  const u = clamp01((f - tBlast) / 46);
  const jetP = ease(clamp01((f - tStart + 12) / 40));
  const bx0 = track(f, [[0, 120], [tStart, 150], [tBlast - 6, 560], [tBlast, 560]]);
  const bx = blown ? 560 - 760 * u : bx0;
  const by = 1380 - (blown ? 760 * Math.sin(Math.PI * Math.min(1, u * 1.05)) : 0);
  const rot = blown ? -330 * ease(u) : 0;
  const push = !blown && f > tStart ? Math.sin(f * 0.9) * 2.5 : 0;
  const shake = (jetP > 0.5 && !blown ? 5 : 0) * Math.sin(f * 3.1) + (blown && u < 0.3 ? 12 * Math.sin(f * 4) : 0);
  const pose = blown
    ? {...IDLE, armL: 150, bendL: 20, armR: 150, bendR: 20, legL: 30, legR: -30}
    : {...IDLE, armL: 84, bendL: 0, armR: 84, bendR: 0, legL: 8, legR: -14, lean: 8 + 4 * Math.sin(f * 0.9)};
  const s = 1.1;
  const lidX = blown ? bx + 150 * Math.cos((rot * Math.PI) / 180) - 40 * u * 600 * 0 : bx + 150;
  const lidFly = blown ? {x: 560 + 150 - 980 * ease(u) * 0.9, y: 1200 - 640 * Math.sin(Math.PI * Math.min(1, u * 0.9)) + 380 * u * u, r: 1100 * ease(u)} : null;
  const jetLen = 120 + 640 * jetP;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{background: '#14161e'}}>
      <defs>
        <linearGradient id="c4wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b3846" />
          <stop offset="1" stopColor="#23212b" />
        </linearGradient>
        <linearGradient id="c4jet" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#e8ffff" stopOpacity="0.2" />
          <stop offset="1" stopColor="#7fe3ff" stopOpacity="0.95" />
        </linearGradient>
      </defs>
      <g transform={`translate(${shake} ${shake * 0.4})`}>
        <rect width={1080} height={1380} fill="url(#c4wall)" />
        {Array.from({length: 6}).map((_, r) =>
          Array.from({length: 13}).map((__, c) => (
            <Cube key={`${r}-${c}`} x={-20 + c * 90 + (r % 2) * 45} y={330 + r * 170} s={76} front={(r + c) % 3 ? '#4a4655' : '#403c4b'} top="#ffffff1c" side="#00000030" stroke="#0e0d12" />
          )),
        )}
        {/* lantai basah */}
        <rect x={0} y={1380} width={1080} height={540} fill="#4c3a2b" />
        <ellipse cx={540} cy={1480} rx={520} ry={70} fill="#3a7fa0" opacity={0.55} />
        {/* dinding kanan + nosel semburan */}
        <polygon points="860,0 1080,0 1080,1380 860,1380" fill="#2c2a35" stroke={INK} strokeWidth={6} />
        <rect x={820} y={930} width={90} height={200} rx={14} fill={IRON} stroke={INK} strokeWidth={6} />
        <rect x={790} y={950} width={50} height={160} rx={10} fill={IRON_L} stroke={INK} strokeWidth={6} />
        <rect x={776} y={940} width={22} height={180} rx={8} fill={IRON_D} stroke={INK} strokeWidth={5} />
        {/* semburan */}
        <polygon points={`776,960 ${776 - jetLen},${900 - jetP * 34} ${776 - jetLen},${1180 + jetP * 34} 776,1100`} fill="url(#c4jet)" />
        <Jet x={776} y={1030} ang={180} spread={10} dist={jetLen + 120} f={f * 1.8} n={42} size={30} gravity={40} />
        {!blown && jetP > 0.4 && <Jet x={bx + 190} y={1170} ang={200} spread={70} dist={240} f={f * 1.4} n={22} size={22} gravity={120} />}
        {/* Bodi */}
        <g transform={`translate(${bx + push} ${by - 220 * s}) rotate(${rot})`}>
          <Actor x={0} y={220 * s} s={s} contact={!blown}>
            <Stickman pose={pose} frame={f} mouth={blown ? 0.9 : Math.max(0.15, mouth)} eye={blown ? 'wide' : 'angry'} />
          </Actor>
        </g>
        {/* tutup panci */}
        {!blown && f > tStart - 10 && (
          <g transform={`translate(${lidX + push} ${1200})`}>
            <circle r={64} fill={IRON_L} stroke={INK} strokeWidth={6} />
            <circle r={44} fill="none" stroke={IRON_D} strokeWidth={5} />
            <rect x={-14} y={-12} width={28} height={24} rx={6} fill={INK} />
          </g>
        )}
        {lidFly && (
          <g transform={`translate(${lidFly.x} ${lidFly.y}) rotate(${lidFly.r})`}>
            <circle r={64} fill={IRON_L} stroke={INK} strokeWidth={6} />
            <circle r={44} fill="none" stroke={IRON_D} strokeWidth={5} />
            <rect x={-14} y={-12} width={28} height={24} rx={6} fill={INK} />
          </g>
        )}
        {blown && u < 0.6 && <Jet x={600 - 300 * u} y={1260} ang={270} spread={70} dist={300} f={f * 1.6} n={30} size={34} gravity={200} />}
        <Vignette />
      </g>
    </svg>
  );
};
