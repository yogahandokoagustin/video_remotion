import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {pointPose} from '../poses';
import {Defs, Tag, Vignette, mouthAt, W, H, FPS} from '../common';
import {C1_STAMP} from '../timing';
import {speaking} from '../captions';
import {lerp, prog} from '../utils';

const T0 = 0;
const FLOOR = 1800;

/** INFO03-C1 — Hook angka spesifik: Low-angle hanggar & kokpit 787 (tilt-up dari roda ke hidung) */
export const Scene1: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const tilt = prog(f, 6, 120);
  const ty = lerp(tilt, 0, 1, -520, 140);
  const dim = 0.5 * prog(f, 50, 130);
  const stampF = C1_STAMP * FPS;
  const stamp = prog(f, stampF, stampF + 8);
  const glow = 0.6 + 0.4 * Math.sin(f * 0.25);

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <defs>
        <linearGradient id="hwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#dfe6ee" /><stop offset="100%" stopColor="#9fb0c2" /></linearGradient>
        <linearGradient id="fus" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#c9d2dc" /><stop offset="50%" stopColor="#ffffff" /><stop offset="100%" stopColor="#b9c4d0" /></linearGradient>
        <linearGradient id="floorG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#b8c0c8" /><stop offset="100%" stopColor="#5f666e" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="#cfd8e2" />
      <g transform={`translate(0 ${ty})`}>
        {/* dinding & atap hanggar (garis konvergen) */}
        <rect x={0} y={-400} width={W} height={FLOOR + 400} fill="url(#hwall)" />
        {Array.from({length: 9}, (_, i) => <line key={i} x1={i * 135} y1={-400} x2={540 + (i - 4) * 40} y2={300} stroke="#8fa0b4" strokeWidth={6} opacity={0.7} />)}
        {[0, 1, 2].map((r) => Array.from({length: 4}, (_, c) => <rect key={`${r}${c}`} x={90 + c * 250} y={-200 + r * 150} width={150 - r * 25} height={26} fill="#fff" opacity={0.95} />))}
        <rect x={0} y={FLOOR} width={W} height={900} fill="url(#floorG)" />
        {/* sayap & mesin */}
        <polygon points="330,880 -260,700 -260,780 330,980" fill="#e9eef3" stroke="#7b8896" strokeWidth={5} />
        <polygon points="750,880 1340,700 1340,780 750,980" fill="#e9eef3" stroke="#7b8896" strokeWidth={5} />
        {[170, 910].map((x) => (
          <g key={x}>
            <rect x={x - 6} y={900} width={12} height={90} fill="#8a97a6" />
            <circle cx={x} cy={1040} r={110} fill="#f3f6f9" stroke="#7b8896" strokeWidth={6} />
            <circle cx={x} cy={1040} r={78} fill="#1b2230" /><circle cx={x} cy={1040} r={22} fill="#7d8896" />
            {Array.from({length: 12}, (_, i) => <line key={i} x1={x} y1={1040} x2={x + Math.cos(i * 0.52) * 76} y2={1040 + Math.sin(i * 0.52) * 76} stroke="#566174" strokeWidth={5} />)}
          </g>
        ))}
        {/* badan pesawat tampak depan */}
        <ellipse cx={540} cy={740} rx={205} ry={235} fill="url(#fus)" stroke="#7b8896" strokeWidth={6} />
        <path d="M400 640 Q 540 520 680 640 L 660 690 Q 540 640 420 690 Z" fill="#14202e" stroke="#0a1018" strokeWidth={5} />
        <line x1={540} y1={560} x2={540} y2={665} stroke="#0a1018" strokeWidth={6} />
        <line x1={470} y1={585} x2={478} y2={675} stroke="#0a1018" strokeWidth={4} /><line x1={610} y1={585} x2={602} y2={675} stroke="#0a1018" strokeWidth={4} />
        <path d="M470 900 Q 540 930 610 900" fill="none" stroke="#3a6ea5" strokeWidth={10} />
        <circle cx={540} cy={790} r={22} fill="#ccd5df" stroke="#7b8896" strokeWidth={4} />
        {/* roda pendarat (latar depan) */}
        <rect x={528} y={960} width={24} height={780} fill="#9aa5b2" stroke="#4b5560" strokeWidth={5} />
        <rect x={520} y={1300} width={40} height={300} fill="#c7cfd8" stroke="#4b5560" strokeWidth={5} />
        {[430, 590].map((x) => <g key={x}><rect x={x} y={1560} width={64} height={240} rx={26} fill="#16181c" stroke="#000" strokeWidth={6} /><rect x={x + 18} y={1640} width={28} height={80} rx={12} fill="#9aa5b2" /></g>)}
      </g>
      <rect width={W} height={H} fill="#06080e" opacity={dim} />
      {/* stempel direktif FAA menyala di latar depan */}
      {stamp > 0 && (
        <g transform={`translate(540 1180) rotate(-7) scale(${0.6 + 0.4 * stamp + 0.12 * Math.sin(stamp * Math.PI)})`} opacity={stamp}>
          <rect x={-380} y={-110} width={760} height={220} rx={16} fill="#2a0c0a" stroke="#ff4a3a" strokeWidth={10} opacity={0.92} />
          <rect x={-380} y={-110} width={760} height={220} rx={16} fill="#ff4a3a" opacity={0.12 * glow} />
          <text x={0} y={-48} textAnchor="middle" fontFamily="Arial Black, Impact, sans-serif" fontSize={34} fill="#ff9d92">FAA • AIRWORTHINESS DIRECTIVE</text>
          <text x={0} y={22} textAnchor="middle" fontFamily="Impact, sans-serif" fontSize={78} fill="#ffd34d">AD 2015-09-07</text>
          <text x={0} y={80} textAnchor="middle" fontFamily="Arial Black, Impact, sans-serif" fontSize={36} fill="#fff">787: POWER CYCLE ≤ 248 HARI</text>
        </g>
      )}
      <Actor x={150} y={1445} s={0.78 * (0.7 + 0.3 * prog(f, 100, 118))} contact>
        <Stickman pose={pointPose(f, 125)} frame={f} mouth={mouthAt(speaking(T0 + t), f)} />
      </Actor>
      <Vignette warm={0} />
      <Tag x={W / 2} y={230} text="BOEING 787 • 2015" size={68} op={prog(f, 70, 82)} />
      <Tag x={W / 2} y={500} text="248 HARI" size={170} fill="#ffd34d" op={prog(t, 6.6, 7.0)} />
    </svg>
  );
};
