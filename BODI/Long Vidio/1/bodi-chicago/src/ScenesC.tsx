import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman, Pose} from './Stickman';
import {IDLE, walkPose} from './poses';
import {prog, track} from './utils';
import {Building, Cam, LiftRig, Mini, Svg, Txt, cue, mod, mouthAt, pop} from './common';

type P = {g0: number};
const WIDE = {x: -400, width: 2800};
const CHEER: Pose = {...IDLE, armL: -70, bendL: 18, armR: 70, bendR: 18};

/* ═══ C11 Puncak: Hotel Tremont 1861, tamu tetap menginap ═══ */
export const C11: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const lift = 130 * prog(f, cue('mengangkat', 11) - 20, 300);
  return (
    <Svg>
      <rect {...WIDE} y={-300} height={1200} fill="#bfe3f7" />
      <rect {...WIDE} y={800} height={400} fill="#b8b3a6" />
      <LiftRig cx={1130} w={720} floors={6} fh={92} lift={lift} f={f} groundY={800} jacks={7} sign="TREMONT HOTEL" guests wall="#c98a4a" side="#8a5a2a" />
      <Txt x={300} y={170} size={110} scale={pop(f, cue('1861:', 11))}>1861</Txt>
      <Txt x={440} y={270} size={60} scale={pop(f, cue('lima', 11))} fill="#ffd23f">500 pekerja</Txt>
      <Txt x={450} y={350} size={60} scale={pop(f, cue('seribu', 11))} fill="#7fd0ff">1.000 dongkrak</Txt>
      <Actor x={330} y={830} s={1.05} contact>
        <Stickman pose={{...CHEER, tilt: 3 * Math.sin(f * 0.2)}} frame={f} eye="happy" mouth={mouthAt(g0 + f)} />
      </Actor>
    </Svg>
  );
};

/* ═══ C12 Tamu heran: anak tangga pintu masuk makin curam setiap pagi ═══ */
export const C12: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const lift = track(f, [[0, 50], [30, 50], [40, 110], [69, 110], [79, 170], [108, 170], [118, 240]]);
  const n = Math.max(1, Math.ceil(lift / 50));
  const rise = lift / n;
  const day = f < 69 ? 1 : f < 108 ? 2 : 3;
  const h = cue('heran', 12);
  const pose: Pose = {...IDLE, armR: 100, bendR: 6, tilt: 3};
  return (
    <Svg>
      <Cam z={track(f, [[0, 1.0], [141, 1.1]])} fx={1100} fy={560}>
        <rect {...WIDE} y={-300} height={1200} fill="#cfe9f7" />
        <rect {...WIDE} y={820} height={400} fill="#b8b3a6" />
        <rect x={1000} y={-100} width={1100} height={820 - lift + 100} fill="#b5503b" stroke="#14141a" strokeWidth={5} />
        <rect x={1060} y={820 - lift - 300} width={210} height={300} fill="#5b3a21" stroke="#14141a" strokeWidth={5} />
        <rect x={1360} y={820 - lift - 280} width={140} height={150} fill="#ffe9a8" stroke="#14141a" strokeWidth={5} />
        {Array.from({length: n}).map((_, i) => (
          <rect key={i} x={1000 - (i + 1) * 70} y={820 - lift + i * rise} width={(i + 1) * 70 + 4} height={rise + 2} fill={i % 2 ? '#c9c3b8' : '#d8d2c6'} stroke="#14141a" strokeWidth={3} />
        ))}
        <rect x={1000} y={820 - lift} width={90} height={14} fill="#a59f92" stroke="#14141a" strokeWidth={3} />
        <Mini x={1050} y={820 - lift} s={1.6} vest="#5b3d4a" hat="bowler" face={f > h ? 'worry' : 'neutral'} aR={f > h ? 150 : 40} aL={-30} flip={-1} />
        <g transform={`translate(1010 ${820 - lift - 330}) scale(${pop(f, h)})`}>
          <ellipse rx={50} ry={44} fill="#fff" stroke="#14141a" strokeWidth={5} />
          <text x={0} y={18} textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={56} fill="#ff4d3d">?!</text>
        </g>
        <Txt x={900} y={180} size={86}>{`Pagi ke-${day}`}</Txt>
        <Txt x={760} y={270} size={52} fill="#ffd23f" scale={pop(f, cue('curam', 12))}>makin curam!</Txt>
        <Actor x={420} y={850} s={1.05} contact>
          <Stickman pose={pose} frame={f} eye="wink" mouth={mouthAt(g0 + f)} />
        </Actor>
      </Cam>
    </Svg>
  );
};

/* ═══ C13 Gedung kayu digelindingkan di atas rol; Bodi berjalan dengan siklus langkah realistis ═══ */
export const C13: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const v = 2.8;
  const s = 1.05;
  const speed = (v * 2 * Math.PI) / (540 * s * Math.sin((28 * Math.PI) / 180));
  const pose = walkPose(f, speed);
  const bob = s * 90 * (1 - Math.cos((28 * Math.sin(f * speed) * Math.PI) / 180));
  const sc = f * v;
  return (
    <Svg>
      <rect {...WIDE} y={-300} height={1200} fill="#cfe9f7" />
      <g transform={`translate(${-mod(sc * 0.3, 700)} 0)`}>
        {Array.from({length: 8}).map((_, i) => (
          <Building key={i} cx={i * 350} yb={640} w={240} floors={3 + (i % 3)} fh={90} wall={['#a8774a', '#b5503b', '#8a6a9a'][i % 3]} side="#5e3b30" roof="#3a2620" f={f} />
        ))}
      </g>
      <rect {...WIDE} y={640} height={500} fill="#b8b3a6" />
      <rect {...WIDE} y={800} height={30} fill="#9b9588" />
      {Array.from({length: 12}).map((_, i) => (
        <rect key={i} x={mod(i * 240 - sc, 2900) - 400} y={760} width={120} height={10} fill="#e8e8e8" opacity={0.7} />
      ))}
      <Building cx={1150} yb={760} w={440} floors={2} fh={110} wall="#c9a46b" side="#9a7a46" roof="#6b3f2a" f={f} guests wood />
      {[0, 1, 2, 3, 4].map((k) => {
        const x = 920 + mod(k * 130 - f * v, 650);
        return (
          <g key={k} transform={`translate(${x} 772)`}>
            <circle r={26} fill="#8a5a33" stroke="#14141a" strokeWidth={5} />
            <line x1={0} y1={0} x2={22 * Math.cos(f * 0.1 + k)} y2={22 * Math.sin(f * 0.1 + k)} stroke="#14141a" strokeWidth={4} />
          </g>
        );
      })}
      <Mini x={mod(1900 - f * 5, 2600) - 300} y={700} s={1.0} vest="#3d6fb5" hat="cap" aL={-30} aR={30} />
      <Mini x={mod(2300 - f * 3.4, 2600) - 300} y={690} s={0.9} vest="#e0a42b" hat="top" aL={-30} aR={30} flip={-1} />
      <Actor x={560} y={850 - bob} s={s} contact>
        <Stickman pose={pose} frame={f} eye="happy" mouth={mouthAt(g0 + f)} />
      </Actor>
      <Txt x={1150} y={240} size={64} scale={pop(f, cue('rol', 13))} fill="#ffd23f">rumah kayu di atas rol</Txt>
    </Svg>
  );
};

/* ═══ C14 Jejak fisik hari ini: foto arsip + pintu di bawah level trotoar ═══ */
const Photo: React.FC<{x: number; y: number; rot: number; k: number}> = ({x, y, rot, k}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={-150} y={-115} width={300} height={230} fill="#f6efe0" stroke="#14141a" strokeWidth={4} />
    <rect x={-132} y={-98} width={264} height={170} fill="#d9c49a" />
    <rect x={-80 + k * 10} y={-60} width={150} height={100} fill="#a68a5a" stroke="#6b5a3a" strokeWidth={3} />
    {[-50, -10, 30, 60].map((dx, i) => (
      <rect key={i} x={dx + k * 10} y={40} width={10} height={32} fill="#6b5a3a" />
    ))}
    <rect x={-132} y={72} width={264} height={4} fill="#b89c6a" />
  </g>
);

export const C14: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const sh = cue('melihat', 14);
  const flash = f >= sh ? 1 - prog(f, sh, sh + 9) : 0;
  return (
    <Svg>
      <rect {...WIDE} y={-300} height={1200} fill="#d9eaf5" />
      <rect {...WIDE} y={820} height={400} fill="#c9c3b8" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} opacity={pop(f, 10 + i * 12)}>
          <Photo x={250 + (i % 2) * 190} y={250 + Math.floor(i / 2) * 250 + (i % 2) * 20} rot={[-6, 5, 4, -5][i]} k={i} />
        </g>
      ))}
      <Building cx={1540} yb={840} w={460} floors={2} fh={120} f={f} wall="#c98a4a" side="#8a5a2a" roof="#5a3a22" />
      <rect x={1240} y={700} width={720} height={26} fill="#a59f92" stroke="#14141a" strokeWidth={4} />
      <rect x={1240} y={726} width={720} height={114} fill="#6b6a64" />
      <rect x={1430} y={724} width={200} height={118} fill="#14181f" />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={1430 + i * 20} y={724 + i * 36} width={200 - i * 20} height={38} fill={i % 2 ? '#8d887b' : '#b0a998'} stroke="#14141a" strokeWidth={3} />
      ))}
      <Txt x={1540} y={620} size={52} scale={pop(f, cue('trotoar', 14))} fill="#ffd23f">pintu di bawah trotoar</Txt>
      <Actor x={850} y={850} s={1.05} contact>
        <Stickman pose={{...CHEER, tilt: 2 * Math.sin(f * 0.15)}} frame={f} eye="happy" mouth={mouthAt(g0 + f)} />
      </Actor>
      <rect {...WIDE} y={-300} height={1500} fill="#fff" opacity={flash} />
    </Svg>
  );
};

/* ═══ C15 Pertanyaan pemantik diskusi ═══ */
export const C15: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const wob = 2.2 * Math.sin(f * 0.12);
  const pose: Pose = {...IDLE, armR: 132, bendR: 6, armL: -10, bendL: 20, tilt: 3 * Math.sin(f * 0.18)};
  const bp = pop(f, 10);
  return (
    <Svg>
      <defs>
        <linearGradient id="c15bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1b2a5a" />
          <stop offset="1" stopColor="#3256b5" />
        </linearGradient>
      </defs>
      <rect {...WIDE} y={-100} height={1300} fill="url(#c15bg)" />
      {Array.from({length: 18}).map((_, i) => (
        <circle key={i} cx={(i * 211) % 1920} cy={(i * 137) % 760} r={6 + (i % 3) * 4} fill="#fff" opacity={0.18} />
      ))}
      <g transform={`translate(1230 330) rotate(${wob}) scale(${bp})`}>
        <path d="M -440 -170 L 440 -170 Q 470 -170 470 -140 L 470 120 Q 470 150 440 150 L -240 150 L -380 240 L -330 150 L -440 150 Q -470 150 -470 120 L -470 -140 Q -470 -170 -440 -170 Z" fill="#ffffff" stroke="#14141a" strokeWidth={8} />
        <text x={0} y={-40} textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={78} fill="#14141a">Kabur atau tetap</text>
        <text x={0} y={70} textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={78} fill="#14141a">tidur nyenyak?</text>
      </g>
      <g transform={`translate(1000 620) scale(${pop(f, cue('kabur', 15))})`}>
        <rect x={-150} y={-44} width={300} height={88} rx={44} fill="#e0463a" stroke="#fff" strokeWidth={6} />
        <text x={0} y={18} textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={52} fill="#fff">Kabur</text>
      </g>
      <g transform={`translate(1480 620) scale(${pop(f, cue('nyenyak', 15) - 8)})`}>
        <rect x={-210} y={-44} width={420} height={88} rx={44} fill="#2d9cdb" stroke="#fff" strokeWidth={6} />
        <text x={0} y={18} textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={52} fill="#fff">Tidur nyenyak</text>
      </g>
      <Txt x={1240} y={760} size={44} scale={pop(f, 90)} fill="#ffd23f">Tulis jawabanmu di kolom komentar!</Txt>
      <Actor x={430} y={850} s={1.15} contact>
        <Stickman pose={pose} frame={f} eye="wink" mouth={mouthAt(g0 + f)} />
      </Actor>
    </Svg>
  );
};

/* ═══ C16 End screen 16:9 (avatar + subscribe terpusat) ═══ */
export const C16: React.FC<P> = () => {
  const f = useCurrentFrame();
  const pulse = 0.5 + 0.5 * Math.sin(f * 0.15);
  return (
    <Svg>
      <defs>
        <linearGradient id="c16bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#14213d" />
          <stop offset="1" stopColor="#2f4a8a" />
        </linearGradient>
        <clipPath id="c16av"><circle cx={960} cy={390} r={150} /></clipPath>
      </defs>
      <rect {...WIDE} y={-100} height={1300} fill="url(#c16bg)" />
      <circle cx={960} cy={390} r={160 + 14 * pulse} fill="none" stroke="#ffd23f" strokeWidth={8} opacity={0.8} />
      <circle cx={960} cy={390} r={150} fill="#f6efe0" />
      <g clipPath="url(#c16av)">
        <Actor x={960} y={810} s={1.4}>
          <Stickman pose={IDLE} frame={f} eye="happy" mouth={0} />
        </Actor>
      </g>
      <Txt x={960} y={645} size={70} scale={pop(f, 20)} fill="#ffd23f">@ansproject-n3s</Txt>
      <Txt x={960} y={730} size={48} scale={pop(f, 34)}>Subscribe untuk kisah teknik lainnya</Txt>
      <g transform={`translate(960 835) scale(${pop(f, 50)})`}>
        <rect x={-170} y={-40} width={340} height={80} rx={40} fill="#e0463a" stroke="#fff" strokeWidth={6} />
        <text x={0} y={16} textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={44} fill="#fff">Subscribe</text>
      </g>
    </Svg>
  );
};
