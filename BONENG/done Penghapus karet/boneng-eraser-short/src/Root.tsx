import React from 'react';
import {Composition} from 'remotion';
import {BonengVideo} from './BonengVideo';
import {FPS, OUT_H, OUT_W, TOTAL_FRAMES} from './constants';

export const Root: React.FC = () => (
  <Composition id="BonengPenghapusHilang" component={BonengVideo} durationInFrames={TOTAL_FRAMES} fps={FPS} width={OUT_W} height={OUT_H} />
);
