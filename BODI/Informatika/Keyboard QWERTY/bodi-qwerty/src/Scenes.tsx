import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman, Pose} from './Stickman';
import {IDLE} from './poses';
import {lerp, prog, track} from './utils';
import {Cam, FONT, Mini, Svg, Txt, cue, mod, mouthAt, pop, reach, rnd} from './common';

type P = {g0: number};
const WIDE = {x: -400, width: 1900};
const clamp = (v: number) => Math.max(0, Math.min(1, v));

/* ───── Mesin ketik: papan tombol A-B-C-D vs QWERTY ───── */
const ABC = [['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'], ['K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S'], ['T', 'U', 'V', 'W', 'X', 'Y', 'Z']];
const QWE = [['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'], ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'], ['Z', 'X', 'C', 'V', 'B', 'N', 'M']];

const Keycap: React.FC<{x: number; y: number; label: string; sx?: number; press?: number; hot?: boolean}> = ({x, y, label, sx = 1, press = 0, hot = false}) => (
  <g transform={`translate(${x} ${y + press})`}>
    <circle r={37} fill="#2b2f3a" stroke={hot ? '#ff2d2d' : '#c9a85c'} strokeWidth={hot ? 9 : 6} />
    <g transform={`scale(${sx} 1)`}>
      <circle r={30} fill="#f3ead2" />
      <text y={13} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={36} fill="#14141a">{label}</text>
    </g>
  </g>
);

const Typewriter: React.FC<{x: number; y: number; s?: number; f: number; morph?: number; stuck?: number; typing?: boolean}> = ({x, y, s = 1, f, morph = 0, stuck = 0, typing = false}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-210} y={-560} width={420} height={360} fill="#fffdf4" stroke="#14141a" strokeWidth={5} />
    {[0, 1, 2, 3, 4].map((i) => (
      <rect key={i} x={-170} y={-520 + i * 40} width={typing ? Math.min(340, 120 + mod(f * 5 + i * 70, 220)) : 220 + (i % 2) * 60} height={10} rx={5} fill="#8a8a8a" opacity={0.7} />
    ))}
    <rect x={-262} y={-232} width={524} height={54} rx={27} fill="#14141a" />
    <circle cx={-262} cy={-205} r={30} fill="#c9a85c" stroke="#14141a" strokeWidth={5} />
    <circle cx={262} cy={-205} r={30} fill="#c9a85c" stroke="#14141a" strokeWidth={5} />
    <path d="M -430 -150 L 430 -150 L 480 320 L -480 320 Z" fill="#2b2f3a" stroke="#14141a" strokeWidth={6} />
    <line x1={-430} y1={-150} x2={430} y2={-150} stroke="#c9a85c" strokeWidth={10} />
    {[0, 1, 2].map((r) =>
      ABC[r].map((_, c) => {
        const n = ABC[r].length;
        const k = clamp((morph - 0.03 * (r * 3 + c)) / 0.4);
        const isC = r === 0 && c === 2;
        return (
          <Keycap key={`${r}${c}`} x={(c - (n - 1) / 2) * 84} y={-70 + r * 95} label={k < 0.5 ? ABC[r][c] : QWE[r][c]} sx={Math.abs(Math.cos(k * Math.PI))} press={isC && stuck > 0 ? 12 : 0} hot={isC && stuck > 0} />
        );
      }),
    )}
    <rect x={-300} y={215} width={600} height={50} rx={14} fill="#f3ead2" stroke="#c9a85c" strokeWidth={6} />
  </g>
);

/* ───── Keranjang tuas besi (tampak atas): palu huruf menuju satu titik ───── */
const LETTERS = ['E', 'R', 'S', 'T', 'H', 'A', 'O', 'I', 'N'];
const Basket: React.FC<{x: number; y: number; s?: number; f: number; mode: 'idle' | 'type' | 'jam'; jam?: number}> = ({x, y, s = 1, f, mode, jam = 0}) => {
  const R = 300;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M ${-R - 40} 0 A ${R + 40} ${R + 40} 0 0 0 ${R + 40} 0`} fill="#1a1f29" stroke="#9aa3b2" strokeWidth={14} />
      <rect x={-130} y={-150} width={260} height={150} fill="#fffdf4" stroke="#14141a" strokeWidth={5} />
      {Array.from({length: 9}).map((_, i) => {
        const a = ((30 + i * 15) * Math.PI) / 180;
        const px = R * Math.cos(a);
        const py = R * Math.sin(a);
        const idle = 0.08 + 0.03 * Math.sin(f * 0.1 + i);
        let sw = idle;
        if (mode === 'type') {
          const ph = mod(f * 0.22 - i * 0.9, Math.PI * 2);
          sw = ph < Math.PI ? 0.06 + 0.88 * Math.sin(ph) ** 2 : idle;
        }
        if (mode === 'jam' && (i === 3 || i === 4)) sw = 0.06 + 0.87 * jam;
        const tx = px + (0 - px) * sw + (mode === 'jam' && jam >= 1 && i === 3 ? -6 : mode === 'jam' && jam >= 1 && i === 4 ? 6 : 0);
        const ty = py + (0 - py) * sw;
        const ang = (Math.atan2(0 - py, 0 - px) * 180) / Math.PI;
        const hot = mode === 'jam' && jam >= 1 && (i === 3 || i === 4);
        return (
          <g key={i}>
            <line x1={px} y1={py} x2={tx} y2={ty} stroke="#14141a" strokeWidth={22} strokeLinecap="round" />
            <line x1={px} y1={py} x2={tx} y2={ty} stroke={hot ? '#ff6b5f' : '#8f98a6'} strokeWidth={12} strokeLinecap="round" />
            <g transform={`translate(${tx} ${ty}) rotate(${ang - 90})`}>
              <rect x={-20} y={-26} width={40} height={50} rx={6} fill="#c0c8d4" stroke="#14141a" strokeWidth={4} />
              <text x={0} y={10} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill="#14141a" transform="rotate(180)">{LETTERS[i]}</text>
            </g>
            <circle cx={px} cy={py} r={14} fill="#c9a85c" stroke="#14141a" strokeWidth={4} />
          </g>
        );
      })}
      <circle cx={0} cy={0} r={26} fill="none" stroke="#e0182d" strokeWidth={6} opacity={0.9} />
    </g>
  );
};

/* ═══ C1 Hook: push-in ke tombol A-B-C-D, lalu berubah jadi QWERTY ═══ */
export const C1: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const q = cue('qwerty', 1);
  const morph = prog(f, q - 6, q + 50);
  const zoom = track(f, [[0, 1.0], [10, 1.0], [52, 2.6], [150, 2.6], [215, 1.0]]);
  const fx = track(f, [[0, 540], [52, 250], [150, 250], [215, 540]]);
  const fy = track(f, [[0, 960], [52, 925], [150, 925], [215, 960]]);
  const pose: Pose = {...IDLE, armR: 125, bendR: 0, armL: -10, bendL: 20, tilt: 8 * Math.sin(f * 0.12)};
  return (
    <Svg>
      <Cam z={zoom} fx={fx} fy={fy}>
        <rect {...WIDE} y={-300} height={2600} fill="#d8b98a" />
        <rect {...WIDE} y={1260} height={900} fill="#8a5a2a" />
        <Typewriter x={540} y={1000} s={1.15} f={f} morph={morph} stuck={f > 40 ? 1 : 0} typing={f < 160} />
      </Cam>
      <Actor x={850} y={1350} s={1.2} flip={-1} contact>
        <Stickman pose={pose} frame={f} eye="wink" mouth={mouthAt(g0 + f) * 0.8} />
      </Actor>
      <Txt x={540} y={260} size={120} scale={pop(f, cue('1868', 1))} fill="#fff">1868</Txt>
      <Txt x={540} y={400} size={84} scale={pop(f, q)} fill="#ffd23f">qwerty?</Txt>
    </Svg>
  );
};

/* ═══ C2 Bengkel Sholes: Bodi mencatat, mesin ketik berhuruf abjad ═══ */
export const C2: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const tA = cue('abjad', 2);
  const nod = f > tA && f < tA + 45 ? 6 * Math.sin((f - tA) * 0.3) : 0;
  const R = reach('R', 72, -232);
  const pose: Pose = {...IDLE, armR: R.a + 4 * Math.sin(f * 0.5), bendR: R.b, armL: -12, bendL: 20, tilt: nod};
  return (
    <Svg>
      <Cam z={1.0} dx={track(f, [[0, 140], [213, -140]])}>
        <rect {...WIDE} y={-300} height={2600} fill="#b88a5a" />
        <rect {...WIDE} y={-300} height={900} fill="#9a6e44" />
        <path d="M 360 520 L 360 300 Q 360 140 540 140 Q 720 140 720 300 L 720 520 Z" fill="#ffe9a8" stroke="#6b4423" strokeWidth={14} />
        {[0, 1, 2].map((i) => (
          <polygon key={i} points={`${420 + i * 90},300 ${470 + i * 90},300 ${420 + i * 90 - 160},900 ${470 + i * 90 - 220},900`} fill="#fff3b0" opacity={0.16} />
        ))}
        {[0, 1].map((i) => (
          <rect key={i} x={760 + i * 10} y={380 + i * 170} width={380} height={18} fill="#5a3a1c" />
        ))}
        {[0, 1, 2].map((i) => (
          <rect key={i} x={800 + i * 110} y={310} width={70} height={70} rx={10} fill={['#6a8a5a', '#c0463a', '#4a6a9a'][i]} stroke="#14141a" strokeWidth={4} />
        ))}
        <rect {...WIDE} y={1230} height={900} fill="#8a5a2a" stroke="#14141a" strokeWidth={5} />
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1={-400} y1={1290 + i * 100} x2={1500} y2={1290 + i * 100} stroke="#6b4423" strokeWidth={3} />
        ))}
        <Typewriter x={560} y={980} s={1.0} f={f} morph={0} typing />
        <g opacity={pop(f, tA)}>
          <rect x={90} y={430} width={420} height={110} rx={12} fill="#f6efe0" stroke="#14141a" strokeWidth={5} />
          <text x={300} y={500} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={44} fill="#14141a">a b c d e f g …</text>
        </g>
        <Actor x={230} y={1350} s={1.2} contact>
          <Stickman pose={pose} frame={f} eye={f > tA ? 'happy' : 'normal'} mouth={mouthAt(g0 + f) * 0.8} />
          <g transform="translate(72 -232) rotate(-14)">
            <rect x={-10} y={-100} width={130} height={110} fill="#f6efe0" stroke="#14141a" strokeWidth={4} />
            {[-76, -56, -36, -16].map((y) => (
              <line key={y} x1={4} y1={y} x2={102} y2={y} stroke="#8a7a5a" strokeWidth={3} />
            ))}
          </g>
        </Actor>
      </Cam>
      <Txt x={540} y={250} size={64} scale={pop(f, cue('Christopher', 2))} fill="#fff">christopher sholes</Txt>
      <Txt x={540} y={340} size={56} scale={pop(f, cue('Christopher', 2) + 6)} fill="#ffd23f">milwaukee, 1868</Txt>
    </Svg>
  );
};

/* ═══ C3 Batang huruf bertabrakan, juru ketik menertawakan usul QWERTY ═══ */
export const C3: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const tJ = cue('bertabrakan', 3);
  const tB = cue('bodi', 3);
  const tL = cue('menertawakannya', 3) - 8;
  const jam = prog(f, tJ - 14, tJ + 4);
  const shake = f >= tJ && f < tJ + 24 ? Math.sin(f * 2.9) * 12 * (1 - (f - tJ) / 24) : 0;
  const laugh = prog(f, tL, tL + 6);
  const sigh = prog(f, tB, tB + 20);
  const R = reach('R', 72, -232);
  const pose: Pose = {...IDLE, armR: R.a, bendR: R.b, armL: -12, bendL: 20, tilt: -5 * sigh};
  return (
    <Svg>
      <Cam z={1.0} dx={shake} dy={shake * 0.4}>
        <rect {...WIDE} y={-300} height={2600} fill="#c9b89a" />
        <rect {...WIDE} y={-300} height={1000} fill="#b0a082" />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={80 + i * 340} y={160} width={200} height={260} fill="#ffe9a8" stroke="#6b4423" strokeWidth={8} />
        ))}
        <rect {...WIDE} y={1190} height={900} fill="#8a5a2a" stroke="#14141a" strokeWidth={5} />
        <Typewriter x={600} y={1010} s={0.72} f={f} typing={f < tJ} />
        <g opacity={1 - 0.0 * laugh}>
          <circle cx={560} cy={540} r={330} fill="rgba(20,24,31,0.55)" />
          <Basket x={560} y={440} s={0.62} f={f} mode={f < tJ - 14 ? 'type' : 'jam'} jam={jam} />
        </g>
        <Mini x={880} y={1360} s={2.3} flip={-1} vest="#3d6fb5" hat="cap" hatColor="#2f6b4a" face={laugh > 0.5 ? 'laugh' : 'worry'} aL={f < tJ ? 70 + 30 * Math.sin(f * 0.9) : -30} aR={f < tJ ? 70 - 30 * Math.sin(f * 0.9) : 90 + 30 * Math.sin(f * 0.5) * laugh} rot={laugh * 3 * Math.sin(f * 0.6)} />
        {f > tL - 20 && (
          <Mini x={1010} y={1360} s={2.0} flip={-1} vest="#e0463a" hat="bowler" face="laugh" aL={-60} aR={100 + 40 * Math.sin(f * 0.7)} rot={4 * Math.sin(f * 0.55)} />
        )}
        <Actor x={250} y={1350} s={1.2} contact>
          <Stickman pose={pose} frame={f} eye={sigh > 0.5 ? 'happy' : 'normal'} mouth={mouthAt(g0 + f) * 0.7} />
          <g transform="translate(72 -232) rotate(-14)" opacity={pop(f, tB)}>
            <rect x={-10} y={-110} width={150} height={120} fill="#f6efe0" stroke="#14141a" strokeWidth={4} />
            <text x={65} y={-40} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill="#14141a">qwerty</text>
          </g>
        </Actor>
      </Cam>
      {f >= tJ && f < tJ + 30 && <rect {...WIDE} y={-300} height={2600} fill="#fff" opacity={0.5 * (1 - (f - tJ) / 30)} />}
    </Svg>
  );
};

/* ═══ C4 Makro keranjang tuas: dua palu besi terkunci di satu titik ═══ */
export const C4: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const tS = cue('mengayunkan', 4);
  const tT = cue('titik', 4);
  const jam = prog(f, tT - 18, tT + 2);
  const mode = f < tS ? 'idle' : f < tT - 18 ? 'type' : 'jam';
  const gl = Math.max(0, Math.sin(prog(f, 10, 44) * Math.PI));
  const pose: Pose = {...IDLE, armR: 125, bendR: 0, armL: -10, bendL: 20, tilt: -2};
  const flash = f >= tT && f < tT + 12 ? 1 - (f - tT) / 12 : 0;
  return (
    <Svg>
      <Cam z={track(f, [[0, 1.0], [206, 1.25]])} fx={540} fy={1000}>
        <rect {...WIDE} y={-300} height={2600} fill="#0f131a" />
        <Basket x={540} y={760} s={1.5} f={f} mode={mode} jam={jam} />
        {jam >= 1 &&
          Array.from({length: 8}).map((_, i) => {
            const k = mod(f * 3 + i * 9, 30);
            return <line key={i} x1={540} y1={790} x2={540 + Math.cos(i * 0.8) * (20 + k * 3)} y2={790 + Math.sin(i * 0.8) * (20 + k * 3)} stroke="#ffd23f" strokeWidth={6} strokeLinecap="round" opacity={1 - k / 30} />;
          })}
      </Cam>
      <Txt x={540} y={300} size={72} scale={pop(f, cue('palu', 4))} fill="#c0c8d4">palu besi</Txt>
      <Txt x={540} y={420} size={90} scale={pop(f, tT)} fill="#ff6b5f">satu titik!</Txt>
      <Actor x={880} y={1350} s={1.15} flip={-1} contact>
        <Stickman pose={pose} frame={f} eye="wide" mouth={mouthAt(g0 + f)} />
        <g transform={`translate(26 -294) rotate(${gl * 90}) scale(${gl * 1.8})`}>
          <polygon points="0,-34 7,-7 34,0 7,7 0,34 -7,7 -34,0 -7,-7" fill="#ffffff" stroke="#ff6b5f" strokeWidth={3} />
        </g>
      </Actor>
      <rect {...WIDE} y={-300} height={2600} fill="#fff" opacity={flash * 0.6} />
    </Svg>
  );
};

/* ═══ C5 Analogi satu pintu sempit vs susunan QWERTY yang memisahkan pasangan huruf ═══ */
const Arm: React.FC<{px: number; py: number; cx: number; cy: number; sw: number; letter: string}> = ({px, py, cx, cy, sw, letter}) => {
  const tx = px + (cx - px) * sw;
  const ty = py + (cy - py) * sw;
  const ang = (Math.atan2(cy - py, cx - px) * 180) / Math.PI;
  return (
    <g>
      <line x1={px} y1={py} x2={tx} y2={ty} stroke="#14141a" strokeWidth={22} strokeLinecap="round" />
      <line x1={px} y1={py} x2={tx} y2={ty} stroke="#8f98a6" strokeWidth={12} strokeLinecap="round" />
      <g transform={`translate(${tx} ${ty}) rotate(${ang - 90})`}>
        <rect x={-22} y={-28} width={44} height={54} rx={6} fill="#c0c8d4" stroke="#14141a" strokeWidth={4} />
        <text x={0} y={12} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={32} fill="#14141a" transform="rotate(180)">{letter}</text>
      </g>
      <circle cx={px} cy={py} r={14} fill="#c9a85c" stroke="#14141a" strokeWidth={4} />
    </g>
  );
};

export const C5: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const tR = cue('berlari', 5);
  const tM = cue('macet', 5);
  const tB = tM - 10;
  const bump = f >= tB;
  const lx = lerp(f, tR, tB, -160, 400) - (bump ? 40 * prog(f, tB, tB + 14) : 0);
  const rx = lerp(f, tR, tB, 1240, 680) + (bump ? 40 * prog(f, tB, tB + 14) : 0);
  const tP = cue('memisahkan', 5);
  const pose: Pose = {...IDLE, armR: 95, bendR: 4, armL: -10, bendL: 18, tilt: 2};
  const strike = (i: number) => {
    const ph = mod(f * 0.2 + i * 1.6, Math.PI * 2);
    return ph < Math.PI ? 0.08 + 0.84 * Math.sin(ph) ** 2 : 0.08;
  };
  const C = {x: 540, y: 1290};
  return (
    <Svg>
      <rect x={0} y={0} width={1080} height={950} fill="#d9e6f2" />
      <rect x={0} y={700} width={1080} height={250} fill="#a9b6c4" />
      <rect x={430} y={300} width={220} height={560} fill="#6b4423" stroke="#14141a" strokeWidth={8} />
      <rect x={462} y={332} width={156} height={528} fill="#14181f" />
      <Mini x={lx} y={850} s={2.4} vest="#e0463a" hat="cap" face={bump ? 'worry' : 'neutral'} aL={-50 + 50 * Math.sin(f * 0.7)} aR={50 - 50 * Math.sin(f * 0.7)} />
      <Mini x={rx} y={850} s={2.4} flip={-1} vest="#2d9cdb" hat="bowler" face={bump ? 'worry' : 'neutral'} aL={-50 + 50 * Math.sin(f * 0.7 + 1)} aR={50 - 50 * Math.sin(f * 0.7 + 1)} />
      {bump && [0, 1, 2, 3].map((i) => (
        <polygon key={i} points="0,-26 8,-8 28,-8 12,4 18,24 0,12 -18,24 -12,4 -28,-8 -8,-8" transform={`translate(${540 + Math.cos(i * 1.6 + f * 0.1) * 120} ${560 + Math.sin(i * 1.6 + f * 0.1) * 70}) scale(${pop(f, tB + i * 3)})`} fill="#ffd23f" stroke="#14141a" strokeWidth={3} />
      ))}
      <Txt x={540} y={210} size={110} scale={pop(f, tM)} fill="#ff4d3d">macet!</Txt>
      <rect x={0} y={950} width={1080} height={970} fill="#12161d" />
      <rect x={440} y={1170} width={200} height={110} fill="#fffdf4" stroke="#14141a" strokeWidth={5} />
      <Arm px={110} py={1660} cx={C.x} cy={C.y} sw={strike(0)} letter="t" />
      <Arm px={230} py={1800} cx={C.x} cy={C.y} sw={strike(1)} letter="e" />
      <Arm px={970} py={1660} cx={C.x} cy={C.y} sw={strike(2) } letter="h" />
      <Arm px={850} py={1800} cx={C.x} cy={C.y} sw={strike(3)} letter="r" />
      <circle cx={C.x} cy={C.y} r={24} fill="none" stroke="#3ecf5a" strokeWidth={6} />
      <g transform={`translate(270 1070) scale(${pop(f, tP)})`}>
        <rect x={-170} y={-44} width={340} height={88} rx={44} fill="#2d9cdb" stroke="#fff" strokeWidth={6} />
        <text x={0} y={15} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={42} fill="#fff">t · e (kiri)</text>
      </g>
      <g transform={`translate(810 1070) scale(${pop(f, tP + 6)})`}>
        <rect x={-170} y={-44} width={340} height={88} rx={44} fill="#e0463a" stroke="#fff" strokeWidth={6} />
        <text x={0} y={15} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={42} fill="#fff">h · r (kanan)</text>
      </g>
      <rect x={0} y={942} width={1080} height={16} fill="#fff" />
      <Actor x={170} y={985} s={0.95}>
        <Stickman pose={pose} frame={f} eye={f > tP ? 'happy' : 'wide'} mouth={mouthAt(g0 + f) * 0.8} />
        <g transform={`translate(0 -470) scale(${pop(f, tP)})`}>
          <circle r={36} fill="#ffe46b" stroke="#14141a" strokeWidth={5} />
          <rect x={-13} y={32} width={26} height={18} fill="#9aa3b2" stroke="#14141a" strokeWidth={4} />
        </g>
      </Actor>
    </Svg>
  );
};

/* ═══ C6 Klimaks: mesin ketik 1873 berubah menjadi layar QWERTY ponsel (hard cut) ═══ */
export const C6: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const tL = cue('layar', 6);
  const m = prog(f, tL - 30, tL + 30);
  const tapped = Math.floor(f / 4) % 26;
  const pose: Pose = {...IDLE, armL: 95 + 14 * Math.sin(f * 0.9), bendL: 20, armR: 95 - 14 * Math.sin(f * 0.9), bendR: 20, tilt: 3 * Math.sin(f * 0.2)};
  return (
    <Svg>
      <defs>
        <linearGradient id="c6bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d8b98a" />
          <stop offset="1" stopColor="#7fb8ff" />
        </linearGradient>
        <linearGradient id="c6scr" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0f1d3a" />
          <stop offset="1" stopColor="#1f4c9a" />
        </linearGradient>
      </defs>
      <rect {...WIDE} y={-300} height={2600} fill="url(#c6bg)" />
      <g opacity={1 - m} transform={`translate(0 ${-30 * m})`}>
        <Typewriter x={540} y={940} s={1.0} f={f} morph={1} typing />
      </g>
      <g opacity={m} transform={`translate(700 ${880 + 40 * (1 - m)}) scale(${0.8 + 0.2 * m})`}>
        <rect x={-230} y={-410} width={460} height={820} rx={56} fill="#14141a" stroke="#9aa3b2" strokeWidth={8} />
        <rect x={-206} y={-386} width={412} height={772} rx={40} fill="url(#c6scr)" />
        <rect x={-170} y={-340} width={340} height={80} rx={18} fill="rgba(255,255,255,0.14)" />
        <text x={-150} y={-286} fontFamily={FONT} fontWeight={900} fontSize={34} fill="#fff">{'qwerty'.slice(0, 1 + (Math.floor(f / 6) % 6))}</text>
        {[0, 1, 2].map((r) =>
          [
            ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
            ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
            ['z', 'x', 'c', 'v', 'b', 'n', 'm'],
          ][r].map((ch, c, arr) => {
            const idx = r === 0 ? c : r === 1 ? 10 + c : 19 + c;
            const on = idx % 26 === tapped;
            return (
              <g key={ch} transform={`translate(${(c - (arr.length - 1) / 2) * 38} ${40 + r * 78})`}>
                <rect x={-17} y={-26} width={34} height={56} rx={8} fill={on ? '#ffd23f' : '#e9eef7'} stroke="#14141a" strokeWidth={2} />
                <text y={8} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={22} fill="#14141a">{ch}</text>
              </g>
            );
          }),
        )}
        {m > 0.7 && <circle cx={0} cy={0} r={300} fill="none" stroke="#7fd0ff" strokeWidth={6} opacity={0.35 * Math.sin(f * 0.2) ** 2} />}
      </g>
      <Txt x={540} y={250} size={130} scale={pop(f, cue('1873', 6))} fill="#fff">1873</Txt>
      <Actor x={270} y={1350} s={1.2} contact>
        <Stickman pose={pose} frame={f} eye="happy" mouth={mouthAt(g0 + f)} />
      </Actor>
    </Svg>
  );
};
