import React from "react";
import { Img, staticFile, useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { Caption } from "@remotion/captions";
import { ArmPose, EyeExpression, BrowExpression, EMPHASIS_WORD_COLORS } from "../data/narrationTimeline";
import { wordToIndonesianVisemes, getDeterministicEyeLayer, IndonesianViseme } from "../utils/indonesianVisemes";

interface BodiVoxelCharacterProps {
  armPose: ArmPose;
  eyeExpression: EyeExpression;
  browExpression: BrowExpression;
  currentTimeMs: number;
  activeCaption?: Caption;
  glassesGlint?: boolean;
  bodiJump?: boolean;
  propLayer?: "prop_magnifier" | "prop_dimpled_ball";
  scale?: number;
  flipX?: boolean;
}

export const BodiVoxelCharacter: React.FC<BodiVoxelCharacterProps> = ({
  armPose,
  eyeExpression,
  browExpression,
  currentTimeMs,
  activeCaption,
  glassesGlint = false,
  bodiJump = false,
  propLayer,
  scale = 1,
  flipX = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  let activeMouth: IndonesianViseme = "mouth_smile";
  let isEmphasis = false;
  if (activeCaption && currentTimeMs >= activeCaption.startMs && currentTimeMs <= activeCaption.endMs) {
    const clean = activeCaption.text.trim();
    const visemes = wordToIndonesianVisemes(clean);
    const dur = Math.max(80, activeCaption.endMs - activeCaption.startMs);
    const progress = Math.min(0.999, (currentTimeMs - activeCaption.startMs) / dur);
    activeMouth = visemes[Math.floor(progress * visemes.length)];
    isEmphasis = Boolean(EMPHASIS_WORD_COLORS[clean.toLowerCase().replace(/[^a-z0-9]/g, "")]);
  }

  const resolvedEye = getDeterministicEyeLayer(frame, eyeExpression);
  const breatheScaleY = 1 + Math.sin(frame * 0.14) * 0.015;
  const breatheTranslateY = Math.sin(frame * 0.14) * -3;
  const headTiltDeg = Math.sin(frame * 0.08) * 1.9;
  const emphasisBounce = isEmphasis ? Math.abs(Math.sin(frame * 0.55)) * -10 : 0;

  const jumpSpring = bodiJump
    ? spring({ frame: frame % 45, fps, config: { damping: 10, stiffness: 180 } })
    : 0;
  const jumpOffsetY = bodiJump ? interpolate(jumpSpring, [0, 0.5, 1], [0, -48, 0]) : 0;

  const bodyAsset = bodiJump && jumpOffsetY < -12 ? "body_jump.png" : "body_base.png";
  const resolvedArms = bodiJump && jumpOffsetY < -12 ? "arms_jump.png" : `${armPose}.png`;

  const glintOpacity = glassesGlint
    ? interpolate(frame % 42, [0, 10, 22, 42], [0.2, 0.98, 0.25, 0.2])
    : 0;

  const layerStyle: React.CSSProperties = {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "contain",
    pointerEvents: "none",
  };

  return (
    <div
      style={{
        position: "relative",
        width: 720,
        height: 720,
        transform: `scaleX(${flipX ? -1 : 1}) scale(${scale}) translateY(${breatheTranslateY + emphasisBounce + jumpOffsetY}px) scaleY(${breatheScaleY})`,
        transformOrigin: "bottom center",
      }}
    >
      {/* Bayangan kontak lantai */}
      <div
        style={{
          position: "absolute",
          bottom: 28,
          left: "50%",
          width: 320,
          height: 36,
          transform: `translateX(-50%) scale(${1 + jumpOffsetY / 180})`,
          borderRadius: "50%",
          background: "rgba(0, 0, 0, 0.42)",
          filter: "blur(9px)",
        }}
      />

      {/* Lapisan 1: Tubuh & Kaki (paling belakang) */}
      <Img src={staticFile(`bodi-rig/${bodyAsset}`)} style={{ ...layerStyle, zIndex: 1 }} />

      {/* Grup Kepala (di atas badan, di belakang tangan/prop yang diangkat) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 2,
          transform: `rotate(${headTiltDeg}deg)`,
          transformOrigin: "50% 42%",
        }}
      >
        <Img src={staticFile("bodi-rig/head_base.png")} style={layerStyle} />
        <Img src={staticFile(`bodi-rig/${resolvedEye}.png`)} style={layerStyle} />
        <Img src={staticFile("bodi-rig/glasses.png")} style={layerStyle} />
        {glassesGlint && (
          <div
            style={{
              position: "absolute",
              top: "29%",
              left: "30%",
              width: "40%",
              height: "16%",
              background:
                "linear-gradient(115deg, transparent 15%, rgba(255,255,255,0.96) 48%, rgba(239,68,68,0.45) 65%, transparent 85%)",
              opacity: glintOpacity,
              mixBlendMode: "screen",
              borderRadius: 14,
            }}
          />
        )}
        <Img src={staticFile(`bodi-rig/${browExpression}.png`)} style={layerStyle} />
        <Img src={staticFile(`bodi-rig/${activeMouth}.png`)} style={layerStyle} />
      </div>

      {/* Lapisan Lengan & Prop (DI DEPAN wajah agar tangan menunjuk & bola terlihat utuh!) */}
      <Img src={staticFile(`bodi-rig/${resolvedArms}`)} style={{ ...layerStyle, zIndex: 3 }} />
      {propLayer && (
        <Img src={staticFile(`bodi-rig/${propLayer}.png`)} style={{ ...layerStyle, zIndex: 4 }} />
      )}
    </div>
  );
};
