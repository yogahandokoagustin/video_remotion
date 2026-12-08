import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {talkPose, thinkPose} from '../poses';
import {Cam, Defs, Floor, Poly, Tag, Vignette, mouthAt, W, H, FPS} from '../common';
import {T} from '../timing';
import {speaking} from '../captions';
import {prog} from '../utils';

const T0 = 7.52;

/** ANS06-C2 — POV kaca depan mobil 100 km/jam: garis putih berkelebat tampak mungil; Bodi menyipitkan mata bingung */
export const Scene2: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const g = T0 + t;
  const cam: Cam = {x: 0, y: 0.45, z: 0};
  const squint = g >= T.c2.squint;
  const dashes: React.ReactNode[] = [];
  for (const sx of [-1.8, 1.8]) {
    for (let k = 0; k < 14; k++) {
      const z0 = (((k * 12 - f * 0.93) % 168) + 168) % 168 + 0.6;
      if (z0 > 110) continue;
      dashes.push(<Poly key={`${sx}${k}`} c={cam} pts={[[sx - 0.08, 1.5, z0], [sx + 0.08, 1.5, z0], [sx + 0.08, 1.5, z0 + 3], [sx - 0.08, 1.5, z0 + 3]]} fill="#fff" />);
    }
  }
  const rulerOp = prog(g, T.c2.ruler, T.c2.ruler + 0.3);

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <defs><linearGradient id="skyC" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#4aa3ff" /><stop offset="100%" stopColor="#dff0ff" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#skyC)" />
      <rect y={760} width={W} height={90} fill="#5f7f5f" />
      <g style={{filter: 'blur(1.6px)'}}>
        <Floor c={cam} x0={-14} x1={14} z1={110} a="#383b43" b="#3e414a" size={4} />
        {dashes}
      </g>
      {/* garis kecepatan */}
      {Array.from({length: 14}, (_, i) => <line key={i} x1={540 + (i - 7) * 70} y1={870} x2={540 + (i - 7) * 190} y2={1500} stroke="#fff" strokeWidth={3} opacity={0.12} />)}
      {/* penggaris sekolah pembanding */}
      <g opacity={rulerOp} transform="translate(560 1010) rotate(-8)">
        <rect x={-180} y={-30} width={360} height={60} rx={6} fill="#f4d34d" stroke="#7a5a00" strokeWidth={4} />
        {Array.from({length: 31}, (_, i) => <line key={i} x1={-170 + i * 11} y1={-30} x2={-170 + i * 11} y2={i % 5 ? -14 : -2} stroke="#222" strokeWidth={2} />)}
        <text x={0} y={22} textAnchor="middle" fontFamily="Arial Black, sans-serif" fontSize={26} fill="#222">30 cm</text>
      </g>
      {/* rangka kaca depan + dasbor */}
      <polygon points="0,0 150,0 40,1480 0,1480" fill="#15171c" />
      <polygon points="1080,0 930,0 1040,1480 1080,1480" fill="#15171c" />
      <rect width={W} height={110} fill="#15171c" />
      <rect x={420} y={90} width={240} height={90} rx={16} fill="#2a2d34" stroke="#0a0b0e" strokeWidth={6} />
      <Actor x={250} y={1700} s={1.15} contact={false}>
        <Stickman pose={squint ? thinkPose(f) : talkPose(f)} frame={f} mouth={mouthAt(speaking(g), f)} eye={squint ? 'squint' : 'normal'} brow={squint ? 'focus' : 'none'} />
      </Actor>
      <rect y={1500} width={W} height={H - 1500} fill="#1d2026" />
      <rect y={1500} width={W} height={14} fill="#3a3f48" />
      <circle cx={760} cy={1730} r={170} fill="none" stroke="#0e1014" strokeWidth={44} />
      <Vignette warm={0} />
      <Tag x={W / 2} y={230} text="100 km/jam" size={110} fill="#ffe14d" op={prog(g, 8.3, 8.6)} font="'Montserrat','Arial Black',sans-serif" />
    </svg>
  );
};
