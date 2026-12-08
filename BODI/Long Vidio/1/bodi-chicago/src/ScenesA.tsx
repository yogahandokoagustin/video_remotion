import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman, Pose} from './Stickman';
import {IDLE} from './poses';
import {lerp, prog, track} from './utils';
import {Building, Cam, LiftRig, Mini, Panel, Svg, Txt, cue, mod, mouthAt, pop, reach} from './common';

type P = {g0: number};
const WIDE = {x: -400, width: 2800};

/* ═══ C01 Hook: gedung 750 ton terangkat, orang di dalam masih beraktivitas ═══ */
export const C1: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const lift = 130 * prog(f, cue('mengangkat', 1) - 20, 470);
  const fx = track(f, [[0, 960], [60, 960], [110, 1100], [250, 1100], [340, 960]]);
  const fy = track(f, [[0, 540], [60, 540], [110, 820], [250, 820], [340, 540]]);
  const z = track(f, [[0, 1], [60, 1], [110, 1.8], [250, 1.8], [340, 1]]);
  const yb = 790 - lift;
  const pose: Pose = {...IDLE, armR: 100, bendR: 4, armL: -10, bendL: 20, tilt: 3 * Math.sin(f * 0.2)};
  const happy = f > 300;
  return (
    <Svg>
      <defs>
        <linearGradient id="c1sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fd3ff" />
          <stop offset="1" stopColor="#f1fbff" />
        </linearGradient>
      </defs>
      <Cam z={z} fx={fx} fy={fy}>
        <rect {...WIDE} y={-300} height={1200} fill="url(#c1sky)" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <rect key={i} x={-100 + i * 330} y={520 + (i % 3) * 40} width={220} height={270 - (i % 3) * 40} fill="#9fb3d1" stroke="#7d93b5" strokeWidth={3} />
        ))}
        <rect {...WIDE} y={760} height={400} fill="#b8b3a6" />
        <rect {...WIDE} y={760} height={16} fill="#8d887b" />
        <LiftRig cx={1100} w={620} floors={4} lift={lift} f={f} groundY={790} guests />
        <g opacity={pop(f, cue('meter', 1))}>
          <line x1={1560} y1={790} x2={1560} y2={yb} stroke="#ff5a4d" strokeWidth={8} />
          <line x1={1540} y1={790} x2={1580} y2={790} stroke="#ff5a4d" strokeWidth={8} />
          <line x1={1540} y1={yb} x2={1580} y2={yb} stroke="#ff5a4d" strokeWidth={8} />
          <Txt x={1660} y={(790 + yb) / 2 + 14} size={56}>≈ 2 m</Txt>
        </g>
        <Txt x={1100} y={yb - 4 * 105 - 60} size={80} scale={pop(f, cue('750', 1))} fill="#ffd23f">750 ton</Txt>
        <Txt x={300} y={170} size={110} scale={pop(f, cue('1858,', 1))} fill="#fff">1858</Txt>
        <Actor x={380} y={820} s={1.05} contact>
          <Stickman pose={pose} frame={f} eye={happy ? 'happy' : 'wide'} mouth={mouthAt(g0 + f)} />
        </Actor>
      </Cam>
    </Svg>
  );
};

/* ═══ C02 Konteks: Chicago di atas rawa datar, nyaris sejajar Danau Michigan (palet sepia) ═══ */
export const C2: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const sway = (i: number) => Math.sin(f * 0.06 + i) * 6;
  const pose: Pose = {...IDLE, armR: 95, bendR: 8, armL: -6, tilt: 2 * Math.sin(f * 0.15)};
  const gap = pop(f, cue('sedikit', 2));
  return (
    <Svg filter="sepia(0.55) saturate(0.9)">
      <defs>
        <linearGradient id="c2sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bfe0f5" />
          <stop offset="1" stopColor="#f6f0df" />
        </linearGradient>
        <linearGradient id="c2lake" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3f8fc4" />
          <stop offset="1" stopColor="#1f5f94" />
        </linearGradient>
      </defs>
      <Cam z={track(f, [[0, 1.0], [252, 1.08]])} fx={960} fy={540}>
        <rect {...WIDE} y={-300} height={1100} fill="url(#c2sky)" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} x={120 + i * 105} y={560 - (i % 3) * 22} width={78} height={120 + (i % 3) * 22} fill="#8a7a66" stroke="#14141a" strokeWidth={3} />
        ))}
        <rect {...WIDE} y={680} height={400} fill="#7c8f4a" />
        <path d={`M 1180 680 L 2400 680 L 2400 1200 L 1000 1200 Z`} fill="url(#c2lake)" />
        <path d={`M 1180 686 Q 1300 ${680 + sway(0)} 1420 686 T 1700 686 T 2000 686`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.6} />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <ellipse key={i} cx={120 + i * 130} cy={740 + (i % 3) * 60} rx={70} ry={14} fill="#5a4a2a" opacity={0.7} />
        ))}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <g key={i} transform={`translate(${160 + i * 150} 720)`}>
            <line x1={0} y1={0} x2={sway(i)} y2={-120 - (i % 3) * 20} stroke="#3f6a2a" strokeWidth={8} strokeLinecap="round" />
            <ellipse cx={sway(i)} cy={-128 - (i % 3) * 20} rx={9} ry={24} fill="#6b4a2a" />
          </g>
        ))}
        <g opacity={gap}>
          <line x1={1100} y1={640} x2={1100} y2={720} stroke="#ff5a4d" strokeWidth={8} />
          <line x1={1080} y1={640} x2={1120} y2={640} stroke="#ff5a4d" strokeWidth={8} />
          <line x1={1080} y1={720} x2={1120} y2={720} stroke="#ff5a4d" strokeWidth={8} />
        </g>
        <Txt x={420} y={500} size={60} scale={pop(f, cue('rawa', 2))} fill="#fff">Rawa datar</Txt>
        <Txt x={1560} y={560} size={60} scale={pop(f, cue('Danau', 2))} fill="#fff">Danau Michigan</Txt>
        <Actor x={640} y={800} s={1.05} contact>
          <Stickman pose={pose} frame={f} mouth={mouthAt(g0 + f)} />
        </Actor>
      </Cam>
    </Svg>
  );
};

/* ═══ C03 Krisis: lautan lumpur merendam kereta kuda, air limbah terjebak ═══ */
const Horse: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => (
  <g transform={`translate(${x} ${y})`} stroke="#14141a" strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx={0} cy={-100} rx={86} ry={40} fill="#8a5a33" />
    <path d="M 60 -120 L 100 -190 L 140 -184 L 130 -150 L 90 -110 Z" fill="#8a5a33" />
    <ellipse cx={142} cy={-176} rx={30} ry={18} fill="#8a5a33" transform="rotate(25 142 -176)" />
    {[-60, -30, 40, 66].map((dx, i) => (
      <line key={i} x1={dx} y1={-66} x2={dx + Math.sin(t * 0.2 + i) * 6} y2={-4} stroke="#6a4222" strokeWidth={12} />
    ))}
    <path d="M -86 -110 Q -130 -90 -120 -50" fill="none" stroke="#2b2f3a" strokeWidth={8} />
  </g>
);

export const C3: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const mud = lerp(f, 20, 170, 840, 740);
  const pose: Pose = {...IDLE, armL: -50, bendL: 30, armR: 50, bendR: 30, tilt: -3, lean: -2};
  const anger = prog(f, 40, 90) * 0.4;
  return (
    <Svg>
      <Cam z={track(f, [[0, 1.0], [197, 1.06]])}>
        <rect {...WIDE} y={-300} height={1300} fill="#5b6672" />
        <rect {...WIDE} y={-300} height={700} fill="#434c57" opacity={0.6} />
        {[0, 1, 2, 3].map((i) => (
          <Building key={i} cx={150 + i * 560} yb={640} w={300} floors={3 + (i % 2)} fh={100} wall="#8a5a4a" side="#5e3b30" roof="#3a2620" f={f} />
        ))}
        <rect {...WIDE} y={640} height={500} fill="#6b5a44" />
        <Horse x={1380} y={mud + 20} t={f} />
        <g transform={`translate(1160 ${mud - 60})`}>
          <rect x={-100} y={-130} width={200} height={90} rx={10} fill="#a8774a" stroke="#14141a" strokeWidth={4} />
          <circle cx={-70} cy={-20} r={44} fill="#4a3a28" stroke="#14141a" strokeWidth={5} />
          <circle cx={70} cy={-20} r={44} fill="#4a3a28" stroke="#14141a" strokeWidth={5} />
        </g>
        {Array.from({length: 14}).map((_, i) => {
          const k = mod(f * 1.2 + i * 53, 160);
          return <circle key={i} cx={720 + ((i * 97) % 900)} cy={mud + 60 - k} r={6 + (i % 4) * 2} fill="#b8c24a" opacity={Math.max(0, 1 - k / 160) * pop(f, cue('limbah', 3) - 20)} />;
        })}
        <Actor x={420} y={mud - 10} s={1.05} contact>
          <Stickman pose={pose} frame={f} eye="angry" anger={anger} mouth={mouthAt(g0 + f)} />
        </Actor>
        <path d={`M -400 ${mud} ${Array.from({length: 30}).map((_, i) => `L ${-400 + i * 100} ${mud + Math.sin(f * 0.08 + i) * 10}`).join(' ')} L 2400 1200 L -400 1200 Z`} fill="#6b4a2a" stroke="#3f2c18" strokeWidth={6} />
        <Txt x={1500} y={mud - 190} size={54} scale={pop(f, cue('limbah', 3))} fill="#d4e157">air limbah</Txt>
        {Array.from({length: 90}).map((_, i) => {
          const x = mod(i * 37 + f * 4, 2100) - 100;
          const y = mod(i * 91 + f * 34, 1000) - 100;
          return <line key={i} x1={x} y1={y} x2={x - 10} y2={y + 34} stroke="#cfe6ff" strokeWidth={3} opacity={0.55} />;
        })}
      </Cam>
    </Svg>
  );
};

/* ═══ C04 Stakes: wabah 1854, enam dari seratus penduduk ═══ */
export const C4: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const six = cue('enam', 4);
  const pulse = 0.5 + 0.5 * Math.sin(f * 0.25);
  const pose: Pose = {...IDLE, armL: -40, bendL: 60, armR: 40, bendR: 60, tilt: 5 * Math.sin(f * 0.3)};
  return (
    <Svg>
      <rect {...WIDE} y={-100} height={1300} fill="#101a2e" />
      <Panel x={640} y={110} w={560} h={600}>
        <text x={920} y={170} textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={40} fill="#ff6b5f">Peta krisis 1854</text>
        {[0, 1, 2, 3, 4].map((r) => [0, 1, 2, 3, 4].map((c) => (
          <rect key={`${r}${c}`} x={680 + c * 100} y={200 + r * 100} width={80} height={80} rx={6} fill="#1d3557" stroke="#3b5b8c" strokeWidth={3} />
        )))}
        {[[720, 240], [920, 340], [1100, 260], [820, 540], [1040, 560], [760, 400]].map(([x, y], i) => (
          <g key={i}>
            <circle cx={x + 20} cy={y + 20} r={20 + 22 * pulse} fill="#ff2d2d" opacity={0.25 * pop(f, 10 + i * 8)} />
            <circle cx={x + 20} cy={y + 20} r={14} fill="#ff2d2d" opacity={pop(f, 10 + i * 8)} />
          </g>
        ))}
      </Panel>
      <Panel x={1260} y={110} w={560} h={600}>
        <text x={1540} y={170} textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={40} fill="#ffffff">Tiap 100 penduduk</text>
        {Array.from({length: 100}).map((_, i) => {
          const r = Math.floor(i / 10);
          const c = i % 10;
          const red = i < 6 && f >= six + i * 3;
          const x = 1310 + c * 48;
          const y = 220 + r * 46;
          return (
            <g key={i}>
              <circle cx={x} cy={y} r={11} fill={red ? '#ff2d2d' : '#e8eefc'} />
              <rect x={x - 7} y={y + 12} width={14} height={18} rx={4} fill={red ? '#ff2d2d' : '#9fb3d1'} />
            </g>
          );
        })}
        <Txt x={1540} y={760} size={130} scale={pop(f, six + 4)} fill="#ff4d3d">6%</Txt>
      </Panel>
      <Txt x={260} y={200} size={80} scale={pop(f, cue('1854', 4))} fill="#fff">1854</Txt>
      <Txt x={260} y={290} size={52} scale={pop(f, cue('tifus', 4))} fill="#ffb3a8">Tifus &amp; Kolera</Txt>
      <Actor x={300} y={850} s={1.05} contact>
        <Stickman pose={pose} frame={f} eye="wide" mouth={mouthAt(g0 + f)} />
      </Actor>
    </Svg>
  );
};

/* ═══ C05 Solusi ekstrem: pipa tak bisa ditanam -> jalanan ditimbun 1-3 meter ═══ */
export const C5: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const xMark = cue('ditanam', 5);
  const fill = prog(f, cue('ditimbun', 5), cue('tiga', 5) + 20);
  const lvl = 760 - fill * 270; // 3 m = 270 px
  const sink = prog(f, 20, xMark);
  const pose: Pose = {...IDLE, armR: 100, bendR: 6, tilt: 2};
  const ellis: Pose = {...IDLE};
  return (
    <Svg>
      <rect {...WIDE} y={-100} height={1300} fill="#a9d9f2" />
      <Cam z={1}>
        <rect {...WIDE} y={760} height={400} fill="#6b5a44" />
        <rect {...WIDE} y={760} height={20} fill="#9a9a9a" />
        <rect {...WIDE} y={800} height={260} fill="#7b5b3a" opacity={0.6} />
        {/* lapisan timbunan */}
        <rect x={900} y={lvl} width={700} height={760 - lvl} fill="#d8c08a" stroke="#14141a" strokeWidth={4} />
        <rect x={900} y={lvl - 14} width={700} height={16} fill="#9a9a9a" stroke="#14141a" strokeWidth={3} />
        {/* pipa pembuangan tenggelam di rawa */}
        <g transform={`translate(420 ${700 + 130 * sink})`}>
          <rect x={-160} y={-26} width={320} height={52} rx={26} fill="#8a96a5" stroke="#14141a" strokeWidth={5} />
          <ellipse cx={-160} cy={0} rx={14} ry={26} fill="#4a5360" />
        </g>
        <g opacity={pop(f, xMark)} stroke="#ff2d2d" strokeWidth={22} strokeLinecap="round">
          <line x1={330} y1={760} x2={510} y2={900} />
          <line x1={510} y1={760} x2={330} y2={900} />
        </g>
        {/* penggaris tiang ukur 1-3 m */}
        <rect x={1660} y={490} width={36} height={270} fill="#fff" stroke="#14141a" strokeWidth={4} />
        {[1, 2, 3].map((m) => (
          <g key={m}>
            <line x1={1640} y1={760 - m * 90} x2={1716} y2={760 - m * 90} stroke="#ff4d3d" strokeWidth={6} />
            <Txt x={1780} y={760 - m * 90 + 18} size={44}>{`${m} m`}</Txt>
          </g>
        ))}
        <Mini x={760} y={760} s={1.5} vest="#2f6b4a" hat="bowler" aR={80} aL={-20} />
        <g transform="translate(700 700)">
          <rect x={-8} y={-70} width={90} height={60} fill="#2a5db0" stroke="#fff" strokeWidth={3} />
          <polyline points="0,-30 30,-30 50,-50 74,-50" stroke="#fff" strokeWidth={3} fill="none" />
        </g>
        <Txt x={760} y={540} size={48} scale={pop(f, cue('Chesbrough', 5))} fill="#ffd23f">Ellis Chesbrough</Txt>
        <Actor x={250} y={780} s={1.05} contact>
          <Stickman pose={pose} frame={f} eye={f > xMark ? 'wide' : 'normal'} mouth={mouthAt(g0 + f)} />
        </Actor>
      </Cam>
    </Svg>
  );
};
