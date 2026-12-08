import React from 'react';
import {useCurrentFrame} from 'remotion';
import {SceneLayout} from '../SceneLayout';
import {Actor, Stickman, Pose} from '../Stickman';
import {StratosphereSky, DeHavillandComet, MiniatureComet} from '../CometVisuals';
import {GROUND_Y, prog, track} from '../utils';

/**
 * Klip 1 (IDE08-C1): Hook 3 Detik Pertama (0-6.8s / 204 frame)
 * Narasi: "Pada tahun 1954, tiga pesawat jet tercanggih di dunia pecah di langit cerah hanya karena bentuk sudut jendelanya."
 * Kamera mengikuti jet De Havilland Comet terbang anggun di stratosfer, lalu adegan retak mendadak di jendela persegi.
 */
export const Scene1: React.FC = () => {
  const f = useCurrentFrame();
  const cam = {
    fx: track(f, [[0, 520], [100, 560], [204, 600]]),
    fy: track(f, [[0, 960], [204, 980]]),
    z: track(f, [[0, 0.96], [100, 1.05], [204, 1.2]]),
    r: track(f, [[0, 0], [100, -1], [204, 1.5]]),
  };

  // Retakan mendadak muncul di detik ke-3.3 (frame 100) saat narasi menyebut 'pecah di langit cerah'
  const crack = prog(f, 98, 130);
  const shockShake = crack > 0 ? Math.sin(f * 1.5) * 6 * (1 - prog(f, 130, 180)) : 0;

  // Gerak terbang pesawat Comet melintasi langit
  const planeX = track(f, [[0, 200], [204, 650]]);
  const planeY = track(f, [[0, 680], [204, 620]]) + shockShake;

  // Pose Bodi di pojok depan memegang miniatur Comet
  const bodiPose: Pose =
    f < 100
      ? {armL: -20, bendL: 14, armR: 120, bendR: 45, legL: 0, legR: 0, tilt: -3}
      : {armL: -45, bendL: 80, armR: 140, bendR: 70, legL: 0, legR: 0, tilt: 6};

  return (
    <SceneLayout index={0} cam={cam}>
      {/* Langit stratosfer biru cerah dengan awan cirrus berkecepatan tinggi */}
      <StratosphereSky frame={f} speed={1.2} />

      {/* Jet De Havilland Comet 1954 terbang gagah di angkasa */}
      <DeHavillandComet
        x={planeX}
        y={planeY}
        s={1.05}
        rot={-6}
        frame={f}
        crack={crack}
        highlightWindows={f >= 95}
      />

      {/* Lantai tak terlihat / awan bawah */}
      <ellipse cx={540} cy={1380} rx={900} ry={140} fill="rgba(255,255,255,0.45)" />

      {/* Karakter Bodi di kiri depan memegang miniatur pesawat */}
      <Actor x={240} y={GROUND_Y} contact>
        <Stickman
          pose={bodiPose}
          eye={f >= 100 ? 'wide' : 'normal'}
          mouth={f >= 100 ? 0.75 : 0.25}
          frame={f}
        />
      </Actor>

      {/* Miniatur Comet perak di tangan Bodi */}
      <MiniatureComet x={315} y={1170} s={0.28} rot={-15 + 4 * Math.sin(f * 0.2)} />

      {/* Kilatan merah bahaya saat pesawat pecah */}
      {crack > 0 && (
        <rect
          x={-1500}
          y={-1000}
          width={4500}
          height={3500}
          fill="#ff0000"
          opacity={crack * 0.18 * (0.5 + 0.5 * Math.sin(f * 0.8))}
        />
      )}
    </SceneLayout>
  );
};
