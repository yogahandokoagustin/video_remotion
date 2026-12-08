import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {cheerPose, talkPose} from '../poses';
import {Defs, Tag, Vignette, hash, mouthAt, W, H, FPS, IMPACT} from '../common';
import {T} from '../timing';
import {speaking} from '../captions';
import {lerp, prog} from '../utils';

const T0 = 50.26;
const MONO = "'Courier New',monospace";
const GY = 1330;

/** INFO05-C6 — Hard cut climax: Eagle mendarat lembut di Mare Tranquillitatis -> hard cut */
export const Scene6: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const g = T0 + t;
  const landed = g >= T.s6.touch;
  const u = prog(g, T.s6.proceed, T.s6.touch); // 0..1 menurun
  const ease = 1 - Math.pow(1 - u, 2); // melambat saat mendekat
  const footY = landed ? GY : lerp(ease, 0, 1, 640, GY);
  const alt = GY - footY;
  const plume = landed ? 0 : 60 + 220 * (1 - ease) + 40 * hash(f);
  const sinceTouch = g - T.s6.touch;
  const cheer = g >= T.s6.cheer && g < T.s6.wink;
  const wink = g >= T.s6.wink;
  const dustAmt = landed ? Math.max(0, 1 - sinceTouch / 1.6) : alt < 260 ? 1 - alt / 260 : 0;

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <defs>
        <linearGradient id="reg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8a8a8e" /><stop offset="100%" stopColor="#4a4a50" /></linearGradient>
        <linearGradient id="plm" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#fff3b0" stopOpacity="0.95" /><stop offset="100%" stopColor="#ff7a1e" stopOpacity="0" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="#020309" />
      {Array.from({length: 70}, (_, i) => <circle key={i} cx={hash(i) * W} cy={hash(i + 4) * 1000} r={1 + hash(i + 2) * 2} fill="#fff" opacity={0.3 + 0.6 * hash(i + 7)} />)}
      <circle cx={860} cy={420} r={64} fill="#2f7be0" /><path d="M 820 400 Q 860 380 900 410 M 830 450 Q 870 430 905 455" stroke="#fff" strokeWidth={8} fill="none" opacity={0.8} />
      {/* permukaan Bulan */}
      <path d={`M 0 1180 Q 200 1130 400 1175 T 800 1160 T 1080 1170 L 1080 ${H} L 0 ${H} Z`} fill="#55555b" />
      <rect y={1250} width={W} height={H - 1250} fill="url(#reg)" />
      {[[200, 1420, 160], [760, 1500, 200], [480, 1620, 120], [920, 1380, 90]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.22} fill="#3a3a40" opacity={0.7} />)}
      <ellipse cx={540} cy={GY + 8} rx={260} ry={20} fill="#000" opacity={0.35} />
      {/* debu terhempas knalpot */}
      {dustAmt > 0 && Array.from({length: 26}, (_, i) => {
        const side = i % 2 ? 1 : -1;
        const sp = ((f * 0.03 + hash(i)) % 1);
        return <ellipse key={i} cx={540 + side * (60 + sp * 420 * (0.4 + hash(i + 3)))} cy={GY - 6 - 60 * sp * hash(i + 5)} rx={30 + 50 * sp} ry={10 + 20 * sp} fill="#c9c9cf" opacity={dustAmt * (0.7 - 0.5 * sp)} />;
      })}
      {/* Modul Eagle */}
      <g transform={`translate(540 ${footY})`}>
        {plume > 0 && <polygon points={`-30,-40 30,-40 ${22 + plume * 0.1},${plume} ${-22 - plume * 0.1},${plume}`} fill="url(#plm)" />}
        {[-1, 1].map((s) => <g key={s}><line x1={s * 110} y1={-120} x2={s * 180} y2={0} stroke="#bfc3cb" strokeWidth={10} /><line x1={s * 110} y1={-60} x2={s * 150} y2={-4} stroke="#8a8f99" strokeWidth={6} /><ellipse cx={s * 184} cy={4} rx={44} ry={9} fill="#d9d3bd" stroke="#222" strokeWidth={4} /></g>)}
        <rect x={-118} y={-210} width={236} height={140} rx={10} fill="#d9a62e" stroke="#6b4a08" strokeWidth={6} />
        <rect x={-100} y={-190} width={200} height={40} fill="#f4d27a" opacity={0.8} />
        <polygon points="-30,-70 30,-70 20,-40 -20,-40" fill="#3a3d44" />
        <polygon points="-90,-210 90,-210 120,-300 70,-350 -70,-350 -120,-300" fill="#cfd2d8" stroke="#555a66" strokeWidth={6} />
        <polygon points="-40,-320 -8,-320 -24,-280" fill="#0a0f1a" stroke="#222" strokeWidth={3} /><polygon points="8,-320 40,-320 24,-280" fill="#0a0f1a" stroke="#222" strokeWidth={3} />
        <line x1={0} y1={-350} x2={0} y2={-400} stroke="#bfc3cb" strokeWidth={5} /><circle cx={0} cy={-406} r={9} fill="#bfc3cb" />
        {landed && sinceTouch < 1.2 && <circle cx={0} cy={-150} r={14} fill="#46d7ff" opacity={0.9} />}
      </g>
      {/* mini DSKY: PROCEED hijau stabil */}
      <g transform="translate(60 150)" opacity={prog(f, 4, 16)}>
        <rect width={340} height={190} rx={14} fill="#1a1c21" stroke="#0a0b0e" strokeWidth={8} />
        <rect x={18} y={18} width={304} height={154} fill="#02100a" stroke="#0a0b0e" strokeWidth={5} />
        <text x={170} y={86} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={40} fill="#39ff6a">PROG 66</text>
        <text x={170} y={142} textAnchor="middle" fontFamily={IMPACT} fontSize={56} fill="#39ff6a" style={{filter: 'drop-shadow(0 0 8px #39ff6a)'}}>PROCEED</text>
      </g>
      <Actor x={170} y={1500} s={0.8} contact>
        <Stickman pose={cheer ? cheerPose(f) : talkPose(f)} frame={f} mouth={mouthAt(speaking(g), f)} eye={cheer ? 'happy' : wink ? 'wink' : 'normal'} />
      </Actor>
      <Vignette warm={0} />
      <Tag x={W / 2} y={520} text="THE EAGLE HAS LANDED" size={78} fill="#7dffa8" op={prog(g, T.s6.touch, T.s6.touch + 0.3) * (1 - prog(g, T.s6.zero - 0.3, T.s6.zero))} />
      <Tag x={W / 2} y={520} text="0 CRASH" size={150} fill="#ffd34d" op={prog(g, T.s6.zero, T.s6.zero + 0.25)} />
    </svg>
  );
};
