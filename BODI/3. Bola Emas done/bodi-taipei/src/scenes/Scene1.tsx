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

export const Scene1: React.FC = () => {
  const f = useCurrentFrame();
  const dxs = 6 * Math.sin(f * 0.05);
  // Vertigo tilt-down: dari kabel baja di langit-langit turun ke bola emas dan Bodi
  const cam = {
    fx: 560,
    fy: track(f, [[0, 330], [150, 700], [255, 960]]),
    z: track(f, [[0, 1.35], [150, 1.15], [255, 1.0]]),
  };
  const pose: Pose = {armL: -6, bendL: 8, armR: 100 + 4 * Math.sin(f * 0.12), bendR: 0, legL: 0, legR: 0};
  return (
    <SceneLayout index={0} cam={cam}>
      <Interior frame={f} />
      <GoldSphere px={700} py={-150} L={850} dx={dxs} r={330} anchors={[500, 600, 700, 800, 900]} />
      <rect x={-300} y={1330} width={1700} height={150} fill="#3b4658" />
      <rect x={-300} y={1330} width={1700} height={10} fill="#7fd8ff" opacity={0.6} />
      {Array.from({length: 11}).map((_, i) => (
        <line key={i} x1={-200 + i * 160} y1={1210} x2={-200 + i * 160} y2={1330} stroke="#9fb4c9" strokeWidth={8} />
      ))}
      <line x1={-300} y1={1210} x2={1400} y2={1210} stroke="#9fb4c9" strokeWidth={10} />
      <Actor x={930} y={GROUND_Y} flip={-1} contact>
        <Stickman pose={pose} eye="normal" mouth={0.35 + 0.3 * Math.sin(f * 0.45)} frame={f} />
      </Actor>
    </SceneLayout>
  );
};
