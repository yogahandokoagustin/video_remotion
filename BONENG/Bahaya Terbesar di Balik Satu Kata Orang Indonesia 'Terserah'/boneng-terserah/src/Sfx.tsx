import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import {CLIPS, cueSec} from './data';
import {FPS} from './utils';

/**
 * Timeline efek suara. clip = nomor klip BN14-C# (1-based).
 * dt = detik setelah awal klip, atau (jika w diisi) detik setelah kata w diucapkan.
 * Mengikuti kolom "SFX Transisi & Ekspresi Boneng": pop_cute + boing_fun + whoosh_trans + sparkle_chime,
 * ditambah danger_sting, gear_whirr, triple_pop/buzzer, clock_tick_fast, record_scratch, lightbulb_ding, wink_ting.
 */
type Ev = {clip: number; dt?: number; w?: string; nth?: number; file: string; vol?: number};

export const EVENTS: Ev[] = [
  // C1 hook: danger sting + pop_cute + dramatic gasp
  {clip: 1, dt: 0, file: 'danger_sting', vol: 0.65}, {clip: 1, dt: 0.15, file: 'pop_cute', vol: 0.6}, {clip: 1, w: 'berbahaya', dt: -0.1, file: 'dramatic_gasp', vol: 0.55},
  {clip: 1, w: 'delapan', file: 'pop_cute', vol: 0.5}, {clip: 1, w: 'terserah', file: 'dramatic_boing', vol: 0.6}, {clip: 1, w: 'terserah', dt: 0.05, file: 'stab', vol: 0.4},
  // C2 ujian tebak pikiran: whoosh_trans + gear whirr + thinking 'Hmm?'
  {clip: 2, dt: 0, file: 'whoosh', vol: 0.55}, {clip: 2, dt: 0.25, file: 'pop_cute', vol: 0.5}, {clip: 2, w: 'tersembunyi', file: 'gear_whirr', vol: 0.55},
  {clip: 2, w: 'tebak', file: 'thinking_hmm', vol: 0.6}, {clip: 2, w: 'tinggi', file: 'boing_fun', vol: 0.5},
  // C3 tiga pilihan ditolak: triple menu pop + triple buzzer + boing_fun
  {clip: 3, dt: 0, file: 'triple_pop', vol: 0.6}, {clip: 3, w: 'bakso', file: 'pop_cute', vol: 0.55}, {clip: 3, w: 'gerah', file: 'buzzer', vol: 0.55},
  {clip: 3, w: 'mie', file: 'pop_cute', vol: 0.55}, {clip: 3, w: 'kemarin', file: 'buzzer', vol: 0.55}, {clip: 3, w: 'nasi', file: 'pop_cute', vol: 0.55},
  {clip: 3, w: 'kekenyangan', file: 'buzzer', vol: 0.6}, {clip: 3, w: 'kekenyangan', dt: 0.3, file: 'boing_fun', vol: 0.55},
  // C4 pusing: clock fast tick + dizzy boing + tired sigh
  {clip: 4, dt: 0, file: 'clock_tick_fast', vol: 0.5}, {clip: 4, dt: 0.1, file: 'whoosh', vol: 0.45}, {clip: 4, w: 'mikir', file: 'boing_fun', vol: 0.6},
  {clip: 4, w: 'balik', file: 'pop_cute', vol: 0.45}, {clip: 4, w: 'deh', file: 'tired_sigh', vol: 0.6},
  // C5 payoff: record scratch + lightbulb ding + cheerful chuckle
  {clip: 5, dt: 0, file: 'record_scratch', vol: 0.6}, {clip: 5, w: 'Fix', file: 'pop_cute', vol: 0.5}, {clip: 5, w: 'tebak', file: 'lightbulb_ding', vol: 0.75},
  {clip: 5, w: 'sendiri', file: 'cheerful_chuckle', vol: 0.6},
  // C6 close & loop: sparkle chime + wink 'Ting!' + loop whoosh
  {clip: 6, dt: 0, file: 'sparkle_chime', vol: 0.65}, {clip: 6, dt: 0.35, file: 'wink_ting', vol: 0.7}, {clip: 6, w: 'Kamu', file: 'pop_cute', vol: 0.5}, {clip: 6, w: 'gini', dt: -0.25, file: 'loop_whoosh', vol: 0.55},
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
