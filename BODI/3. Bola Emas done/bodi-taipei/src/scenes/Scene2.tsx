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

export const Scene2: React.FC = () => {
  const f = useCurrentFrame();
  const intensity = prog(f, 111, 150);
  const sway = (0.5 + 2.5 * intensity) * Math.sin(f * 0.13);
  const cam = {fx: 540 + 40 * Math.sin(f * 0.015), fy: 720, z: 0.74, r: 3 * Math.sin(f * 0.02)};
  const pose: Pose = {armL: -6, bendL: 8, armR: 125, bendR: 0, legL: 0, legR: 0, tilt: -8};
  const pulse = 0.5 + 0.5 * Math.sin(f * 0.25);
  const spiral: string[] = [];
  for (let i = 0; i < 60; i++) {
    const t = i * 0.28;
    spiral.push(`${180 + Math.cos(t + f * 0.08) * (4 + t * 6)},${160 + Math.sin(t + f * 0.08) * (4 + t * 6)}`);
  }
  return (
    <SceneLayout index={1} cam={cam}>
      <StormSky frame={f} cx={540} cy={250} />
      <FloorGrid base="#232a36" lines="#33405a" />
      <polyline points="-250,1500 100,1470 380,1520 420,1480 700,1540 1000,1490 1400,1520" fill="none" stroke="#ff3b30" strokeWidth={24} strokeLinejoin="round" opacity={0.25 + 0.2 * pulse * prog(f, 150, 170)} />
      <polyline points="-250,1500 100,1470 380,1520 420,1480 700,1540 1000,1490 1400,1520" fill="none" stroke="#ff6a5a" strokeWidth={8} strokeLinejoin="round" />
      <Tower x={800} y={GROUND_Y} sway={sway} />
      <Arrow x1={1040} y1={500} x2={1040} y2={-270} color="#5de6ff" w={9} a={prog(f, 15, 45)} />
      <Arrow x1={1040} y1={500} x2={1040} y2={1330} color="#5de6ff" w={9} a={prog(f, 15, 45)} />
      <g opacity={prog(f, 165, 185)}>
        <Arrow x1={600} y1={1600} x2={385} y2={1600} color="#ffd23f" w={9} />
        <Arrow x1={600} y1={1600} x2={795} y2={1600} color="#ffd23f" w={9} />
      </g>
      <WindStreaks frame={f} amount={intensity} y0={150} y1={1300} />
      <Actor x={170} y={GROUND_Y} contact>
        <Stickman pose={pose} eye={f >= 111 ? 'wide' : 'normal'} mouth={f >= 111 ? 0.5 : 0.15} frame={f} />
      </Actor>
      <HoloPanel x={40} y={380} w={360} h={320} a={prog(f, 25, 45)}>
        <circle cx={180} cy={160} r={130} fill="rgba(10,40,70,0.55)" stroke="#5de6ff" strokeWidth={3} />
        <circle cx={180} cy={160} r={90} fill="none" stroke="#5de6ff" strokeWidth={2} opacity={0.6} />
        <circle cx={180} cy={160} r={50} fill="none" stroke="#5de6ff" strokeWidth={2} opacity={0.6} />
        <polyline points={spiral.join(' ')} fill="none" stroke="#ffffff" strokeWidth={6} strokeLinecap="round" opacity={0.85} />
        <line x1={180} y1={160} x2={180 + Math.cos(f * 0.09) * 130} y2={160 + Math.sin(f * 0.09) * 130} stroke="#5cff9d" strokeWidth={5} />
        <circle cx={232} cy={118} r={9 + 4 * pulse} fill="#ff3b30" />
      </HoloPanel>
      <Rain frame={f} amount={intensity * 0.8} />
    </SceneLayout>
  );
};
