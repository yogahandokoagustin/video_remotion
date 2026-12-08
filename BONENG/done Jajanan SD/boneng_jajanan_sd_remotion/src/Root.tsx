import React from 'react';
import {Composition} from 'remotion';
import {BonengJajananSDComposition} from './BonengJajananSD';

// Exact duration of narasi.mp3: 51.840s -> 1556 frames @ 30fps
export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="BonengJajananSD"
      component={BonengJajananSDComposition}
      durationInFrames={1556}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
