import React from 'react';
import {AbsoluteFill, Audio, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Captions} from './Captions';
import {clipFrames, clipStartFrame, CLIP_STARTS_SEC} from './data/clips';
import {C1} from './scenes/C1';
import {C2} from './scenes/C2';
import {C3} from './scenes/C3';
import {C4} from './scenes/C4';
import {C5} from './scenes/C5';
import {C6} from './scenes/C6';

const SCENES: React.FC[] = [C1, C2, C3, C4, C5, C6];

/** pukulan masuk singkat tiap klip (gaya A8: potongan keras + sedikit punch-in) */
const Punch: React.FC<{children: React.ReactNode; first: boolean}> = ({children, first}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = first ? 1 : spring({frame: f, fps, config: {damping: 14, stiffness: 220, mass: 0.6}});
  return <AbsoluteFill style={{transform: `scale(${1.06 - 0.06 * p})`}}>{children}</AbsoluteFill>;
};

export const Ans04: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    {/* narasi dipasang dari awal; semua timing caption/aksi diukur dari file ini */}
    <Audio src={staticFile('narasi.mp3')} />
    {SCENES.map((Scene, i) => (
      <Sequence key={i} from={clipStartFrame(i)} durationInFrames={clipFrames(i)} name={`ANS04-C${i + 1}`}>
        <Punch first={i === 0}>
          <Scene />
        </Punch>
      </Sequence>
    ))}
    <Captions />
  </AbsoluteFill>
);
export const CLIP_COUNT = CLIP_STARTS_SEC.length;
