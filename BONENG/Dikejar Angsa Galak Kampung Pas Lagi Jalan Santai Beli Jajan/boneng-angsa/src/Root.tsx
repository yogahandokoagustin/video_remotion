import React from 'react';
import {Composition} from 'remotion';
import {BonengDikejarAngsa} from './Video';
import {TOTAL_FRAMES} from './data';
import {FPS, H, W} from './utils';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="BonengDikejarAngsa"
    component={BonengDikejarAngsa}
    durationInFrames={TOTAL_FRAMES} // diturunkan dari durasi asli narasi.mp3 (36,504 dtk), bukan angka tebakan
    fps={FPS}
    width={W}
    height={H}
  />
);
