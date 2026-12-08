import React from 'react';
import {Composition} from 'remotion';
import {Sh01} from './Sh01';
import {TOTAL_FRAMES, FPS} from './data/clips';
import {W, H} from './utils';

export const RemotionRoot: React.FC = () => (
  <Composition id="Sh01" component={Sh01} durationInFrames={TOTAL_FRAMES} fps={FPS} width={W} height={H} />
);
