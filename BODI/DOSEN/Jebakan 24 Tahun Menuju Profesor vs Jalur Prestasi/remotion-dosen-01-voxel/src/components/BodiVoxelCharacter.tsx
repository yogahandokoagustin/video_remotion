import React from 'react';
import { Img, staticFile, useCurrentFrame, useVideoConfig, spring } from 'remotion';
import type { ArmPose, BrowExpr, EyeExpr } from '../data/storyboard';
import { CAPTIONS } from '../data/captions';
import { getActiveViseme, getBlinkState } from '../utils/visemes';

interface BodiProps {
  armPose: ArmPose;
  eyeExpr: EyeExpr;
  browExpr: BrowExpr;
  isJumping?: boolean;
  emphasisPulse?: number;
  scale?: number;
}

export const BodiVoxelCharacter: React.FC<BodiProps> = ({
  armPose,
  eyeExpr,
  browExpr,
  isJumping = false,
  emphasisPulse = 0,
  scale = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentTimeMs = (frame / fps) * 1000;

  // Lip-sync bahasa Indonesia 1:1
  const viseme = getActiveViseme(CAPTIONS, currentTimeMs);

  // Kedipan mata alami deterministik (override eyes saat blink)
  const blink = getBlinkState(frame);
  const effectiveEye =
    blink === 'closed'
      ? 'closed'
      : blink === 'half'
      ? 'half'
      : eyeExpr;

  // Gerakan hidup: bernapas halus (1-2%) & kemiringan kepala +-2 derajat
  const breatheScaleY = 1 + Math.sin(frame * 0.11) * 0.015;
  const breatheY = Math.sin(frame * 0.11) * 4;
  const headTilt = Math.sin(frame * 0.08) * 2.0;

  // Pantulan elastis saat melompat / penekanan kata
  const jumpBounce = isJumping
    ? -Math.abs(Math.sin(frame * 0.22)) * 28
    : -emphasisPulse * 10;

  const entrySpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 160 },
  });

  const layerStyle: React.CSSProperties = {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    objectFit: 'contain',
    pointerEvents: 'none',
  };

  return (
    <div
      style={{
        position: 'relative',
        width: 560,
        height: 560,
        transform: `scale(${scale * (0.92 + 0.08 * entrySpring)}) translateY(${breatheY + jumpBounce}px)`,
        transformOrigin: 'center bottom',
        filter: 'drop-shadow(0 24px 28px rgba(0, 0, 0, 0.42))',
      }}
    >
      {/* Grup Tubuh & Lengan (Lapisan 1 & 2) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scaleY(${breatheScaleY})`,
          transformOrigin: 'center bottom',
        }}
      >
        {/* Lapisan 1: Tubuh & Kaki */}
        <Img
          src={staticFile(`bodi-rig/body_${isJumping ? 'jump' : 'base'}.png`)}
          style={layerStyle}
        />
        {/* Lapisan 2: Lengan & Tangan Kontekstual */}
        <Img
          src={staticFile(`bodi-rig/arms_${armPose}.png`)}
          style={layerStyle}
        />
      </div>

      {/* Grup Kepala (Lapisan 3-7) dengan kemiringan +-2 derajat */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `rotate(${headTilt}deg)`,
          transformOrigin: '50% 48%',
        }}
      >
        {/* Lapisan 3: Kepala Polos */}
        <Img src={staticFile('bodi-rig/head_base.png')} style={layerStyle} />
        {/* Lapisan 4: Mata */}
        <Img src={staticFile(`bodi-rig/eyes_${effectiveEye}.png`)} style={layerStyle} />
        {/* Lapisan 5: Kacamata (WAJIB di atas mata) */}
        <Img src={staticFile('bodi-rig/glasses.png')} style={layerStyle} />
        {/* Lapisan 6: Alis */}
        <Img src={staticFile(`bodi-rig/brows_${browExpr}.png`)} style={layerStyle} />
        {/* Lapisan 7: Mulut Viseme Fonetik Indonesia */}
        <Img src={staticFile(`bodi-rig/mouth_${viseme}.png`)} style={layerStyle} />
      </div>
    </div>
  );
};
