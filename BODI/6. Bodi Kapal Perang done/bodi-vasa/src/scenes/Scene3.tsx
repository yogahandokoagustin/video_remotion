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

export const Scene3: React.FC = () => {
  const f = useCurrentFrame();
  const runAmp = track(f, [[0, 0], [85, 0], [100, 1], [260, 1], [290, 0]]);
  const A = track(f, [[0, 0], [90, 0], [110, 8], [150, 26], [205, 40], [250, 40], [268, 12], [300, 0]]);
  const roll = A * Math.sin(0.12 * f) * (f < 300 ? 1 : 0);
  const dir = Math.cos(0.12 * f) >= 0 ? 1 : -1;
  const sailors = Array.from({length: 30}).map((_, i) => {
    const lane = i % 3;
    const col = Math.floor(i / 3);
    const x = 540 + (col - 4.5) * 30 + runAmp * 330 * Math.sin(0.12 * f);
    return <Sailor key={i} x={x} y={1330 - lane * 14} s={0.8 - lane * 0.03} ph={f * 0.5 + i} dir={dir} />;
  });
  const bPose: Pose =
    f < 268
      ? {armL: -6, bendL: 8, armR: 150, bendR: 64, legL: 0, legR: 0}
      : {armL: -6, bendL: 8, armR: 6, bendR: 8, legL: 0, legR: 0, tilt: 12 * prog(f, 268, 300)};
  const hand = handW({armL: -6, bendL: 8, armR: 150, bendR: 64, legL: 0, legR: 0}, 250, 'R');
  const aPose: Pose =
    f < 268
      ? {armL: -45, bendL: 85, armR: 45, bendR: -85, legL: 0, legR: 0}
      : f < 338
        ? {armL: -45, bendL: 85, armR: 90, bendR: 90, legL: 0, legR: 0}
        : {armL: -45, bendL: 85, armR: 100 + 8 * Math.sin(f * 0.7), bendR: 0, legL: 0, legR: 0};
  const anger = prog(f, 338, 365);
  const whistle = prog(f, 90, 100) * (1 - prog(f, 195, 205));
  const cam = {fx: 540, fy: 1000, z: 1.0, r: track(f, [[0, 0], [60, 6], [250, -8], [427, 0]])};
  return (
    <SceneLayout index={2} cam={cam}>
      <Harbor frame={f} />
      <g transform={`rotate(${roll} 540 1330)`}>
        <rect x={-700} y={1130} width={2500} height={200} fill="#7a2a22" />
        <rect x={-700} y={1130} width={2500} height={12} fill="#d2a82f" />
        <rect x={780} y={640} width={320} height={690} fill="#6b4a2a" stroke="#3a2412" strokeWidth={6} />
        <rect x={830} y={760} width={220} height={560} rx={8} fill="#8a6a44" stroke="#d2a82f" strokeWidth={6} />
        <rect x={-700} y={1330} width={2500} height={400} fill="#a58052" />
        {Array.from({length: 40}).map((_, i) => (
          <line key={i} x1={-700 + i * 70} y1={1330} x2={-760 + i * 100} y2={1730} stroke="#6b4c2c" strokeWidth={4} />
        ))}
        <polygon points="640,1348 720,1344 730,1372 650,1378" fill="#f4efe0" stroke="#b9b19a" strokeWidth={2} />
        <polygon points="560,1360 620,1356 628,1380 566,1384" fill="#f4efe0" stroke="#b9b19a" strokeWidth={2} />
        <circle cx={700} cy={1392} r={9} fill="#111" />
        {f >= 85 && f < 300 && sailors}
        {f >= 300 && sailors}
        <Actor x={250} y={GROUND_Y} contact>
          <Stickman pose={bPose} eye={f < 268 ? 'wide' : 'normal'} mouth={f < 268 ? 0.3 : 0.05} frame={f} />
        </Actor>
        <Actor x={880} y={GROUND_Y} s={1.2} flip={-1} contact>
          <Stickman variant="general" pose={aPose} eye={f >= 338 ? 'angry' : 'normal'} anger={anger} angerColor="#d6453a" mouth={f >= 338 ? 0.9 : 0.1} frame={f} />
        </Actor>
        {whistle > 0 && (
          <g>
            <rect x={hand.x - 6} y={hand.y - 2} width={26} height={12} rx={5} fill="#d2a82f" stroke="#7a5e10" strokeWidth={2} />
            {[0, 1, 2].map((k) => {
              const r = 40 + k * 34 + ((f * 3) % 34);
              return <path key={k} d={`M ${hand.x + 20 + r * 0.5} ${hand.y - r * 0.6} A ${r} ${r} 0 0 1 ${hand.x + 20 + r * 0.5} ${hand.y + r * 0.6}`} fill="none" stroke="#ffffff" strokeWidth={6} strokeLinecap="round" opacity={whistle * (0.8 - k * 0.2)} />;
            })}
          </g>
        )}
      </g>
    </SceneLayout>
  );
};
