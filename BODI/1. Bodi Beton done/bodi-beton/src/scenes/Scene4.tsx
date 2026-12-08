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

export const Scene4: React.FC = () => {
  const f = useCurrentFrame();
  const heat = prog(f, 60, 200);
  const temp = Math.round(200 * prog(f, 40, 190));
  const cap = prog(f, 177, 215);
  const check = prog(f, 120, 140);
  const cam = {fx: track(f, [[0, 540], [309, 600]]), fy: track(f, [[0, 960], [309, 900]]), z: track(f, [[0, 1], [174, 1.3], [309, 1.6]])};
  const pores = Array.from({length: 46}).map((_, i) => (
    <ellipse key={i} cx={-200 + hash(i, 21) * 1500} cy={100 + hash(i, 22) * 1700} rx={14 + hash(i, 23) * 44} ry={10 + hash(i, 24) * 30} fill="#120d0a" stroke="#4a362a" strokeWidth={3} />
  ));
  const reservoirs = [[-150, -150], [190, -120], [10, 190]].map(([dx, dy], i) => {
    const a = prog(f, 190 + i * 14, 215 + i * 14);
    return (
      <g key={i} opacity={a}>
        <circle cx={700 + dx} cy={900 + dy} r={46} fill="#fff7c2" opacity={0.35} />
        <polygon points={clastPts(700 + dx, 900 + dy, 28, 60 + i)} fill="#ffffff" stroke="#cfc9b5" strokeWidth={2} />
      </g>
    );
  });
  const lensR = 0.35 + 0.5 * heat;
  return (
    <SceneLayout index={3} cam={cam}>
      <defs>
        <linearGradient id="matG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1b1410" />
          <stop offset="1" stopColor="#3a2a20" />
        </linearGradient>
        <radialGradient id="heatG" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffb347" stopOpacity="0.95" />
          <stop offset="0.5" stopColor="#ff6a1a" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ff3b00" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x={-1300} y={-900} width={4800} height={3400} fill="url(#matG)" />
      {pores}
      <circle cx={700} cy={900} r={250} fill="#2a1c14" stroke="#0e0906" strokeWidth={8} />
      <circle cx={700} cy={900} r={400} fill="url(#heatG)" opacity={heat} />
      {Array.from({length: 4}).map((_, k) => {
        const r = ((f * 3 + k * 60) % 240) + 130;
        return <circle key={k} cx={700} cy={900} r={r} fill="none" stroke="#ffa12e" strokeWidth={5 * (1 - (r - 130) / 240) + 1} opacity={heat * (1 - (r - 130) / 240)} />;
      })}
      <polygon points={clastPts(700, 900, 120, 90)} fill="#fff7e6" stroke="#ffd9a0" strokeWidth={5} />
      <polygon points={clastPts(690, 880, 60, 91)} fill="#ffffff" opacity={0.7} />
      <circle cx={700} cy={900} r={178} fill="none" stroke="#bff3ff" strokeWidth={10} opacity={cap * 0.9} />
      <circle cx={700} cy={900} r={190} fill="none" stroke="#5de6ff" strokeWidth={4} opacity={cap * 0.6} />
      {reservoirs}
      <g opacity={check} stroke="#5cff9d" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" fill="none">
        <polyline points="850,700 890,745 960,660" />
      </g>
      <g transform="translate(880 240)">
        <rect width={56} height={420} rx={28} fill="rgba(10,20,30,0.7)" stroke="#9fb4c9" strokeWidth={5} />
        <rect x={8} y={412 - 400 * prog(f, 40, 190)} width={40} height={400 * prog(f, 40, 190)} rx={20} fill="#ff6a1a" />
        <text x={28} y={470} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={44} fill="#ffb347">
          {temp}°C
        </text>
      </g>
      <Actor x={300} y={GROUND_Y} contact>
        <Stickman pose={{armL: -6, bendL: 8, armR: 95 + 3 * Math.sin(f * 0.2), bendR: 0, legL: 0, legR: 0}} eye="normal" mouth={0.3 + 0.3 * Math.sin(f * 0.5)} frame={f} />
      </Actor>
      {[261, 339].map((lx) => (
        <g key={lx} opacity={lensR}>
          <circle cx={lx} cy={889} r={24} fill="#ff8a1a" />
          <circle cx={lx - 6} cy={882} r={8} fill="#fff3b8" />
        </g>
      ))}
    </SceneLayout>
  );
};
