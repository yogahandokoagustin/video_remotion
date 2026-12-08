import React from 'react';
import {useCurrentFrame} from 'remotion';
import {SceneLayout} from '../SceneLayout';
import {Actor, Stickman, Pose} from '../Stickman';
import {DraftingStudio} from '../CometVisuals';
import {GROUND_Y, prog, track} from '../utils';

/**
 * Klip 3 (IDE08-C3): Konflik & Ejekan Otoritas (16.5-24.5s / 240 frame)
 * Narasi: "Saat Bodi menyarankan agar sudut jendela diubah menjadi bulat, tim desainer menolaknya mentah-mentah karena dianggap merusak estetika mewah pesawat."
 * Over-the-shoulder di meja gambar teknik: Bodi menggambar lengkungan oval, Kepala Desainer menepis dan mengecap DITOLAK!
 */
export const Scene3: React.FC = () => {
  const f = useCurrentFrame();
  const cam = {
    fx: track(f, [[0, 540], [120, 540], [240, 540]]),
    fy: track(f, [[0, 960], [120, 920], [240, 890]]),
    z: track(f, [[0, 0.95], [120, 1.08], [240, 1.18]]),
    r: track(f, [[0, 0], [100, -1.5], [240, 0]]),
  };

  // Bodi menggambar sudut bulat di f=20..95
  const bodiDraws = f >= 25;
  // Desainer menolak dan cap stempel DITOLAK jatuh di f=100
  const rejected = f >= 95;

  // Pose Bodi: menggambar lalu tertegun kecewa / heran
  const bodiPose: Pose =
    f < 95
      ? {armL: -15, bendL: 10, armR: 125 + 6 * Math.sin(f * 0.6), bendR: 60, legL: 0, legR: 0, lean: 6}
      : {armL: -60, bendL: 70, armR: 45, bendR: 40, legL: 0, legR: 0, tilt: -8};

  // Pose Kepala Desainer: arogan, menyilangkan tangan atau menepis
  const designerPose: Pose =
    f < 95
      ? {armL: 20, bendL: 40, armR: 85, bendR: 80, legL: 0, legR: 0}
      : {armL: 40, bendL: 90, armR: 120 + 8 * Math.sin(f * 0.4), bendR: 10, legL: 0, legR: 0, tilt: 5};

  return (
    <SceneLayout index={2} cam={cam}>
      {/* Studio gambar teknik dengan meja arsitek dan cetak biru De Havilland Comet */}
      <DraftingStudio frame={f} rejected={rejected} bodiDraws={bodiDraws} />

      {/* Pensil merah di tangan Bodi saat menggambar */}
      {f < 95 && (
        <line
          x1={420}
          y1={860}
          x2={440 + 6 * Math.sin(f * 0.6)}
          y2={830 + 4 * Math.cos(f * 0.6)}
          stroke="#ef4444"
          strokeWidth={8}
          strokeLinecap="round"
        />
      )}

      {/* Bodi di sisi kiri meja gambar */}
      <Actor x={250} y={GROUND_Y} contact>
        <Stickman
          pose={bodiPose}
          eye={rejected ? 'wide' : 'normal'}
          mouth={rejected ? 0.2 : 0.5}
          frame={f}
        />
      </Actor>

      {/* Kepala Desainer di sisi kanan meja gambar (berjas rapi, berkumis, arogan) */}
      <Actor x={830} y={GROUND_Y} flip={-1} contact>
        <Stickman
          variant="designer"
          pose={designerPose}
          eye={rejected ? 'smug' : 'normal'}
          mouth={rejected ? 0.7 : 0.3}
          frame={f}
        />
      </Actor>
    </SceneLayout>
  );
};
