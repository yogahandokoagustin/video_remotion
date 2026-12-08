import React from 'react';
import {useCurrentFrame} from 'remotion';
import {SceneLayout} from '../SceneLayout';
import {Actor, Stickman, Pose, Eye} from '../Stickman';
import {walkPose, walkY, gaitSpeed, IDLE} from '../poses';
import {Harbor, Dock, FloorGrid} from '../Env';
import {Vasa, Crowd, Sailor, hash} from '../Vasa';
import {HoloPanel} from '../Holo';
import {Arrow} from '../Taipei';
import {handW} from '../layout';
import {FONT} from '../font';
import {GROUND_Y, lerp, lin, prog, track} from '../utils';

const Wardrobe: React.FC<{x: number; y: number; rot?: number}> = ({x, y, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={-80} y={-130} width={160} height={260} rx={6} fill="#8a5a33" stroke="#3a2412" strokeWidth={6} />
    <rect x={-92} y={-146} width={184} height={22} rx={5} fill="#6b4425" stroke="#3a2412" strokeWidth={5} />
    <line x1={0} y1={-124} x2={0} y2={130} stroke="#3a2412" strokeWidth={5} />
    <rect x={-60} y={-100} width={52} height={190} rx={4} fill="none" stroke="#5d3a1c" strokeWidth={4} />
    <rect x={8} y={-100} width={52} height={190} rx={4} fill="none" stroke="#5d3a1c" strokeWidth={4} />
    <circle cx={-14} cy={0} r={7} fill="#d2a82f" />
    <circle cx={14} cy={0} r={7} fill="#d2a82f" />
  </g>
);

const MiniSplash: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => {
  if (t < 0 || t > 40) return null;
  return (
    <g opacity={1 - t / 40}>
      {Array.from({length: 12}).map((_, k) => {
        const ang = -Math.PI * (0.1 + 0.8 * (k / 11));
        const v = 7 + (k % 4) * 2;
        return <circle key={k} cx={x + Math.cos(ang) * v * t * 1.2} cy={y + Math.sin(ang) * v * t + 0.55 * t * t} r={9 - (k % 3) * 2} fill="#bfe9ff" stroke="#4aa8e8" strokeWidth={2} />;
      })}
    </g>
  );
};

export const Scene5: React.FC = () => {
  const f = useCurrentFrame();
  const A = track(f, [[0, 3], [86, 3], [120, 9], [181, 9], [200, 20], [232, 32]]);
  const bias = track(f, [[0, 0], [200, 0], [232, 28]]);
  const th = A * Math.sin(0.18 * f) + bias;
  const t = f - 232;
  const pose: Pose =
    f < 86
      ? {armL: -100 + 8 * Math.sin(f * 0.3), bendL: 0, armR: 100 - 8 * Math.sin(f * 0.3), bendR: 0, legL: 0, legR: 0}
      : {armL: lerp(f, 86, 120, -100, -150) + 6 * Math.sin(f * 0.4), bendL: 0, armR: lerp(f, 86, 120, 100, 150) - 6 * Math.sin(f * 0.4), bendR: 0, legL: 0, legR: 0};
  const wardY = lerp(f, 90, 120, 120, 496);
  const diag = f >= 270;
  const h = track(f, [[270, 0], [320, 3], [350, 3], [448, 36], [459, 36]]);
  const wind = prog(f, 276, 300) * (0.6 + 0.4 * Math.sin(f * 0.3));
  const pulse = prog(f, 347, 365) * (0.5 + 0.5 * Math.sin(f * 0.4));
  const grid: React.ReactNode[] = [];
  for (let i = -4; i < 20; i++) grid.push(<line key={`v${i}`} x1={i * 80} y1={-500} x2={i * 80} y2={2300} stroke="#5de6ff" strokeWidth={1.5} opacity={0.12} />);
  for (let j = -6; j < 30; j++) grid.push(<line key={`h${j}`} x1={-300} y1={j * 80} x2={1400} y2={j * 80} stroke="#5de6ff" strokeWidth={1.5} opacity={0.12} />);
  return (
    <SceneLayout index={4} cam={{fx: 540, fy: 960, z: track(f, [[0, 1.0], [269, 1.1], [270, 1.0], [459, 1.0]])}}>
      {!diag && (
        <g>
          <rect x={-1300} y={-900} width={4800} height={2300} fill="#dfe9f2" />
          <FloorGrid base="#c8d0d8" lines="#aeb6be" />
          <rect x={240} y={1250} width={660} height={170} fill="#4aa8e8" stroke="#8d939b" strokeWidth={10} />
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M 250 ${1280 + i * 40} q 20 ${-8 + 4 * Math.sin(f * 0.2 + i)} 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0`} fill="none" stroke="#bfe9ff" strokeWidth={4} opacity={0.8} />
          ))}
          <g transform="translate(140 1090)">
            <rect x={-14} y={60} width={28} height={140} fill="#4b535c" />
            <rect x={-70} y={196} width={140} height={20} rx={6} fill="#3d4450" />
            <circle r={84} fill="rgba(200,215,230,0.25)" stroke="#8d939b" strokeWidth={8} />
            <g transform={`rotate(${f * 38})`}>
              {[0, 90, 180, 270].map((a) => (
                <path key={a} d="M 0 0 Q 30 -50 8 -76 Q -14 -50 0 0 Z" fill="#c9ced6" stroke="#4b535c" strokeWidth={3} transform={`rotate(${a})`} />
              ))}
            </g>
            <circle r={12} fill="#222" />
          </g>
          {[1000, 1060, 1120, 1180].map((y, i) => (
            <line key={y} x1={250} y1={y} x2={900} y2={y + 10 * Math.sin(f * 0.2 + i)} stroke="#ffffff" strokeWidth={6} strokeDasharray="30 24" strokeDashoffset={-f * 14} opacity={0.85 * prog(f, 175, 200)} />
          ))}
          <circle cx={570} cy={1250} r={28} fill="#8a6a44" stroke="#4a3520" strokeWidth={5} />
          <g transform={`rotate(${th} 570 1236)`}>
            <rect x={330} y={1218} width={480} height={20} rx={6} fill="#b07a3a" stroke="#5d3a1c" strokeWidth={5} />
            {f < 232 && (
              <g>
                <Actor x={570} y={1218}>
                  <Stickman pose={pose} eye={f >= 120 ? 'wide' : 'normal'} mouth={f >= 120 ? 0.7 : 0.3} frame={f} />
                </Actor>
                {f >= 90 && <Wardrobe x={570} y={wardY} />}
              </g>
            )}
          </g>
          {f >= 232 && t < 40 && (
            <g>
              <Actor x={570 + 6 * t} y={1218 + 3 * t} rot={Math.min(120, 3.5 * t)}>
                <Stickman pose={{armL: -150, bendL: 0, armR: 150, bendR: 0, legL: 0, legR: 0}} eye="wide" mouth={0.9} frame={f} />
              </Actor>
              <Wardrobe x={590 + 6 * t} y={496 + 8 * t} rot={4 * t} />
            </g>
          )}
          <MiniSplash x={570 + 6 * 30} y={1262} t={t - 30} />
        </g>
      )}
      {diag && (
        <g>
          <defs>
            <linearGradient id="vb5" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#081428" />
              <stop offset="1" stopColor="#12305a" />
            </linearGradient>
          </defs>
          <rect x={-1300} y={-900} width={4800} height={3400} fill="url(#vb5)" />
          {grid}
          <rect x={80} y={1000} width={900} height={420} fill="rgba(60,140,220,0.3)" />
          <line x1={80} y1={1000} x2={980} y2={1000} stroke="#5de6ff" strokeWidth={5} strokeDasharray="14 10" />
          <g transform={`translate(540 1000) rotate(${h})`}>
            <line x1={0} y1={-470} x2={0} y2={-900} stroke="#6b4a2a" strokeWidth={12} />
            <polygon points="0,-880 0,-520 160,-560 130,-860" fill="#f4efe0" stroke="#b9b19a" strokeWidth={4} />
            <path d="M -230 -420 Q -240 -100 -90 190 L 90 190 Q 240 -100 230 -420 Z" fill="rgba(70,190,255,0.15)" stroke="#5de6ff" strokeWidth={6} />
            <rect x={-210} y={-470} width={420} height={50} fill="#ff4d4d" opacity={0.75} />
            <circle cx={0} cy={-445} r={22} fill="#ff4d4d" stroke="#ffffff" strokeWidth={5} />
            <path d="M -90 190 Q -140 60 -150 -40 M 90 190 Q 140 60 150 -40" fill="none" stroke="#5cff9d" strokeWidth={8} opacity={pulse} />
          </g>
          {[660, 740, 820].map((y) => (
            <Arrow key={y} x1={60} y1={y} x2={340 + 20 * Math.sin(f * 0.3)} y2={y} color="#4aa8ff" w={12} a={wind} />
          ))}
        </g>
      )}
    </SceneLayout>
  );
};
