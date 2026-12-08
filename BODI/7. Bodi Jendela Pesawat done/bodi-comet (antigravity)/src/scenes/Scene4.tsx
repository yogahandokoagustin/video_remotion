import React from 'react';
import {useCurrentFrame} from 'remotion';
import {SceneLayout} from '../SceneLayout';
import {Actor, Stickman, Pose} from '../Stickman';
import {FuselagePressureSim} from '../CometVisuals';
import {HoloPanel} from '../Holo';
import {GROUND_Y, track} from '../utils';

/**
 * Klip 4 (IDE08-C4): Jembatan 'You See...' & Premis Ilmiah (24.5-32.5s / 240 frame)
 * Narasi: "Namun masalahnya, setiap kali pesawat terbang tinggi dan mendarat, tekanan udara kabin membuat badan logam mengembang dan mengempis berulang kali."
 * Simulasi penampang 3D silinder kabin bernapas mengembang-mengempis, panah merah stres terkonsentrasi di sudut siku.
 */
export const Scene4: React.FC = () => {
  const f = useCurrentFrame();
  const cam = {
    fx: track(f, [[0, 540], [240, 540]]),
    fy: track(f, [[0, 920], [240, 870]]),
    z: track(f, [[0, 0.94], [120, 1.05], [240, 1.15]]),
    r: 1.5 * Math.sin(f * 0.04),
  };

  // Pose Bodi presenter ilmiah: menunjuk simulasi kabin bernapas
  const bodiPose: Pose = {
    armL: -25,
    bendL: 15,
    armR: 120 + 10 * Math.sin(f * 0.25),
    bendR: 20,
    legL: 0,
    legR: 0,
    tilt: 4,
  };

  return (
    <SceneLayout index={3} cam={cam}>
      {/* Simulasi teknis penampang silinder kabin mengembang-mengempis */}
      <FuselagePressureSim frame={f} />

      {/* Panel Holografik Penjelasan Siklus Tekanan */}
      <HoloPanel x={280} y={1140} w={520} h={110}>
        <text x={260} y={45} textAnchor="middle" fill="#7dd3fc" fontSize={24} fontWeight={800}>
          SIKLUS TEKANAN LOGAM KABIN
        </text>
        <text x={260} y={82} textAnchor="middle" fill="#f87171" fontSize={22} fontWeight={800}>
          TEKANAN TERKUMPUL DI SUDUT SIKU
        </text>
      </HoloPanel>

      {/* Bodi berdiri di pojok kiri menjelaskan simulasi sains */}
      <Actor x={230} y={GROUND_Y} contact>
        <Stickman
          pose={bodiPose}
          eye="normal"
          mouth={0.4 + 0.3 * Math.sin(f * 0.4)}
          frame={f}
        />
      </Actor>
    </SceneLayout>
  );
};
