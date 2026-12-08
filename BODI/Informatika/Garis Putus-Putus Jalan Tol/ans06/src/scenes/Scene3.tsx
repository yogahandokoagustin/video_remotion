import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman, handOf} from '../Stickman';
import {talkPose, writePose} from '../poses';
import {Defs, Tag, Vignette, mouthAt, W, H, FPS} from '../common';
import {T} from '../timing';
import {speaking} from '../captions';
import {lerp, prog} from '../utils';

const T0 = 13.41;

/** ANS06-C3 — Ejekan: proyek cat jalan; mandor tertawa keras, Bodi tetap mengukur 3 m dan mengetuk clipboard dengan kedip datar */
export const Scene3: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const g = T0 + t;
  const pan = 1 - prog(f, 0, 10);
  const tape = prog(g, T.c3.tape, T.c3.tape + 1.4);
  const chalk = prog(g, T.c3.chalk, T.c3.chalk + 1.4);
  const laughing = g >= T.c3.laugh;
  const lt = laughing ? Math.sin(f * 0.9) : 0;
  const blink = g >= T.c3.blink && g < T.c3.blink + 0.3;
  const bPose = g >= T.c3.blink ? {...writePose(f), armR: 62 + 12 * Math.sin(f * 1.2)} : talkPose(f);
  const cl = handOf(bPose, 'L');
  const fPose = {armL: 105, bendL: 20, armR: 80, bendR: 40, legL: 0, legR: 0, kneeL: 0, kneeR: 0, tilt: laughing ? -9 + 4 * lt : 0};

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <defs><filter id="mb3"><feGaussianBlur stdDeviation={`${pan * 40} 0`} /></filter><linearGradient id="skyW3" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8fd0ff" /><stop offset="100%" stopColor="#eaf6ff" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#skyW3)" />
      <g transform={`translate(${pan * 1200} 0)`} filter={pan > 0.02 ? 'url(#mb3)' : undefined}>
        <rect y={900} width={W} height={H - 900} fill="#3a3d46" />
        <rect y={900} width={W} height={16} fill="#8a8f99" />
        {Array.from({length: 5}, (_, i) => <rect key={i} x={i * 280 - 40} y={1520} width={150} height={16} fill="#f2f2f2" opacity={0.85} />)}
        {/* kerucut, barikade, truk cat */}
        {[80, 960].map((x) => <g key={x} transform={`translate(${x} 1380)`}><polygon points="0,0 60,0 46,-110 14,-110" fill="#ff7a1e" stroke="#7a3a00" strokeWidth={4} /><rect x={12} y={-70} width={36} height={18} fill="#fff" /></g>)}
        <rect x={720} y={760} width={320} height={150} rx={12} fill="#f4c430" stroke="#7a5a00" strokeWidth={6} />
        <text x={880} y={850} textAnchor="middle" fontFamily="Arial Black, sans-serif" fontSize={40} fill="#222">PAINT</text>
        {/* garis kapur 3 m + meteran */}
        <rect x={240} y={1480} width={600 * chalk} height={14} fill="#fff" stroke="#999" strokeWidth={2} />
        {tape > 0 && <g><rect x={240} y={1440} width={600 * tape} height={24} fill="#ffd34d" stroke="#7a5a00" strokeWidth={3} />{[0, 1, 2, 3].map((m) => (m * 200 <= 600 * tape ? <g key={m}><line x1={240 + m * 200} y1={1440} x2={240 + m * 200} y2={1464} stroke="#222" strokeWidth={3} /><text x={240 + m * 200} y={1430} textAnchor="middle" fontFamily="Arial Black, sans-serif" fontSize={24} fill="#222">{m}m</text></g> : null))}</g>}
        {/* mandor */}
        <Actor x={900} y={1420} s={1.2} flip={-1} contact>
          <Stickman role="passenger" outfit="hardhat" pose={fPose} frame={f} mouth={laughing ? 0.5 + 0.5 * Math.abs(lt) : 0} eye={laughing ? 'happy' : 'normal'} />
          <g transform="translate(-120 -190) rotate(-20)"><rect x={-10} y={-30} width={120} height={50} rx={10} fill="#e9e2d0" stroke="#555" strokeWidth={4} /><rect x={-34} y={-4} width={30} height={160} fill="#8a6a3a" /></g>
        </Actor>
        {laughing && <Tag x={820} y={1010} text="HA HA HA!" size={80} fill="#ffb347" rot={-6 + 6 * lt} />}
        {/* Bodi */}
        <Actor x={220} y={1420} s={1.15} contact>
          <Stickman pose={bPose} frame={f} mouth={mouthAt(speaking(g), f)} blinkNow={blink} />
          {g >= T.c3.blink && <g transform={`translate(${cl.x} ${cl.y}) rotate(-14)`}><rect x={-6} y={-96} width={118} height={150} rx={8} fill="#a8723f" stroke="#3a2418" strokeWidth={4} /><rect x={6} y={-82} width={94} height={124} fill="#f4efdf" />{[-60, -40, -20].map((y) => <line key={y} x1={14} y1={y} x2={90} y2={y} stroke="#555" strokeWidth={3} />)}</g>}
        </Actor>
      </g>
      <Vignette warm={0} />
      <Tag x={W / 2} y={230} text="3 meter, boros cat?" size={84} fill="#fff" op={prog(g, 18.5, 18.8)} font="'Montserrat','Arial Black',sans-serif" />
    </svg>
  );
};
