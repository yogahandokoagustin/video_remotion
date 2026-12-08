import React from 'react';
import {useCurrentFrame} from 'remotion';
import {SceneLayout} from '../SceneLayout';
import {Actor, Stickman, Pose, Eye} from '../Stickman';
import {walkPose, walkY, gaitSpeed, IDLE} from '../poses';
import {Lab, FloorGrid} from '../Env';
import {Clasts, RomanBlock, ModernCube, Tweezers, Press, LcdText, hash, clastPts} from '../Beton';
import {HoloPanel} from '../Holo';
import {Arrow} from '../Taipei';
import {handW} from '../layout';
import {FONT} from '../font';
import {GROUND_Y, lerp, lin, prog, track} from '../utils';

const wavePts = (base: number, amp: number, f: number, sp: number, ph: number) => {
  const pts: string[] = [];
  for (let x = -1300; x <= 2500; x += 40) pts.push(`${x},${base + amp * Math.sin(x * 0.012 + f * sp + ph)}`);
  return `-1300,2000 ${pts.join(' ')} 2500,2000`;
};

export const Scene2: React.FC = () => {
  const f = useCurrentFrame();
  const dmg = prog(f, 20, 135);
  const crash = 1 + 0.9 * Math.max(0, Math.sin(f * 0.11));
  const chunks = Array.from({length: 14}).map((_, i) => {
    const t = f - (15 + i * 9);
    if (t <= 0) return null;
    const x0 = 70 + hash(i, 1) * 450;
    const y0 = 700 + hash(i, 2) * 500;
    const y = y0 + 0.35 * t * t;
    if (y > 1290) return null;
    return <polygon key={i} points={clastPts(x0 + (hash(i, 3) - 0.5) * 3 * t, y, 14 + hash(i, 4) * 14, i + 200)} fill="#8d9297" stroke="#4b4f53" strokeWidth={2} />;
  });
  const bricks: React.ReactNode[] = [];
  for (let r = 0; r < 12; r++) {
    bricks.push(<line key={`h${r}`} x1={600} y1={830 + r * 42} x2={1120} y2={830 + r * 42} stroke="#a8946c" strokeWidth={3} />);
    for (let c = 0; c < 9; c++) bricks.push(<line key={`v${r}${c}`} x1={600 + ((r % 2) * 30) + c * 60} y1={830 + r * 42} x2={600 + ((r % 2) * 30) + c * 60} y2={872 + r * 42} stroke="#a8946c" strokeWidth={3} />);
  }
  const spray = (bx: number, col: string) =>
    Array.from({length: 10}).map((_, i) => {
      const t = ((f * 1.5 + i * 13) % 40) / 40;
      return <circle key={`${bx}${i}`} cx={bx + i * 38 - 150 + (i % 3) * 6} cy={1235 - 150 * t * crash + 160 * t * t} r={6 - 3 * t} fill={col} opacity={1 - t} />;
    });
  const cam = {fx: 540, fy: 1000, z: track(f, [[0, 1], [288, 1.12]])};
  return (
    <SceneLayout index={1} cam={cam}>
      <defs>
        <clipPath id="clipL">
          <rect x={-1300} y={-900} width={1840} height={3400} />
        </clipPath>
        <clipPath id="clipR">
          <rect x={540} y={-900} width={1960} height={3400} />
        </clipPath>
        <linearGradient id="skyL" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8e98a4" />
          <stop offset="1" stopColor="#c8ced4" />
        </linearGradient>
        <linearGradient id="skyR" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fcdf5" />
          <stop offset="1" stopColor="#ffe3ae" />
        </linearGradient>
      </defs>
      <g clipPath="url(#clipL)">
        <rect x={-1300} y={-900} width={1840} height={1900} fill="url(#skyL)" />
        <rect x={-1300} y={930} width={1840} height={900} fill="#3f6c8c" />
        <rect x={-20} y={640} width={560} height={80} fill="#8a8f94" stroke="#4b4f53" strokeWidth={4} />
        {[80, 260, 440].map((x, i) => (
          <g key={x}>
            <rect x={x - 40} y={720} width={80} height={610} fill="#8d9297" stroke="#4b4f53" strokeWidth={4} />
            <polygon points={`${x - 40},${900 + i * 40} ${x - 10},${940 + i * 40} ${x - 30},${1000 + i * 40} ${x - 40},${980 + i * 40}`} fill="#a4571d" opacity={0.7} />
            <g opacity={dmg}>
              <polygon points={`${x - 40},1130 ${x - 8},1150 ${x - 22},1210 ${x - 40},1290 ${x + 40},1290 ${x + 36},1190 ${x + 18},1140`} fill="#3a2f28" />
              {[-22, -8, 6, 20].map((dx) => (
                <line key={dx} x1={x + dx} y1={1130} x2={x + dx} y2={1290} stroke="#b8561b" strokeWidth={5} />
              ))}
              {[1170, 1220, 1260].map((yy) => (
                <line key={yy} x1={x - 30} y1={yy} x2={x + 30} y2={yy} stroke="#b8561b" strokeWidth={4} />
              ))}
            </g>
          </g>
        ))}
        {chunks}
        <polygon points={wavePts(1230, 26 * crash, f, 0.09, 0)} fill="rgba(63,108,140,0.85)" />
        <polygon points={wavePts(1265, 20 * crash, f, 0.12, 2)} fill="rgba(86,134,166,0.8)" />
        {spray(260, '#dbe7ef')}
      </g>
      <g clipPath="url(#clipR)">
        <rect x={540} y={-900} width={1960} height={1900} fill="url(#skyR)" />
        <rect x={540} y={930} width={1960} height={900} fill="#4fa0c8" />
        <rect x={600} y={820} width={520} height={510} fill="#d9c8a4" stroke="#8a7650" strokeWidth={4} />
        {bricks}
        {[700, 850, 1000].map((cx) => (
          <path key={cx} d={`M ${cx - 55} 1330 L ${cx - 55} 1180 A 55 55 0 0 1 ${cx + 55} 1180 L ${cx + 55} 1330 Z`} fill="#2f7da6" stroke="#8a7650" strokeWidth={5} />
        ))}
        <rect x={590} y={776} width={540} height={46} fill="#cdb98f" stroke="#8a7650" strokeWidth={4} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} x={600 + i * 90} y={746} width={52} height={32} fill="#cdb98f" stroke="#8a7650" strokeWidth={4} />
        ))}
        <rect x={600} y={820} width={520} height={510} fill="#ffd27a" opacity={0.12 * prog(f, 138, 200)} />
        <polygon points={wavePts(1230, 26 * crash, f, 0.09, 1)} fill="rgba(79,160,200,0.85)" />
        <polygon points={wavePts(1265, 20 * crash, f, 0.12, 3)} fill="rgba(120,190,225,0.8)" />
        {spray(860, '#f4fbff')}
      </g>
      <rect x={537} y={-900} width={6} height={2600} fill="#ffffff" opacity={0.85} />
      <rect x={-1300} y={1330} width={3800} height={200} fill="#6b7078" />
      <rect x={-1300} y={1330} width={3800} height={8} fill="#9aa0a8" />
      <Actor x={540} y={GROUND_Y} contact>
        <Stickman pose={{armL: -100, bendL: 0, armR: 100, bendR: 0, legL: 0, legR: 0}} eye={f < 138 ? 'wide' : 'happy'} mouth={0.5} frame={f} />
      </Actor>
    </SceneLayout>
  );
};
