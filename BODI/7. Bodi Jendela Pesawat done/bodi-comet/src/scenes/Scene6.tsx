import React from 'react';
import {useCurrentFrame} from 'remotion';
import {SceneLayout} from '../SceneLayout';
import {Actor, Stickman, Pose, Eye} from '../Stickman';
import {walkPose, walkY, gaitSpeed, IDLE} from '../poses';
import {SkyScroll, Cabin, DraftStudio, FloorGrid} from '../Env';
import {Comet, hash} from '../Jet';
import {HoloPanel} from '../Holo';
import {Arrow} from '../Taipei';
import {handW} from '../layout';
import {FONT} from '../font';
import {GROUND_Y, lerp, lin, prog, track} from '../utils';

export const Scene6: React.FC = () => {
  const f = useCurrentFrame();
  const phaseB = f >= 137;
  const crack = prog(f, 20, 110);
  const grid: React.ReactNode[] = [];
  for (let i = -4; i < 20; i++) grid.push(<line key={`v${i}`} x1={i * 80} y1={-500} x2={i * 80} y2={2300} stroke="#5de6ff" strokeWidth={1.5} opacity={0.12} />);
  for (let j = -6; j < 30; j++) grid.push(<line key={`h${j}`} x1={-300} y1={j * 80} x2={1400} y2={j * 80} stroke="#5de6ff" strokeWidth={1.5} opacity={0.12} />);
  const cam = {
    fx: track(f, [[0, 540], [136, 540], [137, 300], [215, 1100], [285, 1100]]),
    fy: 940,
    z: track(f, [[0, 1.0], [215, 1.0], [276, 1.5]]),
  };
  const ovals = [140, 370, 600, 830, 1380, 1610];
  const lines: React.ReactNode[] = [];
  [560, 600, 1210, 1250].forEach((y, k) => {
    const pts: string[] = [];
    for (let x = -300; x <= 2200; x += 40) pts.push(`${x},${y + 10 * Math.sin(x * 0.01 + k)}`);
    lines.push(<polyline key={k} points={pts.join(' ')} fill="none" stroke="#bfe3ff" strokeWidth={5} strokeDasharray="40 30" strokeDashoffset={-f * 10} opacity={0.8} />);
  });
  return (
    <SceneLayout index={5} cam={cam}>
      {!phaseB && (
        <g>
          <defs>
            <linearGradient id="vb7c" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#081428" />
              <stop offset="1" stopColor="#12305a" />
            </linearGradient>
          </defs>
          <rect x={-1300} y={-900} width={4800} height={3400} fill="url(#vb7c)" />
          {grid}
          <rect x={140} y={640} width={800} height={560} rx={20} fill="#aab4c0" stroke="#6b7480" strokeWidth={6} />
          <rect x={410} y={780} width={260} height={260} fill="#2b3a52" stroke="#6b7480" strokeWidth={6} />
          <polyline points="410,780 380,740 396,700 360,660 372,625" fill="none" stroke="#ff3b30" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" opacity={0.35} pathLength={100} strokeDasharray={`${100 * crack} 100`} />
          <polyline points="410,780 380,740 396,700 360,660 372,625" fill="none" stroke="#ffffff" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" pathLength={100} strokeDasharray={`${100 * crack} 100`} />
          <circle cx={410} cy={780} r={130} fill="rgba(255,255,255,0.08)" stroke="#ffd23f" strokeWidth={10} opacity={prog(f, 10, 25)} />
          <line x1={502} y1={872} x2={590} y2={960} stroke="#ffd23f" strokeWidth={16} strokeLinecap="round" opacity={prog(f, 10, 25)} />
          <Actor x={110} y={GROUND_Y} contact>
            <Stickman pose={{armL: -6, bendL: 8, armR: 85, bendR: 0, legL: 0, legR: 0}} eye="wide" mouth={0.3} frame={f} />
          </Actor>
        </g>
      )}
      {phaseB && (
        <g>
          <defs>
            <clipPath id="heroClip">
              <ellipse cx={1100} cy={900} rx={150} ry={190} />
            </clipPath>
          </defs>
          <SkyScroll frame={f} speed={6} gold={1} />
          {lines}
          <rect x={-1300} y={640} width={4800} height={520} fill="#dfe5ed" stroke="#8b95a3" strokeWidth={6} />
          <rect x={-1300} y={960} width={4800} height={24} fill="#2b6cb0" />
          {ovals.map((x) => (
            <g key={x}>
              <ellipse cx={x} cy={880} rx={62} ry={84} fill="#ffd98a" stroke="#6b7480" strokeWidth={8} />
              <ellipse cx={x - 14} cy={850} rx={14} ry={30} fill="#ffffff" opacity={0.5} />
            </g>
          ))}
          <ellipse cx={1100} cy={900} rx={160} ry={200} fill="#8b95a3" />
          <g clipPath="url(#heroClip)">
            <g transform="translate(0 -80)">
              <SkyScroll frame={f} speed={2} gold={1} />
            </g>
            <Actor x={1100} y={1070} s={0.75}>
              <Stickman pose={{armL: -6, bendL: 8, armR: 6, bendR: 8, legL: 0, legR: 0, tilt: 3}} eye="happy" mouth={0.05} frame={f} />
            </Actor>
          </g>
          <ellipse cx={1100} cy={900} rx={150} ry={190} fill="none" stroke="#6b7480" strokeWidth={14} />
        </g>
      )}
      {f >= 276 && <rect x={-2000} y={-2000} width={6000} height={7000} fill="#000" />}
    </SceneLayout>
  );
};
