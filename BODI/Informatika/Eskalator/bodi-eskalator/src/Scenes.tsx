import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman, Pose} from './Stickman';
import {IDLE} from './poses';
import {lerp, prog, track} from './utils';
import {Cam, Mini, Svg, Txt, cue, mod, mouthAt, pop, reach} from './common';

type P = {g0: number};
const WIDE = {x: -400, width: 1900};

/* ───── Eskalator 2.5D: dilihat dari bawah ke atas (perspektif satu titik hilang) ───── */
const VY = 560;
const X = (z: number, u: number) => 540 + (u * 420) / z;
const Y = (z: number) => VY + 1250 / z;
const pts = (p: number[][]) => p.map((q) => q.join(',')).join(' ');

const Esc: React.FC<{f: number; spd?: number; hi?: number; bristle?: number}> = ({f, spd = 0.012, hi = 0, bristle = 0}) => {
  const dz = 0.55;
  const ph = f * spd;
  const k0 = Math.floor(ph / dz);
  const off = ph - k0 * dz;
  const steps = Array.from({length: 16}, (_, i) => ({z: 0.5 + i * dz - off, idx: i + k0}));
  const zN = 0.45;
  const zF = 9.5;
  const wall = (s: number) => pts([[X(zN, s * 1.12), Y(zN)], [X(zF, s * 1.12), Y(zF)], [X(zF, s * 1.12), Y(zF) - 520 / zF], [X(zN, s * 1.12), Y(zN) - 520 / zN]]);
  const rail = (s: number) => pts([[X(zN, s * 1.12), Y(zN) - 400 / zN], [X(zF, s * 1.12), Y(zF) - 400 / zF], [X(zF, s * 1.12), Y(zF) - 470 / zF], [X(zN, s * 1.12), Y(zN) - 470 / zN]]);
  const brush = (s: number) => pts([[X(zN, s * 1.0), Y(zN)], [X(zF, s * 1.0), Y(zF)], [X(zF, s * 0.9), Y(zF) - 70 / zF], [X(zN, s * 0.9), Y(zN) - 70 / zN]]);
  const bz = Array.from({length: 24}, (_, i) => 0.8 + i * 0.1);
  return (
    <g>
      <defs>
        <linearGradient id="escbg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7f3ea" />
          <stop offset="1" stopColor="#c9d0da" />
        </linearGradient>
      </defs>
      <rect {...WIDE} y={-200} height={2400} fill="url(#escbg)" />
      <rect x={X(zF, -1)} y={Y(zF) - 520 / zF} width={X(zF, 1) - X(zF, -1)} height={520 / zF} fill="#fff8d8" />
      <polygon points={pts([[X(zN, -1), Y(zN)], [X(zN, 1), Y(zN)], [X(zF, 1), Y(zF)], [X(zF, -1), Y(zF)]])} fill="#3a4150" />
      {[-1, 1].map((s) => (
        <g key={s}>
          <polygon points={wall(s)} fill="#aab2bd" stroke="#6b7482" strokeWidth={3} />
          <polygon points={rail(s)} fill="#14141a" />
        </g>
      ))}
      {steps.map(({z, idx}) => {
        const z1 = Math.max(0.36, z);
        const z2 = z + dz * 0.9;
        const row = (u0: number, u1: number) => pts([[X(z1, u0), Y(z1)], [X(z1, u1), Y(z1)], [X(z2, u1), Y(z2)], [X(z2, u0), Y(z2)]]);
        return (
          <g key={idx}>
            <polygon points={row(-1, 1)} fill={idx % 2 ? '#9aa3b1' : '#8791a1'} stroke="#5a6372" strokeWidth={2} />
            {[-0.6, -0.3, 0, 0.3, 0.6].map((u) => (
              <line key={u} x1={X(z1, u)} y1={Y(z1)} x2={X(z2, u)} y2={Y(z2)} stroke="#5a6372" strokeWidth={2} />
            ))}
            <polygon points={row(-1, -0.88)} fill="#f2c230" />
            <polygon points={row(0.88, 1)} fill="#f2c230" />
            {hi > 0 && <polygon points={row(-0.3, 0.3)} fill="#3ecf5a" opacity={0.5 * hi} />}
          </g>
        );
      })}
      {[-1, 1].map((s) => (
        <g key={s}>
          <polygon points={brush(s)} fill="#15151b" />
          {bz.map((z) => (
            <line
              key={z}
              x1={X(z, s * 1.0)} y1={Y(z)}
              x2={X(z, s * (0.86 - bristle * 0.04 + 0.02 * Math.sin(f * 0.2 + z * 8)))} y2={Y(z) - 50 / z}
              stroke="#2b2f3a" strokeWidth={4 + 5 / z} strokeLinecap="round"
            />
          ))}
        </g>
      ))}
    </g>
  );
};

/* ═══ C1 Hook: push-in cepat ke sikat sisi eskalator, tanda silang merah ═══ */
export const C1: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const zoom = track(f, [[0, 1.0], [12, 1.0], [62, 2.4], [245, 2.6]]);
  const fx = track(f, [[0, 540], [62, 300]]);
  const fy = track(f, [[0, 1000], [62, 1300]]);
  const xp = pop(f, cue('bukan', 1));
  const pose: Pose = {...IDLE, armR: 107, bendR: 0, armL: -10, bendL: 20, tilt: -3 + 3 * Math.sin(f * 0.3)};
  return (
    <Svg>
      <Cam z={zoom} fx={fx} fy={fy}>
        <Esc f={f} spd={0.02} />
        <g transform={`translate(292 1318) scale(${xp})`}>
          <circle r={64} fill="rgba(255,255,255,0.85)" stroke="#e0182d" strokeWidth={10} />
          <line x1={-40} y1={-40} x2={40} y2={40} stroke="#e0182d" strokeWidth={16} strokeLinecap="round" />
          <line x1={40} y1={-40} x2={-40} y2={40} stroke="#e0182d" strokeWidth={16} strokeLinecap="round" />
        </g>
      </Cam>
      <Actor x={850} y={1350} s={1.25} flip={-1} contact>
        <Stickman pose={pose} frame={f} eye="wide" anger={0.15} mouth={mouthAt(g0 + f)} />
      </Actor>
      <Txt x={540} y={300} size={110} scale={pop(f, cue('berbahaya', 1) - 10)} fill="#ff4d3d">berbahaya!</Txt>
    </Svg>
  );
};

/* ═══ C2 Salah kaprah: pengunjung menggosok sepatu ke sikat ═══ */
export const C2: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const amp = 34 * Math.sin(f * 0.34);
  const pose: Pose = {...IDLE, armL: -30, bendL: 40, armR: 30, bendR: 40, tilt: 9 * Math.sin(f * 0.22)};
  return (
    <Svg>
      <Cam z={1.5} fx={330} fy={1350}>
        <Esc f={f} spd={0.01} bristle={Math.abs(amp) / 34} />
      </Cam>
      <g transform={`translate(${470 + amp} 1130)`}>
        <polygon points="30,-100 104,-100 124,-560 20,-560" fill="#3b5b8c" stroke="#14141a" strokeWidth={5} />
        <path d="M -108 -14 Q -114 -64 -60 -70 Q -10 -74 20 -102 L 104 -102 L 104 -14 Z" fill="#f5f5f5" stroke="#14141a" strokeWidth={5} />
        <path d="M -108 -14 L 104 -14 L 104 4 L -108 4 Z" fill="#e0463a" stroke="#14141a" strokeWidth={4} />
        <path d="M -40 -68 L 0 -60 M -14 -80 L 26 -72 M 10 -92 L 48 -86" stroke="#14141a" strokeWidth={4} strokeLinecap="round" />
      </g>
      <Actor x={830} y={1350} s={1.2} flip={-1} contact>
        <Stickman pose={pose} frame={f} eye="normal" mouth={0.1} />
      </Actor>
      <Txt x={540} y={300} size={90} scale={pop(f, cue('kinclong', 2) - 6)} fill="#ffd23f">kinclong gratis?</Txt>
    </Svg>
  );
};

/* ═══ C3 Ejekan: pengunjung tertawa, Bodi mendorong kacamata ═══ */
export const C3: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const tT = cue('tertawa', 3);
  const gl = reach('R', 28, -296);
  const click = prog(f, tT + 24, tT + 32);
  const pose: Pose = {
    ...IDLE,
    armR: lerp(click, 0, 1, 150 + 10 * Math.sin(f * 0.4), gl.a), bendR: lerp(click, 0, 1, 0, gl.b),
    armL: -10, bendL: 20, tilt: 3 * click,
  };
  return (
    <Svg>
      <Cam z={1.0}>
        <Esc f={f} spd={0.006} />
      </Cam>
      <Mini x={300} y={1350} s={2.7} vest="#e0463a" hat="cap" hatColor="#2d9cdb" face={f > tT - 6 ? 'laugh' : 'neutral'} aL={-20} aR={90 + 30 * Math.sin(f * 0.4)} rot={3 * Math.sin(f * 0.3)} />
      <Actor x={800} y={1350} s={1.25} flip={-1} contact>
        <Stickman pose={pose} frame={f} eye="wide" mouth={mouthAt(g0 + f) * 0.7} />
        {click > 0.5 && (
          <g transform="translate(60 -380)">
            <path d="M 0 -18 Q 12 4 0 12 Q -12 4 0 -18 Z" fill="#58a6ff" stroke="#14141a" strokeWidth={3} />
          </g>
        )}
      </Actor>
    </Svg>
  );
};

/* ═══ C4 Makro: anak tangga bergerak vs dinding diam, celah 5 mm ═══ */
export const C4: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const tB = cue('bergerak', 4);
  const tD = cue('diam', 4);
  const gl = Math.max(0, Math.sin(prog(f, 10, 44) * Math.PI));
  const glow = 0.5 + 0.5 * Math.sin(f * 0.3);
  const pose: Pose = {...IDLE, armR: 110, bendR: 0, armL: -10, bendL: 20, tilt: -2};
  return (
    <Svg>
      <defs>
        <linearGradient id="skirt" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8a929e" />
          <stop offset="1" stopColor="#b9c0ca" />
        </linearGradient>
      </defs>
      <Cam z={track(f, [[0, 1.0], [225, 1.08]])} fx={540} fy={960}>
        <rect {...WIDE} y={-100} height={2200} fill="#14181f" />
        <rect x={450} y={-100} width={700} height={2200} fill="#c9ced6" />
        {Array.from({length: 7}).map((_, i) => (
          <line key={i} x1={520 + i * 95} y1={-100} x2={520 + i * 95} y2={2100} stroke="#9aa3b1" strokeWidth={4} />
        ))}
        {Array.from({length: 14}).map((_, i) => (
          <rect key={i} x={450} y={mod(i * 160 + f * 16, 2240) - 200} width={700} height={22} fill="#8791a1" />
        ))}
        <rect x={450} y={-100} width={70} height={2200} fill="#f2c230" />
        <rect x={380} y={-100} width={70} height={2200} fill="#05070a" />
        <rect x={405} y={-100} width={20} height={2200} fill="#ff2d2d" opacity={0.25 + 0.35 * glow} />
        <rect x={-400} y={-100} width={780} height={2200} fill="url(#skirt)" />
        {Array.from({length: 12}).map((_, i) => (
          <g key={i}>
            <line x1={-400} y1={i * 190} x2={380} y2={i * 190} stroke="#7c8490" strokeWidth={3} />
            <circle cx={60} cy={i * 190 + 95} r={14} fill="#6b7482" stroke="#4a515c" strokeWidth={3} />
          </g>
        ))}
        <g opacity={pop(f, cue('masalahnya', 4))}>
          <line x1={380} y1={640} x2={450} y2={640} stroke="#fff" strokeWidth={6} />
          <polyline points="396,624 380,640 396,656" stroke="#fff" strokeWidth={6} fill="none" />
          <polyline points="434,624 450,640 434,656" stroke="#fff" strokeWidth={6} fill="none" />
        </g>
        <Txt x={415} y={600} size={54} scale={pop(f, cue('masalahnya', 4))} fill="#ffd23f">5 mm</Txt>
        {[0, 1, 2].map((i) => (
          <polygon key={i} points="-50,0 50,0 0,70" transform={`translate(780 ${mod(f * 9 + i * 170, 560) + 760})`} fill="#ff2d2d" opacity={pop(f, tB) * 0.9} />
        ))}
        <Txt x={790} y={420} size={78} scale={pop(f, tB)} fill="#ff6b5f">bergerak</Txt>
        <g transform="translate(190 900)" opacity={pop(f, tD)}>
          <rect x={-56} y={-20} width={112} height={90} rx={14} fill="#e8c43a" stroke="#14141a" strokeWidth={6} />
          <path d="M -34 -20 L -34 -62 Q -34 -96 0 -96 Q 34 -96 34 -62 L 34 -20" fill="none" stroke="#14141a" strokeWidth={12} />
        </g>
        <Txt x={190} y={1070} size={78} scale={pop(f, tD)} fill="#7fd0ff">diam</Txt>
      </Cam>
      <Actor x={850} y={1350} s={1.15} flip={-1} contact>
        <Stickman pose={pose} frame={f} eye="wide" mouth={mouthAt(g0 + f)} />
        <g transform={`translate(26 -294) rotate(${gl * 90}) scale(${gl * 1.8})`}>
          <polygon points="0,-34 7,-7 34,0 7,7 0,34 -7,7 -34,0 -7,-7" fill="#ffffff" stroke="#ff6b5f" strokeWidth={3} />
        </g>
        <rect x={22} y={-318} width={8} height={48} rx={4} fill="#fff" opacity={0.55 + 0.4 * glow} />
      </Actor>
    </Svg>
  );
};

/* ═══ C5 Analogi sensor sentuh: sikat mendorong tali, kaki refleks ke tengah ═══ */
export const C5: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const tT = cue('tali', 5);
  const ref = cue('refleks', 5);
  const cx = track(f, [[0, 700], [tT - 10, 480], [ref - 4, 480], [ref + 14, 700]]);
  const hop = -110 * Math.sin(Math.PI * prog(f, ref - 4, ref + 16));
  const touching = f > tT - 10 && f < ref + 6;
  const bend = touching ? 30 : 0;
  const tipX = f < ref - 8 ? 276 : cx - 130;
  const R = reach('R', 40, -300);
  void R;
  const pose: Pose = {...IDLE, armR: 105, bendR: 4, armL: -10, bendL: 18, tilt: 3};
  const bulb = pop(f, cue('sensor', 5));
  return (
    <Svg>
      <rect {...WIDE} y={-100} height={2200} fill="#e9f1f7" />
      <rect x={-400} y={-100} width={640} height={2200} fill="#aab2bd" />
      <rect x={240} y={-100} width={60} height={2200} fill="#14181f" />
      <rect x={252} y={-100} width={12} height={2200} fill="#ff2d2d" opacity={0.35 + 0.25 * Math.sin(f * 0.3)} />
      <rect x={300} y={-100} width={800} height={2200} fill="#c9ced6" />
      <rect x={390} y={-100} width={50} height={2200} fill="#f2c230" />
      {Array.from({length: 70}).map((_, i) => (
        <line key={i} x1={300} y1={300 + i * 15} x2={392 - bend * (Math.abs(cx - 480) < 40 && Math.abs(300 + i * 15 - 900) < 150 ? 1 : 0)} y2={304 + i * 15} stroke="#14141a" strokeWidth={6} strokeLinecap="round" />
      ))}
      <rect x={620} y={640} width={300} height={560} rx={30} fill="rgba(62,207,90,0.28)" stroke="#3ecf5a" strokeWidth={8} strokeDasharray="22 14" />
      <Txt x={770} y={600} size={70} scale={pop(f, cue('aman', 5))} fill="#3ecf5a" stroke="#fff">aman</Txt>
      <g transform={`translate(${cx} ${900 + hop})`}>
        <path d={`M ${-60} 40 Q ${(tipX - cx) / 2} ${70} ${tipX - cx} ${20 + 10 * Math.sin(f * 0.3)}`} stroke="#e0463a" strokeWidth={9} fill="none" strokeLinecap="round" />
        <ellipse cx={0} cy={0} rx={68} ry={150} fill="#f5f5f5" stroke="#14141a" strokeWidth={6} />
        <ellipse cx={0} cy={-90} rx={56} ry={50} fill="#e0463a" opacity={0.85} />
        <ellipse cx={0} cy={50} rx={38} ry={52} fill="#14181f" opacity={0.18} />
        <path d="M -30 -10 L 30 -20 M -30 20 L 30 10 M -30 50 L 30 40" stroke="#14141a" strokeWidth={5} strokeLinecap="round" />
      </g>
      <g transform={`translate(272 ${700}) scale(${pop(f, cue('celah', 5))})`}>
        <polygon points="0,-60 56,40 -56,40" fill="#ffd23f" stroke="#14141a" strokeWidth={6} />
        <text x={0} y={22} textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={56} fill="#14141a">!</text>
      </g>
      <Actor x={820} y={1350} s={1.15} flip={-1} contact>
        <Stickman pose={pose} frame={f} eye={ref < f ? 'happy' : 'wide'} mouth={mouthAt(g0 + f)} />
        <g transform={`translate(0 -470) scale(${bulb})`}>
          <circle r={38} fill="#ffe46b" stroke="#14141a" strokeWidth={5} />
          <rect x={-14} y={34} width={28} height={20} fill="#9aa3b2" stroke="#14141a" strokeWidth={4} />
        </g>
      </Actor>
      <Txt x={640} y={250} size={64} scale={bulb} fill="#14141a" stroke="#fff">sensor sentuh</Txt>
    </Svg>
  );
};

/* ═══ C6 Klimaks: berdiri di tengah anak tangga (hard cut) ═══ */
export const C6: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const checks = [1.6, 2.4, 3.4, 4.8];
  const pose: Pose = {...IDLE, armL: -12, bendL: 22, armR: 12, bendR: 22, tilt: 4 * Math.sin(f * 0.2)};
  return (
    <Svg>
      <Cam z={track(f, [[0, 1.0], [216, 1.05]])} fx={540} fy={1000}>
        <Esc f={f} spd={0.004} hi={prog(f, 6, 40)} />
        {[2.0, 3.0, 4.3].map((z, i) => (
          <Mini key={z} x={X(z, 0)} y={Y(z)} s={2.0 / z} vest={['#e0463a', '#2d9cdb', '#e0a42b'][i]} hat={i === 1 ? 'cap' : 'none'} aL={-12} aR={12} face="neutral" />
        ))}
        {checks.map((z, i) => (
          <g key={z} transform={`translate(${X(z, 0)} ${Y(z) - 8 / z}) scale(${pop(f, 14 + i * 14) / z})`}>
            <circle r={60} fill="#3ecf5a" stroke="#fff" strokeWidth={8} />
            <polyline points="-28,2 -8,24 30,-22" stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ))}
      </Cam>
      <Actor x={540} y={1370} s={1.3} contact>
        <Stickman pose={pose} frame={f} eye="happy" mouth={mouthAt(g0 + f)} />
      </Actor>
      <Txt x={540} y={280} size={96} scale={pop(f, cue('tengah', 6))} fill="#3ecf5a" stroke="#fff">berdiri di tengah</Txt>
    </Svg>
  );
};
