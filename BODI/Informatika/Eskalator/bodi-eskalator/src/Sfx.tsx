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
  // C1: SFX IN dengung eskalator + alarm buzz; ekspresi Bodi: terkejut 'Gasp!'
  {clip: 1, dt: 0, file: 'escalator_hum', vol: 0.35}, {clip: 1, dt: 0, file: 'whoosh', vol: 0.5}, {clip: 1, dt: 0.05, file: 'buzz', vol: 0.45},
  {clip: 1, dt: 0.3, file: 'gasp', vol: 0.65}, {clip: 1, w: 'bukan', file: 'pop', vol: 0.4}, {clip: 1, w: 'berbahaya', file: 'buzz', vol: 0.5}, {clip: 1, dt: 5.5, file: 'escalator_hum', vol: 0.25},
  // C2: transisi gesekan sikat 'Swish!'; ekspresi: gelengan kecewa 'Tut-tut'
  {clip: 2, dt: 0, file: 'scrub', vol: 0.6}, {clip: 2, w: 'menempelkan', file: 'scrub', vol: 0.5}, {clip: 2, w: 'sengaja', file: 'tuttut', vol: 0.7},
  {clip: 2, w: 'kinclong', file: 'pop', vol: 0.4}, {clip: 2, dt: 0.1, file: 'escalator_hum', vol: 0.2},
  // C3: transisi whip-pan; ekspresi: dorong kacamata tegang 'Click!'; pengunjung tertawa
  {clip: 3, dt: 0, file: 'whoosh', vol: 0.7}, {clip: 3, w: 'tertawa', file: 'laugh', vol: 0.6}, {clip: 3, w: 'tertawa', dt: 0.9, file: 'click', vol: 0.65},
  {clip: 3, w: 'bodi', file: 'pop', vol: 0.4},
  // C4: transisi hening 0,3 dtk + bass drop; ekspresi: kilau kacamata 'Chime!'
  {clip: 4, dt: 0.3, file: 'drop', vol: 0.7}, {clip: 4, dt: 0.3, file: 'chime', vol: 0.75}, {clip: 4, w: 'bergerak', file: 'mpop', vol: 0.5},
  {clip: 4, w: 'diam', file: 'thud', vol: 0.55}, {clip: 4, dt: 3.0, file: 'escalator_hum', vol: 0.25},
  // C5: transisi bulu sikat 'Shhh'; ekspresi: bohlam 'Ding!' + lompat 'Boop!'
  {clip: 5, dt: 0, file: 'shhh', vol: 0.55}, {clip: 5, w: 'tali', file: 'pop', vol: 0.4}, {clip: 5, w: 'sensor', file: 'ding', vol: 0.7},
  {clip: 5, w: 'sensor', dt: 0.0, file: 'shhh', vol: 0.4}, {clip: 5, w: 'refleks', file: 'boop', vol: 0.8}, {clip: 5, w: 'aman', file: 'check', vol: 0.6},
  // C6: transisi chime keselamatan 'Ding!'; ekspresi: anggukan mantap; lalu hard cut
  {clip: 6, dt: 0, file: 'check', vol: 0.7}, {clip: 6, dt: 0.4, file: 'ding', vol: 0.35}, {clip: 6, dt: 0.8, file: 'ding', vol: 0.35}, {clip: 6, dt: 1.2, file: 'ding', vol: 0.35},
  {clip: 6, w: 'berdirilah', file: 'pop', vol: 0.5},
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
