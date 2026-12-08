import React from 'react';
import {Img, staticFile, useCurrentFrame, useVideoConfig, interpolate} from 'remotion';

export type ArmPose = 'idle' | 'wave' | 'peace' | 'point' | 'cheerful' | 'thinking';
export type EyeExpr = 'open' | 'half' | 'closed' | 'happy_arc' | 'surprised' | 'wink';
export type BrowExpr = 'neutral' | 'raised' | 'cheerful';
export type VisemeType = 'smile' | 'a' | 'i' | 'u' | 'e' | 'o' | 'mbp';

export interface BonengRigProps {
  armPose: ArmPose;
  eyeExpr: EyeExpr;
  browExpr: BrowExpr;
  activeWord: string;
  wordProgress: number; // 0 to 1 within current word
  isSpeaking: boolean;
  isWalking?: boolean;
  scale?: number;
}

// Convert Indonesian word to phonetic viseme sequence (1:1 syllable mapping)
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
  scale = 1,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // 1. Deterministic Natural Blinking (every ~3.5 seconds = 105 frames)
  const blinkCycle = frame % 105;
  let computedEye: EyeExpr = eyeExpr;
  if (eyeExpr === 'open') {
    if (blinkCycle === 98 || blinkCycle === 103) computedEye = 'half';
    else if (blinkCycle >= 99 && blinkCycle <= 102) computedEye = 'closed';
  }

  // 2. Phonetic Lip-Sync (Indonesian Vowel & Bilabial Visemes)
  let currentMouth: VisemeType = 'smile';
  if (isSpeaking && activeWord) {
    const visemes = wordToIndonesianVisemes(activeWord);
    const idx = Math.min(
      visemes.length - 1,
      Math.floor(Math.max(0, Math.min(0.999, wordProgress)) * visemes.length)
    );
    currentMouth = visemes[idx];
  }

  // 3. Walking Leg Cycle & Subtle Idle Breathing
  const walkStep = Math.floor(frame / 6) % 4;
  let bodyAsset = 'boneng-rig/body_base.png';
  let walkBounceY = 0;
  let walkTilt = 0;
  if (isWalking) {
    if (walkStep === 1) {
      bodyAsset = 'boneng-rig/body_walk_left.png';
      walkBounceY = -12;
      walkTilt = -2.2;
    } else if (walkStep === 3) {
      bodyAsset = 'boneng-rig/body_walk_right.png';
      walkBounceY = -12;
      walkTilt = 2.2;
    }
  }

  // Subtle idle breathing & energetic speaking bounce
  const breathScaleY = 1 + Math.sin((frame / fps) * Math.PI * 2) * 0.012;
  const speakBounceY = isSpeaking ? Math.abs(Math.sin(frame * 0.45)) * -6 : 0;
  const headTilt = Math.sin((frame / fps) * Math.PI * 1.5) * 2.2 + walkTilt;
  const armSway = Math.sin((frame / fps) * Math.PI * 3) * (armPose === 'wave' ? 4 : 1.5);

  const layerStyle: React.CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    objectFit: 'contain',
  };

  return (
    <div
      style={{
        position: 'relative',
        width: 920,
        height: 920,
        transform: `scale(${scale}) translateY(${walkBounceY + speakBounceY}px)`,
        transformOrigin: 'bottom center',
      }}
    >
      {/* Layer 1: Body & Walking Legs */}
      <div
        style={{
          ...layerStyle,
          transform: `scaleY(${breathScaleY}) rotate(${walkTilt * 0.5}deg)`,
          transformOrigin: 'bottom center',
        }}
      >
        <Img src={staticFile(bodyAsset)} style={layerStyle} />
      </div>

      {/* Layer 2: Expressive Arms & Hands */}
      <div
        style={{
          ...layerStyle,
          transform: `rotate(${armSway}deg)`,
          transformOrigin: '512px 580px',
        }}
      >
        <Img src={staticFile(`boneng-rig/arms_${armPose}.png`)} style={layerStyle} />
      </div>

      {/* Layers 3-6: Head Group (Head Base + Eyes + Brows + Phonetic Mouth) */}
      <div
        style={{
          ...layerStyle,
          transform: `rotate(${headTilt}deg) translateY(${speakBounceY * 0.5}px)`,
          transformOrigin: '512px 520px',
        }}
      >
        {/* Layer 3: Head Base */}
        <Img src={staticFile('boneng-rig/head_base.png')} style={layerStyle} />
        {/* Layer 4: Eyes */}
        <Img src={staticFile(`boneng-rig/eyes_${computedEye}.png`)} style={layerStyle} />
        {/* Layer 5: Eyebrows */}
        <Img src={staticFile(`boneng-rig/brows_${browExpr}.png`)} style={layerStyle} />
        {/* Layer 6: Indonesian Phonetic Mouth */}
        <Img src={staticFile(`boneng-rig/mouth_${currentMouth}.png`)} style={layerStyle} />
      </div>
    </div>
  );
};
