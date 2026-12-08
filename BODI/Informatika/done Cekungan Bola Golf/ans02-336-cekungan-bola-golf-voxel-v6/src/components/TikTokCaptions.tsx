import React, { useMemo } from "react";
import { Sequence, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { createTikTokStyleCaptions, Caption } from "@remotion/captions";
import { EMPHASIS_WORD_COLORS } from "../data/narrationTimeline";

interface TikTokCaptionsProps {
  captions: Caption[];
}

const COMBINE_MS = 1150;

/**
 * Komponen Subtitle Resmi berbasis @remotion/captions (createTikTokStyleCaptions)
 * - Sinkron 1:1 dalam milidetik dengan narasi.mp3
 * - Mempertahankan spasi asli dengan whiteSpace: "pre"
 * - Font Montserrat Black 900 + Pop-Scale + Perubahan Warna Penegasan
 */
export const TikTokCaptions: React.FC<TikTokCaptionsProps> = ({ captions }) => {
  const { fps } = useVideoConfig();

  const { pages } = useMemo(() => {
    return createTikTokStyleCaptions({
      captions,
      combineTokensWithinMilliseconds: COMBINE_MS,
    });
  }, [captions]);

  return (
    <>
      {pages.map((page, index) => {
        const nextPage = pages[index + 1] ?? null;
        const startFrame = Math.round((page.startMs / 1000) * fps);
        const endFrame = nextPage
          ? Math.round((nextPage.startMs / 1000) * fps)
          : Math.round(((page.startMs + page.durationMs) / 1000) * fps);
        const durationInFrames = Math.max(1, endFrame - startFrame);

        return (
          <Sequence key={index} from={startFrame} durationInFrames={durationInFrames}>
            <CaptionPage page={page} pageStartMs={page.startMs} />
          </Sequence>
        );
      })}
    </>
  );
};

const CaptionPage: React.FC<{
  page: ReturnType<typeof createTikTokStyleCaptions>["pages"][number];
  pageStartMs: number;
}> = ({ page, pageStartMs }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentTimeMs = pageStartMs + (frame / fps) * 1000;

  return (
    <div
      style={{
        position: "absolute",
        bottom: 118,
        left: 48,
        right: 48,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 45,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          textAlign: "center",
          whiteSpace: "pre-wrap",
          lineHeight: 1.12,
        }}
      >
        {page.tokens.map((token, idx) => {
          const isSpoken = token.fromMs <= currentTimeMs && token.toMs > currentTimeMs;
          const isPast = currentTimeMs >= token.toMs;
          const cleanWord = token.text.trim().toLowerCase().replace(/[^a-z0-9]/g, "");
          const emphasisColor = EMPHASIS_WORD_COLORS[cleanWord];

          const tokenStartLocalFrame = Math.max(0, Math.round(((token.fromMs - pageStartMs) / 1000) * fps));
          const pop = isSpoken
            ? spring({
                frame: Math.max(0, frame - tokenStartLocalFrame),
                fps,
                config: { damping: 10, stiffness: 260, mass: 0.6 },
              })
            : 1;
          const scale = isSpoken ? interpolate(pop, [0, 1], [0.9, 1.1]) : 1;

          const color = isSpoken
            ? emphasisColor || "#4ade80"
            : emphasisColor && isPast
            ? emphasisColor
            : isPast
            ? "#ffffff"
            : "#e2e8f0";

          return (
            <span
              key={`${token.fromMs}-${idx}`}
              style={{
                display: "inline-block",
                whiteSpace: "pre",
                fontFamily: "'Montserrat', 'Inter', system-ui, sans-serif",
                fontWeight: 900,
                fontSize: isSpoken ? 64 : 56,
                letterSpacing: -1.1,
                textTransform: "uppercase",
                color,
                WebkitTextStroke: "3px #04120c",
                textShadow: "0 8px 0 #04120c, 0 14px 26px rgba(0,0,0,0.88)",
                transform: `scale(${scale})`,
              }}
            >
              {token.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};
