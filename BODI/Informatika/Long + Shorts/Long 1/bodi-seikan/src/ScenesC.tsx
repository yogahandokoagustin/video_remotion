import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman, Pose} from './Stickman';
import {IDLE} from './poses';
import {lerp, prog, track} from './utils';
import {Bullet, Cam, JRCap, Loco, Svg, Txt, cue, mod, mouthAt, pop, reach, rnd} from './common';

type P = {g0: number};
const WIDE = {x: -400, width: 2800};

/* ═══ C9 Pembukaan resmi 1988, rekor dunia ═══ */
export const C9: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const tR = cue('resmi', 9);
  const noseX = lerp(f, tR - 10, tR + 200, 1300, 380);
  const rec = cue('rekor', 9);
  const shut = [rec, rec + 22, rec + 40].map((t) => (f >= t && f < t + 6 ? 1 - (f - t) / 6 : 0));
  const R = reach('R', 70, -236);
  const pose: Pose = {...IDLE, armR: R.a, bendR: R.b, armL: -8, bendL: 18, tilt: 2 * Math.sin(f * 0.15)};
  const coin = Math.cos(f * 0.1);
  return (
    <Svg>
      <defs>
        <linearGradient id="c9sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7fc8ff" />
          <stop offset="1" stopColor="#f4fbff" />
        </linearGradient>
        <clipPath id="c9clip"><rect x={-800} y={300} width={2100} height={560} /></clipPath>
      </defs>
      <Cam z={track(f, [[0, 1.0], [411, 1.05]])}>
        <rect {...WIDE} y={-300} height={1300} fill="url(#c9sky)" />
        <polygon points="-400,700 300,360 900,700" fill="#4f9a4a" stroke="#14141a" strokeWidth={5} />
        <polygon points="800,720 1400,300 2100,720" fill="#3f8a4a" stroke="#14141a" strokeWidth={5} />
        <rect {...WIDE} y={800} height={300} fill="#8fa77a" />
        <path d="M 1000 860 L 1000 620 Q 1000 470 1300 470 Q 1600 470 1600 620 L 1600 860 Z" fill="#14141a" stroke="#b9b9b0" strokeWidth={22} />
        <g clipPath="url(#c9clip)">
          <g transform={`translate(${noseX} 850)`}>
            <Loco />
          </g>
        </g>
        <path d="M -100 310 Q 500 420 1100 330 T 2100 340" stroke="#e0463a" strokeWidth={8} fill="none" />
        {Array.from({length: 14}).map((_, i) => (
          <polygon key={i} points={`${i * 150 - 80},${340 + Math.sin(i * 0.5) * 30} ${i * 150 - 40},${340 + Math.sin(i * 0.5) * 30} ${i * 150 - 60},${400 + Math.sin(i * 0.5) * 30}`} fill={['#e0463a', '#ffd23f', '#2d9cdb', '#3ecf5a'][i % 4]} stroke="#14141a" strokeWidth={3} />
        ))}
        {Array.from({length: 30}).map((_, i) => (
          <rect key={i} x={mod(i * 71 + Math.sin(f * 0.05 + i) * 20, 1900)} y={mod(i * 53 + f * 2.5, 800)} width={12} height={8} fill={['#e0463a', '#ffd23f', '#2d9cdb'][i % 3]} transform={`rotate(${f * 4 + i * 20})`} opacity={prog(f, tR, tR + 30)} />
        ))}
        <g transform="translate(1700 530)">
          <rect x={-120} y={-150} width={240} height={290} rx={12} fill="#1d2027" stroke="#e8c43a" strokeWidth={8} opacity={pop(f, rec)} />
          <text x={0} y={-90} textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={34} fill="#e8c43a">REKOR</text>
          <text x={0} y={-50} textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={34} fill="#e8c43a">DUNIA</text>
          <circle cx={0} cy={40} r={46} fill="none" stroke="#e8c43a" strokeWidth={6} />
          <text x={0} y={52} textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={36} fill="#fff">1988</text>
        </g>
        <g transform={`translate(1560 220) scale(${pop(f, cue('1988', 9)) * coin} ${pop(f, cue('1988', 9))})`}>
          <circle r={70} fill="#e8c43a" stroke="#8a6a10" strokeWidth={8} />
          <circle r={52} fill="none" stroke="#8a6a10" strokeWidth={4} />
          <text x={0} y={16} textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={44} fill="#8a6a10">500</text>
        </g>
        <Txt x={420} y={260} size={74} scale={pop(f, cue('24', 9))} fill="#ffd23f">24 tahun</Txt>
        <Actor x={520} y={850} s={1.05} contact>
          <Stickman pose={pose} frame={f} eye="happy" mouth={mouthAt(g0 + f)} />
          <JRCap />
          <circle cx={70} cy={-236} r={20} fill="#e8c43a" stroke="#14141a" strokeWidth={4} />
        </Actor>
      </Cam>
      {shut.map((o, i) => (
        <rect key={i} {...WIDE} y={-300} height={1500} fill="#fff" opacity={o * 0.7} />
      ))}
    </Svg>
  );
};

/* ═══ C10 Stasiun pompa raksasa + Shinkansen E5 ═══ */
export const C10: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const tS = cue('Shinkansen', 10);
  const trainX = lerp(f, tS - 25, tS + 25, -1500, 2100);
  const pose: Pose = {...IDLE, armR: 105, bendR: 4, armL: -8, bendL: 18, tilt: 2};
  const pump = (x: number, i: number) => (
    <g key={i} transform={`translate(${x} 700)`}>
      <rect x={-130} y={-40} width={260} height={150} rx={26} fill="#2d7fd3" stroke="#14141a" strokeWidth={6} />
      <circle cx={0} cy={35} r={52} fill="#e9eef7" stroke="#14141a" strokeWidth={5} />
      {[0, 1, 2, 3].map((k) => (
        <line key={k} x1={0} y1={35} x2={Math.cos(f * 0.5 + k * 1.57) * 44} y2={35 + Math.sin(f * 0.5 + k * 1.57) * 44} stroke="#2d7fd3" strokeWidth={10} strokeLinecap="round" />
      ))}
      <rect x={-34} y={-300} width={68} height={260} fill="#9fb3d1" stroke="#14141a" strokeWidth={5} />
      {Array.from({length: 4}).map((_, k) => (
        <rect key={k} x={-18} y={-290 + mod(f * 6 + k * 62, 250)} width={36} height={20} rx={8} fill="#58a6ff" opacity={0.85} />
      ))}
      <circle cx={0} cy={-120} r={30} fill="#fff" stroke="#14141a" strokeWidth={4} />
      <line x1={0} y1={-120} x2={Math.sin(f * 0.1 + i) * 18} y2={-146} stroke="#e0463a" strokeWidth={5} />
    </g>
  );
  return (
    <Svg>
      <Cam z={track(f, [[0, 1.0], [372, 1.05]])}>
        <rect {...WIDE} y={-100} height={1300} fill="#cdd5de" />
        <rect {...WIDE} y={800} height={300} fill="#8a92a0" />
        <rect x={1180} y={150} width={620} height={330} fill="#0d1b33" stroke="#14141a" strokeWidth={8} />
        <clipPath id="c10win"><rect x={1180} y={150} width={620} height={330} /></clipPath>
        <g clipPath="url(#c10win)">
          <g transform={`translate(${trainX} 440)`}>
            <Bullet />
          </g>
        </g>
        {pump(560, 0)}
        {pump(980, 1)}
        {pump(1400, 2)}
        <path d="M 1400 400 L 1400 330 L 1800 330 L 1800 520" stroke="#9fb3d1" strokeWidth={30} fill="none" />
        <path d="M 1400 400 L 1400 330 L 1800 330 L 1800 520" stroke="#8fd0ff" strokeWidth={14} fill="none" strokeDasharray="30 22" strokeDashoffset={-f * 3} />
        <g transform="translate(1700 700)">
          <circle r={110} fill="#fff" stroke="#14141a" strokeWidth={8} />
          {Array.from({length: 12}).map((_, i) => (
            <line key={i} x1={Math.sin((i * Math.PI) / 6) * 90} y1={-Math.cos((i * Math.PI) / 6) * 90} x2={Math.sin((i * Math.PI) / 6) * 104} y2={-Math.cos((i * Math.PI) / 6) * 104} stroke="#14141a" strokeWidth={5} />
          ))}
          <line x1={0} y1={0} x2={Math.sin(f * 0.25) * 80} y2={-Math.cos(f * 0.25) * 80} stroke="#e0463a" strokeWidth={8} strokeLinecap="round" />
          <line x1={0} y1={0} x2={Math.sin(f * 0.02) * 54} y2={-Math.cos(f * 0.02) * 54} stroke="#14141a" strokeWidth={10} strokeLinecap="round" />
        </g>
        <Txt x={1700} y={590} size={52} scale={pop(f, cue('jam', 10))} fill="#ffd23f">24 jam</Txt>
        <Txt x={760} y={280} size={90} scale={pop(f, cue('20', 10))} fill="#2d7fd3" stroke="#fff">20 ton / menit</Txt>
        <Actor x={260} y={850} s={1.0} contact>
          <Stickman pose={pose} frame={f} eye="wide" mouth={mouthAt(g0 + f)} />
        </Actor>
      </Cam>
    </Svg>
  );
};

/* ═══ C11 Kabin Shinkansen: gelembung pikiran jutaan ton air ═══ */
export const C11: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const tJ = cue('jutaan', 11);
  const beat = (t: number) => Math.max(0, Math.sin(Math.min(1, mod(t, 48) / 12) * Math.PI)) * (t > cue('deg-degan', 11) - 10 ? 1 : 0.2);
  const pulse = 1 + 0.03 * beat(f);
  const pose: Pose = {...IDLE, tilt: -4, lean: 2};
  const sweat = mod(f * 1.2, 60);
  return (
    <Svg>
      <rect {...WIDE} y={-100} height={1300} fill="#efe6d2" />
      <rect x={160} y={160} width={780} height={400} rx={24} fill="#0d1218" stroke="#6b7280" strokeWidth={14} />
      <clipPath id="c11win"><rect x={160} y={160} width={780} height={400} rx={24} /></clipPath>
      <g clipPath="url(#c11win)">
        {Array.from({length: 22}).map((_, i) => (
          <rect key={i} x={mod(i * 120 - f * 60, 2400) - 300} y={200 + (i % 5) * 70} width={160} height={8} fill="#9aa3b2" opacity={0.6} />
        ))}
        {Array.from({length: 7}).map((_, i) => (
          <rect key={i} x={mod(i * 340 - f * 40, 2600) - 300} y={170} width={60} height={380} fill="#2b323c" opacity={0.7} />
        ))}
      </g>
      <g transform={`translate(1250 ${650})`}>
        <Actor x={0} y={0} s={0.92 * pulse} contact>
          <Stickman pose={pose} frame={f} eye="wide" mouth={mouthAt(g0 + f) * 0.6} />
          <g transform={`translate(54 ${-364 + sweat * 0.5})`} opacity={1 - sweat / 60}>
            <path d="M 0 -18 Q 12 4 0 12 Q -12 4 0 -18 Z" fill="#58a6ff" stroke="#14141a" strokeWidth={3} />
          </g>
        </Actor>
      </g>
      <rect x={880} y={520} width={760} height={600} rx={50} fill="#2d5fa8" stroke="#14141a" strokeWidth={8} />
      <rect x={960} y={560} width={600} height={40} rx={20} fill="#3a6fb8" />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={1360 + i * 44} cy={310 - i * 52} r={10 + i * 4} fill="#fff" stroke="#14141a" strokeWidth={4} opacity={pop(f, tJ - 20 + i * 6)} />
      ))}
      <g transform={`translate(1640 220) scale(${pop(f, tJ - 10)})`}>
        <ellipse rx={290} ry={170} fill="#ffffff" stroke="#14141a" strokeWidth={8} />
        <clipPath id="c11bub"><ellipse rx={270} ry={152} /></clipPath>
        <g clipPath="url(#c11bub)">
          <rect x={-290} y={-170} width={580} height={90} fill="#bfe3f7" />
          <rect x={-290} y={-80} width={580} height={260} fill="#1f5f94" />
          <path d={`M -290 -80 ${Array.from({length: 15}).map((_, i) => `L ${-290 + i * 42} ${-80 + Math.sin(f * 0.1 + i) * 8}`).join(' ')}`} stroke="#fff" strokeWidth={5} fill="none" />
          <g transform={`translate(${-60 + Math.sin(f * 0.03) * 40} 10)`}>
            <ellipse rx={80} ry={36} fill="#3d6fb5" stroke="#14141a" strokeWidth={4} />
            <polygon points="70,0 120,-30 120,30" fill="#3d6fb5" stroke="#14141a" strokeWidth={4} />
            <circle cx={-48} cy={-6} r={6} fill="#fff" />
          </g>
          <g transform="translate(110 -60)">
            <path d="M -40 10 L 40 10 L 30 36 L -30 36 Z" fill="#e9eef7" stroke="#14141a" strokeWidth={3} />
            <line x1={0} y1={36} x2={0} y2={90} stroke="#c0c8d4" strokeWidth={5} />
            <path d="M -20 80 Q 0 100 20 80" stroke="#c0c8d4" strokeWidth={5} fill="none" />
          </g>
          <rect x={-290} y={110} width={580} height={60} fill="#6b7280" />
        </g>
      </g>
      <Txt x={1640} y={500} size={44} scale={pop(f, tJ)} fill="#14141a" stroke="#fff">jutaan ton air</Txt>
      <g transform={`translate(240 700) scale(${1 + 0.25 * beat(f)})`} opacity={pop(f, cue('deg-degan', 11) - 8)}>
        <path d="M 0 40 C -90 -20 -60 -90 0 -40 C 60 -90 90 -20 0 40 Z" fill="#e0463a" stroke="#14141a" strokeWidth={6} />
      </g>
    </Svg>
  );
};

/* ═══ C12 Outro: subscribe ═══ */
export const C12: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const wv = Math.sin(f * 0.3);
  const tC = cue('klik', 12);
  const press = f >= tC && f < tC + 8 ? 0.92 : 1;
  const cx = lerp(f, tC - 50, tC - 4, 1500, 1240);
  const cy = lerp(f, tC - 50, tC - 4, 560, 330);
  const pose: Pose = {...IDLE, armL: -140 + wv * 22, bendL: 20, armR: 140 - wv * 22, bendR: -20, tilt: 3 * wv};
  return (
    <Svg>
      <defs>
        <linearGradient id="c12bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff9a5a" />
          <stop offset="1" stopColor="#ffe3b8" />
        </linearGradient>
      </defs>
      <rect {...WIDE} y={-100} height={1300} fill="url(#c12bg)" />
      <circle cx={420} cy={420} r={150} fill="#fff3d6" opacity={0.7} />
      <rect {...WIDE} y={800} height={300} fill="#c9b79a" />
      <g transform={`translate(${lerp(f, 0, 200, -1200, 300)} 810)`} opacity={0.5}>
        <Bullet />
      </g>
      <g transform={`translate(1000 330) scale(${press * pop(f, 30)} ${press * pop(f, 30)})`}>
        <rect x={-190} y={-60} width={380} height={120} rx={30} fill="#e0463a" stroke="#14141a" strokeWidth={8} />
        <rect x={-190} y={-60} width={380} height={40} rx={30} fill="#ff7a6e" opacity={0.6} />
        <text x={-20} y={22} textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={52} fill="#fff">Subscribe</text>
        <path d="M 140 -10 Q 140 -34 160 -34 Q 180 -34 180 -10 L 188 12 L 132 12 Z" fill="#ffd23f" stroke="#14141a" strokeWidth={4} transform={`rotate(${wv * 10} 160 -34)`} />
      </g>
      <polygon points={`${cx},${cy} ${cx},${cy + 46} ${cx + 14},${cy + 34} ${cx + 26},${cy + 56} ${cx + 36},${cy + 50} ${cx + 24},${cy + 30} ${cx + 42},${cy + 28}`} fill="#fff" stroke="#14141a" strokeWidth={4} opacity={prog(f, tC - 60, tC - 40)} />
      <Actor x={620} y={850} s={1.1} contact>
        <Stickman pose={pose} frame={f} eye="happy" mouth={mouthAt(g0 + f)} />
      </Actor>
    </Svg>
  );
};
