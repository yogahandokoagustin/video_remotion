import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {pointPose, talkPose} from '../poses';
import {Ball, Defs, Tag, Vignette, mouthAt, W, H, FPS, IMPACT} from '../common';
import {T} from '../timing';
import {speaking} from '../captions';
import {lerp, prog} from '../utils';

const T0 = 37.12;

/** ANS02-C5 — Analogi perahu & pusaran: split diagram; lapisan turbulen cekungan memangkas pusaran setengahnya */
export const Scene5: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const g = T0 + t;
  const pointing = g >= T.s5.point;
  const idea = g >= T.s5.idea && g < T.s5.idea + 1.5;
  const shrink = prog(g, T.s5.shrink, T.s5.shrink + 1.2);
  const wakeW = lerp(shrink, 0, 1, 230, 115);
  const dimpled = g >= T.s5.shrink;
  const wob = (i: number) => 10 * Math.sin(f * 0.15 + i);
  const wipe = prog(f, 0, 12);

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      {/* ===== atas: perahu menyeret pusaran lebar ===== */}
      <rect width={W} height={960} fill="#2e8ac4" />
      {Array.from({length: 14}, (_, i) => <path key={i} d={`M ${(i * 90 + f) % 1200 - 60} ${120 + (i % 5) * 150} q 25 -12 50 0`} fill="none" stroke="#bfe8ff" strokeWidth={4} opacity={0.4} />)}
      <polygon points={`430,500 1100,${500 - 230} 1100,${500 + 230}`} fill="#bfe8ff" opacity={0.35} />
      {Array.from({length: 9}, (_, i) => <path key={i} d={`M ${480 + i * 70} ${500 - 25 * (i + 1) * 0.9} q 30 ${25 * (i + 1) * 0.9} 0 ${50 * (i + 1) * 0.9}`} fill="none" stroke="#fff" strokeWidth={5} opacity={0.8 - i * 0.06} />)}
      <g transform="translate(330 500)">
        <path d="M -190 0 Q -150 -60 40 -50 L 120 0 L 40 50 Q -150 60 -190 0 Z" fill="#c4492f" stroke="#5a1d10" strokeWidth={8} />
        <rect x={-60} y={-28} width={90} height={56} rx={8} fill="#f4efdf" stroke="#5a1d10" strokeWidth={5} />
      </g>
      <text x={540} y={110} textAnchor="middle" fontFamily={IMPACT} fontSize={62} fill="#fff" stroke="#000" strokeWidth={10} paintOrder="stroke">PERAHU: PUSARAN LEBAR</text>
      {/* ===== bawah: bola bercekungan, lapisan turbulen tipis ===== */}
      <rect y={960} width={W} height={960} fill="#0a1424" />
      {Array.from({length: 8}, (_, i) => <line key={i} x1={0} y1={1040 + i * 90} x2={W} y2={1040 + i * 90} stroke="#0f2238" strokeWidth={2} />)}
      {[-1, 0, 1].map((h) => <path key={h} d={`M 40 ${1350 + h * 150} L 300 ${1350 + h * 150} Q 430 ${1350 + h * 140} 560 ${1350 + h * (95 + (dimpled ? 0 : 20))} L 1040 ${1350 + h * 100}`} fill="none" stroke="#4aa8ff" strokeWidth={5} strokeDasharray="28 14" strokeDashoffset={-f * 6} opacity={0.8} />)}
      <polygon points={`560,1350 1040,${1350 - wakeW} 1040,${1350 + wakeW}`} fill="#ff2a1a" opacity={0.3} />
      {dimpled && <circle cx={440} cy={1350} r={152} fill="none" stroke="#2ff7ff" strokeWidth={14} opacity={0.5 + 0.2 * Math.sin(f * 0.3)} strokeDasharray="20 10" strokeDashoffset={-f * 4} />}
      <Ball x={440} y={1350} r={130} dimples={dimpled} />
      <text x={540} y={1060} textAnchor="middle" fontFamily={IMPACT} fontSize={62} fill="#fff" stroke="#000" strokeWidth={10} paintOrder="stroke">{dimpled ? 'CEKUNGAN: PUSARAN −50%' : 'BOLA MULUS: PUSARAN LEBAR'}</text>
      <rect y={946} width={W} height={28} fill="#0c0c10" />
      <Actor x={95} y={965} s={0.7} contact={false}>
        <Stickman pose={pointing ? pointPose(f, 120) : talkPose(f)} frame={f} mouth={mouthAt(speaking(g), f)} eye={idea ? 'happy' : 'normal'} />
        {idea && (
          <g transform="translate(0 -470)">
            <circle r={60} fill="#fff3b0" opacity={0.5} /><circle r={34} fill="#ffd34d" stroke="#a87b00" strokeWidth={5} />
            <rect x={-14} y={30} width={28} height={22} fill="#8a8f99" stroke="#222" strokeWidth={3} />
            {[-1, 0, 1].map((k) => <line key={k} x1={k * 50} y1={-60} x2={k * 78} y2={-84} stroke="#ffd34d" strokeWidth={6} strokeLinecap="round" />)}
          </g>
        )}
      </Actor>
      <rect x={0} y={0} width={W * (1 - wipe)} height={H} fill="#fff" opacity={0.5 * (1 - wipe)} />
      <Vignette warm={0} />
      <Tag x={W / 2} y={880} text="−50% HAMBATAN" size={96} fill="#7dffa8" op={prog(g, T.s5.idea + 0.3, T.s5.idea + 0.6)} />
    </svg>
  );
};
