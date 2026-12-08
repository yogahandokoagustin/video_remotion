import React, { useEffect, useState, useCallback } from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  delayRender,
  continueRender,
} from "remotion";
import { Caption } from "@remotion/captions";
import { CLIP_BEATS, AUDIO_OFFSET, StudioTheme } from "./data/narrationTimeline";
import { DynamicSceneStage } from "./components/DynamicSceneStage";
import { TikTokCaptions } from "./components/TikTokCaptions";
import { BubbleCallout } from "./components/BubbleCallout";

const STUDIO_THEMES: Record<
  StudioTheme,
  { bgTop: string; bgBottom: string; gridColor: string; pillBg: string }
> = {
  forest: { bgTop: "#0b4628", bgBottom: "#041c10", gridColor: "rgba(74, 222, 128, 0.14)", pillBg: "#22c55e" },
  amber:  { bgTop: "#4a220c", bgBottom: "#170a04", gridColor: "rgba(251, 191, 36, 0.14)", pillBg: "#f59e0b" },
  tunnel: { bgTop: "#0f172a", bgBottom: "#020617", gridColor: "rgba(56, 189, 248, 0.14)", pillBg: "#ef4444" },
  sky:    { bgTop: "#0c4a6e", bgBottom: "#031627", gridColor: "rgba(125, 211, 252, 0.15)", pillBg: "#0ea5e9" },
};

export const GolfDimplesDynamicSceneVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const [captions, setCaptions] = useState<Caption[] | null>(null);
  const [handle] = useState(() => delayRender("Loading public/captions.json"));

  const fetchCaptions = useCallback(async () => {
    try {
      const res = await fetch(staticFile("captions.json"));
      const data: Caption[] = await res.json();
      setCaptions(data);
    } finally {
      continueRender(handle);
    }
  }, [handle]);

  useEffect(() => {
    fetchCaptions();
  }, [fetchCaptions]);

  if (!captions) return null;

  const currentTimeSec = Math.max(0, frame / fps - AUDIO_OFFSET);
  const currentTimeMs = currentTimeSec * 1000;
  const globalRatio = Math.min(0.9999, frame / Math.max(1, durationInFrames));

  const currentBeat =
    CLIP_BEATS.find((b) => globalRatio >= b.startRatio && globalRatio < b.endRatio) ||
    CLIP_BEATS[CLIP_BEATS.length - 1];

  const beatStartFrame = Math.round(currentBeat.startRatio * durationInFrames);
  const beatEndFrame = Math.round(currentBeat.endRatio * durationInFrames);
  const beatDurationFrames = Math.max(1, beatEndFrame - beatStartFrame);
  const localFrame = Math.max(0, frame - beatStartFrame);
  const localProgress = Math.min(1, localFrame / beatDurationFrames);

  const badgeSpring = spring({ frame: localFrame, fps, config: { damping: 12, stiffness: 185 } });
  const activeCaption = captions.find((c) => currentTimeMs >= c.startMs && currentTimeMs <= c.endMs);
  const theme = STUDIO_THEMES[currentBeat.theme];

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 35%, ${theme.bgTop} 0%, ${theme.bgBottom} 100%)`,
        overflow: "hidden",
      }}
    >
      <Audio src={staticFile("narasi.mp3")} volume={1.0} />
      <Audio src={staticFile("sfx/bgm_voxel_loop.wav")} volume={0.14} loop />

      {CLIP_BEATS.map((beat) => {
        const bStart = Math.round(beat.startRatio * durationInFrames);
        const bDur = Math.max(1, Math.round((beat.endRatio - beat.startRatio) * durationInFrames));
        const exprFrame = bStart + Math.round(beat.sfxExpression.ratioOffset * bDur);
        return (
          <React.Fragment key={beat.id}>
            <Sequence from={bStart} durationInFrames={45}>
              <Audio src={staticFile(beat.sfxTransition.file)} volume={0.45} />
            </Sequence>
            <Sequence from={exprFrame} durationInFrames={45}>
              <Audio src={staticFile(beat.sfxExpression.file)} volume={0.42} />
            </Sequence>
          </React.Fragment>
        );
      })}

      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `linear-gradient(${theme.gridColor} 2px, transparent 2px), linear-gradient(90deg, ${theme.gridColor} 2px, transparent 2px)`,
          backgroundSize: "88px 88px",
        }}
      />

      {currentBeat.pillBadge && (
        <div
          style={{
            position: "absolute",
            top: 82,
            left: "50%",
            transform: `translateX(-50%) rotate(-2deg) scale(${interpolate(badgeSpring, [0, 1], [0.72, 1])})`,
            backgroundColor: theme.pillBg,
            boxShadow: "0 10px 24px rgba(0,0,0,0.42)",
            borderRadius: 999,
            padding: "14px 44px",
            zIndex: 40,
          }}
        >
          <span
            style={{
              display: "block",
              fontFamily: "'Montserrat', 'Inter', sans-serif",
              fontWeight: 900,
              fontSize: 34,
              color: "#ffffff",
              letterSpacing: 0.5,
              textAlign: "center",
              whiteSpace: "nowrap",
            }}
          >
            {currentBeat.pillBadge}
          </span>
        </div>
      )}

      <DynamicSceneStage
        beat={currentBeat}
        localFrame={localFrame}
        localProgress={localProgress}
        currentTimeMs={currentTimeMs}
        activeCaption={activeCaption}
      />

      {currentBeat.bubbles.map((b, i) => (
        <BubbleCallout
          key={`${currentBeat.id}-bubble-${i}`}
          item={b}
          appearFrame={beatStartFrame + Math.round(b.appearAtRatio * beatDurationFrames)}
        />
      ))}

      {/* Subtitle Presisi Resmi @remotion/captions (createTikTokStyleCaptions) */}
      <TikTokCaptions captions={captions} />
    </AbsoluteFill>
  );
};
