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

export const Scene2: React.FC = () => {
  const f = useCurrentFrame();
  const amp = 2;
  const om = 0.3;
  const deck = (x: number) => deckY(x, amp, om, f, 0);
  const wx = lin(f, 20, 200, -200, 860);
  const rollDeg = (5.9 / (42 * 0.55)) * (180 / Math.PI) * Math.max(0, f - 20);
  const pose: Pose = {armL: -6, bendL: 8, armR: 15 + 3 * Math.sin(f * 0.2), bendR: 0, legL: 0, legR: 0, lean: -6};
  const hand = handW(pose, 330, 'R', -1);
  const cam = {
    fx: track(f, [[0, 640], [60, 480], [190, 520], [237, 600]]),
    fy: track(f, [[0, 1050], [60, 1150], [190, 1150], [237, 1080]]),
    z: track(f, [[0, 1], [60, 1.25], [190, 1.25], [237, 1.1]]),
  };
  return (
    <SceneLayout index={1} cam={cam}>
      <Riverside frame={f} />
      <Bridge frame={f} amp={amp} om={om} />
      <AnchorPlate x={224} y={1150} />
      <Wagon x={wx} y={deck(wx) - 14} s={0.55} frame={f} roll={rollDeg} />
      <Foreground />
      <Actor x={330} y={GROUND_Y} flip={-1} contact>
        <Stickman pose={pose} eye={f >= 200 ? 'happy' : 'normal'} mouth={f >= 200 ? 0.5 : 0.1} frame={f} />
      </Actor>
      <Magnifier x={hand.x - 14} y={hand.y - 10} />
    </SceneLayout>
  );
};
