import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {pointPose, surprisePose} from '../poses';
import {Defs, Tag, Vignette, hash, mouthAt, W, H, FPS} from '../common';
import {C2_OFF} from '../timing';
import {speaking} from '../captions';
import {lerp, prog} from '../utils';

const T0 = 12.3;
const BOX = [[110, 640], [570, 640], [110, 960], [570, 960]];

/** INFO03-C2 — Konteks masalah: Close-up 4 Generator Control Unit (cutaway 3D bay avionik) */
export const Scene2: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const z = lerp(f, 0, 214, 1.0, 1.1);
  const offT = (k: number) => (C2_OFF + k * 0.2) * FPS;
  const lit = (k: number) => (f < offT(k) ? 1 : 0);
  const pulse = 0.55 + 0.45 * Math.sin(f * 0.22);
  const allOff = f >= offT(3);
  const talk = speaking(T0 + t);

  return (
    <div style={{width: W, height: H, background: '#05080d', overflow: 'hidden', position: 'relative'}}>
      <div style={{position: 'absolute', inset: 0, transform: `perspective(2400px) rotateX(5deg) rotateY(-9deg) scale(${z})`, transformOrigin: '50% 55%'}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <Defs />
          <defs><radialGradient id="blueG"><stop offset="0%" stopColor="#9fe7ff" stopOpacity={0.95} /><stop offset="100%" stopColor="#1e90ff" stopOpacity={0} /></radialGradient></defs>
          <rect width={W} height={H} fill="#0a1018" />
          {/* potongan bay avionik */}
          <rect x={40} y={540} width={1000} height={760} rx={16} fill="#111a26" stroke="#2b3b50" strokeWidth={10} />
          <rect x={60} y={900} width={960} height={14} fill="#2b3b50" />
          {/* layar kokpit */}
          <rect x={200} y={170} width={680} height={290} rx={18} fill="#0b1520" stroke="#3b4a63" strokeWidth={10} />
          {[0, 1, 2, 3].map((k) => (
            <g key={k}>
              <text x={250 + k * 160} y={240} fontFamily="Arial Black, sans-serif" fontSize={30} fill={lit(k) ? '#7dffa8' : '#ff6b5e'}>{`GEN ${k + 1}`}</text>
              <rect x={246 + k * 160} y={270} width={120} height={150} fill="#06101a" stroke="#3b4a63" strokeWidth={3} />
              <rect x={252 + k * 160} y={lit(k) ? 290 : 400} width={108} height={lit(k) ? 124 : 14} fill={lit(k) ? '#2e9c5a' : '#d94a3a'} opacity={lit(k) ? 0.5 + 0.3 * pulse : 1} />
            </g>
          ))}
          {allOff && <text x={540} y={450} textAnchor="middle" fontFamily="Impact, sans-serif" fontSize={44} fill="#ff6b5e" opacity={Math.floor(f / 6) % 2 ? 1 : 0.4}>ALL GENERATORS OFF</text>}
          {/* kabel dari GCU ke layar */}
          {BOX.map(([x, y], k) => <path key={k} d={`M ${x + 190} ${y} C ${x + 190} 560, ${300 + k * 160} 520, ${306 + k * 160} 430`} fill="none" stroke={lit(k) ? '#38b6ff' : '#2b3b50'} strokeWidth={9} strokeLinecap="round" />)}
          {/* 4 GCU */}
          {BOX.map(([x, y], k) => (
            <g key={k}>
              {lit(k) > 0 && <circle cx={x + 190} cy={y + 110} r={290} fill="url(#blueG)" opacity={0.45 * pulse} style={{mixBlendMode: 'screen'}} />}
              <rect x={x} y={y} width={380} height={230} rx={14} fill={lit(k) ? '#16385a' : '#10161f'} stroke={lit(k) ? '#5fc3ff' : '#2b3b50'} strokeWidth={8} />
              {Array.from({length: 6}, (_, i) => <line key={i} x1={x + 30} y1={y + 120 + i * 14} x2={x + 350} y2={y + 120 + i * 14} stroke={lit(k) ? '#2a6aa0' : '#1b2430'} strokeWidth={5} />)}
              <text x={x + 28} y={y + 62} fontFamily="Arial Black, sans-serif" fontSize={42} fill={lit(k) ? '#bfeaff' : '#4a5668'}>{`GCU ${k + 1}`}</text>
              <circle cx={x + 330} cy={y + 50} r={18} fill={lit(k) ? '#46d7ff' : '#1b2430'} opacity={lit(k) ? pulse : 1} />
            </g>
          ))}
        </svg>
      </div>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>
        <Defs />
        <Actor x={150} y={1450} s={0.72} contact>
          <Stickman pose={allOff ? surprisePose(f) : pointPose(f, 70)} frame={f} mouth={mouthAt(talk, f)} eye={allOff ? 'wide' : 'normal'} />
        </Actor>
        <Vignette warm={0} />
        <Tag x={W / 2} y={110} text="4 GENERATOR • 1 CACAT" size={58} op={prog(f, 8, 20)} />
      </svg>
    </div>
  );
};
