import React from 'react';
import {Composition} from 'remotion';
import {BonengShort} from './Composition';
import {FPS, H, TOTAL_FRAMES, W} from './theme';

export const RemotionRoot: React.FC = () => (
  <Composition id="Boneng13" component={BonengShort} durationInFrames={TOTAL_FRAMES} fps={FPS} width={W} height={H} />
);
