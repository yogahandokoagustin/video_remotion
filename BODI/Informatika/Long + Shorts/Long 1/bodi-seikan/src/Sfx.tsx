import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import {CLIPS, cueSec} from './data';
import {FPS} from './utils';

/**
 * Timeline efek suara. clip = nomor klip (1-based).
 * dt = detik setelah awal klip, atau (jika w diisi) detik setelah kata w diucapkan.
 * Mengikuti kolom "SFX & Audio Cue" pada panduan: tiap klip punya efek transisi (whoosh/swish/impact)
 * serta efek ekspresi Bodi (gasp, gulp, groan, pop, ding, chime, boing).
 */
type Ev = {clip: number; dt?: number; w?: string; nth?: number; file: string; vol?: number};

export const EVENTS: Ev[] = [
  // LG01-C1 badai: gemuruh petir + ombak badai + cello sendu
  {clip: 1, dt: 0, file: 'thunder', vol: 0.55}, {clip: 1, dt: 0, file: 'sea_storm', vol: 0.3}, {clip: 1, dt: 0.6, file: 'cello', vol: 0.32},
  {clip: 1, w: 'topan', dt: -0.1, file: 'thunder', vol: 0.45}, {clip: 1, w: 'Toya', file: 'gulp', vol: 0.55}, {clip: 1, w: 'menewaskan', file: 'heavy', vol: 0.45},
  {clip: 1, w: 'Pada', file: 'pop', vol: 0.45}, {clip: 1, w: 'Tragedi', dt: -0.2, file: 'swish', vol: 0.55}, {clip: 1, w: 'Tragedi', file: 'unroll', vol: 0.4},
  {clip: 1, w: 'Honshu', file: 'ping', vol: 0.4}, {clip: 1, w: 'Hokkaido', file: 'ping', vol: 0.4}, {clip: 1, dt: 10.0, file: 'sea_storm', vol: 0.22}, {clip: 1, dt: 18.0, file: 'sea_storm', vol: 0.15},
  // LG01-C2 diagram: ping digital + gulungan cetak biru + dengung seismik
  {clip: 2, dt: 0, file: 'swish', vol: 0.55}, {clip: 2, dt: 0.1, file: 'ping', vol: 0.5}, {clip: 2, dt: 0.3, file: 'unroll', vol: 0.4}, {clip: 2, dt: 0.6, file: 'seismic', vol: 0.4},
  {clip: 2, w: '53,85', file: 'ping', vol: 0.4}, {clip: 2, w: '240', file: 'mpop', vol: 0.5}, {clip: 2, w: 'patahan', dt: -0.3, file: 'thud', vol: 0.55}, {clip: 2, w: 'Namun', file: 'pop', vol: 0.4},
  // LG01-C3 TBM macet: gerinda logam + alarm + dentang
  {clip: 3, dt: 0, file: 'whoosh', vol: 0.5}, {clip: 3, w: 'terjepit', dt: -0.2, file: 'grind', vol: 0.55}, {clip: 3, w: 'terjepit', dt: 0.3, file: 'alarm', vol: 0.3},
  {clip: 3, w: 'terjepit', dt: 0.1, file: 'gasp', vol: 0.55}, {clip: 3, w: 'macet', file: 'clank', vol: 0.6}, {clip: 3, w: 'runtuhan', file: 'thud', vol: 0.5},
  // LG01-C4 tiga terowongan: dinamit jauh + bor pneumatik + gerobak di rel
  {clip: 4, dt: 0, file: 'whoosh', vol: 0.5}, {clip: 4, dt: 0.5, file: 'cart_rails', vol: 0.3}, {clip: 4, dt: 4.5, file: 'cart_rails', vol: 0.3}, {clip: 4, dt: 8.5, file: 'cart_rails', vol: 0.3},
  {clip: 4, w: 'pengeboran', file: 'drill', vol: 0.45}, {clip: 4, w: 'peledakan', file: 'dynamite', vol: 0.6}, {clip: 4, w: 'tiga', file: 'mpop', vol: 0.5},
  {clip: 4, w: 'utama', file: 'pop', vol: 0.4}, {clip: 4, w: 'servis', file: 'pop', vol: 0.4}, {clip: 4, w: 'perintis', file: 'pop', vol: 0.4}, {clip: 4, dt: 1.2, file: 'pop', vol: 0.35},
  // LG01-C5 spons: pemerasan air + tetesan + drone bass
  {clip: 5, dt: 0, file: 'swish', vol: 0.55}, {clip: 5, dt: 0, file: 'bass_drone', vol: 0.35}, {clip: 5, w: 'spons', file: 'squish', vol: 0.6}, {clip: 5, dt: 1.2, file: 'drip', vol: 0.35},
  {clip: 5, w: 'basah', file: 'squish', vol: 0.45}, {clip: 5, w: '24', file: 'ding', vol: 0.55}, {clip: 5, w: '24', dt: 0.35, file: 'gulp', vol: 0.5},
  // LG01-C6 grouting: semburan bubur + desis pengerasan + denting tanda berhasil
  {clip: 6, dt: 0, file: 'whoosh', vol: 0.5}, {clip: 6, w: 'puluhan', file: 'pop', vol: 0.45}, {clip: 6, w: 'menyuntikkan', file: 'slurry', vol: 0.65},
  {clip: 6, w: 'membekukan', file: 'sizzle', vol: 0.5}, {clip: 6, w: 'digali', file: 'chime', vol: 0.7}, {clip: 6, w: 'digali', dt: 0.1, file: 'pop', vol: 0.4},
  // LG01-C7 banjir 1976: air menderu + sirene + cipratan
  {clip: 7, dt: 0, file: 'swish', vol: 0.55}, {clip: 7, w: 'jebol', file: 'torrent', vol: 0.55}, {clip: 7, w: 'jebol', file: 'gasp', vol: 0.5},
  {clip: 7, dt: 0.5, file: 'alarm', vol: 0.22}, {clip: 7, dt: 2.1, file: 'alarm', vol: 0.22}, {clip: 7, dt: 3.7, file: 'alarm', vol: 0.22}, {clip: 7, dt: 5.3, file: 'alarm', vol: 0.2},
  {clip: 7, w: '70', file: 'mpop', vol: 0.5}, {clip: 7, w: 'ratusan', file: 'splash', vol: 0.5}, {clip: 7, w: 'bendungan', file: 'thud', vol: 0.6}, {clip: 7, w: 'memompa', file: 'hiss', vol: 0.45},
  {clip: 7, w: 'jutaan', file: 'ding', vol: 0.4},
  // LG01-C8 terobosan: ledakan + sorak + tepuk tangan + orkestra
  {clip: 8, dt: 0, file: 'whoosh', vol: 0.5}, {clip: 8, w: 'Empat', file: 'pop', vol: 0.45}, {clip: 8, w: 'bertemu', dt: -0.1, file: 'blast', vol: 0.6},
  {clip: 8, w: 'bertemu', dt: 0.2, file: 'swell', vol: 0.45}, {clip: 8, w: 'bertemu', dt: 0.4, file: 'cheer', vol: 0.5}, {clip: 8, w: 'bertemu', dt: 1.0, file: 'applause', vol: 0.5},
  {clip: 8, w: '1985.', file: 'ding', vol: 0.5},
  // LG01-C9 pembukaan 1988: klakson kereta + rana kamera + fanfare
  {clip: 9, dt: 0, file: 'swish', vol: 0.55}, {clip: 9, w: 'resmi', dt: -0.2, file: 'horn', vol: 0.5}, {clip: 9, w: 'resmi', dt: 0.4, file: 'fanfare', vol: 0.45},
  {clip: 9, w: '24', file: 'pop', vol: 0.45}, {clip: 9, w: '1988', file: 'ding', vol: 0.5}, {clip: 9, w: 'rekor', file: 'shutter', vol: 0.7},
  {clip: 9, w: 'rekor', dt: 0.73, file: 'shutter', vol: 0.6}, {clip: 9, w: 'rekor', dt: 1.33, file: 'shutter', vol: 0.6},
  // LG01-C10 stasiun pompa: dengung pompa + Shinkansen melesat
  {clip: 10, dt: 0, file: 'whoosh', vol: 0.5}, {clip: 10, dt: 0.1, file: 'pump_hum', vol: 0.3}, {clip: 10, dt: 6.0, file: 'pump_hum', vol: 0.3},
  {clip: 10, w: '20', file: 'pop', vol: 0.5}, {clip: 10, w: 'Shinkansen', dt: -0.8, file: 'bullet', vol: 0.65}, {clip: 10, w: 'jam', file: 'ding', vol: 0.45},
  {clip: 10, dt: 1.0, file: 'pop', vol: 0.35},
  // LG01-C11 kabin kereta: dengung rel + detak jantung + pop gelembung pikiran
  {clip: 11, dt: 0, file: 'swish', vol: 0.5}, {clip: 11, dt: 0.1, file: 'cabin', vol: 0.3}, {clip: 11, dt: 6.0, file: 'cabin', vol: 0.3},
  {clip: 11, w: 'jutaan', dt: -0.3, file: 'bubble_pop', vol: 0.6}, {clip: 11, w: 'deg-degan', file: 'heartbeat', vol: 0.65}, {clip: 11, w: 'deg-degan', dt: -0.2, file: 'gulp', vol: 0.5},
  {clip: 11, dt: 1.4, file: 'sip', vol: 0.0},
  // LG01-C12 outro: denting ceria + klik mouse + musik akustik memudar
  {clip: 12, dt: 0, file: 'whoosh', vol: 0.5}, {clip: 12, dt: 0.3, file: 'outro_music', vol: 0.4}, {clip: 12, dt: 0.4, file: 'chime', vol: 0.5},
  {clip: 12, dt: 1.6, file: 'pop', vol: 0.4}, {clip: 12, w: 'klik', file: 'click', vol: 0.75}, {clip: 12, w: 'klik', dt: 0.05, file: 'chime', vol: 0.5},
];

export const Sfx: React.FC = () => (
  <>
    {EVENTS.filter((e) => (e.vol ?? 0.5) > 0).map((e, i) => {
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
