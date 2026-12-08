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

const SP = marchSpeed(2, 0.5, 0.5);
const CSP = marchSpeed(2, 0.5, 0.7);

export const Scene3: React.FC = () => {
  const f = useCurrentFrame();
  const ph = f * SP;
  const om = 2 * SP;
  const amp = lerp(f, 100, 282, 6, 42);
  const deck = (x: number) => deckY(x, amp, om, f, 0);
  const frontX = f < 184 ? 450 + 2 * f : 818 + 3.14 * (f - 184);
  const stomp = lerp(f, 178, 196, 0.5, 0.8);
  const cx = frontX + 60;
  let cPose: Pose = walkPose(f, CSP, 0.5);
  cPose = f < 184 ? {...cPose, armL: -45, bendL: 85, armR: 45, bendR: -85} : {...cPose, armL: -45, bendL: 85, armR: 130 + 10 * Math.sin(f * 0.4), bendR: 0};
  const shout = prog(f, 7, 15) * (1 - prog(f, 105, 118));
  const bPose: Pose = {armL: -150, bendL: -64, armR: 150, bendR: 64, legL: 0, legR: 0, tilt: -5};
  const cam = {
    fx: track(f, [[0, 380], [112, 520], [184, 640], [282, 960]]),
    fy: 1130,
    z: track(f, [[0, 1.5], [282, 1.4]]),
  };
  const arcs = [0, 1, 2].map((k) => {
    const r = 70 + k * 50 + ((f * 2 + k * 10) % 30);
    const a0 = (-40 * Math.PI) / 180;
    const a1 = (40 * Math.PI) / 180;
    return <path key={k} d={`M ${300 + Math.cos(a0) * r} ${937 + Math.sin(a0) * r} A ${r} ${r} 0 0 1 ${300 + Math.cos(a1) * r} ${937 + Math.sin(a1) * r}`} fill="none" stroke="#ffffff" strokeWidth={6} strokeLinecap="round" opacity={shout * (0.8 - k * 0.2)} />;
  });
  return (
    <SceneLayout index={2} cam={cam}>
      <Riverside frame={f} />
      <Bridge frame={f} amp={amp} om={om} glow={prog(f, 184, 200)} />
      <Column frontX={frontX} deck={deck} ph={ph} amp={stomp} />
      <Actor x={cx} y={deck(cx) - 6} s={0.7} contact>
        <Stickman variant="redcoat" pose={cPose} eye="happy" mouth={f >= 123 ? 0.5 : 0.15} frame={f} />
      </Actor>
      <Foreground />
      <Actor x={250} y={GROUND_Y} contact>
        <Stickman pose={bPose} eye="wide" mouth={f < 118 ? 0.9 : 0.2} frame={f} />
      </Actor>
      {arcs}
    </SceneLayout>
  );
};
