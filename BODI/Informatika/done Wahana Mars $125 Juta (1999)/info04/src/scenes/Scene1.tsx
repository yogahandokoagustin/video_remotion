import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {surprisePose, talkPose} from '../poses';
import {BodiInset, Defs, Tag, Vignette, hash, mouthAt, W, H, FPS} from '../common';
import {S1} from '../timing';
import {speaking} from '../captions';
import {lerp, prog} from '../utils';

const T0 = 0;
const MX = 540, MY = 2350, MR = 1500; // Mars

/** INFO04-C1 — Hook angka spesifik: Orbital push-in ke atmosfer Mars */
export const Scene1: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const z = lerp(f, 0, 386, 1.0, 1.65);
  const rot = lerp(f, 0, 386, -5, 6);
  const heat = 0.45 * prog(f, 10, 120) + 0.55 * prog(t, 7.6, 8.6);
  const sprk = f >= 40;
  const pop = prog(t, S1.popIn, S1.popIn + 0.3);
  const popK = pop * (1 + 0.12 * Math.sin(pop * Math.PI));
  const surprised = t >= S1.surprise;

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <defs>
        <radialGradient id="mars" cx="35%" cy="25%" r="85%"><stop offset="0%" stopColor="#e8723f" /><stop offset="55%" stopColor="#b44420" /><stop offset="100%" stopColor="#3a1209" /></radialGradient>
        <radialGradient id="heatG"><stop offset="0%" stopColor="#fff3b0" stopOpacity="1" /><stop offset="40%" stopColor="#ff5a1e" stopOpacity="0.8" /><stop offset="100%" stopColor="#ff2a00" stopOpacity="0" /></radialGradient>
        <linearGradient id="trail" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#ffd27a" stopOpacity="0.9" /><stop offset="100%" stopColor="#ff3a00" stopOpacity="0" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="#02030a" />
      <g transform={`translate(540 900) rotate(${rot}) scale(${z}) translate(-540 -900)`}>
        {Array.from({length: 80}, (_, i) => <circle key={i} cx={hash(i) * 1500 - 210} cy={hash(i + 99) * 1100 - 100} r={1 + hash(i + 7) * 2.4} fill="#fff" opacity={0.4 + 0.6 * Math.abs(Math.sin(f * 0.05 + i))} />)}
        {/* atmosfer + planet */}
        <circle cx={MX} cy={MY} r={MR + 70} fill="#ff8a4a" opacity={0.18 + 0.3 * heat} />
        <circle cx={MX} cy={MY} r={MR + 28} fill="#ffb27a" opacity={0.25 + 0.3 * heat} />
        <circle cx={MX} cy={MY} r={MR} fill="url(#mars)" />
        {[[260, 1000, 90], [700, 980, 60], [880, 1150, 110], [420, 1180, 70]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.35} fill="#7a2a14" opacity={0.55} />)}
        <path d="M 40 1010 Q 300 930 540 980 T 1040 940" fill="none" stroke="#f3c9a0" strokeWidth={10} opacity={0.4} />
        {/* jejak plasma + wahana */}
        <polygon points={`620,800 ${1300},${700 - 40 * heat} ${1300},${940 + 40 * heat} 620,860`} fill="url(#trail)" opacity={heat} />
        <circle cx={540} cy={830} r={260 * (0.4 + 0.6 * heat)} fill="url(#heatG)" opacity={0.95 * heat} />
        <g transform="translate(540 830) rotate(-8)">
          <rect x={-230} y={-34} width={150} height={68} fill="#1d3b8c" stroke="#0a1a4a" strokeWidth={5} />
          <rect x={80} y={-34} width={150} height={68} fill="#1d3b8c" stroke="#0a1a4a" strokeWidth={5} />
          {[-190, -150, -110, 120, 160, 200].map((x) => <line key={x} x1={x} y1={-34} x2={x} y2={34} stroke="#6f93ff" strokeWidth={3} />)}
          <rect x={-80} y={-48} width={160} height={96} rx={8} fill="#d9a62e" stroke="#6b4a08" strokeWidth={6} />
          <rect x={-60} y={-30} width={120} height={22} fill="#f4d27a" />
          <ellipse cx={0} cy={-70} rx={44} ry={16} fill="#e9e2d0" stroke="#7d765f" strokeWidth={4} />
          <rect x={-80} y={-48} width={160} height={96} rx={8} fill="#ff3a00" opacity={0.45 * heat} style={{mixBlendMode: 'screen'}} />
        </g>
        {sprk && Array.from({length: 18}, (_, i) => {
          const ph = ((f * 0.06 + hash(i)) % 1);
          const sx = 540 + (hash(i + 3) > 0.5 ? 150 : -150) + ph * 380 * (0.6 + hash(i + 8));
          const sy = 830 + (hash(i + 5) - 0.5) * 120 - ph * 90 * hash(i + 11) + ph * 60;
          return <line key={i} x1={sx} y1={sy} x2={sx + 36} y2={sy - 6} stroke="#fff3b0" strokeWidth={4} strokeLinecap="round" opacity={1 - ph} />;
        })}
      </g>
      {/* jendela Bodi */}
      {pop > 0 && (
        <BodiInset x={200} y={1230} r={150} scale={popK} id="ins1">
          <Actor x={200} y={1340} s={0.62} contact={false}>
            <Stickman pose={surprised ? surprisePose(f) : talkPose(f)} frame={f} mouth={mouthAt(speaking(T0 + t), f)} eye={surprised ? 'wide' : 'normal'} />
          </Actor>
        </BodiInset>
      )}
      <Vignette warm={0} />
      <Tag x={W / 2} y={190} text="23 SEPTEMBER 1999" size={68} op={prog(f, 6, 16)} />
      <Tag x={W / 2} y={360} text="$125 JUTA" size={170} fill="#ffd34d" op={prog(t, S1.price, S1.price + 0.25)} />
    </svg>
  );
};
