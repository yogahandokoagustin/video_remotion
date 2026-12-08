import React from "react";
import { Img, staticFile, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { Caption } from "@remotion/captions";
import { ClipBeat } from "../data/narrationTimeline";
import { BodiVoxelCharacter } from "./BodiVoxelCharacter";

interface DynamicSceneStageProps {
  beat: ClipBeat;
  localFrame: number;
  localProgress: number;
  currentTimeMs: number;
  activeCaption?: Caption;
}

export const DynamicSceneStage: React.FC<DynamicSceneStageProps> = ({
  beat,
  localFrame,
  localProgress,
  currentTimeMs,
  activeCaption,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enterSpring = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 150 } });

  if (beat.id === "C1") {
    const camScale = interpolate(localProgress, [0, 0.35, 1], [1.0, 1.12, 1.16], { extrapolateRight: "clamp" });
    const smoothT = Math.min(1, localProgress * 1.45);
    const smoothX = interpolate(smoothT, [0, 1], [110, 560]);
    const smoothY = 820 - Math.sin(smoothT * Math.PI) * 320;
    const dimpleT = Math.min(1, localProgress * 1.15);
    const dimpleX = interpolate(dimpleT, [0, 1], [110, 955]);
    const dimpleY = 820 - Math.sin(dimpleT * Math.PI) * 510;

    return (
      <div style={{ position: "absolute", inset: 0, transform: `scale(${camScale})`, transformOrigin: "65% 55%" }}>
        <div style={{ position: "absolute", bottom: 320, left: -80, right: -80, height: 290, background: "linear-gradient(180deg, #22c55e 0%, #15803d 65%, #064e3b 100%)", borderTop: "10px solid #4ade80", transform: "skewY(-4deg)" }} />
        <svg width="1080" height="1100" style={{ position: "absolute", top: 180, left: 0, pointerEvents: "none" }}>
          <path d="M 140 690 Q 340 240 580 680" fill="none" stroke="#facc15" strokeWidth="10" strokeDasharray="18 14" opacity="0.85" />
          <path d="M 140 690 Q 540 -40 970 670" fill="none" stroke="#38bdf8" strokeWidth="12" strokeDasharray="22 12" opacity="0.92" />
        </svg>
        <div style={{ position: "absolute", left: 575, top: 760, width: 14, height: 110, background: "#ef4444", borderRadius: 4 }} />
        <div style={{ position: "absolute", left: 955, top: 710, width: 14, height: 145, background: "#38bdf8", borderRadius: 4 }} />
        <div style={{ position: "absolute", bottom: 265, left: -75, zIndex: 25 }}>
          <BodiVoxelCharacter armPose={beat.armPose} eyeExpression={beat.eyeExpression} browExpression={beat.browExpression} currentTimeMs={currentTimeMs} activeCaption={activeCaption} scale={0.86} />
        </div>
        <Img src={staticFile("diorama/ball_smooth_3d.png")} style={{ position: "absolute", left: smoothX, top: smoothY, width: 118, height: 118, zIndex: 30 }} />
        <Img src={staticFile("diorama/ball_dimpled_3d.png")} style={{ position: "absolute", left: dimpleX, top: dimpleY, width: 132, height: 132, zIndex: 32 }} />
      </div>
    );
  }

  if (beat.id === "C2") {
    const panX = interpolate(localProgress, [0, 1], [65, -75]);
    const leanIn = interpolate(localProgress, [0, 0.35, 1], [0.92, 1.04, 1.06]);
    return (
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${panX}px) scale(${leanIn})`, transformOrigin: "50% 55%" }}>
        <div style={{ position: "absolute", top: 80, left: "50%", width: 900, height: 620, transform: "translateX(-50%)", background: "radial-gradient(ellipse at top, rgba(251,191,36,0.38) 0%, transparent 72%)" }} />
        <div style={{ position: "absolute", bottom: 430, left: "50%", transform: "translateX(-46%)", zIndex: 18 }}>
          <BodiVoxelCharacter armPose={beat.armPose} eyeExpression={beat.eyeExpression} browExpression={beat.browExpression} propLayer={beat.propLayer} currentTimeMs={currentTimeMs} activeCaption={activeCaption} scale={0.92} />
        </div>
        <Img src={staticFile("diorama/workshop_bench_3d.png")} style={{ position: "absolute", bottom: 245, left: -100, width: 1280, height: 640, objectFit: "contain", zIndex: 28 }} />
      </div>
    );
  }

  if (beat.id === "C3") {
    const whipX = interpolate(enterSpring, [0, 1], [380, 0]);
    const laughBounceL = Math.abs(Math.sin(frame * 0.42)) * -18;
    const laughBounceR = Math.abs(Math.sin(frame * 0.42 + 1.2)) * -18;
    return (
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${whipX}px)` }}>
        <Img src={staticFile("diorama/workshop_bench_3d.png")} style={{ position: "absolute", bottom: 510, left: -100, width: 1280, height: 520, opacity: 0.72, zIndex: 10 }} />
        <Img src={staticFile("diorama/craftsman_left.png")} style={{ position: "absolute", bottom: 560, left: -25, width: 470, height: 470, transform: `translateY(${laughBounceL}px)`, zIndex: 16 }} />
        <Img src={staticFile("diorama/craftsman_right.png")} style={{ position: "absolute", bottom: 560, right: -25, width: 470, height: 470, transform: `translateY(${laughBounceR}px)`, zIndex: 16 }} />
        <div style={{ position: "absolute", bottom: 270, left: "50%", transform: "translateX(-50%)", zIndex: 28 }}>
          <BodiVoxelCharacter armPose={beat.armPose} eyeExpression={beat.eyeExpression} browExpression={beat.browExpression} propLayer={beat.propLayer} currentTimeMs={currentTimeMs} activeCaption={activeCaption} scale={0.98} />
        </div>
      </div>
    );
  }

  if (beat.id === "C4") {
    const macroZoom = interpolate(localProgress, [0, 0.3, 1], [1.02, 1.14, 1.18]);
    const wakePulse = 0.88 + Math.sin(frame * 0.3) * 0.14;
    const arrowSlide = (frame * 8) % 120;
    return (
      <div style={{ position: "absolute", inset: 0, transform: `scale(${macroZoom})`, transformOrigin: "50% 45%" }}>
        {[310, 390, 620, 700].map((yPos, idx) => (
          <div key={idx} style={{ position: "absolute", left: 40 + ((frame * 14 + idx * 90) % 240), top: yPos, width: 340, height: 12, borderRadius: 6, background: "linear-gradient(90deg, transparent, #38bdf8, #e0f2fe)", transform: `rotate(${idx < 2 ? -16 : 16}deg)`, zIndex: 14 }} />
        ))}
        <div style={{ position: "absolute", left: 380, top: 330, width: 580, height: 350, borderRadius: "40% 50% 50% 40%", background: "radial-gradient(circle, rgba(239,68,68,0.88) 0%, rgba(153,27,27,0.18) 76%)", borderLeft: "10px dashed #fca5a5", transform: `scaleX(${wakePulse})`, transformOrigin: "left center", zIndex: 16 }} />
        {[405, 495, 585].map((ay, i) => (
          <div key={i} style={{ position: "absolute", left: 520 - arrowSlide * 0.45, top: ay, width: 240, height: 16, background: "#ef4444", boxShadow: "0 0 18px rgba(239,68,68,0.85)", borderRadius: 8, zIndex: 18 }} />
        ))}
        <Img src={staticFile("diorama/ball_smooth_3d.png")} style={{ position: "absolute", left: 115, top: 340, width: 330, height: 330, zIndex: 20 }} />
        <div style={{ position: "absolute", bottom: 195, left: "50%", transform: "translateX(-50%)", zIndex: 28 }}>
          <BodiVoxelCharacter armPose={beat.armPose} eyeExpression={beat.eyeExpression} browExpression={beat.browExpression} glassesGlint currentTimeMs={currentTimeMs} activeCaption={activeCaption} scale={1.06} />
        </div>
      </div>
    );
  }

  if (beat.id === "C5") {
    const boatFloat = Math.sin(frame * 0.14) * 10;
    const shrinkFactor = interpolate(localProgress, [0.35, 0.78], [1.0, 0.48], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    return (
      <div style={{ position: "absolute", inset: 0 }}>
        <div style={{ position: "absolute", top: 215, left: 58, right: 58, height: 315, background: "rgba(15, 23, 42, 0.72)", border: "5px solid #38bdf8", borderRadius: 28, overflow: "hidden", zIndex: 15 }}>
          <div style={{ position: "absolute", left: 380, top: 72, width: 520, height: 165, background: "linear-gradient(90deg, rgba(239,68,68,0.85), rgba(239,68,68,0.08))", borderLeft: "10px solid #fca5a5", borderRadius: 16 }} />
          <Img src={staticFile("diorama/voxel_boat_3d.png")} style={{ position: "absolute", left: 70, top: 44 + boatFloat, width: 310, height: 220, objectFit: "contain" }} />
        </div>
        <div style={{ position: "absolute", top: 560, left: 58, right: 58, height: 290, background: "rgba(8, 47, 73, 0.82)", border: "5px solid #22d3ee", borderRadius: 28, overflow: "hidden", zIndex: 15 }}>
          <div style={{ position: "absolute", left: 345, top: 105, width: 500 * shrinkFactor, height: 76, background: "linear-gradient(90deg, rgba(34,211,238,0.92), rgba(34,211,238,0.12))", borderLeft: "10px solid #a5f3fc", borderRadius: 14 }} />
          <Img src={staticFile("diorama/ball_dimpled_3d.png")} style={{ position: "absolute", left: 115, top: 42, width: 208, height: 208 }} />
        </div>
        <div style={{ position: "absolute", bottom: 245, left: -45, zIndex: 28 }}>
          <BodiVoxelCharacter armPose={beat.armPose} eyeExpression={beat.eyeExpression} browExpression={beat.browExpression} currentTimeMs={currentTimeMs} activeCaption={activeCaption} scale={0.82} />
        </div>
      </div>
    );
  }

  const trackPanX = interpolate(localProgress, [0, 0.85], [40, -140], { extrapolateRight: "clamp" });
  const smoothDropY = interpolate(localProgress, [0, 0.35], [520, 775], { extrapolateRight: "clamp" });
  const dimpleBlastX = interpolate(localProgress, [0, 0.88], [160, 1020], { extrapolateRight: "clamp" });
  const dimpleBlastY = 660 - Math.sin(Math.min(1, localProgress * 1.1) * Math.PI) * 340;
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${trackPanX}px)` }}>
        <div style={{ position: "absolute", bottom: 310, left: -120, right: -360, height: 310, background: "linear-gradient(180deg, #22c55e 0%, #15803d 70%, #052e16 100%)", borderTop: "10px solid #86efac" }} />
        <div style={{ position: "absolute", left: 550, top: 720, padding: "8px 20px", background: "#dc2626", border: "3px solid #ffffff", borderRadius: 12, color: "#ffffff", fontFamily: "'Montserrat', sans-serif", fontWeight: 900, fontSize: 28, whiteSpace: "nowrap" }}>100 YD</div>
        <div style={{ position: "absolute", left: 980, top: 690, padding: "8px 20px", background: "#0284c7", border: "3px solid #ffffff", borderRadius: 12, color: "#ffffff", fontFamily: "'Montserrat', sans-serif", fontWeight: 900, fontSize: 28, whiteSpace: "nowrap" }}>200 YD</div>
        <Img src={staticFile("diorama/ball_smooth_3d.png")} style={{ position: "absolute", left: 555, top: smoothDropY, width: 112, height: 112, zIndex: 20 }} />
        <Img src={staticFile("diorama/ball_dimpled_3d.png")} style={{ position: "absolute", left: dimpleBlastX, top: dimpleBlastY, width: 138, height: 138, zIndex: 24 }} />
      </div>
      <div style={{ position: "absolute", bottom: 255, left: -55, zIndex: 30 }}>
        <BodiVoxelCharacter armPose={beat.armPose} eyeExpression={beat.eyeExpression} browExpression={beat.browExpression} bodiJump={beat.bodiJump} currentTimeMs={currentTimeMs} activeCaption={activeCaption} scale={0.86} />
      </div>
    </div>
  );
};
