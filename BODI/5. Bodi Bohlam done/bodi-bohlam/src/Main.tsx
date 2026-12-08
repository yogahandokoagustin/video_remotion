import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {SCENES, Transition, DISSOLVE} from './config';
import {W} from './utils';
import {Subtitles} from './Subtitles';
import {Scene1} from './scenes/Scene1';
import {Scene2} from './scenes/Scene2';
import {Scene3} from './scenes/Scene3';
import {Scene4} from './scenes/Scene4';
import {Scene5} from './scenes/Scene5';
import {Scene6} from './scenes/Scene6';

const comps = [Scene1, Scene2, Scene3, Scene4, Scene5, Scene6];

const Shell: React.FC<{inT: Transition; outT: Transition; children: React.ReactNode}> = ({inT, outT, children}) => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  let tx = 0;
  let blur = 0;
  let op = 1;
  if (inT === 'whip' && f < 6) {
    const p = 1 - f / 6;
    tx = p * W * 0.9;
    blur = p * 24;
  }
  if (outT === 'whip' && f > durationInFrames - 6) {
    const p = (f - (durationInFrames - 6)) / 6;
    tx = -p * W * 0.9;
    blur = p * 24;
  }
  if (inT === 'dissolve') op = Math.min(1, f / DISSOLVE);
  return (
    <AbsoluteFill style={{transform: `translateX(${tx}px)`, filter: blur > 0 ? `blur(${blur}px)` : undefined, opacity: op}}>
      {children}
    </AbsoluteFill>
  );
};

export const Main: React.FC = () => {
  const ov = (i: number) => (SCENES[i] && SCENES[i].transitionIn === 'dissolve' ? DISSOLVE : 0);
  let start = 0;
  return (
    <AbsoluteFill style={{backgroundColor: '#0b0b10'}}>
      {SCENES.map((sc, i) => {
        const C = comps[i];
        const from = start - ov(i);
        const dur = sc.frames + ov(i) + ov(i + 1);
        start += sc.frames;
        const outT: Transition = SCENES[i + 1] ? SCENES[i + 1].transitionIn : 'cut';
        return (
          <Sequence key={sc.id} from={from} durationInFrames={dur}>
            <Shell inT={sc.transitionIn} outT={outT}>
              <C />
            </Shell>
          </Sequence>
        );
      })}
      <Subtitles />
      <Audio src={staticFile('narasi.mp3')} />
    </AbsoluteFill>
  );
};
