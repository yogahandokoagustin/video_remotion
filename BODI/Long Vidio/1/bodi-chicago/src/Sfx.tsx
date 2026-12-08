import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import {CLIPS, cueSec} from './data';
import {FPS} from './utils';

/**
 * Timeline efek suara. clip = nomor klip (1-based).
 * dt = detik setelah awal klip, atau (jika w diisi) detik setelah kata w diucapkan.
 * Transisi (awal klip): whoosh/swish/impact. Ekspresi Bodi: pop, gasp, gulp, groan, chime, ding, boing, sip.
 */
type Ev = {clip: number; dt?: number; w?: string; nth?: number; file: string; vol?: number};

export const EVENTS: Ev[] = [
  // C01 Hook: sub-bass impact + SFX unik + whoosh cepat
  {clip: 1, dt: 0, file: 'impact', vol: 0.55}, {clip: 1, dt: 0.05, file: 'whoosh', vol: 0.55}, {clip: 1, dt: 0.5, file: 'bulb', vol: 0.35},
  {clip: 1, w: '1858,', file: 'pop', vol: 0.4}, {clip: 1, w: '750', file: 'thud', vol: 0.5}, {clip: 1, dt: 1.6, file: 'gasp', vol: 0.5},
  {clip: 1, w: 'mengangkat', file: 'creak', vol: 0.4}, {clip: 1, w: 'meter', file: 'ding', vol: 0.5}, {clip: 1, w: 'beraktivitas', file: 'sip', vol: 0.4},
  // C02 Konteks: suasana era lampau
  {clip: 2, dt: 0, file: 'swish', vol: 0.5}, {clip: 2, dt: 0.2, file: 'amb_waves', vol: 0.22}, {clip: 2, dt: 0.9, file: 'pop', vol: 0.35},
  {clip: 2, w: 'rawa', file: 'pop', vol: 0.5}, {clip: 2, w: 'Danau', file: 'ding', vol: 0.4}, {clip: 2, w: 'sedikit', file: 'mpop', vol: 0.5},
  // C03 Krisis: dentuman berat + alarm
  {clip: 3, dt: 0, file: 'heavy', vol: 0.55}, {clip: 3, dt: 0.1, file: 'alarm', vol: 0.18}, {clip: 3, dt: 0.1, file: 'whoosh', vol: 0.4},
  {clip: 3, w: 'lumpur', file: 'squelch', vol: 0.6}, {clip: 3, w: 'merendam', file: 'groan', vol: 0.5}, {clip: 3, w: 'kereta', file: 'wheel_creak', vol: 0.35}, {clip: 3, w: 'limbah', file: 'squelch', vol: 0.5},
  // C04 Stakes: riser + beep peringatan
  {clip: 4, dt: 0, file: 'swish', vol: 0.5}, {clip: 4, dt: 0, file: 'riser', vol: 0.25}, {clip: 4, w: 'Wabah', file: 'beep', vol: 0.4},
  {clip: 4, w: 'kolera', file: 'gulp', vol: 0.6}, {clip: 4, w: 'enam', file: 'beep', vol: 0.55}, {clip: 4, w: 'persen', file: 'thud', vol: 0.5},
  // C05 Kegagalan solusi normal + solusi ekstrem
  {clip: 5, dt: 0, file: 'whoosh', vol: 0.5}, {clip: 5, dt: 0.7, file: 'pop', vol: 0.4}, {clip: 5, w: 'Chesbrough', file: 'ding', vol: 0.45},
  {clip: 5, w: 'ditanam', file: 'buzzer', vol: 0.55}, {clip: 5, w: 'ditimbun', file: 'rumble', vol: 0.4}, {clip: 5, w: 'satu', file: 'mpop', vol: 0.5}, {clip: 5, w: 'tiga', file: 'ding', vol: 0.55},
  // C06 Pivot: glasses glint chime + drop
  {clip: 6, dt: 0, file: 'swish', vol: 0.5}, {clip: 6, w: 'Namun', file: 'chime', vol: 0.8}, {clip: 6, w: 'Namun', dt: 0.3, file: 'drop', vol: 0.55},
  {clip: 6, w: 'terkubur', file: 'thud', vol: 0.6}, {clip: 6, w: 'trotoar', file: 'pop', vol: 0.45},
  // C07 Penolakan lalu ide mustahil
  {clip: 7, dt: 0, file: 'whoosh', vol: 0.5}, {clip: 7, w: 'menolak', file: 'buzzer', vol: 0.5}, {clip: 7, w: 'Maka', file: 'bulb', vol: 0.7},
  {clip: 7, w: 'Bodi', file: 'pop', vol: 0.45}, {clip: 7, w: 'mengangkat', file: 'mpop', vol: 0.55},
  // C08 Dongkrak: pop mekanis + tik jam + ratchet
  {clip: 8, dt: 0, file: 'whoosh', vol: 0.5}, {clip: 8, dt: 0.3, file: 'tick', vol: 0.3}, {clip: 8, dt: 2.3, file: 'tick', vol: 0.3},
  {clip: 8, w: 'dongkrak', file: 'mpop', vol: 0.5}, {clip: 8, w: 'ribuan', file: 'ratchet', vol: 0.55}, {clip: 8, w: 'enam', file: 'ding', vol: 0.6}, {clip: 8, w: 'Lake', file: 'pop', vol: 0.5},
  // C09 Peluit serentak
  {clip: 9, dt: 0, file: 'swish', vol: 0.5}, {clip: 9, w: 'peluit', file: 'tweet', vol: 0.7}, {clip: 9, w: 'putaran', file: 'ratchet', vol: 0.55}, {clip: 9, w: 'serentak', file: 'tweet', vol: 0.6}, {clip: 9, w: 'serentak', dt: 0.1, file: 'ratchet', vol: 0.5},
  // C10 Gelas kopi diam
  {clip: 10, dt: 0, file: 'swish', vol: 0.45}, {clip: 10, w: 'milimeter', file: 'tick', vol: 0.3}, {clip: 10, w: 'gelas', file: 'clink', vol: 0.7}, {clip: 10, w: 'kopi', file: 'sip', vol: 0.4}, {clip: 10, w: 'meja', file: 'ding', vol: 0.45},
  // C11 Puncak: orkestra + desis uap
  {clip: 11, dt: 0, file: 'whoosh', vol: 0.5}, {clip: 11, w: 'Puncaknya', file: 'chord', vol: 0.55}, {clip: 11, w: 'Tremont', file: 'ding', vol: 0.5},
  {clip: 11, w: 'lima', file: 'pop', vol: 0.5}, {clip: 11, w: 'seribu', file: 'mpop', vol: 0.5}, {clip: 11, w: 'mengangkat', file: 'creak', vol: 0.4}, {clip: 11, w: 'menginap', file: 'hiss', vol: 0.4},
  // C12 Tamu heran
  {clip: 12, dt: 0, file: 'swish', vol: 0.5}, {clip: 12, w: 'heran', file: 'boing', vol: 0.7}, {clip: 12, w: 'curam', file: 'gulp', vol: 0.55},
  {clip: 12, dt: 1.0, file: 'pop', vol: 0.4}, {clip: 12, dt: 2.3, file: 'pop', vol: 0.4}, {clip: 12, dt: 3.6, file: 'pop', vol: 0.4},
  // C13 Rumah kayu di atas rol
  {clip: 13, dt: 0, file: 'whoosh', vol: 0.5}, {clip: 13, w: 'rol', file: 'rumble', vol: 0.35}, {clip: 13, w: 'digelindingkan', file: 'clop', vol: 0.5}, {clip: 13, dt: 4.4, file: 'clop', vol: 0.35}, {clip: 13, dt: 1.2, file: 'pop', vol: 0.4},
  // C14 Jejak hari ini
  {clip: 14, dt: 0, file: 'swish', vol: 0.5}, {clip: 14, w: 'melihat', file: 'shutter', vol: 0.8}, {clip: 14, w: 'rumah-rumah', file: 'marimba', vol: 0.55}, {clip: 14, dt: 5.4, file: 'pop', vol: 0.4},
  // C15 Pertanyaan pemantik: pop gelembung + jingle penutup mulai masuk
  {clip: 15, dt: 0, file: 'whoosh', vol: 0.5}, {clip: 15, dt: 0.35, file: 'pop', vol: 0.7}, {clip: 15, w: 'apakah', file: 'jingle', vol: 0.22}, {clip: 15, w: 'kabur', file: 'pop', vol: 0.5},
  // C16 End screen: jingle channel fade-out
  {clip: 16, dt: 0, file: 'swish', vol: 0.5}, {clip: 16, dt: 0.3, file: 'jingle', vol: 0.75}, {clip: 16, dt: 1.0, file: 'chime', vol: 0.4}, {clip: 16, dt: 3.2, file: 'marimba', vol: 0.4},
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
