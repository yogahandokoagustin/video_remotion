import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import {CLIPS, cueSec} from './data';
import {FPS} from './utils';

/**
 * Timeline efek suara. clip = nomor segmen (1-based).
 * dt = detik setelah awal segmen, atau (jika w diisi) detik setelah kata w diucapkan.
 * Mengikuti panduan "SFX Transisi": pop_cute + dramatic_boing + whoosh_trans + sparkle_chime,
 * ditambah efek ekspresi Boneng (terkejut, panik, detektif, lega).
 */
type Ev = {clip: number; dt?: number; w?: string; nth?: number; file: string; vol?: number};

export const EVENTS: Ev[] = [
  // 1 HOOK: pose arms_thinking, mata terkejut saat "nggak berani pulang"
  {clip: 1, dt: 0.05, file: 'pop_cute', vol: 0.6}, {clip: 1, w: 'dompet', file: 'pop_cute', vol: 0.5}, {clip: 1, w: 'benda', file: 'sparkle_chime', vol: 0.6},
  {clip: 1, w: 'berani', dt: -0.1, file: 'stab', vol: 0.45}, {clip: 1, w: 'berani', file: 'dramatic_boing', vol: 0.55}, {clip: 1, w: 'pulang', file: 'gulp', vol: 0.5},
  // 2 KOTAK BEKAL: arms_wave (panik), mata terkejut
  {clip: 2, dt: 0, file: 'whoosh', vol: 0.55}, {clip: 2, w: 'sadar', file: 'gasp', vol: 0.65}, {clip: 2, w: 'sadar', dt: 0.05, file: 'dramatic_boing', vol: 0.6},
  {clip: 2, w: 'tinggal', file: 'pop_cute', vol: 0.5}, {clip: 2, w: 'raib', file: 'poof', vol: 0.6}, {clip: 2, w: 'mana', file: 'boing', vol: 0.45},
  // 3 DETEKTIF: arms_point, kaca pembesar
  {clip: 3, dt: 0, file: 'whoosh', vol: 0.55}, {clip: 3, w: 'detektif', file: 'sparkle_chime', vol: 0.65}, {clip: 3, w: 'kolong', file: 'pop_cute', vol: 0.55},
  {clip: 3, w: 'kolong', dt: 0.3, file: 'creak', vol: 0.3}, {clip: 3, w: 'memeriksa', file: 'whoosh', vol: 0.45}, {clip: 3, w: 'sampah', file: 'clank', vol: 0.5},
  {clip: 3, w: 'menginterogasi', dt: -0.2, file: 'whoosh', vol: 0.45}, {clip: 3, w: 'penghapus', file: 'squeak', vol: 0.6}, {clip: 3, w: 'pelakunya', file: 'ding', vol: 0.6},
  // 4 PULANG: berjalan, keringat dingin, pidato dramatis
  {clip: 4, dt: 0, file: 'whoosh', vol: 0.55}, {clip: 4, dt: 0.4, file: 'footstep', vol: 0.35}, {clip: 4, dt: 0.78, file: 'footstep', vol: 0.3},
  {clip: 4, dt: 1.16, file: 'footstep', vol: 0.35}, {clip: 4, dt: 1.54, file: 'footstep', vol: 0.3}, {clip: 4, dt: 1.92, file: 'footstep', vol: 0.35},
  {clip: 4, dt: 2.3, file: 'footstep', vol: 0.3}, {clip: 4, dt: 2.68, file: 'footstep', vol: 0.35}, {clip: 4, dt: 3.06, file: 'footstep', vol: 0.3},
  {clip: 4, dt: 3.44, file: 'footstep', vol: 0.35}, {clip: 4, dt: 3.82, file: 'footstep', vol: 0.3}, {clip: 4, dt: 4.2, file: 'footstep', vol: 0.35},
  {clip: 4, w: 'keringat', file: 'drip', vol: 0.55}, {clip: 4, w: 'pidato', file: 'pop_cute', vol: 0.55}, {clip: 4, w: 'dramatis', file: 'dramatic_boing', vol: 0.6},
  {clip: 4, w: 'pintu', file: 'knock', vol: 0.7},
  // 5 TWIST & LOOP: arms_cheerful (lega), mata happy_arc, lalu menyambung ke hook
  {clip: 5, dt: 0, file: 'whoosh', vol: 0.55}, {clip: 5, w: 'tutupnya', file: 'dramatic_boing', vol: 0.65}, {clip: 5, w: 'Ibu', file: 'pop_cute', vol: 0.55},
  {clip: 5, w: 'cobek', file: 'thud', vol: 0.5}, {clip: 5, w: 'sambal', file: 'sparkle_chime', vol: 0.7}, {clip: 5, w: 'Pernah', file: 'pop_cute', vol: 0.6},
  {clip: 5, w: 'nggak', dt: 0.35, file: 'sparkle_chime', vol: 0.6},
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
