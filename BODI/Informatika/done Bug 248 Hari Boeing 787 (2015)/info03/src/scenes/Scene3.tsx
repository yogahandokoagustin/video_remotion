import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {talkPose} from '../poses';
import {Defs, Tag, Vignette, hash, mouthAt, W, H, FPS} from '../common';
import {C3_BOOT_DONE, C3_FLIP} from '../timing';
import {speaking} from '../captions';
import {lerp, prog} from '../utils';

const T0 = 19.43;
const MONO = "'Courier New',monospace";

const Screen: React.FC<{x: number; y: number; w: number; h: number; state: number; boot: number; f: number; label: string}> = ({x, y, w, h, state, boot, f, label}) => (
  <g>
    <rect x={x - 12} y={y - 12} width={w + 24} height={h + 24} rx={14} fill="#1a1d24" stroke="#000" strokeWidth={5} />
    <rect x={x} y={y} width={w} height={h} fill={state ? '#0d2a4a' : '#020305'} />
    {state === 1 && (
      <g>
        <line x1={x} y1={y + h / 2} x2={x + w} y2={y + h / 2} stroke="#7dffa8" strokeWidth={3} />
        {Array.from({length: 6}, (_, i) => <rect key={i} x={x + 20 + i * ((w - 40) / 6)} y={y + 30 + hash(i + label.length) * 30} width={(w - 40) / 6 - 12} height={h - 120} fill="#1d5d93" opacity={0.7} />)}
        <text x={x + 14} y={y + 34} fontFamily={MONO} fontSize={22} fill="#bfeaff">{label}</text>
      </g>
    )}
    {state === 2 && (
      <g>
        <text x={x + w / 2} y={y + h / 2 - 20} textAnchor="middle" fontFamily="Arial Black, sans-serif" fontSize={26} fill="#fff">BOEING 787</text>
        <rect x={x + 30} y={y + h / 2 + 10} width={w - 60} height={22} fill="#06101a" stroke="#fff" strokeWidth={2} />
        <rect x={x + 33} y={y + h / 2 + 13} width={(w - 66) * boot} height={16} fill="#46d7ff" />
        <text x={x + w / 2} y={y + h / 2 + 70} textAnchor="middle" fontFamily={MONO} fontSize={20} fill="#9fe7ff">{`booting ${Math.floor(boot * 100)}%`}</text>
      </g>
    )}
  </g>
);

/** INFO03-C3 — Ironi teknologi modern: teknisi mematikan sakelar -> layar reboot seperti ponsel */
export const Scene3: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const flipF = C3_FLIP * FPS;
  const doneF = C3_BOOT_DONE * FPS;
  const state = f < flipF ? 1 : f < flipF + 30 ? 0 : 2;
  const boot = state === 2 ? Math.min(1, (f - flipF - 30) / (doneF - flipF - 40)) : 0;
  const ok = f >= doneF;
  const flip = prog(f, flipF - 6, flipF + 2); // 0 atas -> 1 bawah
  const hand = {x: lerp(prog(f, 40, flipF - 8), 0, 1, 1200, 230), y: 470 + 30 * Math.sin(f * 0.1) * 0};
  const handPress = flip;
  const talk = speaking(T0 + t);

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <rect width={W} height={H} fill="#10141c" />
      {/* panel atap kokpit dengan sakelar baterai */}
      <rect x={0} y={80} width={W} height={440} fill="#2b3038" stroke="#0a0c10" strokeWidth={8} />
      {[0, 1, 2, 3].map((k) => (
        <g key={k} transform={`translate(${170 + k * 250} 300)`}>
          <rect x={-70} y={-110} width={140} height={230} rx={14} fill="#1a1d24" stroke="#000" strokeWidth={5} />
          <text x={0} y={-124} textAnchor="middle" fontFamily="Arial" fontWeight={700} fontSize={22} fill="#c9ced6">{['BATT', 'APU', 'GEN L', 'GEN R'][k]}</text>
          <rect x={-14} y={-30} width={28} height={70} rx={6} fill="#555b66" />
          <g transform={`rotate(${k === 0 ? -28 + 56 * flip : -28} 0 10)`}>
            <rect x={-12} y={-90} width={24} height={110} rx={10} fill="#d7dbe2" stroke="#000" strokeWidth={4} />
            <circle cx={0} cy={-92} r={20} fill="#d94a3a" stroke="#000" strokeWidth={4} />
          </g>
          <circle cx={46} cy={90} r={9} fill={k === 0 ? (flip > 0.5 ? '#444' : '#46f08a') : '#46f08a'} />
        </g>
      ))}
      {/* layar kokpit */}
      <Screen x={60} y={640} w={440} h={340} state={state} boot={boot} f={f} label="PFD" />
      <Screen x={580} y={640} w={440} h={340} state={state} boot={boot} f={f} label="ND" />
      <Screen x={320} y={1050} w={440} h={300} state={state} boot={boot} f={f} label="EICAS" />
      {ok && <Tag x={540} y={1000} text="✔ SISTEM NORMAL" size={60} fill="#7dffa8" op={prog(f, doneF, doneF + 8)} />}
      {/* ponsel macet ikut restart */}
      <g transform="translate(920 1220)" opacity={prog(t, 5.4, 5.8)}>
        <rect x={-60} y={-110} width={120} height={220} rx={20} fill="#16181c" stroke="#9aa5b2" strokeWidth={6} />
        <rect x={-48} y={-92} width={96} height={170} rx={8} fill={boot > 0 ? '#06101a' : '#0d2a4a'} />
        <text x={0} y={-6} textAnchor="middle" fontFamily="Arial Black, sans-serif" fontSize={40} fill="#fff"></text>
        <circle cx={0} cy={-8} r={24} fill="none" stroke="#46d7ff" strokeWidth={6} strokeDasharray="30 18" transform={`rotate(${f * 12} 0 -8)`} />
      </g>
      {/* tangan teknisi menekan sakelar BATT */}
      <g transform={`translate(${hand.x} ${hand.y})`}>
        <polygon points="40,-60 700,-160 700,40 40,60" fill="#e9e2d0" stroke="#14141a" strokeWidth={6} />
        <rect x={-100} y={-70 + 30 * handPress} width={160} height={120} rx={50} fill="#e0a066" stroke="#14141a" strokeWidth={5} transform={`rotate(${-8 + 14 * handPress} 0 0)`} />
      </g>
      <Actor x={140} y={1560} s={0.7} contact>
        <Stickman pose={talkPose(f)} frame={f} mouth={mouthAt(talk, f)} />
      </Actor>
      <Vignette warm={0} />
      <Tag x={W / 2} y={620} text="RESTART RUTIN" size={56} fill="#ffd34d" op={prog(t, 3.6, 4.0) * (1 - prog(t, 6.2, 6.6))} />
    </svg>
  );
};
