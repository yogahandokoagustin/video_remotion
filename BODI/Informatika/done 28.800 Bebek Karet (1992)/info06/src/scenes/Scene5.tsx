import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {talkPose, tossPose} from '../poses';
import {Defs, Tag, Vignette, hash, mouthAt, W, H, FPS} from '../common';
import {T} from '../timing';
import {speaking} from '../captions';
import {lerp, prog} from '../utils';

const T0 = 36.23;
const cx = (y: number) => 610 + 140 * Math.sin((y - 500) / 300);
const HW = 205;

/** ANS01-C5 — Analogi konfeti di sungai: satu daun hilang vs 28.800 konfeti kuning melacak arus (cutaway 2.5D) */
export const Scene5: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const g = T0 + t;
  const wipe = prog(f, 0, 12);
  const k1 = prog(g, T.s5.leaf, T.s5.leaf + 0.3); // lempar daun (mulai tepat di cue)
  const k2 = prog(g, T.s5.toss, T.s5.toss + 0.3); // tebar konfeti (mulai tepat di cue)
  const pose = g >= T.s5.toss && g < T.s5.toss + 0.9 ? tossPose(f, k2) : g >= T.s5.leaf && g < T.s5.leaf + 0.7 ? tossPose(f, k1) : talkPose(f);
  const bank = (side: number) => {
    const pts = Array.from({length: 22}, (_, i) => { const y = 500 + i * 42; return `${cx(y) + side * HW},${y}`; });
    return pts.join(' L ');
  };
  const river = `M ${bank(-1)} L ${Array.from({length: 22}, (_, i) => { const y = 500 + (21 - i) * 42; return `${cx(y) + HW},${y}`; }).join(' L ')} Z`;
  // daun tunggal
  const leafP = prog(g, T.s5.leaf + 0.2, T.s5.leaf + 1.8);
  const leafY = lerp(leafP, 0, 1, 560, 820), leafX = cx(leafY) - 60 + 20 * Math.sin(f * 0.15);
  const leafOp = g < T.s5.leaf + 0.2 ? 0 : 1 - prog(g, T.s5.leaf + 1.2, T.s5.leaf + 1.9);
  const toss = g >= T.s5.toss;
  const tp = Math.max(0, g - T.s5.toss);
  const N = 700;
  const bulb = g >= T.s5.toss && g < T.s5.toss + 1.4;

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <rect width={W} height={H} fill="#7fb35a" />
      {/* tanah potongan (cutaway) di tepi bawah */}
      <rect y={1380} width={W} height={H - 1380} fill="#6a4a2a" />
      {Array.from({length: 9}, (_, i) => <rect key={i} x={i * 130} y={1400 + (i % 3) * 40} width={90} height={14} fill="#4a321a" opacity={0.6} />)}
      <path d={river} fill="#2e8ac4" stroke="#1a5a85" strokeWidth={14} strokeLinejoin="round" />
      <path d={river} fill="#5fc0f0" opacity={0.25} />
      {Array.from({length: 18}, (_, i) => { const y = 520 + ((i * 70 + f * 3) % 840); return <path key={i} d={`M ${cx(y) - 80 + (i % 5) * 40} ${y} q 20 -10 40 0`} fill="none" stroke="#bfe8ff" strokeWidth={4} opacity={0.5} />; })}
      {/* daun tunggal yang hilang */}
      <g transform={`translate(${leafX} ${leafY}) rotate(${40 + f * 3})`} opacity={leafOp}>
        <path d="M 0 -26 Q 22 0 0 26 Q -22 0 0 -26 Z" fill="#3a9a3a" stroke="#1a5a1a" strokeWidth={3} />
        <line x1={0} y1={-26} x2={0} y2={26} stroke="#1a5a1a" strokeWidth={2} />
      </g>
      {g > T.s5.leaf + 1.9 && g < T.s5.toss && <Tag x={cx(820)} y={820} text="HILANG" size={64} fill="#ff6b5e" op={1 - prog(g, T.s5.toss - 0.4, T.s5.toss - 0.1)} />}
      {/* 28.800 konfeti kuning melacak arus (700 titik mewakili) */}
      {toss && Array.from({length: N}, (_, i) => {
        const lane = (hash(i) - 0.5) * 2;
        const s = tp * (110 + 120 * hash(i + 3)) + hash(i + 9) * 80;
        const y = 560 + s;
        if (y > 1370 || y < 500) return null;
        let x = cx(y) + lane * (HW - 30) * (0.7 + 0.3 * Math.sin(y / 90 + i));
        let yy = y;
        const ex = 700, ey = 1090, dx = x - ex, dy = yy - ey, d = Math.hypot(dx, dy);
        if (d < 150) { const a = (1 - d / 150) * 1.6 + tp * 0.8; x = ex + dx * Math.cos(a) - dy * Math.sin(a); yy = ey + dx * Math.sin(a) + dy * Math.cos(a); }
        return <circle key={i} cx={x} cy={yy} r={4 + 3 * hash(i + 5)} fill={i % 3 ? '#ffd21f' : '#ffe566'} stroke="#a87b00" strokeWidth={1} opacity={prog(tp, 0, 0.3)} />;
      })}
      {/* panah arus cyan bercahaya */}
      {g >= T.s5.arrows && [0, 1, 2, 3].map((k) => {
        const y = 620 + k * 190, y2 = y + 150;
        return <g key={k} opacity={prog(g, T.s5.arrows + k * 0.2, T.s5.arrows + k * 0.2 + 0.3)}>
          <path d={`M ${cx(y)} ${y} Q ${cx((y + y2) / 2) + 40} ${(y + y2) / 2} ${cx(y2)} ${y2}`} fill="none" stroke="#2ff7ff" strokeWidth={14} strokeLinecap="round" opacity={0.35} />
          <path d={`M ${cx(y)} ${y} Q ${cx((y + y2) / 2) + 40} ${(y + y2) / 2} ${cx(y2)} ${y2}`} fill="none" stroke="#00e5ff" strokeWidth={6} strokeLinecap="round" strokeDasharray="22 12" strokeDashoffset={-f * 2} />
          <polygon points={`${cx(y2) - 18},${y2 - 12} ${cx(y2) + 18},${y2 - 12} ${cx(y2)},${y2 + 22}`} fill="#00e5ff" />
        </g>;
      })}
      {/* Bodi di tepi sungai kiri */}
      <Actor x={150} y={1260} s={0.9} contact>
        <Stickman pose={pose} frame={f} mouth={mouthAt(speaking(g), f)} eye={bulb ? 'happy' : 'normal'} />
        {bulb && (
          <g transform="translate(0 -470)">
            <circle r={60} fill="#fff3b0" opacity={0.5} /><circle r={34} fill="#ffd34d" stroke="#a87b00" strokeWidth={5} />
            <rect x={-14} y={30} width={28} height={22} fill="#8a8f99" stroke="#222" strokeWidth={3} />
            {[-1, 0, 1].map((k) => <line key={k} x1={k * 50} y1={-60} x2={k * 78} y2={-84} stroke="#ffd34d" strokeWidth={6} strokeLinecap="round" />)}
          </g>
        )}
      </Actor>
      <rect x={0} y={0} width={W * (1 - wipe)} height={H} fill="#fff" opacity={0.6 * (1 - wipe)} />
      <Vignette warm={0.05} />
      <Tag x={W / 2} y={200} text="1 DAUN = HILANG" size={72} fill="#ffe0b0" op={prog(g, 37.0, 37.3) * (1 - prog(g, T.s5.toss - 0.4, T.s5.toss - 0.1))} />
      <Tag x={W / 2} y={200} text="28.800 KONFETI" size={90} fill="#ffd21f" op={prog(g, T.s5.toss, T.s5.toss + 0.25)} />
    </svg>
  );
};
