import React from 'react';
import {Composition} from 'remotion';
import {Video} from './Video';
import {AUDIO_SECONDS} from './data';
import {FPS, H, W} from './utils';

export const TOTAL_FRAMES = Math.ceil(AUDIO_SECONDS * FPS);

export const RemotionRoot: React.FC = () => (
  <Composition
    id="ShinkansenKingfisher"
    component={Video}
    durationInFrames={TOTAL_FRAMES}
    fps={FPS}
    width={W}
    height={H}
  />
);
