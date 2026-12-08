import React from 'react';
import {Composition} from 'remotion';
import {BonengVideo} from './BonengVideo';
import {FPS, TOTAL_FRAMES} from './lib/timing';

export const Root: React.FC = () => (
  <Composition id="BonengSendok" component={BonengVideo} durationInFrames={TOTAL_FRAMES} fps={FPS} width={1080} height={1920} />
);
