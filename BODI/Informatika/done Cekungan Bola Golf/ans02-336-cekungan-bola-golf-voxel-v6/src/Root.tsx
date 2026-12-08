import React from "react";
import { Composition, staticFile } from "remotion";
import { getAudioDurationInSeconds } from "@remotion/media-utils";
import { GolfDimplesDynamicSceneVideo } from "./Composition";
import { FPS, VIDEO_WIDTH, VIDEO_HEIGHT, DEFAULT_DURATION_SEC } from "./data/narrationTimeline";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Ans02GolfChibiVoxelV6"
      component={GolfDimplesDynamicSceneVideo}
      durationInFrames={Math.ceil(DEFAULT_DURATION_SEC * FPS)}
      fps={FPS}
      width={VIDEO_WIDTH}
      height={VIDEO_HEIGHT}
      calculateMetadata={async () => {
        try {
          const durationSec = await getAudioDurationInSeconds(staticFile("narasi.mp3"));
          return {
            durationInFrames: Math.ceil(durationSec * FPS),
          };
        } catch {
          return {
            durationInFrames: Math.ceil(DEFAULT_DURATION_SEC * FPS),
          };
        }
      }}
    />
  );
};
