import React from 'react';
import {useCurrentFrame} from 'remotion';
import {SceneLayout} from '../SceneLayout';
import {Actor, Stickman, Pose} from '../Stickman';
import {Cabin1950s} from '../CometVisuals';
import {GROUND_Y, prog, track} from '../utils';

/**
 * Klip 2 (IDE08-C2): Eksposisi & Bukti Lapangan (6.8-16.5s / 291 frame)
 * Narasi: "The Haveland Comet adalah pesawat jet penumpang pertama di sejarah yang dilengkapi jendela persegi besar agar penumpang bisa menikmati pemandangan seperti di ruang tamu."
 * Kamera dolly menyusuri lorong kabin mewah, Bodi duduk/berdiri santai menunjukkan jendela kotak besar.
 */
export const Scene2: React.FC = () => {
  const f = useCurrentFrame();
  const cam = {
    fx: track(f, [[0, 480], [291, 560]]),
    fy: track(f, [[0, 950], [291, 910]]),
    z: track(f, [[0, 0.94], [140, 1.04], [291, 1.14]]),
  };

  // Pose Bodi bergaya santai presenter menjelaskan jendela ruang tamu
  const bodiPose: Pose =
    f < 120
      ? {armL: -10, bendL: 12, armR: 135, bendR: 30, legL: 0, legR: 0, tilt: -4}
      : {armL: 30, bendL: 60, armR: 145 + 8 * Math.sin(f * 0.3), bendR: 15, legL: 0, legR: 0, tilt: 2};

  return (
    <SceneLayout index={1} cam={cam}>
      {/* Interior Kabin Mewah 1950-an dengan jendela kotak besar seperti ruang tamu */}
      <Cabin1950s frame={f} zoom={1} />

      {/* Bodi berdiri ramah di samping kursi penumpang menunjuk ke jendela */}
      <Actor x={760} y={GROUND_Y} flip={-1} contact>
        <Stickman
          pose={bodiPose}
          eye="happy"
          mouth={0.65}
          frame={f}
        />
      </Actor>

      {/* Highlight kotak 90 derajat berdenyut halus */}
      <rect
        x={220}
        y={240}
        width={480}
        height={480}
        fill="none"
        stroke="#f59e0b"
        strokeWidth={6}
        strokeDasharray="20 14"
        strokeDashoffset={-f * 4}
        opacity={prog(f, 60, 100)}
      />
    </SceneLayout>
  );
};
