import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Captions} from './Captions';
import {CLIPS} from './data';
import {Sfx} from './Sfx';
import {prog} from './utils';
import {C1, C2, C3, C4, C5, C6} from './Scenes';

type Kind = 'none' | 'flash' | 'whip' | 'dip' | 'zoom' | 'glide';

/** Transisi masuk tiap klip sesuai kolom "Sudut Kamera & Transisi". */
const Wrap: React.FC<{kind: Kind; children: React.ReactNode}> = ({kind, children}) => {
  const f = useCurrentFrame();
  let style: React.CSSProperties = {};
  let overlay: string | null = null;
  let op = 0;
  if (kind === 'whip') {
    const k = 1 - prog(f, 0, 9);
    style = {transform: `translateX(${k * 620}px)`, filter: `blur(${k * 18}px)`};
  } else if (kind === 'flash') {
    overlay = '#ffffff';
    op = 1 - prog(f, 0, 9);
  } else if (kind === 'dip') {
    overlay = '#000000';
    op = 1 - prog(f, 9, 17); // hening 0,3 dtk lalu bass drop
  } else if (kind === 'zoom') {
    style = {transform: `scale(${1 + 0.16 * (1 - prog(f, 0, 12))})`};
  } else if (kind === 'glide') {
    style = {opacity: prog(f, 0, 12)};
  }
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <AbsoluteFill style={style}>{children}</AbsoluteFill>
      {overlay && <AbsoluteFill style={{backgroundColor: overlay, opacity: op}} />}
    </AbsoluteFill>
  );
};

const SCENES: {C: React.FC<{g0: number}>; kind: Kind}[] = [
  {C: C1, kind: 'none'}, {C: C2, kind: 'whip'}, {C: C3, kind: 'flash'},
  {C: C4, kind: 'dip'}, {C: C5, kind: 'flash'}, {C: C6, kind: 'zoom'},
];

export const Video: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <Audio src={staticFile('narasi_563ce9.mp3')} />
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
      <Captions />
      <Sfx />
      {/* Hard cut klimaks: 5 frame terakhir hitam */}
      {frame >= durationInFrames - 5 && <AbsoluteFill style={{backgroundColor: '#000'}} />}
    </AbsoluteFill>
  );
};
