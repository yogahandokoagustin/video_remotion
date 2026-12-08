import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import {CUES, SFX_DUR} from './data/sfx';
import {FPS} from './data/clips';

export const SfxTrack: React.FC = () => (
  <>
    {CUES.map((c, i) => {
      const from = Math.max(0, Math.round(c.at * FPS));
      const len = Math.round((c.loopFor ?? SFX_DUR[c.file]) * FPS);
      return (
        <Sequence key={i} from={from} durationInFrames={Math.max(1, len)} name={`SFX ${c.file}`} layout="none">
          <Audio src={staticFile(`sfx/${c.file}.wav`)} volume={c.vol ?? 0.7} loop={c.loopFor !== undefined} />
        </Sequence>
      );
    })}
  </>
);
