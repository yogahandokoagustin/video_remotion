import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Captions} from './Captions';
import {SfxTrack} from './SfxTrack';
import {TOTAL_FRAMES, clipFrames, clipStartFrame} from './data/clips';
import {C1} from './scenes/C1';
import {C2} from './scenes/C2';
import {C3} from './scenes/C3';
import {C4} from './scenes/C4';
import {C5} from './scenes/C5';
import {C6} from './scenes/C6';

const SCENES: React.FC[] = [C1, C2, C3, C4, C5, C6];

const Punch: React.FC<{children: React.ReactNode; first: boolean}> = ({children, first}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = first ? 1 : spring({frame: f, fps, config: {damping: 14, stiffness: 200, mass: 0.7}});
  return <AbsoluteFill style={{transform: `scale(${1.06 - 0.06 * p})`}}>{children}</AbsoluteFill>;
};

export const Ultah: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <Audio src={staticFile('narasi.mp3')} volume={1} />
    {/* BGM piano akustik hangat: masuk pelan, hilang pelan di akhir */}
    <Audio
      src={staticFile('sfx/bgm_piano.wav')}
      volume={(f) => 0.17 * interpolate(f, [0, 90, TOTAL_FRAMES - 60, TOTAL_FRAMES], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}
    />
    <SfxTrack />
    {SCENES.map((Scene, i) => (
      <Sequence key={i} from={clipStartFrame(i)} durationInFrames={clipFrames(i)} name={`BEAT ${i + 1}`}>
        <Punch first={i === 0}>
          <Scene />
        </Punch>
      </Sequence>
    ))}
    <Captions />
  </AbsoluteFill>
);
