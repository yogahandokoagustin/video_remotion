import React from 'react';
import {useCurrentFrame, useVideoConfig, spring} from 'remotion';
import {Actor, Stickman, Pose, handOf} from './Stickman';
import {IDLE} from './poses';
import {lerp, prog, track, H, W} from './utils';
import {Binoculars, Cam, FONT, Kingfisher, OldTrain, SfxTag, Svg, Train500, mod, mouthAt, reach} from './common';

type SceneProps = {g0: number};
const WIDE = {x: -700, width: 2500};

/* ───────────── C1: Hook, fast tracking 15 m nose ───────────── */
export const Scene1: React.FC<SceneProps> = ({g0}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const scroll = mod(f * 46, 360);
  const sc = f * 46;
  const grow = prog(f, 118, 160);
  const labelPop = f >= 150 ? spring({frame: f - 150, fps, config: {damping: 8, stiffness: 220, mass: 0.5}}) : 0;
  const pose: Pose = {...IDLE, armR: 112, bendR: 0, armL: -14, bendL: 24, lean: 2, tilt: 5 * Math.sin(f * 0.28)};
  const hand = handOf(pose, 'R');
  const sway = Math.sin(f * 0.35) * 3;
  return (
    <Svg>
      <defs>
        <linearGradient id="s1sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6cc4ff" />
          <stop offset="1" stopColor="#eaf7ff" />
        </linearGradient>
      </defs>
      <Cam z={track(f, [[0, 1.2], [150, 1.04], [330, 1.0]])} x={track(f, [[0, -40], [330, 0]])}>
        <rect {...WIDE} y={-300} height={1700} fill="url(#s1sky)" />
        <g transform={`translate(${-sc * 0.012} 0)`}>
          <polygon points="-700,1100 -200,900 200,1100" fill="#7f9ccc" />
          <polygon points="-100,1100 380,520 860,1100" fill="#6e86b3" />
          <polygon points="270,660 380,520 490,660 440,640 380,670 320,640" fill="#fff" />
          <polygon points="700,1100 1100,820 1600,1100" fill="#7f9ccc" />
        </g>
        <rect {...WIDE} y={1040} height={200} fill="#58a85a" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={i} transform={`translate(${i * 220 - mod(f * 23, 220)} 0)`}>
            <rect x={0} y={1030} width={18} height={70} fill="#6b4a2b" />
            <circle cx={9} cy={1010} r={52} fill="#3f8f45" />
          </g>
        ))}
        <rect {...WIDE} y={1235} height={150} fill="#8a8f98" />
        <rect {...WIDE} y={1232} height={8} fill="#c9ced6" />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i} transform={`translate(${i * 360 - scroll} 0)`}>
            <rect x={0} y={780} width={16} height={460} fill="#4a4f59" />
            <rect x={-40} y={830} width={96} height={12} fill="#4a4f59" />
          </g>
        ))}
        <path d="M -700 836 Q 540 880 1800 836" stroke="#2b2f3a" strokeWidth={4} fill="none" />
        <g transform={`translate(60 ${1235 + sway})`}>
          <Train500 />
        </g>
        {[0, 1, 2, 3, 4, 5].map((k) => (
          <rect key={k} x={mod(k * 317 - f * 95, 1900) - 400} y={700 + k * 85} width={260} height={5} rx={2} fill="#ffffff" opacity={0.55} />
        ))}
        {/* braket 15 m */}
        <g>
          <line x1={60} y1={1000} x2={60 + 520 * grow} y2={1000} stroke="#ff5a4d" strokeWidth={10} strokeLinecap="round" />
          <line x1={60} y1={975} x2={60} y2={1025} stroke="#ff5a4d" strokeWidth={10} strokeLinecap="round" />
          <line x1={580} y1={975} x2={580} y2={1025} stroke="#ff5a4d" strokeWidth={10} strokeLinecap="round" opacity={grow > 0.98 ? 1 : 0} />
          <g transform={`translate(320 930) scale(${labelPop})`}>
            <text textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={96} fill="#fff" stroke="#000" strokeWidth={16} paintOrder="stroke" strokeLinejoin="round">15 m</text>
          </g>
        </g>
        <rect {...WIDE} y={1360} height={700} fill="#cfc8bb" />
        <rect {...WIDE} y={1360} height={22} fill="#a59f92" />
        <rect {...WIDE} y={1396} height={10} fill="#e8c43a" />
        <Actor x={900} y={1450} flip={-1} contact>
          <Stickman pose={pose} frame={f} eye="wide" mouth={mouthAt(g0 + f)} />
          <g transform={`translate(${hand.x} ${hand.y}) rotate(-20)`}>
            <Binoculars />
          </g>
        </Actor>
      </Cam>
      <SfxTag f={f} at={4} text="WHOOSH!" x={330} y={640} rot={-10} size={100} color="#ffffff" />
      <SfxTag f={f} at={62} text="POP!" x={700} y={700} rot={8} size={90} />
    </Svg>
  );
};

/* ───────────── C2: ledakan sonik terowongan 70 dB ───────────── */
const House: React.FC<{x: number; color: string; dx: number}> = ({x, color, dx}) => (
  <g transform={`translate(${x + dx} 1300)`}>
    <rect x={0} y={-130} width={170} height={130} fill={color} stroke="#14141a" strokeWidth={4} />
    <polygon points="-14,-130 85,-206 184,-130" fill="#b5503b" stroke="#14141a" strokeWidth={4} />
    <rect x={22} y={-100} width={42} height={42} fill="#bfe6ff" stroke="#14141a" strokeWidth={3} />
    <rect x={106} y={-100} width={42} height={42} fill="#bfe6ff" stroke="#14141a" strokeWidth={3} />
    <rect x={72} y={-62} width={26} height={62} fill="#7a4a2a" />
  </g>
);

export const Scene2: React.FC<SceneProps> = ({g0}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const boom = prog(f, 44, 50) * (1 - prog(f, 56, 130));
  const shake = Math.sin(f * 2.6) * 14 * boom;
  const L = reach('L', -76, -296);
  const R = reach('R', 76, -296);
  const c = prog(f, 46, 58);
  const pose: Pose = {
    ...IDLE,
    armL: lerp(f, 46, 58, IDLE.armL, L.a), bendL: lerp(f, 46, 58, IDLE.bendL ?? 0, L.b),
    armR: lerp(f, 46, 58, IDLE.armR, R.a), bendR: lerp(f, 46, 58, IDLE.bendR ?? 0, R.b),
    tilt: 4 * c,
  };
  const noseX = lerp(f, 20, 190, 890, 100);
  const dbPop = f >= 176 ? spring({frame: f - 176, fps, config: {damping: 8, stiffness: 200, mass: 0.6}}) : 0;
  const rings = [0, 1, 2, 3].map((k) => mod((f - 36) * 9 + k * 175, 700));
  return (
    <Svg>
      <defs>
        <linearGradient id="s2sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fd3ff" />
          <stop offset="1" stopColor="#f1fbff" />
        </linearGradient>
        <clipPath id="s2clip">
          <rect x={-800} y={900} width={1690} height={420} />
        </clipPath>
      </defs>
      <Cam z={1 + 0.02 * boom} x={shake} y={shake * 0.5}>
        <rect {...WIDE} y={-300} height={1700} fill="url(#s2sky)" />
        <path d="M 420 1300 Q 600 760 900 640 Q 1200 560 1600 700 L 1600 1300 Z" fill="#4f9a4a" stroke="#14141a" strokeWidth={4} />
        <path d="M 760 1300 L 760 1130 Q 760 1030 890 1030 Q 1020 1030 1020 1130 L 1020 1300 Z" fill="#14141a" stroke="#9a9a9a" strokeWidth={14} />
        <rect {...WIDE} y={1296} height={60} fill="#6fb35a" />
        <rect {...WIDE} y={1356} height={700} fill="#6a6f76" />
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} x={i * 260 - 100} y={1640} width={150} height={14} fill="#e8e8e8" opacity={0.8} />
        ))}
        <House x={40} color="#f4e3b8" dx={shake * 0.5} />
        <House x={250} color="#e8c9a0" dx={shake * 0.6} />
        <House x={460} color="#d6e4c5" dx={shake * 0.4} />
        <g clipPath="url(#s2clip)">
          <g transform={`translate(${noseX} 1290)`}>
            <OldTrain />
          </g>
        </g>
        {f >= 34 &&
          rings.map((r, k) => {
            const op = Math.max(0, 1 - r / 700) * Math.min(1, (f - 34) / 6);
            return <ellipse key={k} cx={800} cy={1160} rx={r * 0.55 + 20} ry={r + 20} fill="none" stroke={r < 260 ? '#ff4d3d' : r < 480 ? '#ff9a3d' : '#ffd23f'} strokeWidth={12} opacity={op} />;
          })}
        <Actor x={280} y={1480} s={1.35} contact>
          <Stickman pose={pose} frame={f} eye={c > 0.5 ? 'happy' : 'normal'} mouth={c > 0.5 ? 0.7 : mouthAt(g0 + f)} />
        </Actor>
        {f >= 176 && (
          <g transform={`translate(540 380) scale(${dbPop})`}>
            <text textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={170} fill="#ff4d3d" stroke="#000" strokeWidth={26} paintOrder="stroke" strokeLinejoin="round">70 dB</text>
          </g>
        )}
      </Cam>
      <SfxTag f={f} at={44} text="BOOM!" x={540} y={760} size={170} color="#ff5a4d" rot={-6} dur={34} />
      <SfxTag f={f} at={66} text="OUCH!" x={290} y={820} size={86} rot={-10} />
    </Svg>
  );
};

/* ───────────── C3: ejekan di ruang rapat ───────────── */
const Engineer: React.FC<{x: number; suit: string; f: number; phase: number; hair: string}> = ({x, suit, f, phase, hair}) => {
  const laugh = prog(f, 68, 80);
  const bob = Math.sin(f * 0.55 + phase) * 8 * laugh;
  return (
    <g transform={`translate(${x} ${1100 + bob})`}>
      <rect x={-62} y={-170} width={124} height={170} rx={22} fill={suit} stroke="#14141a" strokeWidth={4} />
      <polygon points="-18,-170 18,-170 0,-110" fill="#f4f4f4" />
      <circle cx={0} cy={-232} r={56} fill="#f2d0a8" stroke="#14141a" strokeWidth={5} />
      <path d={`M -56 -240 Q -50 -296 0 -292 Q 50 -296 56 -240 Q 30 -262 0 -262 Q -30 -262 -56 -240 Z`} fill={hair} stroke="#14141a" strokeWidth={3} />
      {laugh > 0.5 ? (
        <>
          <path d="M -34 -232 Q -22 -246 -10 -232" fill="none" stroke="#14141a" strokeWidth={5} strokeLinecap="round" />
          <path d="M 10 -232 Q 22 -246 34 -232" fill="none" stroke="#14141a" strokeWidth={5} strokeLinecap="round" />
          <path d="M -24 -212 Q 0 -178 24 -212 Z" fill="#5a1f14" stroke="#14141a" strokeWidth={3} />
        </>
      ) : (
        <>
          <circle cx={-22} cy={-232} r={5} fill="#14141a" />
          <circle cx={22} cy={-232} r={5} fill="#14141a" />
          <path d="M -16 -208 Q 0 -200 16 -208" fill="none" stroke="#14141a" strokeWidth={4} strokeLinecap="round" />
        </>
      )}
    </g>
  );
};

export const Scene3: React.FC<SceneProps> = ({g0}) => {
  const f = useCurrentFrame();
  const R = reach('R', 92, -236);
  const adj = prog(f, 96, 104) * (1 - prog(f, 120, 128));
  const L = reach('L', -26, -296);
  const pose: Pose = {
    ...IDLE,
    armR: R.a, bendR: R.b,
    armL: lerp(f, 96, 104, IDLE.armL, L.a) * (1 - prog(f, 120, 128)) + IDLE.armL * prog(f, 120, 128),
    bendL: lerp(f, 96, 104, IDLE.bendL ?? 0, L.b) * (1 - prog(f, 120, 128)) + (IDLE.bendL ?? 0) * prog(f, 120, 128),
  };
  return (
    <Svg>
      <Cam z={track(f, [[0, 1.0], [161, 1.07]])}>
        <rect {...WIDE} y={-300} height={1400} fill="#e9dcc1" />
        <rect {...WIDE} y={860} height={240} fill="#cdbb98" />
        <rect {...WIDE} y={1100} height={900} fill="#a8774a" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <line key={i} x1={-700} y1={1140 + i * 120} x2={1800} y2={1140 + i * 120} stroke="#8d6038" strokeWidth={3} />
        ))}
        {[60, 720].map((x) => (
          <g key={x} transform={`translate(${x} 280)`}>
            <rect width={300} height={230} fill="#2a5db0" stroke="#14141a" strokeWidth={6} />
            <polyline points="20,150 150,150 230,110 280,110" stroke="#fff" strokeWidth={5} fill="none" />
            <line x1={20} y1={190} x2={280} y2={190} stroke="#fff" strokeWidth={3} />
            <line x1={20} y1={40} x2={140} y2={40} stroke="#fff" strokeWidth={3} />
          </g>
        ))}
        <rect x={400} y={250} width={280} height={340} rx={10} fill="#c8975a" stroke="#14141a" strokeWidth={6} />
        <g transform="translate(430 290) rotate(-4)">
          <rect width={220} height={280} fill="#fffdf4" stroke="#14141a" strokeWidth={4} />
          <g transform="translate(110 262) scale(0.9)">
            <Kingfisher sketch />
          </g>
          <circle cx={110} cy={10} r={9} fill="#ff5a4d" stroke="#14141a" strokeWidth={3} />
        </g>
        <Engineer x={540} suit="#3d4a63" f={f} phase={0} hair="#8b8f98" />
        <Engineer x={780} suit="#5b3d4a" f={f} phase={1.7} hair="#2b2f3a" />
        <Engineer x={1000} suit="#2f5a4a" f={f} phase={3.1} hair="#4a3a2a" />
        <rect x={-100} y={1090} width={1300} height={60} rx={10} fill="#6b4423" stroke="#14141a" strokeWidth={5} />
        <rect x={-100} y={1150} width={1300} height={190} fill="#58361b" stroke="#14141a" strokeWidth={5} />
        <Actor x={250} y={1460} s={1.4} contact>
          <Stickman pose={pose} frame={f} eye="normal" mouth={mouthAt(g0 + f)} />
          <g transform="translate(92 -236) rotate(-6)">
            <rect x={-10} y={-170} width={130} height={170} fill="#fffdf4" stroke="#14141a" strokeWidth={3} />
            <g transform="translate(55 -12) scale(0.42)">
              <Kingfisher sketch />
            </g>
          </g>
          {adj > 0.5 && <circle cx={-26} cy={-294} r={26} fill="none" stroke="#fff" strokeWidth={5} opacity={0.9} />}
        </Actor>
      </Cam>
      <SfxTag f={f} at={72} text="HA! HA!" x={780} y={640} rot={-6} size={110} />
      <SfxTag f={f} at={102} text="CLICK!" x={300} y={800} rot={8} size={80} color="#ffffff" />
    </Svg>
  );
};
