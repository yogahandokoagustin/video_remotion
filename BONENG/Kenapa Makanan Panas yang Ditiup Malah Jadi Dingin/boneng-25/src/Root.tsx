import React from 'react';
import {Composition} from 'remotion';
import '@fontsource/nunito/700.css';
import '@fontsource/nunito/900.css';
import {Video} from './Video';
import {FPS, H, TOTAL_FRAMES, W} from './utils';
export const Root: React.FC = () => <Composition id="Boneng25" component={Video} durationInFrames={TOTAL_FRAMES} fps={FPS} width={W} height={H} />;
