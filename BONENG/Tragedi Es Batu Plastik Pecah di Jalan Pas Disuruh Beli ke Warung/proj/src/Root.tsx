import React from 'react';
import {Composition} from 'remotion';
import {BonengVideo} from './Main';
import {FPS, H, TOTAL_FRAMES, W} from './utils';

export const RemotionRoot: React.FC = () => (
  <Composition id="Boneng27EsBatu" component={BonengVideo} durationInFrames={TOTAL_FRAMES} fps={FPS} width={W} height={H} />
);
