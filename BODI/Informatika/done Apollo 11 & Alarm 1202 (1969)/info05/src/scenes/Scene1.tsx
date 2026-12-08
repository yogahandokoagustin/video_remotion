import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {cheerPose, surprisePose, talkPose} from '../poses';
import {BodiInset, Defs, Tag, Vignette, hash, mouthAt, W, H, FPS, IMPACT} from '../common';
import {T} from '../timing';
import {speaking} from '../captions';
import {lerp, prog} from '../utils';

const T0 = 0;
const MONO = "'Courier New',monospace";
const GREEN = '#39ff6a';

const Reg: React.FC<{y: number; v: string; on: boolean}> = ({y, v, on}) => (
  <g>
    <line x1={400} y1={y + 14} x2={680} y2={y + 14} stroke="#0f3a1c" strokeWidth={2} />
    <text x={672} y={y} textAnchor="end" fontFamily={MONO} fontWeight={700} fontSize={46} fill={GREEN} opacity={on ? 1 : 0.15} style={{letterSpacing: 8}}>{v}</text>
  </g>
);

/** INFO05-C1 — Hook angka spesifik: push-in cepat ke layar DSKY '1202' di kokpit LM */
export const Scene1: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const g = T0 + t;
  const z = f < 45 ? lerp(1 - Math.pow(1 - f / 45, 3), 0, 1, 0.7, 1.42) : lerp(f, 45, 408, 1.42, 1.5);
  const alarm = g >= T.s1.alarm;
  const blink = Math.floor(f / 7) % 2 === 0;
  const surprised = g >= T.s1.surprised && g < T.s1.happy;
  const happy = g >= T.s1.happy;
  const pop = prog(g, T.s1.popIn, T.s1.popIn + 0.3);
  const popK = pop * (1 + 0.12 * Math.sin(pop * Math.PI));
  const fuelOn = g >= T.s1.fuel;
  const shake = 2.2 * Math.sin(f * 1.9) * (f > 45 ? 1 : 0);

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <rect width={W} height={H} fill="#07090d" />
      <g transform={`translate(${shake} ${shake * 0.6}) translate(540 1000) scale(${z}) translate(-540 -1000)`}>
        {/* jendela segitiga + permukaan Bulan + debu */}
        <polygon points="260,120 820,120 540,640" fill="#02040a" stroke="#4a4f58" strokeWidth={14} />
        <clipPath id="win1"><polygon points="260,120 820,120 540,640" /></clipPath>
        <g clipPath="url(#win1)">
          <rect x={200} y={470} width={700} height={200} fill="#6b6b6f" />
          {Array.from({length: 40}, (_, i) => <circle key={i} cx={300 + hash(i) * 480 + 30 * Math.sin(f * 0.1 + i)} cy={420 + ((hash(i + 5) * 260 + f * (3 + hash(i) * 5)) % 260)} r={3 + hash(i + 2) * 7} fill="#cfcfd4" opacity={0.2 + 0.5 * hash(i + 9)} />)}
          <circle cx={600} cy={260} r={26} fill="#4aa3ff" opacity={0.9} />
        </g>
        {/* panel instrumen */}
        <rect x={60} y={650} width={960} height={1200} rx={20} fill="#2d3036" stroke="#0a0b0e" strokeWidth={10} />
        {Array.from({length: 14}, (_, i) => <circle key={i} cx={110 + (i % 7) * 140} cy={720 + Math.floor(i / 7) * 40} r={9} fill="#14171c" stroke="#555a66" strokeWidth={3} />)}
        {/* lampu MASTER ALARM */}
        <g transform="translate(790 800) scale(0.8)">
          <polygon points="0,0 120,0 60,100" fill={alarm && blink ? '#ff3b2f' : '#4a1410'} stroke="#000" strokeWidth={6} />
          {alarm && blink && <circle cx={60} cy={30} r={90} fill="url(#glowAmber)" opacity={0.7} style={{mixBlendMode: 'screen'}} />}
          <text x={60} y={140} textAnchor="middle" fontFamily="Arial Black, sans-serif" fontSize={22} fill="#c9ced6">MASTER ALARM</text>
        </g>
        {/* gauge bahan bakar */}
        <g transform="translate(268 960)">
          <rect x={-40} y={-120} width={80} height={300} rx={10} fill="#0d0f13" stroke="#555a66" strokeWidth={6} />
          <rect x={-30} y={60 - (fuelOn ? 0 : 140)} width={60} height={fuelOn ? 110 : 250} fill={fuelOn ? '#ff3b2f' : '#39ff6a'} opacity={fuelOn && blink ? 1 : 0.7} />
          <text x={0} y={-215} textAnchor="middle" fontFamily="Arial Black, sans-serif" fontSize={26} fill="#c9ced6">FUEL</text>
          <text x={0} y={-150} textAnchor="middle" fontFamily={IMPACT} fontSize={46} fill={fuelOn ? '#ff6b5e' : '#7dffa8'} opacity={fuelOn ? 1 : 0.3}>25 SEC</text>
        </g>
        {/* DSKY */}
        <rect x={330} y={760} width={420} height={600} rx={14} fill="#1a1c21" stroke="#0a0b0e" strokeWidth={8} />
        {[0, 1, 2, 3].map((r) => [0, 1].map((c) => <rect key={`${r}${c}`} x={350 + c * 90} y={780 + r * 38} width={78} height={28} fill={alarm && r === 0 && c === 0 && blink ? '#ffcf4a' : '#3a3d44'} />))}
        <rect x={380} y={790} width={350} height={300} fill="#02100a" stroke="#0a0b0e" strokeWidth={6} />
        <text x={400} y={832} fontFamily={MONO} fontWeight={700} fontSize={26} fill={GREEN} opacity={0.8}>PROG 63  V05 N09</text>
        <Reg y={900} v={alarm ? '01202' : '00063'} on={!alarm || blink} />
        <Reg y={970} v="00000" on />
        <Reg y={1040} v="+00000" on />
        <rect x={380} y={790} width={350} height={300} fill={GREEN} opacity={alarm && blink ? 0.08 : 0.03} />
        {Array.from({length: 12}, (_, i) => <rect key={i} x={370 + (i % 4) * 90} y={1110 + Math.floor(i / 3) * 62} width={70} height={46} rx={6} fill="#2a2d34" stroke="#0a0b0e" strokeWidth={4} />)}
      </g>
      <BodiInset x={190} y={1230} r={140} scale={popK} id="ins1">
        <Actor x={190} y={1340} s={0.62} contact={false}>
          <Stickman pose={happy ? cheerPose(f) : surprised ? surprisePose(f) : talkPose(f)} frame={f} mouth={mouthAt(speaking(g), f)} eye={happy ? 'happy' : surprised ? 'wide' : 'normal'} />
        </Actor>
      </BodiInset>
      <Vignette warm={0} />
      <Tag x={W / 2} y={200} text="APOLLO 11 • 1969" size={66} op={prog(f, 4, 14) * (1 - prog(g, T.s1.fuel - 0.2, T.s1.fuel))} />
      <Tag x={W / 2} y={230} text="SISA 25 DETIK" size={110} fill="#ff6b5e" op={prog(g, T.s1.fuel, T.s1.fuel + 0.2) * (1 - prog(g, T.s1.alarm - 0.3, T.s1.alarm))} />
      <Tag x={W / 2} y={230} text="MASTER ALARM!" size={110} fill="#ffd34d" op={prog(g, T.s1.alarm, T.s1.alarm + 0.2) * (1 - prog(g, T.s1.hand - 0.3, T.s1.hand))} />
      <Tag x={W / 2} y={230} text="KODE RAJUTAN TANGAN" size={84} fill="#7dffa8" op={prog(g, T.s1.hand, T.s1.hand + 0.3)} />
    </svg>
  );
};
