import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {cheerPose, pointPose, talkPose} from '../poses';
import {Defs, Tag, Vignette, hash, mouthAt, W, H, FPS, IMPACT} from '../common';
import {T} from '../timing';
import {speaking} from '../captions';
import {lerp, prog} from '../utils';

const T0 = 42.84;

/** INFO05-C5 — Analogi sehari-hari: koki memadamkan api di wajan, abaikan pesanan minum */
export const Scene5: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const g = T0 + t;
  const flameK = prog(g, T.s5.flame, T.s5.flame + 0.4) * (1 - 0.75 * prog(g, T.s5.ding - 0.3, T.s5.ding));
  const ticketIn = prog(g, 45.9, 46.5);
  const swipe = prog(g, T.s5.swipe, T.s5.swipe + 0.45);
  const cheer = g >= T.s5.cheer && g < T.s5.point;
  const point = g >= T.s5.point;
  const ok = g >= T.s5.ding;
  const lowBar = 1 - prog(g, T.s5.swipe, T.s5.swipe + 0.5);
  const chefArm = swipe > 0 && swipe < 1 ? -120 + 90 * swipe : -20; // lengan kiri menyapu slip

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <rect width={W} height={H} fill="#f0d9b8" />
      <rect y={0} width={W} height={620} fill="#e9c9a0" />
      {Array.from({length: 8}, (_, i) => <rect key={i} x={i * 150 - 20} y={470} width={140} height={120} fill="#c9a074" opacity={0.5} />)}
      {/* bar prioritas AGC di atas */}
      <g transform="translate(90 170)">
        <rect width={900} height={190} rx={20} fill="#10243a" stroke="#46d7ff" strokeWidth={6} />
        <text x={24} y={50} fontFamily={IMPACT} fontSize={36} fill="#ff9a8a">API WAJAN (TINGGI)</text>
        <rect x={24} y={62} width={850} height={34} fill="#0a0f16" /><rect x={24} y={62} width={850 * (1 - 0.05 * (ok ? 1 : 0))} height={34} fill="#d94a3a" />
        <text x={24} y={134} fontFamily={IMPACT} fontSize={36} fill="#c9ced6">PESANAN MINUM (RENDAH)</text>
        <rect x={24} y={146} width={850} height={28} fill="#0a0f16" /><rect x={24} y={146} width={850 * 0.7 * lowBar} height={28} fill="#8a8f99" />
      </g>
      {/* meja dapur + kompor */}
      <rect y={1330} width={W} height={H - 1330} fill="#8a5a33" />
      <rect y={1330} width={W} height={26} fill="#5a3a1c" />
      <rect x={480} y={1180} width={440} height={150} rx={14} fill="#2b2d33" stroke="#000" strokeWidth={8} />
      <ellipse cx={700} cy={1180} rx={190} ry={36} fill="#111" stroke="#000" strokeWidth={6} />
      <rect x={880} y={1140} width={170} height={22} rx={10} fill="#111" />
      {/* api membesar lalu dipadamkan */}
      <g transform={`translate(700 1160)`} opacity={flameK}>
        {[0, 1, 2, 3, 4].map((i) => {
          const h = (170 + 90 * Math.sin(f * 0.4 + i * 1.7)) * flameK;
          return <path key={i} d={`M ${-120 + i * 60} 0 Q ${-140 + i * 60} ${-h * 0.6} ${-100 + i * 60 + 10 * Math.sin(f * 0.3 + i)} ${-h} Q ${-70 + i * 60} ${-h * 0.5} ${-60 + i * 60} 0 Z`} fill={i % 2 ? '#ff7a1e' : '#ffd34d'} opacity={0.92} />;
        })}
      </g>
      {ok && <Tag x={700} y={1050} text="✔ DAPUR AMAN" size={64} fill="#7dffa8" op={prog(g, T.s5.ding, T.s5.ding + 0.2)} />}
      {/* slip pesanan minum */}
      {ticketIn > 0 && (
        <g transform={`translate(${lerp(swipe, 0, 1, 880, -200)} ${lerp(ticketIn, 0, 1, 560, 760)}) rotate(${swipe * -60})`} opacity={1 - 0.4 * swipe}>
          <rect width={190} height={120} fill="#fff" stroke="#8a826c" strokeWidth={5} />
          <text x={95} y={52} textAnchor="middle" fontFamily="Arial Black, sans-serif" fontSize={26} fill="#222">PESANAN</text>
          <text x={95} y={92} textAnchor="middle" fontFamily="Arial Black, sans-serif" fontSize={32} fill="#c0392b">MINUM!</text>
        </g>
      )}
      {/* koki */}
      <Actor x={730} y={1450} s={0.95} contact>
        <Stickman role="chef" pose={{armL: chefArm, bendL: 20, armR: 70, bendR: 30, legL: 0, legR: 0, kneeL: 0, kneeR: 0}} frame={f} mouth={0.3} />
      </Actor>
      {/* Bodi */}
      <Actor x={150} y={1450} s={0.8} contact>
        <Stickman pose={cheer ? cheerPose(f) : point ? pointPose(f, 100) : talkPose(f)} frame={f} mouth={mouthAt(speaking(g), f)} eye={cheer ? 'happy' : 'normal'} />
      </Actor>
      <Vignette warm={0.1} />
      <Tag x={W / 2} y={110} text="ANALOGI DAPUR" size={62} op={prog(f, 4, 14)} />
    </svg>
  );
};
