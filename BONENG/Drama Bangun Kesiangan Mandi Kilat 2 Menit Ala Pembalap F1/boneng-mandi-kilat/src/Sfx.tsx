import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import {CLIPS, cueSec} from './data';
import {FPS} from './utils';

/**
 * Timeline efek suara. clip = nomor klip BN19-C# (1-based).
 * dt = detik setelah awal klip, atau (jika w diisi) detik setelah kata w diucapkan.
 * Mengikuti kolom SFX tabel (alarm_ring, f1_whoosh, turbo_whoosh, rapid_footsteps, water_splash, zip_uniform,
 * toast_crunch, tire_skid, heavy_pant, padlock_clang, record_scratch, boing_fun, stopwatch_ding, wink_ting)
 * ditambah pop_cute dan sparkle_chime untuk ekspresi Boneng.
 */
type Ev = {clip: number; dt?: number; w?: string; nth?: number; file: string; vol?: number};

const steps = (clip: number, t0: number, t1: number, gap: number): Ev[] => {
  const out: Ev[] = [];
  for (let t = t0, i = 0; t < t1; t += gap, i++) out.push({clip, dt: t, file: 'footstep', vol: i % 2 ? 0.3 : 0.38});
  return out;
};

export const EVENTS: Ev[] = [
  // C1: alarm_ring + f1_whoosh; Boneng kaget melompat dari kasur
  {clip: 1, dt: 0, file: 'alarm_ring', vol: 0.55}, {clip: 1, dt: 0.9, file: 'alarm_ring', vol: 0.4}, {clip: 1, dt: 0.1, file: 'gasp', vol: 0.55}, {clip: 1, dt: 0.4, file: 'boing_fun', vol: 0.55},
  {clip: 1, w: 'pit', file: 'pop_cute', vol: 0.5}, {clip: 1, w: 'F1', file: 'f1_whoosh', vol: 0.7}, {clip: 1, w: 'mandi', file: 'pop_cute', vol: 0.5}, {clip: 1, w: 'menit', file: 'sparkle_chime', vol: 0.6},
  // C2: turbo_whoosh + rapid footsteps
  {clip: 2, dt: 0, file: 'turbo_whoosh', vol: 0.65}, {clip: 2, w: 'turbo', file: 'f1_whoosh', vol: 0.65}, {clip: 2, dt: 0.1, file: 'rapid_footsteps', vol: 0.5}, {clip: 2, dt: 1.4, file: 'rapid_footsteps', vol: 0.45},
  {clip: 2, dt: 2.7, file: 'rapid_footsteps', vol: 0.45}, {clip: 2, dt: 4.0, file: 'rapid_footsteps', vol: 0.45}, {clip: 2, w: 'jam', nth: 1, file: 'pop_cute', vol: 0.5},
  // C3: 3x water_splash + zip_uniform + toast_crunch
  {clip: 3, dt: 0, file: 'whoosh', vol: 0.55}, {clip: 3, w: 'gayung', dt: -0.3, file: 'water_splash', vol: 0.65}, {clip: 3, w: 'gayung', dt: 0.1, file: 'water_splash', vol: 0.6}, {clip: 3, w: 'gayung', dt: 0.45, file: 'water_splash', vol: 0.6},
  {clip: 3, w: 'seragam', file: 'zip_uniform', vol: 0.65}, {clip: 3, w: 'seragam', dt: 0.35, file: 'boing_fun', vol: 0.55}, {clip: 3, w: 'lompat', file: 'pop_cute', vol: 0.5},
  {clip: 3, w: 'roti', file: 'toast_crunch', vol: 0.75}, {clip: 3, w: 'pintu', file: 'toast_crunch', vol: 0.5},
  // C4: tire_skid + heavy_pant
  {clip: 4, dt: 0, file: 'whoosh', vol: 0.5}, {clip: 4, w: 'depan', file: 'tire_skid', vol: 0.65}, {clip: 4, w: 'napas', file: 'heavy_pant', vol: 0.65}, {clip: 4, w: 'lari', file: 'rapid_footsteps', vol: 0.4},
  // C5: padlock_clang + record_scratch + boing_fun
  {clip: 5, dt: 0, file: 'record_scratch', vol: 0.55}, {clip: 5, w: 'digembok', file: 'padlock_clang', vol: 0.8}, {clip: 5, w: 'Minggu', dt: -0.1, file: 'record_scratch', vol: 0.6},
  {clip: 5, w: 'Minggu', dt: 0.1, file: 'boing_fun', vol: 0.65}, {clip: 5, w: 'lihat', file: 'gasp', vol: 0.5},
  // C6: stopwatch_ding + wink_ting
  {clip: 6, dt: 0, file: 'stopwatch_ding', vol: 0.65}, {clip: 6, dt: 0.35, file: 'wink_ting', vol: 0.7}, {clip: 6, w: 'menit', file: 'pop_cute', vol: 0.5}, {clip: 6, w: 'kolom', file: 'sparkle_chime', vol: 0.6},
  ...steps(2, 0.3, 5.9, 0.2),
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
