import React from 'react';
import {Composition} from 'remotion';
import {Ans04} from './Ans04';
import {TOTAL_FRAMES, FPS} from './data/clips';
import {W, H} from './utils';

export const RemotionRoot: React.FC = () => (
  <Composition id="Ans04" component={Ans04} durationInFrames={TOTAL_FRAMES} fps={FPS} width={W} height={H} />
);
