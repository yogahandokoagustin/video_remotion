import React from 'react';
import {Composition} from 'remotion';
import {Boneng04} from './Boneng04';
import {TOTAL_FRAMES, FPS} from './data/clips';
import {W, H} from './utils';

export const RemotionRoot: React.FC = () => (
  <Composition id="Boneng04" component={Boneng04} durationInFrames={TOTAL_FRAMES} fps={FPS} width={W} height={H} />
);
