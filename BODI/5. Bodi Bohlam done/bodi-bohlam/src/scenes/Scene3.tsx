import React from 'react';
import {useCurrentFrame} from 'remotion';
import {SceneLayout} from '../SceneLayout';
import {Actor, Stickman, Pose, Eye} from '../Stickman';
import {walkPose, walkY, gaitSpeed, IDLE} from '../poses';
import {Firehouse, Showroom, FloorGrid} from '../Env';
import {AntiqueBulb, ModernBulb, Smoke, hash} from '../Lamp';
import {HoloPanel} from '../Holo';
import {Arrow} from '../Taipei';
import {handW} from '../layout';
import {FONT} from '../font';
import {GROUND_Y, lerp, lin, prog, track} from '../utils';

export const Scene3: React.FC = () => {
  const f = useCurrentFrame();
  const laugh = prog(f, 130, 150);
  const shakeOn = f >= 12 && f < 225 ? 1 : 0;
  const bPose: Pose = {armL: -6, bendL: 8, armR: 100, bendR: 0, legL: 0, legR: 0};
  const hand = handW(bPose, 240, 'R');
  const cam = {
    fx: track(f, [[0, 540], [225, 540], [255, 279], [261, 279]]) + shakeOn * 6 * Math.sin(f * 3.1),
    fy: track(f, [[0, 1000], [225, 1000], [255, 889], [261, 889]]) + shakeOn * 6 * Math.cos(f * 2.7),
    z: track(f, [[0, 1.0], [225, 1.0], [255, 3.6], [261, 3.6]]),
  };
  const exec = (x: number, k: number) => (
    <g key={x}>
      <Actor x={x} y={GROUND_Y} flip={-1} contact>
        <Stickman variant="suit" pose={{armL: -30, bendL: 70, armR: 100, bendR: 0, legL: 0, legR: 0, tilt: laugh * 6 * Math.sin(f * 0.9 + k)}} eye={laugh > 0.3 ? 'happy' : 'normal'} mouth={laugh * (0.6 + 0.4 * Math.sin(f * 0.9 + k))} frame={f} />
      </Actor>
      {laugh > 0.2 && (
        <g stroke="#ffd23f" strokeWidth={6} strokeLinecap="round" fill="none" opacity={laugh}>
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M ${x - 40 + i * 28} ${700 - i * 10 + 4 * Math.sin(f * 0.9 + i + k)} q 10 -16 20 0`} />
          ))}
        </g>
      )}
    </g>
  );
  const star = (cx: number, cy: number, R: number) => `${cx},${cy - R} ${cx + R * 0.18},${cy - R * 0.18} ${cx + R},${cy} ${cx + R * 0.18},${cy + R * 0.18} ${cx},${cy + R} ${cx - R * 0.18},${cy + R * 0.18} ${cx - R},${cy} ${cx - R * 0.18},${cy - R * 0.18}`;
  const gl = prog(f, 232, 252);
  return (
    <SceneLayout index={2} cam={cam}>
      <Showroom />
      {exec(640, 0)}
      {exec(820, 1.7)}
      <Actor x={240} y={GROUND_Y} contact>
        <Stickman pose={bPose} eye="angry" mouth={0} frame={f} />
      </Actor>
      <AntiqueBulb x={hand.x + 8} y={hand.y - 46} s={0.5} glow={0.5} frame={f} cordTop={hand.y - 30} />
      {gl > 0 && (
        <g>
          <circle cx={201} cy={889} r={24} fill="#ffffff" opacity={gl} />
          <circle cx={279} cy={889} r={24} fill="#ffffff" opacity={gl} />
          <polygon points={star(201, 889, 60 * gl)} fill="#ffffff" />
          <polygon points={star(279, 889, 60 * gl)} fill="#ffffff" />
        </g>
      )}
    </SceneLayout>
  );
};
