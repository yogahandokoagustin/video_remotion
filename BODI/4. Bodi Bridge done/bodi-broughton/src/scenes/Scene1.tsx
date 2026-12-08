import React from 'react';
import {useCurrentFrame} from 'remotion';
import {SceneLayout} from '../SceneLayout';
import {Actor, Stickman, Pose, Eye} from '../Stickman';
import {walkPose, walkY, runPose, runY, gaitSpeed, IDLE} from '../poses';
import {Riverside, Foreground, Park} from '../Env';
import {Bridge, Column, Wagon, Swing, Splash, Magnifier, Placard, AnchorPlate, deckY, marchSpeed} from '../Broughton';
import {Arrow} from '../Taipei';
import {handW} from '../layout';
import {GROUND_Y, lerp, lin, prog, track} from '../utils';

const SP = marchSpeed(2, 0.5, 0.5); // langkah serempak, v = 2 px/frame

export const Scene1: React.FC = () => {
  const f = useCurrentFrame();
  const ph = f * SP;
  const om = 2 * SP;
  const amp = 30 * prog(f, 150, 287);
  const deck = (x: number) => deckY(x, amp, om, f, 0);
  const frontX = 500 + 2 * f;
  const thump = 6 * Math.pow(Math.abs(Math.sin(ph)), 8);
  const running = f < 80;
  const bx = running ? lin(f, 0, 80, -250, 758) : 758;
  const wave = 25 * Math.sin(f * 0.6);
  const base: Pose = running ? runPose(f, 0.28, 0.6) : IDLE;
  const pose: Pose = {...base, armL: -130 + wave, bendL: -20, armR: 130 - wave, bendR: 20};
  const cam = {
    fx: track(f, [[0, 380], [190, 760], [240, 640], [297, 640]]),
    fy: track(f, [[0, 1090], [190, 1090], [240, 1050], [297, 1050]]) + (f < 190 ? thump : 0),
    z: track(f, [[0, 2.2], [190, 2.2], [240, 1.0], [297, 1.0]]),
  };
  return (
    <SceneLayout index={0} cam={cam}>
      <Riverside frame={f} />
      <Bridge frame={f} amp={amp} om={om} />
      <Column frontX={frontX} deck={deck} ph={ph} amp={0.5} />
      <Foreground />
      <Actor x={bx} y={GROUND_Y + (running ? runY(f, 0.28) : 0)} contact>
        <Stickman pose={pose} eye="wide" mouth={0.9} frame={f} />
      </Actor>
    </SceneLayout>
  );
};
