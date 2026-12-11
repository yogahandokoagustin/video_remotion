import React from 'react';
import {Composition} from 'remotion';
import {BonengCiki} from './BonengCiki';
import {AUDIO_DURATION_SEC} from './data';
import {FPS, WIDTH, HEIGHT} from './utils';

export const TOTAL_FRAMES = Math.ceil(AUDIO_DURATION_SEC * FPS);

export const RemotionRoot: React.FC = () => (
  <Composition id="BonengCiki" component={BonengCiki} durationInFrames={TOTAL_FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} />
);
