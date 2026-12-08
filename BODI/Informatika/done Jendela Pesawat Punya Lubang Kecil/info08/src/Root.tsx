import React from 'react';
import {Composition} from 'remotion';
import {Video} from './Video';
import {FPS, H, W} from './utils';
import {TOTAL_FRAMES} from './timing';

export const RemotionRoot: React.FC = () => (
  <Composition id="Ans03JendelaPesawat" component={Video} durationInFrames={TOTAL_FRAMES} fps={FPS} width={W} height={H} />
);
