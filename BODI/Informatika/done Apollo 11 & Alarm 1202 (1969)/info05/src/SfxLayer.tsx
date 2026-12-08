import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';

/**
 * Lapisan SFX wajib untuk setiap proyek Remotion (lihat references/sfx-rules.md).
 * Satu cue = satu bunyi yang terikat ke satu transisi ATAU satu perubahan ekspresi/pose Bodi.
 * `at` = detik GLOBAL pada timeline video; `file` = nama berkas di public/sfx/ tanpa .wav.
 */
export type Sfx = {at: number; file: string; vol: number; dur: number; why?: string};
export const sfx = (at: number, file: string, vol: number, dur: number, why = ''): Sfx => ({at, file, vol, dur, why});

export const SfxLayer: React.FC<{cues: Sfx[]; fps?: number}> = ({cues, fps = 30}) => (
  <>
    {cues.map((c, i) => (
      <Sequence key={i} from={Math.round(c.at * fps)} durationInFrames={Math.ceil(c.dur * fps) + 2}>
        <Audio src={staticFile(`sfx/${c.file}.wav`)} volume={c.vol} />
      </Sequence>
    ))}
  </>
);
