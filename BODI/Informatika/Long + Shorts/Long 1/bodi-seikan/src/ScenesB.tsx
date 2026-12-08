import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman, Pose} from './Stickman';
import {IDLE, runPose} from './poses';
import {lerp, prog, track} from './utils';
import {Cam, Goggles, Mini, Svg, Txt, cue, mod, mouthAt, pop, reach, rnd} from './common';

type P = {g0: number};
const WIDE = {x: -400, width: 2800};

/* ═══ C5 Tekanan 24 atm: spons basah ditekan vs terowongan ═══ */
export const C5: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const tS = cue('spons', 5);
  const t24 = cue('24', 5);
  const sq = prog(f, tS - 40, tS + 80);
  const spH = 270 - 130 * sq;
  const spTop = 760 - spH;
  const val = 24 * prog(f, t24, t24 + 55);
  const needle = -120 + (240 * val) / 30;
  const pose: Pose = {...IDLE, armR: 150, bendR: 4, armL: -10, bendL: 18, tilt: 3};
  const cracks = [[-140, -60, -90, 30], [60, -170, 20, -90], [150, 40, 100, 120], [-60, 150, -20, 90]];
  return (
    <Svg>
      <rect x={0} y={0} width={960} height={1080} fill="#e9f4f7" />
      <rect x={960} y={0} width={960} height={1080} fill="#1c1a1f" />
      <rect x={0} y={760} width={960} height={320} fill="#c9d6dc" />
      {/* kiri: spons ditekan balok besi */}
      <g transform={`translate(0 0)`}>
        <rect x={190} y={spTop - 140 * (1 - Math.min(1, sq * 1.0) * 0)} width={420} height={0} />
        <rect x={160} y={spTop - 130} width={480} height={130} rx={10} fill="#6b7280" stroke="#14141a" strokeWidth={6} />
        <text x={400} y={spTop - 50} textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={52} fill="#fff">BEBAN</text>
        <rect x={190} y={spTop} width={420 + 60 * sq} height={spH} rx={26} fill="#f2d33a" stroke="#14141a" strokeWidth={6} transform={`translate(${-30 * sq} 0)`} />
        {Array.from({length: 14}).map((_, i) => (
          <ellipse key={i} cx={230 + rnd(i) * 360} cy={spTop + 24 + rnd(i + 4) * Math.max(10, spH - 48)} rx={12 + rnd(i + 1) * 14} ry={7 + rnd(i + 2) * 7} fill="#c9a620" opacity={0.8} />
        ))}
        {Array.from({length: 16}).map((_, i) => {
          const k = mod(f * 4 + i * 23, 140);
          const side = i % 2 ? 1 : -1;
          return <circle key={i} cx={400 + side * (230 + rnd(i) * 40 + k * 0.5)} cy={spTop + spH * 0.5 + k * 1.5} r={8} fill="#58a6ff" opacity={sq * (1 - k / 140)} />;
        })}
        <ellipse cx={400} cy={766} rx={120 + 220 * sq} ry={14} fill="#58a6ff" opacity={0.7 * sq} />
        <Txt x={400} y={250} size={60} scale={pop(f, tS)} fill="#14141a" stroke="#fff">spons basah</Txt>
      </g>
      {/* kanan: terowongan 240 m, rembesan air bertekanan */}
      <circle cx={1360} cy={520} r={290} fill="#6a5a49" stroke="#14141a" strokeWidth={6} />
      <circle cx={1360} cy={520} r={200} fill="#0e1218" stroke="#9fb3d1" strokeWidth={6} />
      {cracks.map(([x1, y1, x2, y2], i) => (
        <g key={i}>
          <polyline points={`${1360 + x1 * 1.4},${520 + y1 * 1.2} ${1360 + (x1 + x2) / 1.2},${520 + (y1 + y2) / 2} ${1360 + x2},${520 + y2}`} stroke="#8fd0ff" strokeWidth={6} fill="none" />
          {Array.from({length: 3}).map((__, k) => {
            const t = mod(f * 2 + i * 17 + k * 20, 60);
            return <circle key={k} cx={1360 + x2 * (0.6 + 0.01 * k)} cy={520 + y2 + t * 2.2} r={7} fill="#58a6ff" opacity={1 - t / 60} />;
          })}
        </g>
      ))}
      <ellipse cx={1360} cy={690} rx={170} ry={22} fill="#58a6ff" opacity={0.5 + 0.2 * sq} />
      <Txt x={1360} y={210} size={52} scale={pop(f, cue('lautan', 5) - 10)} fill="#8fd0ff">240 m di bawah laut</Txt>
      <g transform="translate(1700 290)">
        <circle r={126} fill="#fff" stroke="#14141a" strokeWidth={8} />
        {Array.from({length: 7}).map((_, i) => {
          const a = ((-120 + i * 40) * Math.PI) / 180;
          return <line key={i} x1={Math.sin(a) * 100} y1={-Math.cos(a) * 100} x2={Math.sin(a) * 118} y2={-Math.cos(a) * 118} stroke="#14141a" strokeWidth={5} />;
        })}
        <path d="M -78 62 A 100 100 0 0 1 -20 -98" stroke="#3ecf5a" strokeWidth={14} fill="none" />
        <path d="M 78 62 A 100 100 0 0 0 20 -98" stroke="#e0463a" strokeWidth={14} fill="none" />
        <g transform={`rotate(${needle})`}>
          <line x1={0} y1={14} x2={0} y2={-96} stroke="#e0463a" strokeWidth={8} strokeLinecap="round" />
        </g>
        <circle r={12} fill="#14141a" />
      </g>
      <Txt x={1700} y={470} size={64} scale={pop(f, t24)} fill="#ffd23f">24 ATM</Txt>
      <rect x={955} y={0} width={10} height={1080} fill="#fff" />
      <Actor x={1790} y={850} s={0.9} flip={-1} contact>
        <Stickman pose={pose} frame={f} eye="wide" mouth={mouthAt(g0 + f)} />
      </Actor>
    </Svg>
  );
};

/* ═══ C6 Injeksi grouting: semen + kaca cair memadatkan batuan ═══ */
export const C6: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const rodT = cue('puluhan', 6);
  const rod = lerp(f, rodT - 30, rodT + 40, 0, 1);
  const g = prog(f, cue('menyuntikkan', 6), cue('memadatkan', 6));
  const h = prog(f, cue('membekukan', 6), cue('memadatkan', 6) + 20);
  const thumbUp = f >= cue('digali', 6) - 8;
  const pose: Pose = {...IDLE, armR: thumbUp ? 70 : 20, bendR: thumbUp ? 60 : 30, armL: -10, bendL: 18, tilt: 2};
  const blobs = Array.from({length: 20}).map((_, i) => ({x: 620 + i * 52 + rnd(i) * 20, y: 520 + (rnd(i + 3) - 0.5) * 230, r: 34 + rnd(i + 9) * 34}));
  const rodEnd = 560 + 1000 * rod;
  return (
    <Svg>
      <rect {...WIDE} y={-100} height={1300} fill="#1c1a1f" />
      <rect x={200} y={150} width={1600} height={710} fill="#6a5a49" stroke="#14141a" strokeWidth={6} />
      {Array.from({length: 30}).map((_, i) => (
        <ellipse key={i} cx={240 + rnd(i) * 1500} cy={180 + rnd(i + 5) * 650} rx={14 + rnd(i + 2) * 20} ry={8 + rnd(i + 6) * 12} fill="#7a6a58" opacity={0.6} />
      ))}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <polyline key={i} points={`${700 + i * 170},${250 + (i % 2) * 40} ${730 + i * 170},${380} ${680 + i * 170},${470} ${740 + i * 170},${600} ${700 + i * 170},${760}`} stroke="#2a2118" strokeWidth={6} fill="none" />
      ))}
      {blobs.map((b, i) => (
        <g key={i}>
          <circle cx={b.x} cy={b.y} r={b.r * g} fill="#2ee6c8" stroke="#ffd23f" strokeWidth={5} opacity={(1 - h) * 0.85} />
          <circle cx={b.x} cy={b.y} r={b.r * g} fill="#b9d7e8" stroke="#7fa7bd" strokeWidth={5} opacity={h} />
          {h > 0.4 && <polygon points={`${b.x},${b.y - 14} ${b.x + 4},${b.y - 4} ${b.x + 14},${b.y} ${b.x + 4},${b.y + 4} ${b.x},${b.y + 14} ${b.x - 4},${b.y + 4} ${b.x - 14},${b.y} ${b.x - 4},${b.y - 4}`} fill="#fff" opacity={0.6 + 0.4 * Math.sin(f * 0.3 + i)} />}
        </g>
      ))}
      <rect x={200} y={430} width={360} height={180} fill="#0e1218" stroke="#9fb3d1" strokeWidth={5} />
      <rect x={560} y={512} width={Math.max(0, rodEnd - 560)} height={16} fill="#c0c8d4" stroke="#14141a" strokeWidth={3} />
      {Array.from({length: 40}).map((_, i) => {
        const x = 570 + i * 26 + (f % 26);
        return x < rodEnd - 10 ? <line key={i} x1={x} y1={512} x2={x + 10} y2={528} stroke="#4a4f59" strokeWidth={3} /> : null;
      })}
      <circle cx={rodEnd} cy={520} r={18 * rod} fill="#e8c43a" stroke="#14141a" strokeWidth={4} />
      <g opacity={pop(f, rodT)}>
        <line x1={560} y1={390} x2={rodEnd} y2={390} stroke="#fff" strokeWidth={6} />
        <line x1={560} y1={374} x2={560} y2={406} stroke="#fff" strokeWidth={6} />
        <line x1={rodEnd} y1={374} x2={rodEnd} y2={406} stroke="#fff" strokeWidth={6} />
      </g>
      <Txt x={(560 + rodEnd) / 2} y={360} size={52} scale={pop(f, rodT)} fill="#ffd23f">± 30 m ke depan</Txt>
      <Txt x={1260} y={760} size={46} scale={pop(f, cue('semen', 6))} fill="#2ee6c8">semen + kaca cair</Txt>
      <Actor x={380} y={850} s={1.0} contact>
        <Stickman pose={pose} frame={f} thumb={thumbUp ? 'R' : null} eye={thumbUp ? 'happy' : 'normal'} mouth={mouthAt(g0 + f)} />
        <Goggles />
      </Actor>
    </Svg>
  );
};

/* ═══ C7 Insiden 1976: banjir 70 ton/menit, bendungan beton darurat ═══ */
export const C7: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const jT = cue('jebol', 7);
  const dT = cue('bendungan', 7);
  const pT = cue('memompa', 7);
  const lvl = f < pT ? lerp(f, jT, jT + 170, 880, 690) : lerp(f, pT, pT + 200, 690, 860);
  const sc = f * 6;
  const speed = 0.3;
  const pose = runPose(f, speed);
  const dam = prog(f, dT, dT + 50);
  const beacon = f * 9;
  return (
    <Svg>
      <Cam z={track(f, [[0, 1.0], [510, 1.04]])} dx={f > jT && f < jT + 30 ? Math.sin(f * 2.6) * 10 : 0}>
        <rect {...WIDE} y={-100} height={1300} fill="#3b434f" />
        {Array.from({length: 14}).map((_, i) => (
          <rect key={i} x={mod(i * 200 - sc * 0.5, 2800) - 400} y={110} width={40} height={740} fill="#2b323c" />
        ))}
        <rect {...WIDE} y={60} height={50} fill="#2b323c" />
        {[300, 900, 1500].map((x) => (
          <rect key={x} x={x} y={130} width={120} height={20} rx={8} fill="#ffe9a8" />
        ))}
        <rect {...WIDE} y={850} height={60} fill="#555b66" />
        <line x1={-400} y1={870} x2={2400} y2={870} stroke="#c0c8d4" strokeWidth={6} />
        {f > jT && (
          <g>
            <polygon points={`0,${380} 0,${470} 700,${lvl - 20} 640,${lvl - 120}`} fill="#8fd0ff" opacity={0.75} />
            {Array.from({length: 24}).map((_, i) => {
              const k = mod(f * 5 + i * 17, 110);
              return <circle key={i} cx={k * 6.4} cy={420 + (lvl - 420) * (k / 110) * (k / 110) - 40 * (1 - k / 110)} r={6} fill="#fff" opacity={0.8} />;
            })}
            <rect x={-20} y={340} width={70} height={170} fill="#2a2118" stroke="#14141a" strokeWidth={4} />
          </g>
        )}
        <g transform="translate(1850 130)">
          <circle r={34} fill="#e0463a" stroke="#14141a" strokeWidth={5} />
          <polygon points={`0,0 -260,-60 -260,60`} transform={`rotate(${beacon})`} fill="#ff2d2d" opacity={0.35} />
        </g>
        <rect x={1640} y={300} width={200} height={560} rx={16} fill="#6b7280" stroke="#14141a" strokeWidth={6} />
        <circle cx={1740} cy={580} r={60} fill="none" stroke="#e8c43a" strokeWidth={14} />
        {[0, 1, 2, 3].map((i) => (
          <Mini key={i} x={Math.min(1580 + 0, 300 + (f - jT) * (5 + i * 0.6) - i * 110 + 380)} y={858 + (i % 2) * 6} s={1.25} vest={i % 2 ? '#e0a42b' : '#3d6fb5'} hat="hard" aL={-70} aR={70 + Math.sin(f * 0.6 + i) * 20} />
        ))}
        <rect x={1050} y={870 - 450 * dam} width={150} height={450 * dam} fill="#b0b0a8" stroke="#14141a" strokeWidth={5} />
        {dam > 0.6 &&
          [0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={1230 + i * 120} y={780} width={90} height={70} rx={12} fill="#2d9cdb" stroke="#14141a" strokeWidth={5} />
              <path d={`M ${1275 + i * 120} 780 Q ${1275 + i * 120} 600 ${1420 + i * 60} 560`} stroke="#14141a" strokeWidth={14} fill="none" />
              {f > pT &&
                Array.from({length: 6}).map((__, k) => {
                  const t = mod(f * 3 + k * 9 + i * 5, 55);
                  return <circle key={k} cx={1420 + i * 60 + t * 4} cy={560 + t * 1.2 - 40 * Math.sin((t / 55) * Math.PI)} r={7} fill="#8fd0ff" opacity={1 - t / 55} />;
                })}
            </g>
          ))}
        <Actor x={820} y={860 - 8 * Math.abs(Math.cos(f * speed))} s={1.05} contact>
          <Stickman pose={pose} frame={f} eye="wide" mouth={mouthAt(g0 + f)} />
        </Actor>
        <path d={`M -400 ${lvl} ${Array.from({length: 60}).map((_, i) => `L ${-400 + i * 50} ${lvl + Math.sin(f * 0.15 + i) * 8}`).join(' ')} L 2400 1100 L -400 1100 Z`} fill="rgba(140,110,70,0.72)" />
        <Txt x={600} y={260} size={86} scale={pop(f, cue('70', 7))} fill="#8fd0ff">70 ton / menit</Txt>
        <Txt x={1500} y={430} size={52} scale={pop(f, cue('jutaan', 7))} fill="#ffd23f">jutaan ton air</Txt>
      </Cam>
    </Svg>
  );
};

/* ═══ C8 Breakthrough 1985: dua ujung pulau bertemu ═══ */
const Flag: React.FC<{x: number; y: number; f: number}> = ({x, y, f}) => (
  <g transform={`translate(${x} ${y})`}>
    <line x1={0} y1={0} x2={0} y2={-150} stroke="#6b4423" strokeWidth={7} />
    <g transform={`translate(0 -150) skewY(${Math.sin(f * 0.25) * 6})`}>
      <rect width={90} height={60} fill="#fff" stroke="#14141a" strokeWidth={3} />
      <circle cx={45} cy={30} r={17} fill="#d0212a" />
    </g>
  </g>
);

export const C8: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const bT = cue('bertemu', 8);
  const e4 = cue('Empat', 8);
  const blast = f >= bT ? Math.max(0, 1 - (f - bT) / 18) : 0;
  const open = prog(f, bT, bT + 24);
  const walk = prog(f, 20, bT - 10);
  const meet = prog(f, bT + 14, bT + 40);
  const clap = Math.abs(Math.sin(f * 0.35));
  const L = reach('L', -6, -236);
  const R = reach('R', 6, -236);
  const pose: Pose = {...IDLE, armL: lerp(clap, 0, 1, -50, L.a), bendL: lerp(clap, 0, 1, 20, L.b), armR: lerp(clap, 0, 1, 50, R.a), bendR: lerp(clap, 0, 1, 20, R.b), tilt: 2};
  return (
    <Svg>
      <Cam z={track(f, [[0, 1.0], [264, 1.06]])} dy={blast * Math.sin(f * 2.8) * 8}>
        <rect {...WIDE} y={-100} height={1300} fill="#2a2d36" />
        <rect {...WIDE} y={360} height={440} fill="#14181f" />
        <rect {...WIDE} y={800} height={300} fill="#555b66" />
        {[200, 700, 1200, 1700].map((x) => (
          <rect key={x} x={x} y={380} width={110} height={16} rx={6} fill="#ffe9a8" />
        ))}
        <rect x={900} y={360} width={120} height={440} fill="#5a544d" stroke="#14141a" strokeWidth={5} opacity={1 - open} />
        {open > 0 && Array.from({length: 12}).map((_, i) => (
          <polygon key={i} points="0,0 30,-8 40,20 12,34 -8,16" transform={`translate(${960 + (rnd(i) - 0.5) * 520 * open} ${560 + (rnd(i + 4) - 0.5) * 300 * open - 100 * Math.sin(open * 3)})`} fill="#6a635b" stroke="#14141a" strokeWidth={3} opacity={1 - open * 0.8} />
        ))}
        {[0, 1, 2].map((i) => (
          <Mini key={`l${i}`} x={lerp(walk, 0, 1, 120 + i * 90, 560 + i * 80) + 280 * meet} y={800 + (i % 2) * 8} s={1.3} vest="#3d6fb5" hat="hard" aL={meet > 0.9 ? 40 : -30} aR={meet > 0.9 ? 130 : 40} />
        ))}
        {[0, 1, 2].map((i) => (
          <Mini key={`r${i}`} x={lerp(walk, 0, 1, 1800 - i * 90, 1360 - i * 80) - 280 * meet} y={800 + (i % 2) * 8} s={1.3} vest="#e0a42b" hat="hard" flip={-1} aL={meet > 0.9 ? 40 : -30} aR={meet > 0.9 ? 130 : 40} />
        ))}
        {meet > 0.9 && (
          <>
            <Flag x={760} y={800} f={f} />
            <Flag x={1160} y={800} f={f} />
          </>
        )}
        {blast > 0 && (
          <g>
            <circle cx={960} cy={580} r={60 + (1 - blast) * 420} fill="#ffb13d" opacity={blast * 0.8} />
            <circle cx={960} cy={580} r={30 + (1 - blast) * 200} fill="#fff3b0" opacity={blast} />
          </g>
        )}
        {f > bT && Array.from({length: 7}).map((_, i) => (
          <circle key={i} cx={960 + (rnd(i) - 0.5) * 700} cy={500 - ((f - bT) * 1.4) % 200 + rnd(i + 1) * 200} r={50 + rnd(i + 3) * 40} fill="#b8b0a4" opacity={Math.max(0, 0.4 - (f - bT) / 260)} />
        ))}
        <Txt x={420} y={330} size={48} scale={pop(f, 14)} fill="#7fd0ff">Selatan (Honshu)</Txt>
        <Txt x={1500} y={330} size={48} scale={pop(f, 20)} fill="#ffb17a">Utara (Hokkaido)</Txt>
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(${120 + i * 70} 210) scale(${pop(f, e4 + i * 8)})`}>
            <path d="M 0 -30 Q 22 6 0 24 Q -22 6 0 -30 Z" fill="#58a6ff" stroke="#fff" strokeWidth={4} />
          </g>
        ))}
        <Txt x={430} y={252} size={52} scale={pop(f, e4 + 32)} fill="#8fd0ff" anchor="start">kali kebanjiran</Txt>
        <Txt x={960} y={200} size={110} scale={pop(f, cue('1985.', 8))} fill="#ffd23f">1985</Txt>
        <Actor x={230} y={860} s={0.95} contact>
          <Stickman pose={pose} frame={f} eye="happy" mouth={mouthAt(g0 + f)} />
        </Actor>
      </Cam>
    </Svg>
  );
};
