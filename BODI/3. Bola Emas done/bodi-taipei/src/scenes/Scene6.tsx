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

export const Scene6: React.FC = () => {
  const f = useCurrentFrame();
  const amp = track(f, [[0, 0], [150, 18], [290, 160], [380, 45], [408, 40]]);
  const dx = amp * Math.sin(f * 0.07);
  const peak = track(f, [[0, 0], [150, 11], [290, 100], [408, 100]]);
  const flash = f >= 58 && f < 68 ? 1 - (f - 58) / 10 : f >= 188 && f < 198 ? 1 - (f - 188) / 10 : 0;
  const pose: Pose = {armL: -6, bendL: 8, armR: 150, bendR: 64, legL: 0, legR: 0, tilt: 4 + 2 * Math.sin(f * 0.05)};
  const hand = handW(pose, 250);
  const mk = prog(f, 200, 215);
  return (
    <SceneLayout index={5} cam={{fx: 600, fy: 1050, z: 1.1, r: -1.2}}>
      <Interior frame={f} storm flash={flash} />
      <GoldSphere px={700} py={-150} L={850} dx={dx} r={330} anchors={[500, 600, 700, 800, 900]} />
      <g opacity={mk} stroke="#5de6ff" strokeWidth={6} strokeLinecap="round">
        <line x1={540} y1={1380} x2={860} y2={1380} strokeDasharray="14 10" opacity={0.7} />
        <line x1={540} y1={1352} x2={540} y2={1408} />
        <line x1={860} y1={1352} x2={860} y2={1408} />
        <line x1={700} y1={1340} x2={700} y2={1420} stroke="#ffd23f" />
      </g>
      <Actor x={250} y={GROUND_Y} contact>
        <Stickman pose={pose} eye="normal" mouth={0.05} frame={f} />
      </Actor>
      <g transform={`translate(${hand.x + 6} ${hand.y + 52}) scale(1.2)`}>
        <Cup x={0} y={0} frame={f} />
      </g>
      <Gauge x={640} y={1150} value={peak} a={prog(f, 150, 170)} />
      {f >= 399 && <rect x={-2000} y={-2000} width={6000} height={7000} fill="#000" />}
    </SceneLayout>
  );
};
