import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, spring} from 'remotion';
import {Captions} from './Captions';
import {AUDIO_FRAMES, CLIPS} from './data';
import {Sfx} from './Sfx';
import {FONT} from './common';
import {prog} from './utils';
import {C1, C2, C3, C4} from './ScenesA';
import {C5, C6, C7, C8} from './ScenesB';
import {C9, C10, C11, C12} from './ScenesC';

type Kind = 'none' | 'flash' | 'whip' | 'dip' | 'zoom' | 'glide';

/** Transisi masuk setiap klip; selalu dipasangkan dengan SFX transisi di Sfx.tsx. */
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

/** Teks on-screen (kolom "Teks On-Screen") di bagian atas layar setiap klip. */
const Headline: React.FC<{text: string; dur: number}> = ({text, dur}) => {
  const f = useCurrentFrame();
  const enter = spring({frame: Math.max(0, f - 14), fps: 30, config: {damping: 11, stiffness: 200, mass: 0.6}});
  const out = 1 - prog(f, dur - 14, dur - 2);
  const size = text.length > 46 ? 42 : text.length > 36 ? 48 : 56;
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'flex-start', paddingTop: 34, opacity: f < 14 ? 0 : out}}>
      <div
        style={{
          fontFamily: FONT, fontWeight: 900, fontSize: size, color: '#ffd23f', textAlign: 'center',
          transform: `scale(${0.85 + 0.15 * enter})`, WebkitTextStroke: '12px #000', paintOrder: 'stroke fill',
          textShadow: '0 5px 0 #000', letterSpacing: 1,
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};

const SCENES: {C: React.FC<{g0: number}>; kind: Kind}[] = [
  {C: C1, kind: 'none'}, {C: C2, kind: 'whip'}, {C: C3, kind: 'flash'}, {C: C4, kind: 'whip'},
  {C: C5, kind: 'dip'}, {C: C6, kind: 'zoom'}, {C: C7, kind: 'flash'}, {C: C8, kind: 'whip'},
  {C: C9, kind: 'zoom'}, {C: C10, kind: 'whip'}, {C: C11, kind: 'glide'}, {C: C12, kind: 'glide'},
];

export const Video: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <Sequence from={0} durationInFrames={AUDIO_FRAMES}>
        <Audio src={staticFile('narasi_long.mp3')} />
      </Sequence>
      {CLIPS.map((c, i) => {
        const {C, kind} = SCENES[i];
        return (
          <Sequence key={c.code} from={c.from} durationInFrames={c.dur} name={c.code}>
            <Wrap kind={kind}>
              <C g0={c.from} />
            </Wrap>
            <Headline text={c.headline} dur={c.dur} />
          </Sequence>
        );
      })}
      {frame < AUDIO_FRAMES && <Captions />}
      <Sfx />
    </AbsoluteFill>
  );
};
