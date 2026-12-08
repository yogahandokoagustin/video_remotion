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

export const Scene2: React.FC = () => {
  const f = useCurrentFrame();
  const night = track(f, [[0, 0], [103, 0], [125, 1], [165, 1], [189, 0], [267, 0]]);
  const pose: Pose = {armL: 50, bendL: 60, armR: 75 + 4 * Math.sin(f * 0.8), bendR: 30, legL: 0, legR: 0, tilt: 4 * Math.sin(f * 0.25)};
  const hl = handW(pose, 300, 'L');
  const hr = handW(pose, 300, 'R');
  const cam = {fx: 640, fy: 1050, z: track(f, [[0, 1.0], [267, 1.06]])};
  const car = prog(f, 202, 218);
  return (
    <SceneLayout index={1} cam={cam}>
      <Firehouse frame={f} night={night} shift={f * 0.35} cart />
      <AntiqueBulb x={600} y={720} frame={f} />
      <Actor x={300} y={GROUND_Y} contact>
        <Stickman pose={pose} eye="normal" mouth={0.1} frame={f} />
      </Actor>
      <g transform={`translate(${hl.x + 20} ${hl.y - 20}) rotate(-10)`}>
        <rect x={-46} y={-62} width={92} height={124} rx={6} fill="#a67c52" stroke="#5d3a1c" strokeWidth={4} />
        <rect x={-38} y={-52} width={76} height={104} fill="#ffffff" />
        {[-30, -12, 6, 24].map((y) => (
          <line key={y} x1={-30} y1={y} x2={30} y2={y} stroke="#9aa0a8" strokeWidth={3} />
        ))}
      </g>
      <line x1={hr.x} y1={hr.y} x2={hr.x + 24} y2={hr.y - 30} stroke="#e0a85a" strokeWidth={6} strokeLinecap="round" />
      <HoloPanel x={60} y={300} w={300} h={210} a={car}>
        <rect x={60} y={110} width={180} height={50} rx={16} fill="rgba(255,255,255,0.15)" stroke="#ffffff" strokeWidth={5} strokeDasharray="12 8" />
        <path d="M 100 110 L 120 74 L 190 74 L 210 110" fill="none" stroke="#ffffff" strokeWidth={5} strokeDasharray="12 8" />
        <circle cx={100} cy={166} r={20} fill="none" stroke="#ffffff" strokeWidth={5} strokeDasharray="10 8" />
        <circle cx={200} cy={166} r={20} fill="none" stroke="#ffffff" strokeWidth={5} strokeDasharray="10 8" />
        <line x1={40} y1={60} x2={260} y2={180} stroke="#ff3b30" strokeWidth={10} strokeLinecap="round" />
        <text x={150} y={36} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill="#ffd37a">
          1901
        </text>
      </HoloPanel>
    </SceneLayout>
  );
};
