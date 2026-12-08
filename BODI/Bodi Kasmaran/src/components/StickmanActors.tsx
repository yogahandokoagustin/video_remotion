import React from 'react';
import { useCurrentFrame } from 'remotion';


/**
 * Menghitung posisi sendi kaki (pinggul -> lutut -> kaki) dan lengan (bahu -> sikut -> tangan)
 * agar animasi berjalan memiliki lekukan lutut (ke belakang) dan sikut (ke depan) layaknya manusia.
 */
const computeHumanWalkLimbs = (frame: number, phaseOffset: number = 0) => {
  const thetaL = ((frame + phaseOffset) * 2 * Math.PI) / 30;
  const thetaR = thetaL + Math.PI;

  const calcLeg = (hipX: number, phi: number) => {
    const L1 = 44;
    const L2 = 42;
    const thighAngle = Math.sin(phi) * 0.48;
    const kneeX = hipX + Math.sin(thighAngle) * L1;
    const kneeY = 62 + Math.cos(thighAngle) * L1;
    // Lutut menekuk ke belakang secara alami saat fase swing & push-off
    const kneeBend =
      0.24 + Math.max(0, -Math.cos(phi)) * 0.72 + Math.max(0, Math.sin(phi)) * 0.14;
    const shinAngle = thighAngle - kneeBend;
    const footX = kneeX + Math.sin(shinAngle) * L2;
    const footY = kneeY + Math.cos(shinAngle) * L2;
    return { hipX, kneeX, kneeY, footX, footY };
  };

  const calcArm = (shoulderX: number, phi: number) => {
    const U1 = 29;
    const U2 = 27;
    const upperAngle = Math.sin(phi) * 0.44;
    const elbowX = shoulderX + Math.sin(upperAngle) * U1;
    const elbowY = -14 + Math.cos(upperAngle) * U1;
    // Sikut menekuk ke depan secara alami saat berjalan
    const elbowBend = 0.46 + Math.max(0, Math.sin(phi)) * 0.36;
    const forearmAngle = upperAngle + elbowBend;
    const handX = elbowX + Math.sin(forearmAngle) * U2;
    const handY = elbowY + Math.cos(forearmAngle) * U2;
    return { shoulderX, elbowX, elbowY, handX, handY };
  };

  return {
    leftLeg: calcLeg(-10, thetaL),
    rightLeg: calcLeg(10, thetaR),
    // Lengan berayun berlawanan dengan kaki (cross-body gait)
    leftArm: calcArm(-22, thetaR),
    rightArm: calcArm(22, thetaL),
    walkBobY: -Math.abs(Math.cos(thetaL)) * 7,
  };
};

export type BodiLoveExpression = 'normal' | 'heart' | 'happy_arc' | 'blink' | 'admire';
export type BodiLovePose =
  | 'stand_flower'
  | 'shy_scratch'
  | 'hold_umbrella'
  | 'give_flower'
  | 'dance_spin'
  | 'joget_happy'
  | 'walk'
  | 'sit';

interface BodiStickmanProps {
  x: number;
  y: number;
  scale?: number;
  facing?: 1 | -1;
  expression?: BodiLoveExpression;
  pose?: BodiLovePose;
  blush?: boolean;
  glassesGlint?: boolean;
  singing?: boolean;
  windStrength?: number;
  silhouette?: boolean;
}

/**
 * Karakter Stickman "Bodi" Bergaya Style A2.2 (Colorful Story):
 * - Kepala bulat putih bertepi tinta hitam tegas, rambut jambul hitam khas Bodi
 * - Kacamata kotak khas Bodi
 * - Jaket kasual biru tua + syal merah panjang berkibar tertiup angin Bollywood
 * - Mendukung mode `joget_happy` (berjoged ria memantul ritmis) & `singing` (mulut bernyanyi gembira)
 */
export const BodiStickman: React.FC<BodiStickmanProps> = ({
  x,
  y,
  scale = 1,
  facing = 1,
  expression = 'normal',
  pose = 'stand_flower',
  blush = true,
  glassesGlint = false,
  singing = false,
  windStrength = 1,
  silhouette = false,
}) => {
  const frame = useCurrentFrame();

  const blinkActive = frame % 110 >= 106;
  const effectiveExpr = blinkActive && expression !== 'heart' ? 'blink' : expression;

  // Periode pembagi 3600 (60, 45, 30, 24, 20, 15) agar 100% seamless loop
  const scarfWave = Math.sin((frame * 2 * Math.PI) / 60) * 14 * windStrength;
  const scarfWave2 = Math.cos((frame * 2 * Math.PI) / 45) * 18 * windStrength;

  const isJoget = pose === 'joget_happy' || pose === 'dance_spin';
  const jogetBounceY = isJoget ? -Math.abs(Math.sin((frame * 2 * Math.PI) / 20)) * 22 : 0;
  const jogetSwayX = isJoget ? Math.sin((frame * 2 * Math.PI) / 40) * 14 : 0;
  const jogetTilt = isJoget ? Math.sin((frame * 2 * Math.PI) / 40) * 7 : 0;
  const jogetArmWave = Math.sin((frame * 2 * Math.PI) / 20) * 28;
  const jogetLegStep = Math.sin((frame * 2 * Math.PI) / 20) * 18;

  const walkLimbs = computeHumanWalkLimbs(frame, 0);
  const walkBobY = pose === 'walk' ? walkLimbs.walkBobY : 0;
  const breathY = pose === 'sit' ? 0 : Math.sin((frame * 2 * Math.PI) / 60) * 3 + walkBobY;
  const headTilt =
    pose === 'shy_scratch'
      ? -6
      : isJoget
      ? Math.sin((frame * 2 * Math.PI) / 20) * 8
      : Math.sin((frame * 2 * Math.PI) / 90) * 2.5;

  const heartPulse = 1 + Math.sin((frame * 2 * Math.PI) / 24) * 0.16;
  const singOpen = singing ? 6 + Math.abs(Math.sin((frame * 2 * Math.PI) / 15)) * 14 : 0;

  const ink = '#141820';
  const headFill = silhouette ? ink : '#ffffff';
  const jacketFill = silhouette ? ink : '#1f4e79';
  const scarfFill = silhouette ? '#8c1d30' : '#e63946';

  return (
    <g
      transform={`translate(${x + jogetSwayX}, ${y + breathY + jogetBounceY}) scale(${scale * facing}, ${scale}) rotate(${jogetTilt})`}
    >
      {/* Bayangan kontak di tanah */}
      <ellipse
        cx={0}
        cy={148 - jogetBounceY * 0.65}
        rx={isJoget ? 38 : 42}
        ry={10}
        fill="rgba(15, 22, 32, 0.35)"
      />

      {/* Syal Merah Bollywood Berkibar di Belakang */}
      <path
        d={`M -8 -22 Q ${-65 * windStrength} ${-18 + scarfWave} ${-115 * windStrength} ${8 + scarfWave2} Q ${-70 * windStrength} ${26 + scarfWave} -4 -6 Z`}
        fill={scarfFill}
        stroke={ink}
        strokeWidth={4}
        strokeLinejoin="round"
      />

      {/* Kaki Stickman */}
      {pose === 'sit' ? (
        <g stroke={ink} strokeWidth={9} strokeLinecap="round" fill="none">
          <path d="M -10 62 L 26 68 L 30 116" />
          <path d="M 10 62 L 42 68 L 46 116" />
        </g>
      ) : isJoget ? (
        <g stroke={ink} strokeWidth={9} strokeLinecap="round" fill="none">
          <path d={`M -10 62 L ${-24 - jogetLegStep} 102 L ${-18 - jogetLegStep * 0.5} 142`} />
          <path d={`M 10 62 L ${24 + jogetLegStep} 102 L ${18 + jogetLegStep * 0.5} 142`} />
        </g>
      ) : pose === 'walk' ? (
        <g stroke={ink} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" fill="none">
          {/* Kaki Kiri dengan Sendi Lutut Menekuk */}
          <path d={`M ${walkLimbs.leftLeg.hipX} 62 L ${walkLimbs.leftLeg.kneeX} ${walkLimbs.leftLeg.kneeY} L ${walkLimbs.leftLeg.footX} ${walkLimbs.leftLeg.footY}`} />
          <circle cx={walkLimbs.leftLeg.kneeX} cy={walkLimbs.leftLeg.kneeY} r={4.5} fill={ink} stroke="none" />
          <ellipse cx={walkLimbs.leftLeg.footX + 7} cy={walkLimbs.leftLeg.footY} rx={11} ry={5} fill={ink} stroke="none" />
          {/* Kaki Kanan dengan Sendi Lutut Menekuk */}
          <path d={`M ${walkLimbs.rightLeg.hipX} 62 L ${walkLimbs.rightLeg.kneeX} ${walkLimbs.rightLeg.kneeY} L ${walkLimbs.rightLeg.footX} ${walkLimbs.rightLeg.footY}`} />
          <circle cx={walkLimbs.rightLeg.kneeX} cy={walkLimbs.rightLeg.kneeY} r={4.5} fill={ink} stroke="none" />
          <ellipse cx={walkLimbs.rightLeg.footX + 7} cy={walkLimbs.rightLeg.footY} rx={11} ry={5} fill={ink} stroke="none" />
        </g>
      ) : (
        <g stroke={ink} strokeWidth={9} strokeLinecap="round">
          <line x1={-10} y1={62} x2={-22} y2={144} />
          <line x1={10} y1={62} x2={22} y2={144} />
        </g>
      )}

      {/* Badan & Jaket Biru Tua */}
      <path
        d="M -22 -24 L 22 -24 L 26 64 L -26 64 Z"
        fill={jacketFill}
        stroke={ink}
        strokeWidth={6}
        strokeLinejoin="round"
      />
      <rect x={-20} y={-28} width={40} height={14} rx={6} fill={scarfFill} stroke={ink} strokeWidth={4} />

      {/* Lengan Stickman sesuai Pose */}
      {pose === 'stand_flower' && (
        <g stroke={ink} strokeWidth={8} strokeLinecap="round" fill="none">
          <path d="M -22 -14 L -40 34" />
          <path d="M 22 -14 L 56 12 L 64 -10" />
          {!silhouette && (
            <g>
              <line x1={64} y1={-10} x2={72} y2={-44} stroke="#2d8a4e" strokeWidth={5} />
              <circle cx={73} cy={-48} r={11} fill="#ff4d6d" stroke={ink} strokeWidth={3} />
              <circle cx={73} cy={-48} r={4} fill="#ffd166" stroke="none" />
            </g>
          )}
        </g>
      )}

      {pose === 'give_flower' && (
        <g stroke={ink} strokeWidth={8} strokeLinecap="round" fill="none">
          <path d="M -22 -14 L -36 32" />
          <path d="M 22 -14 L 78 -6" />
          {!silhouette && (
            <g>
              <line x1={78} y1={-6} x2={104} y2={-32} stroke="#2d8a4e" strokeWidth={5} />
              <circle cx={108} cy={-36} r={13} fill="#ff4d6d" stroke={ink} strokeWidth={3} />
              <circle cx={108} cy={-36} r={5} fill="#ffd166" stroke="none" />
            </g>
          )}
        </g>
      )}

      {pose === 'shy_scratch' && (
        <g stroke={ink} strokeWidth={8} strokeLinecap="round" fill="none">
          <path d="M -22 -14 L -48 -56 L -28 -86" />
          <path d="M 22 -14 L 40 34" />
        </g>
      )}

      {pose === 'hold_umbrella' && (
        <g stroke={ink} strokeWidth={8} strokeLinecap="round" fill="none">
          <path d="M -22 -14 L -38 34" />
          <path d="M 22 -14 L 62 -16 L 68 -46" />
        </g>
      )}

      {(pose === 'dance_spin' || pose === 'joget_happy') && (
        <g stroke={ink} strokeWidth={8} strokeLinecap="round" fill="none">
          {/* Kedua tangan berjoged ceria naik-turun bergantian */}
          <path d={`M -22 -14 L -56 ${-28 + jogetArmWave * 0.5} L -74 ${-62 + jogetArmWave}`} />
          <path d={`M 22 -14 L 56 ${-28 - jogetArmWave * 0.5} L 74 ${-62 - jogetArmWave}`} />
        </g>
      )}

      {pose === 'walk' && (
        <g stroke={ink} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" fill="none">
          {/* Lengan Kiri dengan Lekukan Sikut */}
          <path d={`M ${walkLimbs.leftArm.shoulderX} -14 L ${walkLimbs.leftArm.elbowX} ${walkLimbs.leftArm.elbowY} L ${walkLimbs.leftArm.handX} ${walkLimbs.leftArm.handY}`} />
          <circle cx={walkLimbs.leftArm.handX} cy={walkLimbs.leftArm.handY} r={5.5} fill="#ffffff" stroke={ink} strokeWidth={3} />
          {/* Lengan Kanan dengan Lekukan Sikut */}
          <path d={`M ${walkLimbs.rightArm.shoulderX} -14 L ${walkLimbs.rightArm.elbowX} ${walkLimbs.rightArm.elbowY} L ${walkLimbs.rightArm.handX} ${walkLimbs.rightArm.handY}`} />
          <circle cx={walkLimbs.rightArm.handX} cy={walkLimbs.rightArm.handY} r={5.5} fill="#ffffff" stroke={ink} strokeWidth={3} />
        </g>
      )}

      {pose === 'sit' && (
        <g stroke={ink} strokeWidth={8} strokeLinecap="round" fill="none">
          <path d="M -22 -14 L -32 36" />
          <path d="M 22 -14 L 54 12" />
        </g>
      )}

      {/* KEPALA BULAT STICKMAN BODI */}
      <g transform={`rotate(${headTilt} 0 -64)`}>
        <circle cx={0} cy={-64} r={42} fill={headFill} stroke={ink} strokeWidth={6} />

        {/* Rambut Jambul Khas Bodi */}
        <path
          d="M -32 -92 C -26 -116 14 -124 34 -102 C 26 -96 4 -98 -18 -92 Z"
          fill={ink}
          stroke={ink}
          strokeWidth={4}
          strokeLinejoin="round"
        />

        {!silhouette && (
          <>
            {blush && (
              <g fill="#ff8fa3" opacity={0.75}>
                <ellipse cx={-20} cy={-50} rx={9} ry={5} />
                <ellipse cx={22} cy={-50} rx={9} ry={5} />
              </g>
            )}

            {effectiveExpr === 'blink' && (
              <g stroke={ink} strokeWidth={4} strokeLinecap="round">
                <line x1={-20} y1={-68} x2={-6} y2={-68} />
                <line x1={8} y1={-68} x2={22} y2={-68} />
              </g>
            )}

            {effectiveExpr === 'happy_arc' && (
              <g stroke={ink} strokeWidth={4.5} strokeLinecap="round" fill="none">
                <path d="M -20 -65 Q -13 -76 -6 -65" />
                <path d="M 8 -65 Q 15 -76 22 -65" />
              </g>
            )}

            {effectiveExpr === 'heart' && (
              <g fill="#e63946">
                <g transform={`translate(-13, -68) scale(${heartPulse})`}>
                  <path d="M 0 5 C -8 -2 -8 -10 0 -5 C 8 -10 8 -2 0 5 Z" />
                </g>
                <g transform={`translate(15, -68) scale(${heartPulse})`}>
                  <path d="M 0 5 C -8 -2 -8 -10 0 -5 C 8 -10 8 -2 0 5 Z" />
                </g>
              </g>
            )}

            {(effectiveExpr === 'normal' || effectiveExpr === 'admire') && (
              <g fill={ink}>
                <circle cx={-12} cy={-68} r={5} />
                <circle cx={16} cy={-68} r={5} />
                <circle cx={-10} cy={-70} r={1.8} fill="#ffffff" />
                <circle cx={18} cy={-70} r={1.8} fill="#ffffff" />
              </g>
            )}

            {/* Kacamata Kotak Khas Bodi */}
            <g>
              <rect
                x={-26}
                y={-80}
                width={24}
                height={20}
                rx={4}
                fill="rgba(200, 235, 255, 0.25)"
                stroke={ink}
                strokeWidth={4.5}
              />
              <rect
                x={4}
                y={-80}
                width={24}
                height={20}
                rx={4}
                fill="rgba(200, 235, 255, 0.25)"
                stroke={ink}
                strokeWidth={4.5}
              />
              <line x1={-2} y1={-70} x2={4} y2={-70} stroke={ink} strokeWidth={4.5} />
              {glassesGlint && (
                <g stroke="#ffffff" strokeWidth={3} strokeLinecap="round" opacity={0.9}>
                  <line x1={-22} y1={-76} x2={-14} y2={-66} />
                  <line x1={8} y1={-76} x2={16} y2={-66} />
                </g>
              )}
            </g>

            {/* Mulut: Bernyanyi Gembira atau Senyum Kasmaran */}
            {singing ? (
              <g>
                <ellipse
                  cx={2}
                  cy={-42}
                  rx={12}
                  ry={singOpen * 0.55}
                  fill="#9b1c2c"
                  stroke={ink}
                  strokeWidth={3.5}
                />
                <ellipse cx={2} cy={-42 + singOpen * 0.22} rx={7} ry={3} fill="#ff6b8b" />
              </g>
            ) : (
              <path
                d={
                  effectiveExpr === 'heart' || effectiveExpr === 'happy_arc'
                    ? 'M -12 -44 Q 2 -32 16 -44'
                    : 'M -9 -44 Q 2 -38 13 -44'
                }
                fill="none"
                stroke={ink}
                strokeWidth={4.5}
                strokeLinecap="round"
              />
            )}
          </>
        )}
      </g>
    </g>
  );
};

interface PartnerStickmanProps {
  x: number;
  y: number;
  scale?: number;
  facing?: 1 | -1;
  expression?: 'normal' | 'happy_arc' | 'blink' | 'admire';
  pose?: 'stand_graceful' | 'twirl_scarf' | 'joget_happy' | 'walk' | 'sit' | 'receive_flower';
  singing?: boolean;
  windStrength?: number;
  silhouette?: boolean;
}

/**
 * Karakter Pasangan (Perempuan) Bergaya Style A2.2 (Colorful Story):
 * - Mendukung pose `joget_happy` (berjoged ria berduaan) dan `singing` (bernyanyi gembira bersama Bodi)
 */
export const PartnerStickman: React.FC<PartnerStickmanProps> = ({
  x,
  y,
  scale = 1,
  facing = -1,
  expression = 'normal',
  pose = 'stand_graceful',
  singing = false,
  windStrength = 1,
  silhouette = false,
}) => {
  const frame = useCurrentFrame();

  const blinkActive = (frame + 35) % 115 >= 111;
  const effectiveExpr = blinkActive ? 'blink' : expression;

  const isJoget = pose === 'joget_happy' || pose === 'twirl_scarf';
  const jogetBounceY = isJoget ? -Math.abs(Math.sin(((frame + 10) * 2 * Math.PI) / 20)) * 20 : 0;
  const jogetSwayX = isJoget ? -Math.sin((frame * 2 * Math.PI) / 40) * 14 : 0;
  const jogetTilt = isJoget ? -Math.sin((frame * 2 * Math.PI) / 40) * 7 : 0;
  const jogetArmWave = Math.sin(((frame + 10) * 2 * Math.PI) / 20) * 28;
  const jogetLegStep = Math.sin(((frame + 10) * 2 * Math.PI) / 20) * 16;

  const hairWave = Math.sin((frame * 2 * Math.PI) / 60) * 16 * windStrength;
  const dupattaWave = Math.cos((frame * 2 * Math.PI) / 50) * 20 * windStrength;
  const walkLimbs = computeHumanWalkLimbs(frame, 8);
  const walkBobY = pose === 'walk' ? walkLimbs.walkBobY : 0;
  const breathY = pose === 'sit' ? 0 : Math.sin(((frame + 15) * 2 * Math.PI) / 60) * 3 + walkBobY;
  const headTilt = isJoget
    ? -Math.sin((frame * 2 * Math.PI) / 20) * 8
    : Math.sin(((frame + 20) * 2 * Math.PI) / 90) * 3;
  const singOpen = singing ? 6 + Math.abs(Math.sin(((frame + 7) * 2 * Math.PI) / 15)) * 13 : 0;

  const ink = '#141820';
  const headFill = silhouette ? ink : '#ffffff';
  const dressFill = silhouette ? ink : '#d62839';
  const dupattaFill = silhouette ? '#9e6b13' : '#f4c430';

  return (
    <g
      transform={`translate(${x + jogetSwayX}, ${y + breathY + jogetBounceY}) scale(${scale * facing}, ${scale}) rotate(${jogetTilt})`}
    >
      <ellipse
        cx={0}
        cy={148 - jogetBounceY * 0.65}
        rx={isJoget ? 38 : 42}
        ry={10}
        fill="rgba(15, 22, 32, 0.35)"
      />

      {/* Rambut Panjang Hitam Berkibar di Belakang */}
      <path
        d={`M -10 -98 Q ${-68 * windStrength} ${-58 + hairWave * 0.5} ${-92 * windStrength} ${24 + hairWave} Q ${-42 * windStrength} ${42 + hairWave * 0.6} -16 -36 Z`}
        fill={ink}
        stroke={ink}
        strokeWidth={4}
        strokeLinejoin="round"
      />

      {/* Selendang Emas Bollywood (Dupatta) Melambai */}
      <path
        d={`M -18 -20 Q ${-85 * windStrength} ${-8 + dupattaWave} ${-145 * windStrength} ${26 - dupattaWave} Q ${-82 * windStrength} ${48 + dupattaWave * 0.5} -12 12 Z`}
        fill={dupattaFill}
        stroke={ink}
        strokeWidth={4}
        strokeLinejoin="round"
        opacity={0.92}
      />

      {/* Kaki Stickman */}
      {pose === 'sit' ? (
        <g stroke={ink} strokeWidth={8.5} strokeLinecap="round" fill="none">
          <path d="M -8 64 L 24 70 L 28 116" />
          <path d="M 10 64 L 40 70 L 44 116" />
        </g>
      ) : isJoget ? (
        <g stroke={ink} strokeWidth={8.5} strokeLinecap="round" fill="none">
          <path d={`M -10 72 L ${-22 - jogetLegStep} 106 L ${-16 - jogetLegStep * 0.5} 142`} />
          <path d={`M 10 72 L ${22 + jogetLegStep} 106 L ${16 + jogetLegStep * 0.5} 142`} />
        </g>
      ) : pose === 'walk' ? (
        <g stroke={ink} strokeWidth={8.5} strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path d={`M ${walkLimbs.leftLeg.hipX} 72 L ${walkLimbs.leftLeg.kneeX} ${walkLimbs.leftLeg.kneeY} L ${walkLimbs.leftLeg.footX} ${walkLimbs.leftLeg.footY}`} />
          <ellipse cx={walkLimbs.leftLeg.footX + 6} cy={walkLimbs.leftLeg.footY} rx={10} ry={4.5} fill={ink} stroke="none" />
          <path d={`M ${walkLimbs.rightLeg.hipX} 72 L ${walkLimbs.rightLeg.kneeX} ${walkLimbs.rightLeg.kneeY} L ${walkLimbs.rightLeg.footX} ${walkLimbs.rightLeg.footY}`} />
          <ellipse cx={walkLimbs.rightLeg.footX + 6} cy={walkLimbs.rightLeg.footY} rx={10} ry={4.5} fill={ink} stroke="none" />
        </g>
      ) : (
        <g stroke={ink} strokeWidth={8.5} strokeLinecap="round">
          <line x1={-10} y1={72} x2={-18} y2={144} />
          <line x1={10} y1={72} x2={18} y2={144} />
        </g>
      )}

      {/* Gaun Merah Crimson */}
      <path
        d="M -18 -24 L 18 -24 L 42 78 L -42 78 Z"
        fill={dressFill}
        stroke={ink}
        strokeWidth={6}
        strokeLinejoin="round"
      />
      <line x1={-22} y1={18} x2={22} y2={18} stroke={dupattaFill} strokeWidth={6} />

      {/* Lengan Stickman */}
      {pose === 'stand_graceful' && (
        <g stroke={ink} strokeWidth={7.5} strokeLinecap="round" fill="none">
          <path d="M -18 -14 L -38 28 L -16 42" />
          <path d="M 18 -14 L 38 28" />
        </g>
      )}

      {(pose === 'twirl_scarf' || pose === 'joget_happy') && (
        <g stroke={ink} strokeWidth={7.5} strokeLinecap="round" fill="none">
          <path d={`M -18 -14 L -52 ${-26 - jogetArmWave * 0.45} L -72 ${-56 - jogetArmWave}`} />
          <path d={`M 18 -14 L 52 ${-26 + jogetArmWave * 0.45} L 72 ${-56 + jogetArmWave}`} />
        </g>
      )}

      {pose === 'receive_flower' && (
        <g stroke={ink} strokeWidth={7.5} strokeLinecap="round" fill="none">
          <path d="M -18 -14 L -32 32" />
          <path d="M 18 -14 L 58 4" />
        </g>
      )}

      {pose === 'walk' && (
        <g stroke={ink} strokeWidth={7.5} strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path d={`M -18 -14 L ${walkLimbs.leftArm.elbowX + 4} ${walkLimbs.leftArm.elbowY} L ${walkLimbs.leftArm.handX + 4} ${walkLimbs.leftArm.handY}`} />
          <circle cx={walkLimbs.leftArm.handX + 4} cy={walkLimbs.leftArm.handY} r={5} fill="#ffffff" stroke={ink} strokeWidth={3} />
          <path d={`M 18 -14 L ${walkLimbs.rightArm.elbowX - 4} ${walkLimbs.rightArm.elbowY} L ${walkLimbs.rightArm.handX - 4} ${walkLimbs.rightArm.handY}`} />
          <circle cx={walkLimbs.rightArm.handX - 4} cy={walkLimbs.rightArm.handY} r={5} fill="#ffffff" stroke={ink} strokeWidth={3} />
        </g>
      )}

      {pose === 'sit' && (
        <g stroke={ink} strokeWidth={7.5} strokeLinecap="round" fill="none">
          <path d="M -18 -14 L -26 34" />
          <path d="M 18 -14 L 40 22" />
        </g>
      )}

      {/* KEPALA BULAT PEREMPUAN */}
      <g transform={`rotate(${headTilt} 0 -64)`}>
        <circle cx={0} cy={-64} r={40} fill={headFill} stroke={ink} strokeWidth={6} />
        <path
          d="M -38 -74 C -28 -108 28 -108 38 -74 C 20 -86 -8 -84 -38 -74 Z"
          fill={ink}
          stroke={ink}
          strokeWidth={4}
        />
        {!silhouette && (
          <circle cx={-24} cy={-86} r={8} fill="#ff6b8b" stroke={ink} strokeWidth={2.5} />
        )}

        {!silhouette && (
          <>
            <g fill="#ff8fa3" opacity={0.75}>
              <ellipse cx={-20} cy={-50} rx={9} ry={5} />
              <ellipse cx={20} cy={-50} rx={9} ry={5} />
            </g>

            {effectiveExpr === 'blink' && (
              <g stroke={ink} strokeWidth={4} strokeLinecap="round">
                <line x1={-18} y1={-66} x2={-5} y2={-66} />
                <line x1={7} y1={-66} x2={20} y2={-66} />
              </g>
            )}

            {effectiveExpr === 'happy_arc' && (
              <g stroke={ink} strokeWidth={4.5} strokeLinecap="round" fill="none">
                <path d="M -19 -63 Q -12 -74 -5 -63" />
                <path d="M 7 -63 Q 14 -74 21 -63" />
              </g>
            )}

            {(effectiveExpr === 'normal' || effectiveExpr === 'admire') && (
              <g fill={ink}>
                <circle cx={-11} cy={-66} r={5} />
                <circle cx={14} cy={-66} r={5} />
                <circle cx={-9} cy={-68} r={1.8} fill="#ffffff" />
                <circle cx={16} cy={-68} r={1.8} fill="#ffffff" />
                <line x1={-17} y1={-70} x2={-13} y2={-68} stroke={ink} strokeWidth={3} strokeLinecap="round" />
                <line x1={18} y1={-70} x2={14} y2={-68} stroke={ink} strokeWidth={3} strokeLinecap="round" />
              </g>
            )}

            {singing ? (
              <g>
                <ellipse
                  cx={1}
                  cy={-42}
                  rx={11}
                  ry={singOpen * 0.55}
                  fill="#9b1c2c"
                  stroke={ink}
                  strokeWidth={3.5}
                />
                <ellipse cx={1} cy={-42 + singOpen * 0.2} rx={6} ry={2.8} fill="#ff6b8b" />
              </g>
            ) : (
              <path
                d={
                  effectiveExpr === 'happy_arc'
                    ? 'M -12 -44 Q 1 -33 14 -44'
                    : 'M -8 -44 Q 1 -38 10 -44'
                }
                fill="none"
                stroke={ink}
                strokeWidth={4.2}
                strokeLinecap="round"
              />
            )}
          </>
        )}
      </g>
    </g>
  );
};

export const FloatingLoveHeart: React.FC<{
  cx: number;
  cy: number;
  size?: number;
  opacity?: number;
}> = ({ cx, cy, size = 1, opacity = 0.9 }) => {
  return (
    <g transform={`translate(${cx}, ${cy}) scale(${size})`} opacity={opacity}>
      <path
        d="M 0 14 C -24 -6 -22 -28 0 -14 C 22 -28 24 -6 0 14 Z"
        fill="#ff4d6d"
        stroke="#141820"
        strokeWidth={3.5}
      />
    </g>
  );
};

/**
 * Simbol Not Musik (ikon visual murni tanpa teks/caption) melayang saat Bodi & pasangannya bernyanyi riang
 */
export const FloatingMusicNote: React.FC<{
  cx: number;
  cy: number;
  color?: string;
  scale?: number;
  opacity?: number;
}> = ({ cx, cy, color = '#ffd166', scale = 1, opacity = 0.92 }) => {
  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale})`} opacity={opacity}>
      <circle cx={-8} cy={12} r={8} fill={color} stroke="#141820" strokeWidth={3} />
      <circle cx={12} cy={8} r={8} fill={color} stroke="#141820" strokeWidth={3} />
      <path
        d="M -1 12 L -1 -14 L 19 -18 L 19 8"
        fill="none"
        stroke="#141820"
        strokeWidth={4.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M -1 -14 L 19 -18 L 19 -10 L -1 -6 Z" fill={color} stroke="#141820" strokeWidth={2.5} />
    </g>
  );
};
