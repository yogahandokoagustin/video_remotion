import React from 'react';
import {useCurrentFrame} from 'remotion';
import {SceneLayout} from '../SceneLayout';
import {Actor, Stickman, Pose, Eye} from '../Stickman';
import {walkPose, walkY, gaitSpeed, IDLE} from '../poses';
import {Strait, Boardroom, WindStreaks, FloorGrid} from '../Env';
import {Bridge, TwistDeck, Anemometer, PlateWall, Truss, Vortex, Fan, Clock, Spray, Notebook, hash} from '../Tacoma';
import {HoloPanel} from '../Holo';
import {Arrow} from '../Taipei';
import {handW} from '../layout';
import {FONT} from '../font';
import {GROUND_Y, lerp, lin, prog, track} from '../utils';

const HOLD: Pose = {armL: 75, bendL: 25, armR: 75, bendR: 25, legL: 0, legR: 0};

export const Scene6: React.FC = () => {
  const f = useCurrentFrame();
  const A = 0.5 * (1 - prog(f, 100, 150));
  const drop = 430 * Math.pow(prog(f, 140, 205), 2);
  const shake = f >= 185 && f < 215 ? Math.sin(f * 1.7) * 8 : 0;
  const bp = prog(f, 215, 245) * 0.88;
  const pose: Pose = f < 200 ? IDLE : {armL: lerp(f, 200, 225, -6, 75), bendL: lerp(f, 200, 225, 8, 25), armR: lerp(f, 200, 225, 6, 75), bendR: lerp(f, 200, 225, 8, 25), legL: 0, legR: 0};
  const hl = handW(HOLD, 900, 'L', -1);
  const hr = handW(HOLD, 900, 'R', -1);
  const cam = {fx: 540 + shake, fy: 900, z: track(f, [[0, 1], [215, 1], [300, 1.1]])};
  const grid: React.ReactNode[] = [];
  for (let i = -4; i < 20; i++) grid.push(<line key={`v${i}`} x1={i * 80} y1={-500} x2={i * 80} y2={2300} stroke="#5de6ff" strokeWidth={1.5} opacity={0.15} />);
  for (let j = -6; j < 30; j++) grid.push(<line key={`h${j}`} x1={-300} y1={j * 80} x2={1400} y2={j * 80} stroke="#5de6ff" strokeWidth={1.5} opacity={0.15} />);
  return (
    <SceneLayout index={5} cam={cam}>
      <Strait frame={f} />
      <Bridge f={f} A={A} snapAt={(i) => 70 + i * 6} drop={drop} />
      <Strait frame={f} frontWater />
      <Spray x={540} y={960} t={f - 185} />
      <Spray x={400} y={985} t={f - 195} />
      <g opacity={bp}>
        <rect x={-1300} y={-900} width={4800} height={3400} fill="#0a1d3a" />
        {grid}
        <Truss x={60} y={600} w={960} h={260} />
        <line x1={0} y1={860} x2={1080} y2={860} stroke="#5de6ff" strokeWidth={6} />
        {[160, 420, 680, 940].map((x) => (
          <line key={x} x1={x} y1={860} x2={x} y2={1000} stroke="#5de6ff" strokeWidth={8} />
        ))}
      </g>
      <Actor x={900} y={GROUND_Y} flip={-1} contact>
        <Stickman pose={pose} eye="normal" mouth={0.15} frame={f} />
      </Actor>
      {f >= 200 && <Notebook x={(hl.x + hr.x) / 2} y={hl.y - 36} closed={prog(f, 225, 265)} />}
      <HoloPanel x={40} y={300} w={260} h={260} a={prog(f, 13, 40) * (1 - prog(f, 130, 150))}>
        <Clock x={130} y={130} r={95} />
      </HoloPanel>
      {f >= 295 && <rect x={-2000} y={-2000} width={6000} height={7000} fill="#000" />}
    </SceneLayout>
  );
};
