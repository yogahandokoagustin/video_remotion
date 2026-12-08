import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {talkPose} from '../poses';
import {Defs, Tag, Vignette, mouthAt, W, H, FPS, IMPACT} from '../common';
import {C6_PATCH} from '../timing';
import {speaking} from '../captions';
import {lerp, prog} from '../utils';

const T0 = 49.97;

/** INFO03-C6 — Hard cut climax: Wide shot 787 lepas landas, kalender reset Hari 247 -> 000 -> hard cut */
export const Scene6: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const roll = prog(f, 0, 130);
  const rotate = prog(f, 120, 175);
  const climb = prog(f, 150, 260);
  const px = lerp(roll, 0, 1, -140, 640) + climb * 560;
  const py = 1130 - climb * 640;
  const pitch = -14 * rotate - 6 * climb;
  const patchF = C6_PATCH * FPS;
  const patched = f >= patchF;
  const shrink = 1 - 0.35 * climb;
  const cloud = prog(f, 215, 262);
  const dayText = patched ? '000' : '247';
  const flash = prog(f, patchF, patchF + 6) * (1 - prog(f, patchF + 6, patchF + 22));

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <defs>
        <linearGradient id="sunset" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2b3a78" /><stop offset="45%" stopColor="#e8745a" /><stop offset="75%" stopColor="#ffc46b" /><stop offset="100%" stopColor="#ffe7a8" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#sunset)" />
      <circle cx={760} cy={1000} r={120} fill="#fff1b8" opacity={0.95} />
      <circle cx={760} cy={1000} r={300} fill="url(#glowWarm)" opacity={0.6} />
      {/* awan atas (tempat pesawat menghilang) */}
      {[[150, 520, 1], [620, 440, 1.3], [900, 600, 0.9]].map(([x, y, s], i) => <g key={i} opacity={0.75}><ellipse cx={x} cy={y} rx={170 * s} ry={50 * s} fill="#ffd9c0" /><ellipse cx={x + 90 * s} cy={y - 30 * s} rx={110 * s} ry={46 * s} fill="#ffe6d4" /></g>)}
      {/* cakrawala + landasan */}
      <rect y={1080} width={W} height={H - 1080} fill="#2a2d35" />
      <rect y={1080} width={W} height={10} fill="#ffb25a" opacity={0.7} />
      <polygon points="0,1300 1080,1300 1080,1500 0,1500" fill="#3a3d46" />
      {Array.from({length: 9}, (_, i) => <rect key={i} x={(((i * 160 - f * 16) % 1440) + 1440) % 1440 - 200} y={1392} width={90} height={14} fill="#f4efd0" />)}
      {Array.from({length: 12}, (_, i) => <circle key={i} cx={i * 100 + 20} cy={1310} r={7} fill="#ffd34d" opacity={0.6 + 0.4 * Math.sin(f * 0.2 + i)} />)}
      {/* Boeing 787 profil samping */}
      <g transform={`translate(${px} ${py + (1 - shrink) * 40}) rotate(${pitch}) scale(${shrink})`} opacity={1 - 0.9 * cloud}>
        <path d="M-300 20 Q -300 -30 -220 -40 L 220 -40 Q 330 -36 380 10 Q 330 40 220 44 L -220 44 Q -300 44 -300 20 Z" fill="#fff" stroke="#6b7a8c" strokeWidth={5} />
        <path d="M-300 20 L -420 -110 L -360 -110 L -220 -30 Z" fill="#e3e9ef" stroke="#6b7a8c" strokeWidth={5} />
        <path d="M-40 30 L 120 160 L 40 160 L -150 40 Z" fill="#eef2f6" stroke="#6b7a8c" strokeWidth={5} />
        <rect x={60} y={80} width={130} height={46} rx={22} fill="#dfe6ee" stroke="#6b7a8c" strokeWidth={5} />
        <path d="M-280 20 H 340" stroke="#3a6ea5" strokeWidth={9} />
        <path d="M300 -20 Q 340 -22 360 6 L 300 6 Z" fill="#14202e" />
        {climb < 0.3 && <g><rect x={-30} y={46} width={12} height={60} fill="#555" /><circle cx={-24} cy={118} r={22} fill="#16181c" /><rect x={230} y={46} width={10} height={50} fill="#555" /><circle cx={235} cy={108} r={18} fill="#16181c" /></g>}
      </g>
      {/* kalender reset Hari 247 -> Hari 000 */}
      <g transform="translate(540 330)">
        <rect x={-300} y={-150} width={600} height={300} rx={26} fill="#10151f" stroke={patched ? '#46f08a' : '#ff6b5e'} strokeWidth={10} opacity={0.94} />
        <rect x={-300} y={-150} width={600} height={70} rx={20} fill={patched ? '#1f8a4c' : '#b8352a'} />
        <text x={0} y={-98} textAnchor="middle" fontFamily="Arial Black, sans-serif" fontSize={40} fill="#fff">{patched ? 'PATCH TERPASANG ✔' : 'HITUNGAN UPTIME'}</text>
        <text x={0} y={70} textAnchor="middle" fontFamily={IMPACT} fontSize={170} fill={patched ? '#7dffa8' : '#ffd34d'} stroke="#000" strokeWidth={14} paintOrder="stroke">{`HARI ${dayText}`}</text>
      </g>
      <rect width={W} height={H} fill="#fff" opacity={0.7 * flash} />
      <Actor x={130} y={1445} s={0.75} contact>
        <Stickman pose={talkPose(f)} frame={f} mouth={mouthAt(speaking(T0 + t), f)} />
      </Actor>
      <Vignette warm={0.05} />
    </svg>
  );
};
