import React from 'react';
import { Composition } from 'remotion';
import { MainVideo } from './MainVideo';

export const FPS = 30;
export const TOTAL_DURATION_FRAMES = 3600; // 120 detik (2 menit tepat), seamless loop

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="BodiKasmaranBollywood"
      component={MainVideo}
      durationInFrames={TOTAL_DURATION_FRAMES}
      fps={FPS}
      width={1920}
      height={1080}
    />
  );
};
