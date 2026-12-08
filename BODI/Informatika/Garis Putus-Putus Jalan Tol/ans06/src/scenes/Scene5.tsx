import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {pointPose, talkPose} from '../poses';
import {Defs, Tag, Vignette, hash, mouthAt, W, H, FPS} from '../common';
import {T} from '../timing';
import {speaking} from '../captions';
import {lerp, prog} from '../utils';

const T0 = 29.49;

/** ANS06-C5 — Analogi: split-screen jendela kereta cepat (tiang listrik) vs garis 30 cm yang kabur, garis 3 m tetap tajam */
export const Scene5: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const g = T0 + t;
  const wipe = prog(f, 0, 14);
  const pointing = g >= T.c5.pole1 && g < T.c5.idea;
  const idea = g >= T.c5.idea && g < T.c5.idea + 1.5;
  const blur = prog(g, T.c5.blur, T.c5.gone);
  const gone = prog(g, T.c5.gone - 0.3, T.c5.gone + 0.5);
  const speed = 26;

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <defs><linearGradient id="skyT" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#5ab6ff" /><stop offset="100%" stopColor="#e5f4ff" /></linearGradient></defs>
      {/* ===== atas: jendela kereta cepat, tiang listrik ===== */}
      <rect width={W} height={960} fill="#2a2d36" />
      <rect x={90} y={150} width={900} height={700} rx={60} fill="url(#skyT)" stroke="#111" strokeWidth={24} />
      <clipPath id="trainWin"><rect x={90} y={150} width={900} height={700} rx={60} /></clipPath>
      <g clipPath="url(#trainWin)">
        <rect x={90} y={660} width={900} height={200} fill="#6a9a5a" />
        {Array.from({length: 5}, (_, i) => {
          const x = (((i * 260 - f * speed) % 1300) + 1300) % 1300 - 160;
          const sc = 0.55 + 0.9 * (1 - Math.abs(x - 540) / 900);
          return <g key={i} transform={`translate(${x} 700)`}><rect x={-8} y={-440 * sc} width={16} height={450 * sc} fill="#4a3a2a" /><rect x={-70 * sc} y={-430 * sc} width={140 * sc} height={14} fill="#4a3a2a" /></g>;
        })}
        <path d={`M 90 330 Q 540 ${420 + 10 * Math.sin(f * 0.2)} 990 330`} fill="none" stroke="#222" strokeWidth={3} />
        {Array.from({length: 14}, (_, i) => <line key={i} x1={(((i * 90 - f * 38) % 1100) + 1100) % 1100 + 0} y1={700 + (i % 3) * 40} x2={(((i * 90 - f * 38) % 1100) + 1100) % 1100 + 120} y2={700 + (i % 3) * 40} stroke="#fff" strokeWidth={4} opacity={0.35} />)}
      </g>
      <text x={540} y={105} textAnchor="middle" fontFamily="Montserrat, Arial Black, sans-serif" fontWeight={900} fontSize={54} fill="#fff" stroke="#000" strokeWidth={9} paintOrder="stroke">tiang tampak rapat, padahal jauh</text>
      {/* ===== bawah: dua garis di aspal ===== */}
      <rect y={960} width={W} height={960} fill="#383b43" />
      {Array.from({length: 12}, (_, i) => <rect key={i} x={0} y={1000 + i * 80} width={W} height={4} fill="#444851" />)}
      <g opacity={1 - gone} style={{filter: `blur(${blur * 26}px)`}}>
        <rect x={250} y={1260} width={60} height={20} fill="#fff" />
      </g>
      <text x={280} y={1330} textAnchor="middle" fontFamily="Arial Black, sans-serif" fontSize={44} fill="#ffb27a" opacity={1 - gone * 0.7}>30 cm</text>
      <rect x={520} y={1250} width={420} height={40} fill="#fff" style={{filter: 'drop-shadow(0 0 12px #fff)'}} />
      <text x={730} y={1350} textAnchor="middle" fontFamily="Arial Black, sans-serif" fontSize={44} fill="#9fffb0">3 m</text>
      {Array.from({length: 10}, (_, i) => <line key={i} x1={W - (((f * 40 + i * 110) % 1200))} y1={1050 + (i % 4) * 90} x2={W - (((f * 40 + i * 110) % 1200)) + 130} y2={1050 + (i % 4) * 90} stroke="#fff" strokeWidth={4} opacity={0.18} />)}
      {blur > 0.3 && <Tag x={W / 2} y={1100} text={gone > 0.5 ? 'hilang kabur!' : 'mulai kabur...'} size={78} fill="#ff6b5e" font="'Montserrat','Arial Black',sans-serif" />}
      <rect y={946} width={W} height={28} fill="#0c0c10" />
      <Actor x={120} y={1000} s={0.72} contact={false}>
        <Stickman pose={pointing ? pointPose(f, 120) : talkPose(f)} frame={f} mouth={mouthAt(speaking(g), f)} eye={idea ? 'happy' : 'normal'} />
        {idea && (
          <g transform="translate(0 -470)"><circle r={60} fill="#fff3b0" opacity={0.5} /><circle r={34} fill="#ffd34d" stroke="#a87b00" strokeWidth={5} /><rect x={-14} y={30} width={28} height={22} fill="#8a8f99" stroke="#222" strokeWidth={3} />{[-1, 0, 1].map((k) => <line key={k} x1={k * 50} y1={-60} x2={k * 78} y2={-84} stroke="#ffd34d" strokeWidth={6} strokeLinecap="round" />)}</g>
        )}
      </Actor>
      <rect x={0} y={0} width={W * (1 - wipe)} height={H} fill="#fff" opacity={0.5 * (1 - wipe)} />
      <Vignette warm={0} />
    </svg>
  );
};
