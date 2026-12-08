import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import {CLIPS, cueSec} from './data';
import {FPS} from './utils';

/**
 * Timeline efek suara. clip = nomor klip (1-based).
 * dt = detik setelah awal klip, atau (jika w diisi) detik setelah kata w diucapkan.
 * Mengikuti kolom "Prompt Video Motion" (SFX IN / SFX TRANSISI / SFX EKSPRESI BODI) pada panduan.
 */
type Ev = {clip: number; dt?: number; w?: string; nth?: number; file: string; vol?: number};

export const EVENTS: Ev[] = [
  // C1: SFX IN ketikan mesin ketik cepat; ekspresi: alis bingung 'Pop!'
  {clip: 1, dt: 0, file: 'typewriter', vol: 0.55}, {clip: 1, dt: 0, file: 'whoosh', vol: 0.5}, {clip: 1, dt: 0.9, file: 'pop', vol: 0.65},
  {clip: 1, w: '1868', file: 'pop', vol: 0.4}, {clip: 1, w: 'qwerty', dt: -0.1, file: 'typewriter', vol: 0.5}, {clip: 1, w: 'qwerty', dt: 0.15, file: 'mpop', vol: 0.5},
  // C2: transisi kertas ditarik 'Zip'; ekspresi: anggukan setuju 'Tick'
  {clip: 2, dt: 0, file: 'paper_zip', vol: 0.65}, {clip: 2, w: 'sholes', file: 'ding', vol: 0.4}, {clip: 2, w: 'abjad', file: 'tick', vol: 0.5},
  {clip: 2, dt: 1.3, file: 'tick', vol: 0.3},
  // C3: transisi logam macet 'Clang!'; ekspresi: napas lega 'Phew'; juru ketik tertawa
  {clip: 3, dt: 0, file: 'clang_jam', vol: 0.7}, {clip: 3, dt: 0.2, file: 'typewriter', vol: 0.45}, {clip: 3, w: 'bertabrakan', dt: -0.05, file: 'clang_jam', vol: 0.75},
  {clip: 3, w: 'bodi', file: 'exhale', vol: 0.6}, {clip: 3, w: 'menertawakannya', dt: -0.3, file: 'laugh', vol: 0.6},
  // C4: transisi hening 0,3 dtk + bass drop; ekspresi: kilau kacamata 'Chime!'
  {clip: 4, dt: 0.3, file: 'drop', vol: 0.7}, {clip: 4, dt: 0.3, file: 'chime', vol: 0.75}, {clip: 4, w: 'mengayunkan', file: 'typewriter', vol: 0.5},
  {clip: 4, w: 'titik', file: 'clang_jam', vol: 0.7},
  // C5: transisi pintu tertabrak 'Thud!'; ekspresi: bohlam 'Ding!'
  {clip: 5, dt: 0, file: 'thud', vol: 0.75}, {clip: 5, w: 'pintu', file: 'thud', vol: 0.6}, {clip: 5, w: 'macet', file: 'boing', vol: 0.55},
  {clip: 5, w: 'memisahkan', file: 'ding', vol: 0.7}, {clip: 5, w: 'bertabrakan', dt: -2.0, file: 'typewriter', vol: 0.5},
  // C6: transisi bel mekanis 'Ding!' ke ketukan kaca; ekspresi: senyum puas; hard cut
  {clip: 6, dt: 0, file: 'type_bell', vol: 0.7}, {clip: 6, w: 'layar', file: 'glass_tap', vol: 0.65}, {clip: 6, w: 'sentuh', file: 'glass_tap', vol: 0.55},
  {clip: 6, w: 'ponselmu', file: 'glass_tap', vol: 0.55}, {clip: 6, dt: 2.4, file: 'glass_tap', vol: 0.5}, {clip: 6, dt: 2.7, file: 'glass_tap', vol: 0.5},
  {clip: 6, dt: 3.1, file: 'glass_tap', vol: 0.5}, {clip: 6, dt: 3.4, file: 'glass_tap', vol: 0.5}, {clip: 6, w: '1873', file: 'pop', vol: 0.45},
];

export const Sfx: React.FC = () => (
  <>
    {EVENTS.map((e, i) => {
      const base = e.w ? cueSec(e.w, e.clip, e.nth ?? 0) : CLIPS[e.clip - 1].from / FPS;
      const t = base + (e.dt ?? 0);
      return (
        <Sequence key={i} from={Math.max(0, Math.round(t * FPS))} layout="none">
          <Audio src={staticFile(`sfx/${e.file}.wav`)} volume={e.vol ?? 0.5} />
        </Sequence>
      );
    })}
  </>
);
