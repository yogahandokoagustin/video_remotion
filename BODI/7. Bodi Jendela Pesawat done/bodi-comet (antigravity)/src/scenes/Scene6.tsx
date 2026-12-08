import React from 'react';
import {useCurrentFrame} from 'remotion';
import {SceneLayout} from '../SceneLayout';
import {Actor, Stickman, Pose} from '../Stickman';
import {ModernOvalWindow} from '../CometVisuals';
import {GROUND_Y, track} from '../utils';

/**
 * Klip 6 (IDE08-C6): Hard Cut Climax Tanpa CTA (46.8-57.0s / 306 frame)
 * Narasi: "Penyelidikan membuktikan, retakan selalu bermula dari sudut jendela persegi. Dan sejak hari itu, setiap jendela pesawat di dunia dibuat membulat."
 * Hero shot jendela oval modern membulat, Bodi santai menatap pemandangan awan keemasan, senyum aman.
 * Hard cut seketika ke layar hitam di frame 298 (detik ke-56.93).
 */
export const Scene6: React.FC = () => {
  const f = useCurrentFrame();
  const cam = {
    fx: track(f, [[0, 540], [200, 540], [306, 540]]),
    fy: track(f, [[0, 920], [200, 890], [306, 860]]),
    z: track(f, [[0, 0.95], [150, 1.05], [306, 1.2]]),
  };

  // Perbandingan 90° vs Oval muncul di f >= 70
  const showComparison = f >= 70;

  // Bodi duduk bersandar tenang di samping jendela oval modern, tersenyum aman
  const bodiPose: Pose = {
    armL: -10,
    bendL: 14,
    armR: 40,
    bendR: 60,
    legL: 12,
    legR: -12,
    lean: -4,
    tilt: -5,
  };

  return (
    <SceneLayout index={5} cam={cam}>
      {/* Jendela Oval Membulat Pesawat Modern dengan Aliran Aerodinamis Hijau Aman */}
      <ModernOvalWindow frame={f} showComparison={showComparison} />

      {/* Kursi modern & Bodi duduk rileks memandang awan keemasan */}
      <g transform="translate(190, 1140)">
        {/* Kursi kabin modern ergonomis abu-abu terang */}
        <rect x={-80} y={-360} width={160} height={360} rx={24} fill="#475569" stroke="#1e293b" strokeWidth={6} />
        <rect x={-90} y={-40} width={180} height={90} rx={18} fill="#334155" stroke="#1e293b" strokeWidth={6} />
      </g>

      <Actor x={250} y={GROUND_Y} contact>
        <Stickman
          pose={bodiPose}
          eye="happy"
          mouth={0.4}
          frame={f}
        />
      </Actor>

      {/* CLIMAX HARD CUT TO BLACK: Layar hitam total di akhir adegan sesuai aturan.md */}
      {f >= 298 && (
        <rect
          x={-2500}
          y={-1500}
          width={6500}
          height={5000}
          fill="#000000"
        />
      )}
    </SceneLayout>
  );
};
