import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Captions} from './Captions';
import {AUDIO_FRAMES, CLIPS, TOTAL_FRAMES} from './data';
import {Sfx} from './Sfx';
import {prog} from './utils';
import {C1, C2, C3, C4, C5} from './ScenesA';
import {C6, C7, C8, C9, C10} from './ScenesB';
import {C11, C12, C13, C14, C15, C16} from './ScenesC';

type Kind = 'none' | 'flash' | 'whip' | 'dip' | 'zoom' | 'glide';

/** Transisi masuk setiap klip (selalu disertai SFX pada Sfx.tsx). */
const Wrap: React.FC<{kind: Kind; children: React.ReactNode}> = ({kind, children}) => {
  const f = useCurrentFrame();
  let style: React.CSSProperties = {};
  let overlay: string | null = null;
  let op = 0;
  if (kind === 'whip') {
    const k = 1 - prog(f, 0, 9);
    style = {transform: `translateX(${k * 900}px)`, filter: `blur(${k * 22}px)`};
  } else if (kind === 'flash') {
    overlay = '#ffffff';
    op = 1 - prog(f, 0, 9);
  } else if (kind === 'dip') {
    overlay = '#000000';
    op = 1 - prog(f, 5, 13);
  } else if (kind === 'zoom') {
    style = {transform: `scale(${1 + 0.18 * (1 - prog(f, 0, 12))})`};
    overlay = '#ffffff';
    op = 0.5 * (1 - prog(f, 0, 10));
  } else if (kind === 'glide') {
    style = {opacity: prog(f, 0, 14)};
  }
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <AbsoluteFill style={style}>{children}</AbsoluteFill>
      {overlay && <AbsoluteFill style={{backgroundColor: overlay, opacity: op}} />}
    </AbsoluteFill>
  );
};

const SCENES: {C: React.FC<{g0: number}>; kind: Kind}[] = [
  {C: C1, kind: 'none'}, {C: C2, kind: 'whip'}, {C: C3, kind: 'flash'}, {C: C4, kind: 'dip'},
  {C: C5, kind: 'whip'}, {C: C6, kind: 'zoom'}, {C: C7, kind: 'whip'}, {C: C8, kind: 'flash'},
  {C: C9, kind: 'whip'}, {C: C10, kind: 'glide'}, {C: C11, kind: 'flash'}, {C: C12, kind: 'whip'},
  {C: C13, kind: 'whip'}, {C: C14, kind: 'zoom'}, {C: C15, kind: 'dip'}, {C: C16, kind: 'glide'},
];

/** Backsound storytelling dengan volume rendah agar vokal Bodi tetap dominan dan jernih. */
const Backsound: React.FC = () => {
  const frame = useCurrentFrame();
  const volume = interpolate(
    frame,
    [0, 15, AUDIO_FRAMES, AUDIO_FRAMES + 20, TOTAL_FRAMES - 45, TOTAL_FRAMES],
    [0, 0.13, 0.13, 0.16, 0.08, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );
  return <Audio src={staticFile('bgm.wav')} volume={volume} />;
};

export const Video: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <Backsound />
      <Sequence from={0} durationInFrames={AUDIO_FRAMES}>
        <Audio src={staticFile('narasi_1.mp3')} />
      </Sequence>
      {CLIPS.map((c, i) => {
        const {C, kind} = SCENES[i];
        return (
          <Sequence key={c.code} from={c.from} durationInFrames={c.dur} name={c.code}>
            <Wrap kind={kind}>
              <C g0={c.from} />
            </Wrap>
          </Sequence>
        );
      })}
      {frame < AUDIO_FRAMES && <Captions />}
      <Sfx />
    </AbsoluteFill>
  );
};
