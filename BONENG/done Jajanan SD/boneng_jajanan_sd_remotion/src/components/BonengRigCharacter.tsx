import React from 'react';
import {Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

export type ArmPose = 'idle' | 'wave' | 'peace' | 'point' | 'cheerful' | 'thinking';
export type EyeExpr = 'open' | 'half' | 'closed' | 'happy_arc' | 'surprised' | 'wink';
export type BrowExpr = 'neutral' | 'raised' | 'cheerful';
export type VisemeType = 'smile' | 'a' | 'i' | 'u' | 'e' | 'o' | 'mbp';

export interface BonengRigProps {
  armPose: ArmPose;
  eyeExpr: EyeExpr;
  browExpr: BrowExpr;
  activeWord: string;
  wordProgress: number;
  isSpeaking: boolean;
  isWalking?: boolean;
  isSwaying?: boolean;
  scale?: number;
}

export function wordToIndonesianVisemes(word: string): VisemeType[] {
  const clean = word.toLowerCase().replace(/[^a-z]/g, '');
  if (!clean) return ['smile'];
  const seq: VisemeType[] = [];
  for (const ch of clean) {
    if (['m', 'b', 'p'].includes(ch)) seq.push('mbp');
    else if (ch === 'a') seq.push('a');
    else if (ch === 'i' || ch === 'y') seq.push('i');
    else if (ch === 'u' || ch === 'w') seq.push('u');
    else if (ch === 'e') seq.push('e');
    else if (ch === 'o') seq.push('o');
  }
  return seq.length > 0 ? seq : ['a'];
}

export const BonengRigCharacter: React.FC<BonengRigProps> = ({
  armPose,
  eyeExpr,
  browExpr,
  activeWord,
  wordProgress,
  isSpeaking,
  isWalking = false,
  isSwaying = false,
  scale = 1,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Deterministic natural blink every ~3.4 seconds (102 frames)
  const blinkCycle = frame % 102;
  let computedEye: EyeExpr = eyeExpr;
  if (eyeExpr === 'open') {
    if (blinkCycle === 95 || blinkCycle === 100) computedEye = 'half';
    else if (blinkCycle >= 96 && blinkCycle <= 99) computedEye = 'closed';
  }

  // Indonesian phonetic lip-sync
  let currentMouth: VisemeType = 'smile';
  if (isSpeaking && activeWord) {
    const visemes = wordToIndonesianVisemes(activeWord);
    const idx = Math.min(
      visemes.length - 1,
      Math.floor(Math.max(0, Math.min(0.999, wordProgress)) * visemes.length)
    );
    currentMouth = visemes[idx];
  }

  // Smooth articulated walking cycle & cute swaying dance (for Es Goyang!)
  const walkPhase = (frame / fps) * Math.PI * 3.5;
  const walkBobY = isWalking ? -Math.abs(Math.sin(walkPhase)) * 10 : 0;
  const walkTilt = isWalking ? Math.sin(walkPhase) * 2.2 : 0;

  const goyangTilt = isSwaying ? Math.sin((frame / fps) * Math.PI * 3.5) * 5.5 : 0;
  const breathScaleY = 1 + Math.sin((frame / fps) * Math.PI * 2.2) * 0.015;
  const speakBounceY = isSpeaking ? Math.abs(Math.sin(frame * 0.48)) * -6 : 0;
  const headTilt = Math.sin((frame / fps) * Math.PI * 1.6) * 2.6 + walkTilt + goyangTilt * 0.7;
  const armSway =
    Math.sin((frame / fps) * Math.PI * 3.2) * (armPose === 'wave' || isSwaying ? 5.5 : 1.8);

  const layerStyle: React.CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    objectFit: 'contain',
  };

  // Shoe soles in 1024x1024 rig PNG sit at y=902; shift rig down by 122px (11.914%)
  // so Boneng's feet rest directly on the bottom edge of the character container (on the floor).
  const rigOffsetStyle: React.CSSProperties = {
    ...layerStyle,
    transform: 'translateY(11.914%)',
  };

  const renderWalkingLeg = (isLeft: boolean) => {
    const sidePhase = isLeft ? walkPhase : walkPhase + Math.PI;
    const stride = Math.sin(sidePhase);
    const lift = Math.max(0, Math.cos(sidePhase));
    const hipX = isLeft ? 460 : 564;
    const hipY = 776 + walkBobY;
    const soleY = 902 - Math.pow(lift, 0.85) * 42;
    const ankleY = soleY - 44;
    const ankleX = hipX + stride * 24;
    const kneeBendDir = isLeft ? -1 : 1;
    const kneeX =
      (hipX + ankleX) / 2 +
      kneeBendDir * (6 + 18 * lift) +
      stride * 9;
    const kneeY = hipY + (ankleY - hipY) * 0.48 - lift * 12;
    const shoeTilt = lift * (kneeBendDir * 12 - stride * 8);
    const depthScale = 1 + stride * 0.045;
    const shoeColor = isLeft ? '#73b9c8' : '#eb7373';
    const legPath = `M ${hipX} ${hipY} Q ${kneeX} ${kneeY} ${ankleX} ${ankleY}`;
    const shinAngleDeg =
      (Math.atan2(kneeX - ankleX, ankleY - kneeY) * 180) / Math.PI;

    return {
      stride,
      element: (
        <g key={isLeft ? 'left' : 'right'}>
          {/* Curved flexible leg tube (outline + skin) */}
          <path
            d={legPath}
            fill="none"
            stroke="#4a2c18"
            strokeWidth={50 * depthScale}
            strokeLinecap="round"
          />
          <path
            d={legPath}
            fill="none"
            stroke="#e0ac84"
            strokeWidth={36 * depthScale}
            strokeLinecap="round"
          />

          {/* White sock cuff angled with lower leg */}
          <g transform={`translate(${ankleX}, ${ankleY}) rotate(${shinAngleDeg * 0.55}) scale(${depthScale})`}>
            <rect
              x={-24}
              y={-18}
              width={48}
              height={24}
              rx={5}
              fill="#ffffff"
              stroke="#4a2c18"
              strokeWidth={6.5}
            />
          </g>

          {/* Rounded chibi shoe + white sole (stays flat on floor when planted) */}
          <g transform={`translate(${ankleX}, ${ankleY}) rotate(${shoeTilt}) scale(${depthScale})`}>
            <path
              d="M -38 28 C -38 4, 38 4, 38 28 Z"
              fill={shoeColor}
              stroke="#4a2c18"
              strokeWidth={6.5}
              strokeLinejoin="round"
            />
            <rect
              x={-35}
              y={28}
              width={70}
              height={13}
              rx={5}
              fill="#ffffff"
              stroke="#4a2c18"
              strokeWidth={6.5}
            />
          </g>
        </g>
      ),
    };
  };

  const walkingLegs = isWalking
    ? [renderWalkingLeg(true), renderWalkingLeg(false)].sort(
        (a, b) => a.stride - b.stride
      )
    : null;

  return (
    <div
      style={{
        position: 'relative',
        width: 840,
        height: 840,
        transform: `scale(${scale}) rotate(${goyangTilt * 0.4}deg)`,
        transformOrigin: 'bottom center',
      }}
    >
      <div style={rigOffsetStyle}>
        {/* Layer 1: Body & Articulated Walking Legs */}
        {isWalking ? (
          <>
            <svg
              viewBox="0 0 1024 1024"
              style={{...layerStyle, zIndex: 1, overflow: 'visible'}}
            >
              {walkingLegs?.map((leg) => leg.element)}
            </svg>
            <div
              style={{
                ...layerStyle,
                zIndex: 1,
                transform: `translateY(${walkBobY}px) scaleY(${breathScaleY}) rotate(${walkTilt * 0.5}deg)`,
                transformOrigin: '50% 76.7%',
              }}
            >
              <Img
                src={staticFile('boneng-rig/body_base.png')}
                style={{
                  ...layerStyle,
                  clipPath: 'inset(0 0 23.2% 0)',
                }}
              />
            </div>
          </>
        ) : (
          <div
            style={{
              ...layerStyle,
              zIndex: 1,
              transform: `scaleY(${breathScaleY})`,
              transformOrigin: '50% 88.1%',
            }}
          >
            <Img src={staticFile('boneng-rig/body_base.png')} style={layerStyle} />
          </div>
        )}

        {/* Layers 2-5: Head Group (behind Arms so raised hands/objects appear in front of head) */}
        <div
          style={{
            ...layerStyle,
            zIndex: 2,
            transform: `translateY(${walkBobY + speakBounceY * 0.6}px) rotate(${headTilt}deg)`,
            transformOrigin: '50% 50.8%',
          }}
        >
          <Img src={staticFile('boneng-rig/head_base.png')} style={layerStyle} />
          <Img src={staticFile(`boneng-rig/eyes_${computedEye}.png`)} style={layerStyle} />
          <Img src={staticFile(`boneng-rig/brows_${browExpr}.png`)} style={layerStyle} />
          <Img src={staticFile(`boneng-rig/mouth_${currentMouth}.png`)} style={layerStyle} />
        </div>

        {/* Layer 6: Expressive Arms & Hands (in front of Body & Head) */}
        <div
          style={{
            ...layerStyle,
            zIndex: 3,
            transform: `translateY(${walkBobY + speakBounceY * 0.25}px) rotate(${armSway + walkTilt * 0.5}deg)`,
            transformOrigin: '50% 56.6%',
          }}
        >
          <Img src={staticFile(`boneng-rig/arms_${armPose}.png`)} style={layerStyle} />
        </div>
      </div>
    </div>
  );
};
