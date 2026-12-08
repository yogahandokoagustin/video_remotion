import React from 'react';
import {Composition} from 'remotion';
import {BonengVideo} from './BonengVideo';
import {FPS, HEIGHT, TOTAL_FRAMES, WIDTH} from './data';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="BonengPuraPuraTidur"
    component={BonengVideo}
    durationInFrames={TOTAL_FRAMES}
    fps={FPS}
    width={WIDTH}
    height={HEIGHT}
  />
);
