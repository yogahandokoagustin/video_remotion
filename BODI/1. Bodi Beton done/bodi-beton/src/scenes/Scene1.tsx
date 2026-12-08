import React from 'react';
import {useCurrentFrame} from 'remotion';
import {SceneLayout} from '../SceneLayout';
import {Actor, Stickman, Pose, Eye} from '../Stickman';
import {walkPose, walkY, gaitSpeed, IDLE} from '../poses';
import {Lab, FloorGrid} from '../Env';
import {Clasts, RomanBlock, ModernCube, Tweezers, Press, LcdText, hash, clastPts} from '../Beton';
import {HoloPanel} from '../Holo';
import {Arrow} from '../Taipei';
import {handW} from '../layout';
import {FONT} from '../font';
import {GROUND_Y, lerp, lin, prog, track} from '../utils';

export const Scene1: React.FC = () => {
  const f = useCurrentFrame();
  const armR = f < 60 ? 12 : lerp(f, 60, 100, 12, 80);
  const pose: Pose = {armL: -6, bendL: 8, armR, bendR: 0, legL: 0, legR: 0, lean: f >= 100 ? 3 : 0};
  const hand = handW(pose, 300);
  const lift = prog(f, 150, 215) * 70;
  const tip = {x: 610, y: 1148 - lift};
  const glow = 0.9 * prog(f, 20, 60) * (1 - 0.5 * prog(f, 200, 240));
  const pulse = 0.5 + 0.5 * Math.sin(f * 0.25);
  const bubble = prog(f, 173, 185) * (1 - prog(f, 230, 240));
  const cam = {
    fx: track(f, [[0, 520], [100, 900], [170, 640], [240, 640]]),
    fy: track(f, [[0, 1150], [100, 1170], [170, 1140], [240, 1140]]),
    z: track(f, [[0, 1.5], [100, 1.6], [170, 3.2], [240, 3.2]]),
  };
  return (
    <SceneLayout index={0} cam={cam}>
      <Lab frame={f} />
      <rect x={420} y={1260} width={700} height={40} fill="#8a6a44" stroke="#4a3520" strokeWidth={4} />
      <rect x={420} y={1300} width={700} height={220} fill="#5d4329" stroke="#3a2a18" strokeWidth={4} />
      <ellipse cx={470} cy={1175} rx={40} ry={85} fill="#868379" stroke="#4a4843" strokeWidth={4} />
      <rect x={470} y={1090} width={540} height={170} fill="#a29f98" stroke="#4a4843" strokeWidth={4} />
      <ellipse cx={1010} cy={1175} rx={40} ry={85} fill="#b8b5ac" stroke="#4a4843" strokeWidth={4} />
      <Clasts x={470} y={1090} w={540} h={170} n={34} seed={2} rMin={6} rMax={20} glow={glow} frame={f} />
      <Clasts x={995} y={1110} w={50} h={130} n={6} seed={9} rMin={4} rMax={9} />
      <polygon points={clastPts(610, 1160, 20, 77)} fill="#f7f4ea" stroke="#cfc9b5" strokeWidth={2} opacity={f >= 150 ? 1 - prog(f, 150, 152) : 1} />
      <circle cx={610} cy={1160} r={28 + 8 * pulse} fill="none" stroke="#ffd23f" strokeWidth={5} opacity={prog(f, 100, 115)} />
      <Actor x={300} y={GROUND_Y} contact>
        <Stickman pose={pose} eye={f >= 173 ? 'wide' : 'normal'} mouth={0.2 + 0.2 * Math.sin(f * 0.4)} frame={f} />
      </Actor>
      {f >= 100 && <Tweezers x1={hand.x} y1={hand.y} x2={tip.x} y2={tip.y} />}
      {f >= 150 && (
        <g>
          <polygon points={clastPts(tip.x, tip.y - 6, 16, 33)} fill="#9c9a93" stroke="#4a4843" strokeWidth={2} />
          <polygon points={clastPts(tip.x, tip.y - 7, 8, 34)} fill="#f7f4ea" stroke="#cfc9b5" strokeWidth={1.5} />
        </g>
      )}
      <g opacity={bubble} transform="translate(330 640)">
        <ellipse rx={130} ry={70} fill="#ffffff" stroke="#6f7884" strokeWidth={5} />
        <polyline points="-70,10 -40,-30 -10,20 20,-30 50,20 80,-20" fill="none" stroke="#6f7884" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
        <line x1={-90} y1={-45} x2={90} y2={45} stroke="#ff3b30" strokeWidth={10} strokeLinecap="round" />
        <circle cx={-60} cy={100} r={14} fill="#ffffff" stroke="#6f7884" strokeWidth={4} />
        <circle cx={-90} cy={130} r={8} fill="#ffffff" stroke="#6f7884" strokeWidth={4} />
      </g>
    </SceneLayout>
  );
};
