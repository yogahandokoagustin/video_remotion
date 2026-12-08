import React from 'react';
import {AbsoluteFill, Audio, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Captions} from './Captions';
import {SfxTrack} from './Sfx';
import {Banner} from './ui';
import {clipFrames, clipStartFrame} from './data/clips';
import {C1} from './scenes/C1';
import {C2} from './scenes/C2';
import {C3} from './scenes/C3';
import {C4} from './scenes/C4';
import {C5} from './scenes/C5';
import {C6} from './scenes/C6';

const SCENES: React.FC[] = [C1, C2, C3, C4, C5, C6];
/** kolom storyboard "Teks On-Screen (Subtitle Highlight)" */
const BANNERS: {lines: string[]; arrow?: boolean}[] = [
  {lines: ['240 METER DI BAWAH LAUT:', 'JEBOL!']},
  {lines: ['70 TON AIR LAUT', '/ MENIT!']},
  {lines: ['TEKANAN 24 ATMOSFER!', 'BETON HANCUR']},
  {lines: ['SEPERTI MENAHAN SELANG', 'PEMADAM PAKAI', 'TUTUP PANCI!']},
  {lines: ['INJEKSI GROUTING', 'RIBUAN TON!']},
  {lines: ['KLIK VIDEO TERKAIT', 'DI BAWAH'], arrow: true},
];

const Punch: React.FC<{children: React.ReactNode; first: boolean}> = ({children, first}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = first ? 1 : spring({frame: f, fps, config: {damping: 14, stiffness: 220, mass: 0.6}});
  return <AbsoluteFill style={{transform: `scale(${1.07 - 0.07 * p})`}}>{children}</AbsoluteFill>;
};

export const Sh01: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <Audio src={staticFile('narasi.mp3')} volume={1} />
    <SfxTrack />
    {SCENES.map((Scene, i) => (
      <Sequence key={i} from={clipStartFrame(i)} durationInFrames={clipFrames(i)} name={`SH01-C${i + 1}`}>
        <Punch first={i === 0}>
          <Scene />
        </Punch>
        <Banner {...BANNERS[i]} />
      </Sequence>
    ))}
    <Captions />
  </AbsoluteFill>
);
