import React from 'react';
import {Composition} from 'remotion';
import {Video} from './Video';
import {TOTAL_FRAMES} from './data';
import {FPS, H, W} from './utils';

export const RemotionRoot: React.FC = () => (
  <Composition id="ChicagoMengangkatKota" component={Video} durationInFrames={TOTAL_FRAMES} fps={FPS} width={W} height={H} />
);
