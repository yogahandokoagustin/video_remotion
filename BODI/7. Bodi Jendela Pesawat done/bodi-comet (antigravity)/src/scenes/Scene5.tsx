import React from 'react';
import {useCurrentFrame} from 'remotion';
import {SceneLayout} from '../SceneLayout';
import {Actor, Stickman, Pose} from '../Stickman';
import {SnackBagDemo, CornerCrackSim} from '../CometVisuals';
import {GROUND_Y, prog, track} from '../utils';

/**
 * Klip 5 (IDE08-C5): Analogi Visual & Inti Sains (32.5-46.8s / 429 frame)
 * Narasi: "Coba sobek bungkus plastik camilan: kamu selalu mulai dari takikan sudut tajam, karena seluruh gaya tarik terkumpul di satu titik runcing itu. Pada jendela kotak 90 derajat, tekanan logam menumpuk berkali lipat di sudutnya, hingga memicu retakan halus."
 * Bagian 1 (f < 210): Analogi bungkus camilan sobek dari takikan V.
 * Bagian 2 (f >= 210): Transisi whip pan ke sudut jendela 90 derajat & retakan logam mikro.
 */
export const Scene5: React.FC = () => {
  const f = useCurrentFrame();
  const isCrackSim = f >= 210;

  // Kamera dinamis
  const cam = {
    fx: track(f, [[0, 540], [200, 540], [210, 540], [429, 540]]),
    fy: track(f, [[0, 920], [200, 900], [210, 920], [429, 870]]),
    z: track(f, [[0, 0.94], [100, 1.05], [200, 1.0], [210, 0.94], [429, 1.15]]),
    r: isCrackSim ? 1.5 * Math.sin(f * 0.05) : 0,
  };

  // Progres sobekan plastik kemasan di f=40..170
  const tearProgress = prog(f, 40, 160);

  // Progres retakan logam mikro di f=220..380
  const crackStage = prog(f, 220, 360);

  // Pose Bodi
  const bodiPose: Pose = isCrackSim
    ? {
        armL: -25,
        bendL: 10,
        armR: 135 + 6 * Math.sin(f * 0.3),
        bendR: 20,
        legL: 0,
        legR: 0,
        tilt: 3,
      }
    : {
        armL: -50,
        bendL: 60,
        armR: 110,
        bendR: 50,
        legL: 0,
        legR: 0,
        tilt: -4,
      };

  return (
    <SceneLayout index={4} cam={cam}>
      {/* Background studio demonstrasi sains */}
      <rect x={-800} y={-500} width={2800} height={2600} fill="#111827" />
      <rect x={-800} y={1300} width={2800} height={800} fill="#0b0f19" />
      <line x1={-800} y1={1300} x2={2000} y2={1300} stroke="#1f2937" strokeWidth={8} />

      {/* Bagian 1: Analogi bungkus camilan sobek dari takikan sudut tajam */}
      {!isCrackSim && <SnackBagDemo frame={f} tearProgress={tearProgress} />}

      {/* Bagian 2: Simulasi makro sudut siku 90 derajat memicu retakan halus */}
      {isCrackSim && <CornerCrackSim frame={f} crackStage={crackStage} />}

      {/* Bodi memperagakan di samping visual peraga */}
      <Actor x={220} y={GROUND_Y} contact>
        <Stickman
          pose={bodiPose}
          eye={isCrackSim ? 'normal' : 'happy'}
          mouth={0.5}
          frame={f}
        />
      </Actor>
    </SceneLayout>
  );
};
