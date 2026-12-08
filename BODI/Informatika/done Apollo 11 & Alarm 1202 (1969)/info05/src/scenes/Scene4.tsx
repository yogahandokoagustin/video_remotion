import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {cheerPose, talkPose, thinkPose} from '../poses';
import {Defs, Tag, Vignette, hash, mouthAt, W, H, FPS, IMPACT} from '../common';
import {T} from '../timing';
import {speaking} from '../captions';
import {lerp, prog} from '../utils';

const T0 = 34.83;
const MONO = "'Courier New',monospace";

const Task: React.FC<{x: number; y: number; w: number; label: string; color: string; txt?: string; op?: number; dx?: number}> = ({x, y, w, label, color, txt = '#fff', op = 1, dx = 0}) => (
  <g transform={`translate(${x + dx} ${y})`} opacity={op}>
    <rect width={w} height={96} rx={14} fill={color} stroke="#000" strokeWidth={6} />
    <text x={w / 2} y={64} textAnchor="middle" fontFamily={IMPACT} fontSize={44} fill={txt}>{label}</text>
  </g>
);

/** INFO05-C4 — Jembatan 'You see...': diagram penjadwalan prioritas 'The Executive' */
export const Scene4: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const g = T0 + t;
  const dark = 0.55 * (1 - prog(f, 9, 24)); // hening 0.3 dtk
  const think = g >= T.s4.think && g < T.s4.happy;
  const happy = g >= T.s4.happy;
  const locked = g >= T.s4.lock1;
  const gate = prog(g, T.s4.lock1 - 0.15, T.s4.lock1); // gerbang menutup
  const drop = prog(g, T.s4.lock1, T.s4.lock1 + 0.9); // tugas radar terlempar
  const jitter = locked ? 0 : 5 * Math.sin(f * 2.1);

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <rect width={W} height={H} fill="#0a1018" />
      {Array.from({length: 15}, (_, i) => <line key={i} x1={0} y1={i * 130} x2={W} y2={i * 130} stroke="#101c2a" strokeWidth={2} />)}
      <text x={540} y={250} textAnchor="middle" fontFamily={IMPACT} fontSize={78} fill="#bfeaff">THE EXECUTIVE</text>
      <text x={540} y={305} textAnchor="middle" fontFamily={MONO} fontSize={32} fill="#5a8aa8">penjadwal prioritas AGC</text>
      {/* antrian prioritas */}
      <rect x={200} y={360} width={680} height={600} rx={20} fill="#10243a" stroke="#46d7ff" strokeWidth={8} />
      <text x={226} y={410} fontFamily={MONO} fontWeight={700} fontSize={30} fill="#46d7ff">PRIORITAS TINGGI ▲</text>
      <Task x={230} y={440} w={620} label="LANDING THRUSTER" color="#d94a3a" dx={jitter} />
      <Task x={230} y={560} w={620} label="GUIDANCE" color="#d9902a" dx={jitter} />
      <Task x={230} y={680} w={620} label="DSKY" color="#2e9c5a" dx={jitter} />
      {/* tugas radar abu-abu: tertahan lalu dibuang */}
      <Task x={230} y={800} w={620} label="RADAR DATA" color="#6b7280" op={1 - drop} dx={jitter + drop * 520} />
      <text x={226} y={940} fontFamily={MONO} fontWeight={700} fontSize={30} fill="#46d7ff" opacity={0.7}>PRIORITAS RENDAH ▼</text>
      {/* gerbang prioritas */}
      <rect x={160} y={1000 - 40 * gate} width={760} height={34} rx={8} fill={locked ? '#7dffa8' : '#ffb347'} stroke="#000" strokeWidth={6} />
      <text x={540} y={1090} textAnchor="middle" fontFamily={IMPACT} fontSize={56} fill={locked ? '#7dffa8' : '#ffb347'}>{locked ? 'GERBANG: TERKUNCI' : 'GERBANG: TERBUKA'}</text>
      {locked && <Tag x={W / 2} y={1190} text="RADAR DIBUANG, MENDARAT JALAN" size={52} fill="#7dffa8" op={prog(g, T.s4.lock1 + 0.5, T.s4.lock1 + 0.8)} />}
      <rect width={W} height={H} fill="#000" opacity={dark} />
      <Actor x={110} y={1330} s={0.85} contact>
        <Stickman pose={happy ? cheerPose(f) : think ? thinkPose(f) : talkPose(f)} frame={f} mouth={mouthAt(speaking(g), f)} eye={happy ? 'happy' : 'normal'} />
      </Actor>
      <Vignette warm={0} />
      <Tag x={W / 2} y={160} text="MARGARET HAMILTON • TIM SOFTWARE" size={52} op={prog(g, T.s4.hamilton, T.s4.hamilton + 0.3) * (1 - prog(g, T.s4.hamilton + 1.8, T.s4.hamilton + 2.1))} />
    </svg>
  );
};
