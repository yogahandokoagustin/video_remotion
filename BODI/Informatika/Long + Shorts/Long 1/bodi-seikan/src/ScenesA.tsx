import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman, Pose} from './Stickman';
import {IDLE} from './poses';
import {lerp, prog, track} from './utils';
import {Cam, Hardhat, Mini, Svg, Txt, cue, mod, mouthAt, pop, reach, rnd} from './common';

type P = {g0: number};
const WIDE = {x: -400, width: 2800};
const wave = (y: number, amp: number, f: number, sp: number, ph: number, fill: string) => {
  let d = `M -100 1100 L -100 ${y}`;
  for (let x = -100; x <= 2020; x += 40) d += ` L ${x} ${y + Math.sin(x * 0.011 + f * sp + ph) * amp}`;
  return <path d={`${d} L 2020 1100 Z`} fill={fill} />;
};

/* ═══ C1 Hook: badai Tsugaru, kapal Toya Maru, peta kuno Jepang ═══ */
export const C1: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const tMap = cue('Tragedi', 1);
  const mapO = prog(f, tMap, tMap + 45);
  const storm = 1 - 0.7 * mapO;
  const bolts = [8, 70, cue('topan', 1) - 2, cue('menenggelamkan', 1), cue('Toya', 1)];
  const flash = Math.max(...bolts.map((t) => (f >= t && f < t + 8 ? 1 - (f - t) / 8 : 0)));
  const sink = prog(f, cue('menewaskan', 1), cue('menewaskan', 1) + 100);
  const rock = Math.sin(f * 0.09) * 9 + 20 * sink;
  const R = reach('R', 76, -252);
  const paper = pop(f, cue('Pada', 1));
  const pose: Pose = {...IDLE, armR: R.a, bendR: R.b, armL: -8, bendL: 18, tilt: -3 + Math.sin(f * 0.1) * 2};
  const land = [
    [760, 720], [900, 640], [1100, 560], [1300, 470], [1480, 380], [1560, 300], [1590, 340], [1560, 420], [1420, 520], [1250, 600], [1050, 690], [840, 760],
  ];
  return (
    <Svg>
      <defs>
        <linearGradient id="c1sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#070c1c" />
          <stop offset="1" stopColor="#1d2f52" />
        </linearGradient>
      </defs>
      <Cam z={track(f, [[0, 1.0], [837, 1.06]])}>
        <g opacity={storm}>
          <rect {...WIDE} y={-300} height={1500} fill="url(#c1sky)" />
          {[0, 1, 2, 3, 4].map((i) => (
            <ellipse key={i} cx={200 + i * 440 + Math.sin(f * 0.01 + i) * 30} cy={120 + (i % 2) * 40} rx={320} ry={90} fill="#1a2238" opacity={0.9} />
          ))}
          {bolts.map((t, i) =>
            f >= t && f < t + 8 ? <polyline key={i} points={`${1000 + i * 180},60 ${960 + i * 180},240 ${1030 + i * 180},300 ${940 + i * 180},520`} stroke="#fff" strokeWidth={10} fill="none" strokeLinejoin="round" /> : null,
          )}
          {wave(690, 30, f, 0.07, 0, '#0a1a33')}
          <g transform={`translate(1180 ${650 + 66 * sink + Math.sin(f * 0.09) * 10}) rotate(${rock})`}>
            <path d="M -190 -6 L 190 -6 L 150 62 L -150 62 Z" fill="#e9eef7" stroke="#14141a" strokeWidth={5} />
            <rect x={-170} y={-18} width={340} height={14} fill="#c0392b" />
            <rect x={-130} y={-60} width={250} height={44} fill="#cfd8e6" stroke="#14141a" strokeWidth={4} />
            <rect x={-70} y={-106} width={140} height={46} fill="#e9eef7" stroke="#14141a" strokeWidth={4} />
            <rect x={-16} y={-168} width={40} height={64} fill="#1d2027" stroke="#14141a" strokeWidth={4} />
            <rect x={-16} y={-142} width={40} height={14} fill="#e0463a" />
            {[-100, -50, 0, 50, 100].map((x) => (
              <rect key={x} x={x - 12} y={-50} width={24} height={20} fill="#ffe9a8" />
            ))}
            <text x={0} y={46} textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={30} fill="#14141a">Toya Maru</text>
          </g>
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} transform={`translate(${520 + i * 110} ${600 + (i % 2) * 14}) rotate(${Math.sin(f * 0.1 + i) * 10 + 15 * pop(f, cue('lima', 1) + i * 6)})`} opacity={pop(f, cue('lima', 1) + i * 6)}>
              <path d="M -34 0 L 34 0 L 26 14 L -26 14 Z" fill="#cfd8e6" stroke="#14141a" strokeWidth={3} />
              <rect x={-16} y={-16} width={28} height={16} fill="#e9eef7" stroke="#14141a" strokeWidth={3} />
            </g>
          ))}
          {wave(760, 24, f, 0.09, 2, '#12294d')}
          {wave(830, 18, f, 0.11, 4, '#1b3a66')}
          {Array.from({length: 80}).map((_, i) => {
            const x = mod(i * 41 + f * 5, 2100) - 100;
            const y = mod(i * 89 + f * 38, 1100) - 100;
            return <line key={i} x1={x} y1={y} x2={x - 14} y2={y + 40} stroke="#cfe6ff" strokeWidth={3} opacity={0.5} />;
          })}
        </g>
        <g opacity={mapO}>
          <rect x={660} y={150} width={1180} height={680} rx={16} fill="#e6d2a2" stroke="#6b4a2a" strokeWidth={8} />
          <polygon points={land.map((p) => p.join(',')).join(' ')} fill="#a8b56a" stroke="#4a3a1a" strokeWidth={5} />
          <polygon points="1480,230 1620,180 1760,200 1740,280 1640,320 1560,280" fill="#a8b56a" stroke="#4a3a1a" strokeWidth={5} />
          <path d="M 1560 300 L 1600 300" stroke="#c0392b" strokeWidth={8} strokeDasharray="10 8" />
          <Txt x={1030} y={640} size={52} scale={pop(f, cue('Honshu', 1))} fill="#fff">Honshu</Txt>
          <Txt x={1650} y={400} size={52} scale={pop(f, cue('Hokkaido', 1))} fill="#fff">Hokkaido</Txt>
          <Txt x={1480} y={170} size={40} scale={pop(f, cue('Jepang', 1, 1))} fill="#ffd23f">Selat Tsugaru</Txt>
        </g>
        <polygon points="-400,800 560,780 680,860 760,1100 -400,1100" fill="#2b2f3a" stroke="#14141a" strokeWidth={5} />
        <polygon points="-400,800 -100,770 200,800 -400,830" fill="#3a3f4b" />
        <Actor x={330} y={800} s={1.05} contact>
          <Stickman pose={pose} frame={f} eye={f > cue('Tragedi', 1) ? 'normal' : 'wide'} mouth={mouthAt(g0 + f)} />
          <g transform="translate(76 -252) rotate(-8)" opacity={paper}>
            <rect x={-8} y={-128} width={104} height={130} fill="#f1e6c8" stroke="#14141a" strokeWidth={3} />
            <text x={44} y={-92} textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={26} fill="#14141a">1954</text>
            {[-70, -54, -38, -22, -6].map((y) => (
              <line key={y} x1={4} y1={y} x2={84} y2={y} stroke="#8a7a5a" strokeWidth={3} />
            ))}
          </g>
        </Actor>
      </Cam>
      <rect {...WIDE} y={-300} height={1500} fill="#fff" opacity={flash * 0.55} />
    </Svg>
  );
};

/* ═══ C2 Terowongan Seikan: potongan geologi, patahan aktif ═══ */
export const C2: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const run = prog(f, cue('53,85', 2) - 10, cue('53,85', 2) + 90);
  const dep = prog(f, cue('240', 2) - 6, cue('240', 2) + 25);
  const crack = pop(f, cue('patahan', 2) - 14);
  const flicker = 0.6 + 0.4 * Math.sin(f * 0.4);
  const pose: Pose = {...IDLE, armR: 100, bendR: 4, armL: -8, bendL: 18, tilt: 2};
  const tun = 'M 300 380 L 620 700 L 1280 700 L 1620 380';
  const faults = [[760, 560], [900, 640], [1060, 610], [1200, 740]];
  return (
    <Svg>
      <Cam z={track(f, [[0, 1.0], [498, 1.05]])}>
        <rect {...WIDE} y={-100} height={500} fill="#bfe3f7" />
        <polygon points="-400,330 560,330 700,420 -400,420" fill="#7da86a" stroke="#14141a" strokeWidth={5} />
        <polygon points="1500,330 2400,330 2400,420 1400,420" fill="#7da86a" stroke="#14141a" strokeWidth={5} />
        <polygon points="560,330 1500,330 1400,420 700,420" fill="#2f78b3" />
        <polygon points="-400,420 700,420 940,520 1160,520 1400,420 2400,420 2400,1100 -400,1100" fill="#7b6a58" stroke="#14141a" strokeWidth={5} />
        <polygon points="-400,560 2400,560 2400,720 -400,720" fill="#8f7d66" opacity={0.7} />
        <polygon points="-400,720 2400,720 2400,1100 -400,1100" fill="#5a4c3e" opacity={0.85} />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <line key={i} x1={-400} y1={470 + i * 48} x2={2400} y2={470 + i * 48} stroke="rgba(0,0,0,0.1)" strokeWidth={3} />
        ))}
        {faults.map(([x, y], i) => (
          <polyline key={i} points={`${x},${y - 120} ${x + 36},${y - 50} ${x - 22},${y + 20} ${x + 30},${y + 100}`} stroke="#ff6b3d" strokeWidth={9} fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={crack * flicker} />
        ))}
        <path d={tun} stroke="#14141a" strokeWidth={34} fill="none" strokeLinejoin="round" strokeLinecap="round" strokeDasharray="1500" strokeDashoffset={1500 * (1 - run)} />
        <path d={tun} stroke="#ff2d2d" strokeWidth={22} fill="none" strokeLinejoin="round" strokeLinecap="round" strokeDasharray="1500" strokeDashoffset={1500 * (1 - run)} />
        <g opacity={dep}>
          <line x1={880} y1={330} x2={880} y2={700} stroke="#fff" strokeWidth={8} />
          <polyline points="860,350 880,330 900,350" stroke="#fff" strokeWidth={8} fill="none" />
          <polyline points="860,680 880,700 900,680" stroke="#fff" strokeWidth={8} fill="none" />
        </g>
        <Txt x={760} y={540} size={72} scale={dep} fill="#ffd23f" anchor="end">240 m</Txt>
        <Txt x={960} y={650} size={56} scale={pop(f, cue('53,85', 2) + 30)} fill="#ff8f7a">53,85 km</Txt>
        <Txt x={420} y={330} size={46} scale={pop(f, cue('Seikan', 2))}>Honshu</Txt>
        <Txt x={1760} y={330} size={46} scale={pop(f, cue('Seikan', 2) + 6)}>Hokkaido</Txt>
        <Txt x={960} y={370} size={44} scale={pop(f, cue('Seikan', 2) + 12)} fill="#e8f4ff">Selat Tsugaru</Txt>
        <Actor x={1700} y={850} s={1.0} flip={-1} contact>
          <Stickman pose={pose} frame={f} eye="wide" mouth={mouthAt(g0 + f)} />
          <Hardhat />
        </Actor>
      </Cam>
    </Svg>
  );
};

/* ═══ C3 TBM terjepit runtuhan batu basah ═══ */
export const C3: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const jam = cue('terjepit', 3);
  const spin = f < jam ? f * 5 : jam * 5 + Math.max(0, 8 - (f - jam)) * 3;
  const fall = prog(f, jam - 10, jam + 25);
  const alarm = f > jam ? 0.5 + 0.5 * Math.sin(f * 0.5) : 0;
  const L = reach('L', -76, -296);
  const R = reach('R', 76, -296);
  const c = prog(f, jam, jam + 14);
  const pose: Pose = {...IDLE, armL: lerp(c, 0, 1, -6, L.a), bendL: lerp(c, 0, 1, 8, L.b), armR: lerp(c, 0, 1, 6, R.a), bendR: lerp(c, 0, 1, 8, R.b), tilt: 4 * c};
  const jitter = f > jam ? Math.sin(f * 2.4) * 4 * (1 - prog(f, jam, jam + 60)) : 0;
  return (
    <Svg>
      <Cam z={track(f, [[0, 1.0], [252, 1.07]])} dx={jitter}>
        <rect {...WIDE} y={-100} height={1300} fill="#2a2d36" />
        <rect x={1120} y={-100} width={1400} height={1300} fill="#4a4540" stroke="#14141a" strokeWidth={6} />
        {Array.from({length: 18}).map((_, i) => (
          <ellipse key={i} cx={1200 + rnd(i) * 650} cy={80 + rnd(i + 40) * 760} rx={30 + rnd(i + 9) * 40} ry={18 + rnd(i + 5) * 24} fill="#5a544d" opacity={0.7} />
        ))}
        <rect x={-100} y={330} width={1120} height={330} rx={30} fill="#d9a21b" stroke="#14141a" strokeWidth={6} />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={120 + i * 240} y={350} width={30} height={290} fill="#b78414" />
        ))}
        <ellipse cx={1040} cy={495} rx={56} ry={190} fill="#6b7280" stroke="#14141a" strokeWidth={6} />
        {Array.from({length: 9}).map((_, i) => {
          const y = 495 - 170 + mod(i * 42 + spin, 340);
          return <rect key={i} x={1040 + 20} y={y - 10} width={44} height={20} fill="#e8c43a" stroke="#14141a" strokeWidth={3} />;
        })}
        {f > jam - 10 &&
          Array.from({length: 16}).map((_, i) => {
            const k = Math.max(0, f - (jam - 10) - rnd(i) * 14);
            const y = -80 + Math.min(k * 14, 380 + rnd(i + 3) * 200 + 80);
            return <polygon key={i} points="0,0 36,-10 48,24 14,40 -10,20" transform={`translate(${1000 + rnd(i + 7) * 260} ${y * fall + y * (1 - fall) * 0})`} fill="#6a635b" stroke="#14141a" strokeWidth={4} />;
          })}
        {f > jam && Array.from({length: 6}).map((_, i) => {
          const k = mod(f * 2 + i * 31, 120);
          return <circle key={i} cx={900 + i * 40 + Math.sin(k * 0.1 + i) * 20} cy={330 - k} r={20 + k * 0.3} fill="#9aa3b2" opacity={0.6 * (1 - k / 120)} />;
        })}
        {f > jam && Array.from({length: 10}).map((_, i) => {
          const k = mod(f * 3 + i * 7, 20);
          return <line key={i} x1={1050 + rnd(i + f % 5) * 40} y1={420 + rnd(i) * 160} x2={1050 + rnd(i + f % 5) * 40 + (k - 10) * 4} y2={420 + rnd(i) * 160 - 14} stroke="#ffd23f" strokeWidth={5} strokeLinecap="round" opacity={1 - k / 20} />;
        })}
        <rect x={-100} y={780} width={900} height={300} fill="#3a3f4b" />
        <rect x={40} y={700} width={420} height={110} fill="#2b2f3a" stroke="#14141a" strokeWidth={5} />
        <rect x={70} y={560} width={220} height={140} fill="#0d1b33" stroke="#9fb3d1" strokeWidth={5} />
        <rect x={80} y={570} width={200} height={120} fill={f > jam ? `rgba(255,45,45,${0.4 + 0.5 * alarm})` : '#12294d'} />
        <Actor x={560} y={850} s={1.05} contact>
          <Stickman pose={pose} frame={f} eye="wide" mouth={c > 0.5 ? 0.8 : mouthAt(g0 + f)} />
        </Actor>
      </Cam>
      <rect {...WIDE} y={-300} height={1500} fill="#ff1a1a" opacity={0.22 * alarm} />
    </Svg>
  );
};

/* ═══ C4 Tiga terowongan paralel, metode NATM ═══ */
export const C4: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const t3 = cue('tiga', 4);
  const drillT = cue('pengeboran', 4);
  const blastT = cue('peledakan', 4);
  const pilot = lerp(f, drillT, cue('depan', 4), 180, 1500);
  const showMain = prog(f, t3, t3 + 30);
  const cartX = 200 + pilot * 0.95 - 120;
  const blast = f >= blastT && f < blastT + 14 ? 1 - (f - blastT) / 14 : 0;
  const pose: Pose = {...IDLE, armR: 95, bendR: 4, armL: -10, bendL: 18, tilt: 2};
  const lab = (x: number, y: number, at: number, t: string, c: string) => <Txt x={x} y={y} size={44} scale={pop(f, at)} fill={c}>{t}</Txt>;
  return (
    <Svg>
      <Cam z={track(f, [[0, 1.0], [579, 1.05]])}>
        <rect {...WIDE} y={-100} height={1300} fill="#1c1a1f" />
        <rect x={160} y={140} width={1600} height={740} fill="#6a5a49" stroke="#14141a" strokeWidth={6} />
        {Array.from({length: 40}).map((_, i) => (
          <ellipse key={i} cx={190 + rnd(i) * 1540} cy={160 + rnd(i + 3) * 700} rx={14 + rnd(i + 8) * 22} ry={8 + rnd(i + 2) * 14} fill="#7a6a58" opacity={0.7} />
        ))}
        <rect x={160} y={190} width={1600 * showMain} height={160} fill="#14181f" stroke="#9fb3d1" strokeWidth={4} opacity={showMain} />
        <rect x={160} y={410} width={1600 * showMain} height={120} fill="#14181f" stroke="#9fb3d1" strokeWidth={4} opacity={showMain} />
        <rect x={160} y={600} width={pilot} height={160} fill="#14181f" stroke="#9fb3d1" strokeWidth={4} />
        {[600, 1000, 1400].map((x) => (
          <rect key={x} x={x} y={350} width={36} height={250} fill="#14181f" opacity={showMain} />
        ))}
        {[290, 320].map((y) => (
          <line key={y} x1={160} y1={y} x2={160 + 1600 * showMain} y2={y} stroke="#c0c8d4" strokeWidth={5} opacity={showMain} />
        ))}
        <line x1={160} y1={752} x2={160 + pilot} y2={752} stroke="#c0c8d4" strokeWidth={6} />
        {lab(520, 175, cue('utama', 4), 'Utama (kereta)', '#7fd0ff')}
        {lab(520, 395, cue('servis', 4), 'Servis', '#ffd23f')}
        {lab(520, 585, cue('perintis', 4), 'Perintis (paling bawah)', '#ff8f7a')}
        <g transform={`translate(${cartX} 752)`}>
          <polygon points="140,-110 560,-150 560,-70" fill="#fff3a0" opacity={0.28} />
          <rect x={-60} y={-30} width={190} height={26} rx={6} fill="#6b7280" stroke="#14141a" strokeWidth={4} />
          <circle cx={-30} cy={-2} r={14} fill="#2b2f3a" />
          <circle cx={100} cy={-2} r={14} fill="#2b2f3a" />
          <g transform="translate(35 -26)">
            <Actor x={0} y={0} s={0.36} contact>
              <Stickman pose={pose} frame={f} eye="happy" mouth={mouthAt(g0 + f)} />
            </Actor>
          </g>
        </g>
        <g transform={`translate(${160 + pilot} 680)`}>
          <Mini x={-60} y={72} s={0.62} vest="#3d6fb5" hat="hard" aR={90 + Math.sin(f * 1.6) * 10} aL={30} />
          <rect x={-40} y={0 + Math.sin(f * 1.6) * 3} width={70} height={9} fill="#e8c43a" stroke="#14141a" strokeWidth={2} />
        </g>
        {blast > 0 && (
          <g transform={`translate(${160 + pilot} 680)`}>
            <circle r={30 + (1 - blast) * 150} fill="#ffb13d" opacity={blast} />
            <circle r={14 + (1 - blast) * 70} fill="#fff3b0" opacity={blast} />
          </g>
        )}
        <rect x={160} y={780} width={1600} height={50} fill="#0d1b33" />
        {Array.from({length: 33}).map((_, i) => (
          <line key={i} x1={180 + i * 48} y1={780} x2={180 + i * 48} y2={i % 5 === 0 ? 810 : 796} stroke="#9fb3d1" strokeWidth={3} />
        ))}
        <Txt x={960} y={826} size={34} scale={pop(f, cue('meter', 4))} fill="#9fb3d1">meter demi meter</Txt>
      </Cam>
    </Svg>
  );
};
