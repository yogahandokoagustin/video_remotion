import React from 'react';
import {Composition} from 'remotion';
import {Ans08} from './Ans08';
import {TOTAL_FRAMES, FPS} from './data/clips';
import {W, H} from './utils';

export const RemotionRoot: React.FC = () => (
  <Composition id="Ans08" component={Ans08} durationInFrames={TOTAL_FRAMES} fps={FPS} width={W} height={H} />
);
