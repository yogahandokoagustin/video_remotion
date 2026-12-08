import React from 'react';
import {useCurrentFrame} from 'remotion';
import {SceneLayout} from '../SceneLayout';
import {Actor, Stickman, Pose, Eye} from '../Stickman';
import {walkPose, walkY, gaitSpeed, IDLE} from '../poses';
import {Interior, Site, StormSky, FloorGrid, Rain, WindStreaks} from '../Env';
import {GoldSphere, Tower, Arrow, PlateStack, Sparks, Gauge, Cup, Exclaim} from '../Taipei';
import {HoloPanel} from '../Holo';
import {handW} from '../layout';
import {GROUND_Y, lerp, lin, prog, track} from '../utils';

export const Scene3: React.FC = () => {
  const f = useCurrentFrame();
  const count = 41 * prog(f, 0, 95);
  const panic = prog(f, 99, 115);
  const sparkY = GROUND_Y - Math.floor(count) * 9 - 14;
  const cam = {fx: track(f, [[0, 600], [315, 640]]), fy: 1000, z: track(f, [[0, 1], [315, 1.12]])};

  const contractor = (x: number, k: number) => {
    const wave = Math.sin(f * 0.5 + k) * 18 * panic;
    const pose: Pose = {
      armL: lerp(f, 99, 115, -6, -150) + wave,
      bendL: lerp(f, 99, 115, 8, -20),
      armR: lerp(f, 99, 115, 6, 150) - wave,
      bendR: lerp(f, 99, 115, 8, 20),
      legL: 0,
      legR: 0,
      tilt: panic * Math.sin(f * 0.6 + k) * 6,
    };
    const jx = x + panic * Math.sin(f * 1.3 + k) * 3;
    return (
      <g key={k}>
        <Actor x={jx} y={GROUND_Y} contact>
          <Stickman variant="tech" pose={pose} eye={panic > 0.3 ? 'angry' : 'normal'} mouth={0.9 * panic} frame={f} />
        </Actor>
        <Exclaim x={jx + 10} y={640} a={panic * (0.5 + 0.5 * Math.sin(f * 0.4 + k))} />
      </g>
    );
  };

  const bPose: Pose = {armL: 60, bendL: 40, armR: 95, bendR: 0, legL: 0, legR: 0};
  const hl = handW(bPose, 230, 'L');
  return (
    <SceneLayout index={2} cam={cam}>
      <Site frame={f} />
      <PlateStack x={860} y={GROUND_Y} count={count} />
      <Sparks x={672} y={sparkY} frame={f} a={count < 41 ? 1 : 0.45 * (1 - prog(f, 95, 140))} />
      {contractor(480, 0)}
      {contractor(610, 1)}
      <Actor x={230} y={GROUND_Y} contact>
        <Stickman pose={bPose} eye={f >= 230 ? 'happy' : 'normal'} mouth={0.15} frame={f} />
      </Actor>
      <g transform={`translate(${hl.x + 20} ${hl.y - 20}) rotate(-10)`}>
        <rect x={-65} y={-48} width={130} height={96} fill="#1f5fa8" stroke="#ffffff" strokeWidth={3} />
        {[-24, 0, 24].map((y) => (
          <line key={y} x1={-55} y1={y} x2={55} y2={y} stroke="#ffffff" strokeWidth={2} opacity={0.5} />
        ))}
        <circle cx={0} cy={0} r={26} fill="none" stroke="#ffd23f" strokeWidth={3} />
      </g>
    </SceneLayout>
  );
};
