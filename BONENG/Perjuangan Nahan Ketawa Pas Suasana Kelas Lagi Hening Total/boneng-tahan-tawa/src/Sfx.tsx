import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import {CLIPS, cueSec} from './data';
import {FPS} from './utils';

/**
 * Timeline efek suara. clip = nomor klip BN10-C# (1-based).
 * dt = detik setelah awal klip, atau (jika w diisi) detik setelah kata w diucapkan.
 * Mengikuti kolom "SFX Transisi & Ekspresi Boneng": pop_cute + boing_fun + whoosh_trans + sparkle_chime,
 * ditambah efek ekspresi (tahan napas, cekikikan tertahan, dengus, tali sepatu, tawa meledak, kedip 'Ting!').
 */
type Ev = {clip: number; dt?: number; w?: string; nth?: number; file: string; vol?: number};

export const EVENTS: Ev[] = [
  // C1 hook: pop_cute + classroom silence drop + tense breath hold
  {clip: 1, dt: 0.02, file: 'silence_drop', vol: 0.6}, {clip: 1, dt: 0.12, file: 'pop_cute', vol: 0.6}, {clip: 1, w: 'hening', file: 'thud', vol: 0.5},
  {clip: 1, w: 'berbahaya', file: 'stab', vol: 0.4}, {clip: 1, w: 'nahan', file: 'breath_hold', vol: 0.55}, {clip: 1, w: 'ketawa', file: 'suppressed_giggle', vol: 0.35},
  // C2 suara receh: chalk squeak + whoosh_trans + eyebrow pop
  {clip: 2, dt: 0, file: 'chalk_squeak', vol: 0.55}, {clip: 2, dt: 0.05, file: 'whoosh', vol: 0.55}, {clip: 2, w: 'suara', file: 'pop_cute', vol: 0.55},
  {clip: 2, w: 'receh', file: 'muffled_snort', vol: 0.55}, {clip: 2, w: 'lucu-lucu', file: 'pop_cute', vol: 0.4},
  // C3 komedi di otak: harp glissando + boing_fun + suppressed giggle + shaking rattle
  {clip: 3, dt: 0, file: 'harp_glissando', vol: 0.55}, {clip: 3, dt: 0.1, file: 'boing_fun', vol: 0.6}, {clip: 3, w: 'memutar', file: 'shaking_rattle', vol: 0.5},
  {clip: 3, w: 'komedi', file: 'suppressed_giggle', vol: 0.6}, {clip: 3, w: 'tinggi', file: 'boing_fun', vol: 0.55},
  // C4 ngiket sepatu: whoosh_trans + muffled snort + sneaker lace rustle + comic sweat drop
  {clip: 4, dt: 0, file: 'whoosh', vol: 0.6}, {clip: 4, w: 'gigit', file: 'muffled_snort', vol: 0.55}, {clip: 4, w: 'pura-pura', file: 'lace_rustle', vol: 0.5},
  {clip: 4, w: 'ngiket', file: 'lace_rustle', vol: 0.5}, {clip: 4, w: 'sepatu', file: 'sweat_drop', vol: 0.6}, {clip: 4, w: 'ketahuan', file: 'sweat_drop', vol: 0.5},
  // C5 gagal total: record scratch + comic boom + laugh burst + boing_fun
  {clip: 5, dt: 0, file: 'record_scratch', vol: 0.6}, {clip: 5, dt: 0.2, file: 'comic_boom', vol: 0.7}, {clip: 5, w: 'gagal', file: 'pop_cute', vol: 0.5},
  {clip: 5, w: 'tatap-tatapan', file: 'gasp', vol: 0.55}, {clip: 5, w: 'sebangku', file: 'laugh_burst', vol: 0.7}, {clip: 5, w: 'sebangku', dt: 0.05, file: 'boing_fun', vol: 0.6},
  // C6 close & loop: sparkle_chime + wink 'Ting!' + loop whoosh
  {clip: 6, dt: 0, file: 'sparkle_chime', vol: 0.65}, {clip: 6, dt: 0.4, file: 'wink_ting', vol: 0.7}, {clip: 6, w: 'Pernah', file: 'pop_cute', vol: 0.5}, {clip: 6, w: 'gini', dt: -0.2, file: 'loop_whoosh', vol: 0.55},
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
