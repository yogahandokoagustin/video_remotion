import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { BubbleCalloutItem } from "../data/narrationTimeline";

const VARIANT_STYLES: Record<
  BubbleCalloutItem["variant"],
  { bg: string; color: string; shadow: string }
> = {
  green: { bg: "#22c55e", color: "#ffffff", shadow: "0 10px 24px rgba(0,0,0,0.42)" },
  yellow: { bg: "#facc15", color: "#0f172a", shadow: "0 10px 24px rgba(0,0,0,0.42)" },
  white: { bg: "#ffffff", color: "#0f172a", shadow: "0 10px 24px rgba(0,0,0,0.38)" },
};

export const BubbleCallout: React.FC<{
  item: BubbleCalloutItem;
  appearFrame: number;
}> = ({ item, appearFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < appearFrame) return null;

  const pop = spring({
    frame: frame - appearFrame,
    fps,
    config: { damping: 11, stiffness: 210, mass: 0.75 },
  });

  const scale = interpolate(pop, [0, 1], [0.25, 1]);
  const translateY = interpolate(pop, [0, 1], [34, 0]);
  const style = VARIANT_STYLES[item.variant];

  return (
    <div
      style={{
        position: "absolute",
        left: item.x,
        top: item.y,
        transform: `translateY(${translateY}px) rotate(${item.tiltDeg}deg) scale(${scale})`,
        transformOrigin: "center center",
        backgroundColor: style.bg,
        borderRadius: 999,
        padding: "16px 34px",
        boxShadow: style.shadow,
        zIndex: 42,
        pointerEvents: "none",
      }}
    >
      <span
        style={{
          display: "block",
          fontFamily: "'Montserrat', 'Inter', system-ui, sans-serif",
          fontWeight: 900,
          fontSize: 32,
          letterSpacing: -0.4,
          color: style.color,
          textAlign: "center",
          whiteSpace: "nowrap",
        }}
      >
        {item.text}
      </span>
    </div>
  );
};
