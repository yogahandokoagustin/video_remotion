import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Captions} from './Captions';
import {CLIPS} from './data';
import {Sfx} from './Sfx';
import {prog} from './utils';
import {Scene1, Scene2, Scene3} from './ScenesA';
import {Scene4, Scene5, Scene6} from './ScenesB';

type Kind = 'none' | 'flash' | 'whip' | 'dip' | 'dive' | 'glide';

/** Transisi masuk tiap klip sesuai kolom "Sudut Kamera & Transisi". */
const Wrap: React.FC<{kind: Kind; children: React.ReactNode}> = ({kind, children}) => {
  const f = useCurrentFrame();
  let style: React.CSSProperties = {};
  let overlay: string | null = null;
  let overlayOpacity = 0;
  if (kind === 'whip') {
    const k = 1 - prog(f, 0, 9);
    style = {transform: `translateX(${k * 620}px)`, filter: `blur(${k * 18}px)`};
  } else if (kind === 'flash') {
    overlay = '#ffffff';
    overlayOpacity = 1 - prog(f, 0, 9);
  } else if (kind === 'dip') {
    overlay = '#000000';
    overlayOpacity = 1 - prog(f, 6, 14);
  } else if (kind === 'dive') {
    style = {transform: `scale(${1 + 0.16 * (1 - prog(f, 0, 14))})`};
    overlay = '#3aa0d9';
    overlayOpacity = 0.7 * (1 - prog(f, 0, 12));
  } else if (kind === 'glide') {
    style = {opacity: prog(f, 0, 12)};
  }
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <AbsoluteFill style={style}>{children}</AbsoluteFill>
      {overlay && <AbsoluteFill style={{backgroundColor: overlay, opacity: overlayOpacity}} />}
    </AbsoluteFill>
  );
};

const SCENES: {C: React.FC<{g0: number}>; kind: Kind}[] = [
  {C: Scene1, kind: 'none'},
  {C: Scene2, kind: 'flash'},
  {C: Scene3, kind: 'whip'},
  {C: Scene4, kind: 'dip'},
  {C: Scene5, kind: 'dive'},
  {C: Scene6, kind: 'glide'},
];

export const Video: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <Audio src={staticFile('narasi.mp3')} />
      <Sfx />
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
      {/* Hard cut klimaks: 5 frame terakhir hitam */}
      {frame >= durationInFrames - 5 && <AbsoluteFill style={{backgroundColor: '#000'}} />}
    </AbsoluteFill>
  );
};
