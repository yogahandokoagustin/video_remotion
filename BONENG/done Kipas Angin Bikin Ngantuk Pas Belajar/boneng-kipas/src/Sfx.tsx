import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import {CLIPS, cueSec} from './data';
import {FPS} from './utils';

/**
 * Timeline efek suara. clip = nomor segmen (1-based).
 * dt = detik setelah awal segmen, atau (jika w diisi) detik setelah kata w diucapkan.
 * Mengikuti panduan "SFX Transisi": pop_cute + whoosh_trans + boing_fun + sparkle_chime,
 * ditambah efek lucu untuk ekspresi Boneng (terkejut, menguap, ngorok, baterai habis).
 */
type Ev = {clip: number; dt?: number; w?: string; nth?: number; file: string; vol?: number};

export const EVENTS: Ev[] = [
  // 1 HOOK: arms_thinking, mata terkejut lalu setengah terpejam
  {clip: 1, dt: 0.05, file: 'pop_cute', vol: 0.6}, {clip: 1, w: 'Aneh', file: 'gasp', vol: 0.55}, {clip: 1, w: 'game', file: 'retro_blip', vol: 0.5},
  {clip: 1, w: 'melek', file: 'ding', vol: 0.45}, {clip: 1, w: 'lima', file: 'pop_cute', vol: 0.5}, {clip: 1, w: 'buku', file: 'book_flip', vol: 0.6},
  {clip: 1, w: 'ngantuk', file: 'yawn', vol: 0.6}, {clip: 1, w: 'ngantuk', dt: 0.3, file: 'boing_fun', vol: 0.4},
  // 2 KIPAS: arms_idle (isSwaying ngantuk), mata setengah
  {clip: 2, dt: 0, file: 'whoosh', vol: 0.55}, {clip: 2, dt: 0.2, file: 'fan_whirr', vol: 0.3}, {clip: 2, dt: 4.2, file: 'fan_whirr', vol: 0.28},
  {clip: 2, w: 'membuka', file: 'book_flip', vol: 0.6}, {clip: 2, w: 'angin', file: 'wind', vol: 0.5}, {clip: 2, w: 'pantai', file: 'sparkle_chime', vol: 0.6},
  {clip: 2, w: 'Bali', file: 'pop_cute', vol: 0.55}, {clip: 2, w: 'terasa', file: 'yawn', vol: 0.4},
  // 3 KASUR: gravitasi 10x, mata terpejam
  {clip: 3, dt: 0, file: 'whoosh', vol: 0.55}, {clip: 3, w: 'kasur', file: 'boing_fun', vol: 0.6}, {clip: 3, w: 'gravitasi', file: 'power_down', vol: 0.55},
  {clip: 3, w: 'sepuluh', file: 'pop_cute', vol: 0.5}, {clip: 3, w: 'memanggil', file: 'sparkle_chime', vol: 0.5}, {clip: 3, w: 'lembut', file: 'snore', vol: 0.5},
  // 4 HEMAT BATERAI: arms_point, otak mode hemat
  {clip: 4, dt: 0, file: 'whoosh', vol: 0.55}, {clip: 4, w: 'malas', file: 'bonk', vol: 0.55}, {clip: 4, w: 'otak', file: 'pop_cute', vol: 0.5},
  {clip: 4, w: 'hemat', file: 'power_down', vol: 0.6}, {clip: 4, w: 'baterai', file: 'beep', vol: 0.4}, {clip: 4, w: 'matematika', file: 'retro_blip', vol: 0.55},
  // 5 TWIST & LOOP: arms_peace, mata kedip, ngantuk sembuh total
  {clip: 5, dt: 0, file: 'whoosh', vol: 0.55}, {clip: 5, w: 'ditutup', file: 'thud', vol: 0.6}, {clip: 5, w: 'ditutup', dt: 0.05, file: 'book_flip', vol: 0.5},
  {clip: 5, w: 'hilang', file: 'power_up', vol: 0.6}, {clip: 5, w: 'hilang', dt: 0.1, file: 'sparkle_chime', vol: 0.65}, {clip: 5, w: 'seketika', file: 'boing_fun', vol: 0.55},
  {clip: 5, w: 'ngaku', file: 'pop_cute', vol: 0.6}, {clip: 5, w: 'Boneng', file: 'boing_fun', vol: 0.5}, {clip: 5, w: 'sama', file: 'sparkle_chime', vol: 0.55},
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
