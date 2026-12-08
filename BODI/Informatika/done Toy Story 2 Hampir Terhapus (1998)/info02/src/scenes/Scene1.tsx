import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {surprisePose, pointPose} from '../poses';
import {Defs, Tag, Vignette, hash, mouthAt, W, H, FPS} from '../common';
import {CMD, ENTER_T, typeTimes} from '../timing';
import {speaking} from '../captions';
import {lerp, prog} from '../utils';

const T0 = 0;
const MONO = "'Courier New','Lucida Console',monospace";
const NAMES = ['woody', 'buzz', 'rex', 'sets', 'shaders', 'anim', 'models', 'textures', 'scenes', 'lighting'];
const rmLine = (i: number) => `rm /toystory2/${NAMES[i % NAMES.length]}/${NAMES[(i * 7 + 3) % NAMES.length].slice(0, 6)}_${(i * 37) % 99}.mdl`;
const LH = 31;

/** INFO02-C1 — Hook angka spesifik: Crash Zoom ke layar terminal Unix */
export const Scene1: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const enterF = ENTER_T * FPS;
  const typed = typeTimes().filter((x) => x <= t).length;
  const entered = f >= enterF;
  const crash = 1 - Math.pow(1 - Math.min(1, f / 20), 3);
  const s = f < 20 ? lerp(crash, 0, 1, 0.6, 1.5) : f < enterF + 14 ? 1.5 : lerp(f, enterF + 14, enterF + 110, 1.5, 1.0);
  const kick = f >= enterF && f < enterF + 12 ? 9 * Math.exp(-(f - enterF) / 4) : 0;
  const sh = {x: kick * Math.sin(f * 2.9), y: kick * Math.cos(f * 3.7)};
  const flick = 0.92 + 0.08 * hash(f);

  const fixed = ['IRIX 6.2 (pixar-srv01)', 'login: root', 'pixar-srv01# cd /', 'pixar-srv01# pwd', '/'];
  const cursor = Math.floor(f / 8) % 2 === 0 || typed > 0;
  const base = Math.floor((f - enterF) * 2.4);
  const frac = (((f - enterF) * 2.4) % 1) * LH;
  const lines: string[] = [];
  const SY = 495;
  const lineEls: React.ReactNode[] = [];
  if (!entered) {
    fixed.forEach((l, i) => lineEls.push(<text key={i} x={225} y={SY + i * LH} fontFamily={MONO} fontSize={28} fill="#39ff6a">{l}</text>));
    lineEls.push(<text key="cmd" x={225} y={SY + 5 * LH} fontFamily={MONO} fontSize={28} fill="#39ff6a">{`pixar-srv01# ${CMD.slice(0, typed)}${cursor ? '█' : ''}`}</text>);
  } else {
    for (let i = 0; i < 18; i++) lineEls.push(<text key={i} x={225} y={SY + i * LH - frac} fontFamily={MONO} fontSize={28} fill={i % 5 === 0 ? '#c8ffd6' : '#39ff6a'}>{rmLine(base + i)}</text>);
  }
  void lines;

  const surprised = f > enterF + 25;
  const pop = prog(f, enterF + 54, enterF + 70);
  const hundred = prog(f, 205, 218);

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <defs>
        <filter id="g"><feGaussianBlur stdDeviation="4" /></filter>
        <pattern id="scan" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="2" fill="#000" opacity="0.28" /></pattern>
        <radialGradient id="scr" cx="50%" cy="50%" r="70%"><stop offset="60%" stopColor="#000" stopOpacity="0" /><stop offset="100%" stopColor="#000" stopOpacity="0.55" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="#080b12" />
      <g transform={`translate(${sh.x} ${sh.y}) translate(540 720) scale(${s}) translate(-540 -720)`}>
        {/* studio gelap + monitor lain menyala di latar */}
        {[40, 700, 880].map((x, i) => <g key={x} opacity={0.5}><rect x={x} y={250 + i * 30} width={150} height={110} fill="#12304a" /><rect x={x + 8} y={258 + i * 30} width={134} height={94} fill="#1a5a7a" opacity={0.6} /></g>)}
        <rect y={1250} width={W} height={H - 1250} fill="#14141c" />
        <rect y={1250} width={W} height={14} fill="#2a2a36" />
        {/* monitor CRT */}
        <rect x={150} y={370} width={780} height={730} rx={50} fill="#cdc5ad" stroke="#7d765f" strokeWidth={10} />
        <rect x={190} y={410} width={700} height={640} rx={44} fill="#1a1a1a" />
        <rect x={205} y={425} width={670} height={610} rx={36} fill="#031a0a" />
        <clipPath id="scrclip"><rect x={205} y={425} width={670} height={610} rx={36} /></clipPath>
        <g opacity={flick} clipPath="url(#scrclip)">
          <g filter="url(#g)" opacity={0.7}>{lineEls}</g>
          {lineEls}
        </g>
        <rect x={205} y={425} width={670} height={610} rx={36} fill="url(#scan)" />
        <rect x={205} y={425} width={670} height={610} rx={36} fill="url(#scr)" />
        <rect x={400} y={1100} width={280} height={70} fill="#b9b19a" />
        <text x={540} y={1075} textAnchor="middle" fontFamily="Arial" fontWeight={700} fontSize={22} fill="#6b6450">SILICON GRAPHICS</text>
        {/* meja + keyboard */}
        <rect x={110} y={1200} width={860} height={70} rx={10} fill="#26262f" />
        {Array.from({length: 3}, (_, r) => Array.from({length: 22}, (_, c) => {
          const pressed = typed > 0 && !entered && (c + r * 7 + typed) % 9 === 0;
          return <rect key={`${r}${c}`} x={130 + c * 37} y={1208 + r * 18 + (pressed ? 2 : 0)} width={30} height={14} rx={3} fill={pressed ? '#7a7a88' : '#4a4a58'} />;
        }))}
        {/* Bodi menonton dari kiri */}
        <Actor x={175} y={1470} s={0.85} contact>
          <Stickman pose={surprised ? surprisePose(f) : pointPose(f, 100)} frame={f} mouth={mouthAt(speaking(T0 + t), f)} eye={surprised ? 'wide' : 'normal'} />
        </Actor>
      </g>
      {entered && <rect width={W} height={H} fill="#ff1e1e" opacity={0.18 * Math.max(0, Math.sin((f - enterF) * 0.5)) * Math.exp(-(f - enterF) / 60)} />}
      <Vignette warm={0} />
      <Tag x={W / 2} y={200} text="1998 • PIXAR" size={66} op={Math.min(1, f / 8) * (1 - prog(f, 120, 135))} />
      <Tag x={W / 2} y={260} text="9 KARAKTER" size={90} fill="#ffd34d" op={prog(t, 4.2, 4.5) * (1 - prog(t, 6.0, 6.3))} />
      {hundred > 0 && <Tag x={W / 2} y={330} text="90% LENYAP" size={150 * (0.7 + 0.3 * hundred + 0.1 * Math.sin(pop * Math.PI))} fill="#ff3b2f" op={hundred} />}
    </svg>
  );
};
