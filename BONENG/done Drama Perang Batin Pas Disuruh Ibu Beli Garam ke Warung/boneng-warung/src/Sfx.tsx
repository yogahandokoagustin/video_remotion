import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import {CLIPS, cueSec} from './data';
import {FPS} from './utils';

/**
 * Timeline efek suara. clip = nomor segmen (1-based).
 * dt = detik setelah awal segmen, atau (jika w diisi) detik setelah kata w diucapkan.
 * Mengikuti panduan "SFX Transisi": boing_fun + pop_cute + whoosh_trans + sparkle_chime,
 * ditambah efek lucu untuk ekspresi Boneng (decit rekaman, meong, layar biru error, kerupuk renyah).
 */
type Ev = {clip: number; dt?: number; w?: string; nth?: number; file: string; vol?: number};

/** Langkah kaki Boneng saat berjalan (isWalking): satu langkah tiap 0,38 detik. */
const steps = (clip: number, t0: number, t1: number): Ev[] => {
  const out: Ev[] = [];
  for (let t = t0, i = 0; t < t1; t += 0.38, i++) out.push({clip, dt: t, file: 'footstep', vol: i % 2 ? 0.28 : 0.34});
  return out;
};

export const EVENTS: Ev[] = [
  // 1 HOOK: arms_peace (isWalking), mata terbuka lalu terkejut karena tanpa catatan
  {clip: 1, dt: 0.05, file: 'pop_cute', vol: 0.6}, {clip: 1, w: 'agen', file: 'slide_whistle', vol: 0.5}, {clip: 1, w: 'tapi', file: 'bonk', vol: 0.65},
  {clip: 1, w: 'Ibu', file: 'pop_cute', vol: 0.6}, {clip: 1, w: 'catatan', dt: -0.05, file: 'record_scratch', vol: 0.6}, {clip: 1, w: 'catatan', dt: 0.1, file: 'boing_fun', vol: 0.6},
  ...steps(1, 0.6, 6.8),
  // 2 MANTRA: tiga kata ajaib dirapal dua kali
  {clip: 2, dt: 0, file: 'whoosh', vol: 0.55},
  {clip: 2, w: 'garam', file: 'pop_cute', vol: 0.55}, {clip: 2, w: 'terasi', file: 'pop_cute', vol: 0.55}, {clip: 2, w: 'kemiri', file: 'pop_cute', vol: 0.55},
  {clip: 2, w: 'garam', nth: 1, file: 'pop_cute', vol: 0.55}, {clip: 2, w: 'terasi', nth: 1, file: 'pop_cute', vol: 0.55}, {clip: 2, w: 'kemiri', nth: 1, file: 'sparkle_chime', vol: 0.65},
  {clip: 2, w: 'lupa', file: 'ding', vol: 0.45},
  ...steps(2, 0.3, 7.4),
  // 3 GODAAN: aroma cilor + kucing oren, hafalan buyar
  {clip: 3, dt: 0, file: 'whoosh', vol: 0.55}, {clip: 3, w: 'sepuluh', file: 'pop_cute', vol: 0.5},
  {clip: 3, w: 'aroma', file: 'sizzle', vol: 0.55}, {clip: 3, w: 'cilor', file: 'boing_fun', vol: 0.6}, {clip: 3, w: 'kucing', file: 'meow', vol: 0.75},
  {clip: 3, w: 'buyar', dt: -0.9, file: 'record_scratch', vol: 0.55}, {clip: 3, w: 'buyar', file: 'boing_fun', vol: 0.55},
  ...steps(3, 0.3, 3.4),
  // 4 LAYAR BIRU: arms_thinking, mata terkejut, lalu kerupuk! dan kedip
  {clip: 4, dt: 0, file: 'whoosh', vol: 0.55}, {clip: 4, w: 'warung', file: 'ka_ching', vol: 0.5}, {clip: 4, w: 'layar', dt: -0.1, file: 'error_beep', vol: 0.7},
  {clip: 4, w: 'layar', dt: 0.05, file: 'gasp', vol: 0.5}, {clip: 4, w: 'kerupuk', file: 'crunch', vol: 0.8}, {clip: 4, w: 'kerupuk', dt: 0.1, file: 'sparkle_chime', vol: 0.65},
  // 5 TWIST & LOOP: arms_cheerful bawa kerupuk, putar balik, kembali ke hook
  {clip: 5, dt: 0, file: 'whoosh', vol: 0.55}, {clip: 5, w: 'kerupuk', file: 'crunch', vol: 0.6}, {clip: 5, w: 'sekantong', file: 'pop_cute', vol: 0.55},
  {clip: 5, w: 'disuruh', file: 'dramatic_boing', vol: 0.6}, {clip: 5, w: 'putar', file: 'record_scratch', vol: 0.6}, {clip: 5, w: 'putar', dt: 0.15, file: 'slide_whistle', vol: 0.5},
  {clip: 5, w: 'ketinggalan', file: 'boing_fun', vol: 0.65}, {clip: 5, w: 'Kamu', file: 'pop_cute', vol: 0.6}, {clip: 5, w: 'juga', file: 'sparkle_chime', vol: 0.65},
  ...steps(5, 6.4, 8.4),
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
