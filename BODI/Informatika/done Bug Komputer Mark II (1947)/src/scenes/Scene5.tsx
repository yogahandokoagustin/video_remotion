import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Stickman} from '../Stickman';
import {pointPose} from '../poses';
import {Actor} from '../Stickman';
import {Defs, Moth, Tag, Vignette, hash, mouthAt, W, H, FPS} from '../common';
import {S5, bounce, HIT} from '../timing';
import {speaking} from '../captions';
import {prog, lerp} from '../utils';

const T0 = 42.73;

/** INFO01-C5 — Analogi sehari-hari: Split-Screen pintu & kerikil (atas) vs relay & ngengat (bawah) */
export const Scene5: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const g = T0 + t;
  const a = bounce(t, S5.start, S5.period, 50, 8, 22); // sudut pintu
  const rb = bounce(t, S5.start, S5.period, -22, -2.5, -11); // sudut bilah relay
  const sinceHit = (((t - S5.start) / S5.period) % 1) - HIT;
  const flash = t > S5.start && sinceHit >= 0 && sinceHit < 0.14 ? 1 - sinceHit / 0.14 : 0;
  const k = Math.sin((a * Math.PI) / 180);
  const rightX = 410 + 420 * Math.cos((a * Math.PI) / 180);
  const top = 170 - 70 * k, bot = 800 + 70 * k;
  const act = prog(g, 48.2, 48.9); // 0 = pintu aktif, 1 = relay aktif
  const bl = {x: 300 + 520 * Math.cos((rb * Math.PI) / 180), y: 1400 + 520 * Math.sin((rb * Math.PI) / 180)};
  const armAng = lerp(g, 47.5, 49.2, 130, 70);

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      {/* ===== setengah atas: pintu rumah + kerikil ===== */}
      <rect width={W} height={960} fill="#d9c7a6" />
      <rect y={800} width={W} height={160} fill="#7a634b" />
      <rect x={380} y={150} width={480} height={670} fill="#2a1d12" stroke="#5a3c1f" strokeWidth={26} />
      <polygon points={`410,${170} ${rightX},${top} ${rightX},${bot} 410,${800}`} fill="#a8723f" stroke="#5a3c1f" strokeWidth={8} strokeLinejoin="round" />
      <polygon points={`${430},${230} ${rightX - 24},${top + 62} ${rightX - 24},${bot - 280} ${430},${520}`} fill="#8e5d31" opacity={0.7} />
      <circle cx={rightX - 40} cy={500} r={16} fill="#e7c46a" stroke="#6d531a" strokeWidth={4} />
      <polygon points={`${812},${822} ${828},${800} ${850},${806} ${858},${824} ${838},${834}`} fill="#8a8a8c" stroke="#3b3b3e" strokeWidth={5} strokeLinejoin="round" />
      <rect width={W} height={960} fill="#000" opacity={0.5 * act} />
      {/* ===== setengah bawah: relay + ngengat ===== */}
      <rect y={960} width={W} height={960} fill="#13203a" />
      <g transform="translate(0 -230)">
      <circle cx={560} cy={1450} r={420} fill="url(#glowAmber)" opacity={0.12 + 0.6 * flash} />
      <rect x={140} y={1560} width={800} height={70} rx={10} fill="#31384a" stroke="#0a0f1c" strokeWidth={6} />
      <rect x={300} y={1470} width={520} height={30} rx={6} fill="#c77a3a" stroke="#6a3510" strokeWidth={5} />
      <g transform={`rotate(${rb} 300 1400)`}>
        <rect x={290} y={1384} width={540} height={32} rx={6} fill="#d68a4a" stroke="#6a3510" strokeWidth={5} />
      </g>
      <circle cx={300} cy={1400} r={26} fill="#31384a" stroke="#c9ced6" strokeWidth={6} />
      <Moth x={760} y={1444} s={0.32} rot={4} flap={0} />
      <line x1={140} y1={1400} x2={300} y2={1400} stroke="#7fe3ff" strokeWidth={8} strokeLinecap="round" opacity={0.7} />
      {flash > 0 && Array.from({length: 7}, (_, i) => {
        const an = hash(i * 4 + Math.floor(f)) * Math.PI;
        return <line key={i} x1={bl.x - 20} y1={1470} x2={bl.x - 20 + Math.cos(an) * 70 * flash} y2={1470 - Math.sin(an) * 70 * flash} stroke="#ffd37a" strokeWidth={5} strokeLinecap="round" />;
      })}
      </g>
      <rect y={960} width={W} height={960} fill="#000" opacity={0.5 * (1 - act)} />
      {/* ===== pembagi ===== */}
      <rect y={946} width={W} height={28} fill="#0c0c10" />
      <circle cx={W / 2} cy={960} r={58} fill="#ffb347" stroke="#0c0c10" strokeWidth={10} />
      <Tag x={W / 2} y={986} text="≈" size={84} fill="#fff" />
      <Tag x={W / 2} y={110} text="PINTU + KERIKIL" size={66} op={Math.min(1, f / 8)} />
      <Tag x={W / 2} y={1810} text="RELAY + NGENGAT" size={66} op={Math.min(1, f / 8)} />
      {/* Bodi berdiri di sisi kiri membahas kedua panel */}
      <Actor x={170} y={1090} s={0.9} contact>
        <Stickman pose={pointPose(f, armAng)} frame={f} mouth={mouthAt(speaking(g), f)} />
      </Actor>
      <Vignette warm={0.0} />
    </svg>
  );
};
