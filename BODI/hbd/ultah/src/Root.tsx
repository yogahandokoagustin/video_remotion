import React from 'react';
import {Composition} from 'remotion';
import {Ultah} from './Ultah';
import {TOTAL_FRAMES, FPS} from './data/clips';
import {W, H} from './utils';

export const RemotionRoot: React.FC = () => (
  <Composition id="Ultah" component={Ultah} durationInFrames={TOTAL_FRAMES} fps={FPS} width={W} height={H} />
);
