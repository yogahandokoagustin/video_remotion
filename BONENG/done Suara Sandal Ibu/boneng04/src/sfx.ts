import {CLIP_STARTS_SEC, wordAt, AUDIO_SEC} from './data/clips';

/** Durasi tiap file SFX (detik) - dihasilkan oleh scripts/make_sfx.py */
export const SFX_DUR: Record<string, number> = {
  pop_cute: 0.5, whoosh_trans: 0.55, boing_fun: 0.9, sparkle_chime: 1.7, radar_ping: 0.9, scuff: 1.5,
  squeak_surprise: 0.45, tv_off: 0.7, ninja_shing: 0.8, pillow_poof: 0.5, swish: 2.0, door_creak: 1.1,
  meow: 0.9, wah_wah: 2.0, ding_cute: 0.7,
};

export type Cue = {file: string; at: number; vol?: number; loopFor?: number; note: string};

const T = CLIP_STARTS_SEC;
/** Semua SFX diikat ke KATA yang diucapkan (wordAt) atau batas adegan; `note` = alasan. */
export const CUES: Cue[] = [
  // ---- hook
  {file: 'pop_cute', at: 0.0, vol: 0.7, note: 'Boneng muncul (pop_cute)'},
  {file: 'radar_ping', at: wordAt('radar'), vol: 0.5, note: 'radar telinga mulai'},
  {file: 'pop_cute', at: wordAt('meter'), vol: 0.5, note: 'jarak 50 meter'},
  // ---- transisi
  ...T.slice(1).map((s, i) => ({file: 'whoosh_trans', at: s - 0.25, vol: 0.55, note: `transisi adegan ${i + 1}->${i + 2} (whoosh_trans)`})),
  // ---- adegan 2: santai lalu terdengar suara
  {file: 'pop_cute', at: wordAt('santai'), vol: 0.3, note: 'Boneng santai'},
  {file: 'squeak_surprise', at: wordAt('tiba-tiba'), vol: 0.65, note: 'mata kaget (eyes_surprised)'},
  {file: 'boing_fun', at: wordAt('tiba-tiba') + 0.05, vol: 0.5, note: 'boing kaget'},
  {file: 'scuff', at: wordAt('gesekan'), vol: 0.6, note: 'srek-srek sandal jepit'},
  {file: 'radar_ping', at: wordAt('teras'), vol: 0.4, note: 'arah suara: teras'},
  // ---- adegan 3: mode ninja
  {file: 'ninja_shing', at: wordAt('langsung'), vol: 0.7, note: 'mode ninja aktif'},
  {file: 'whoosh_trans', at: wordAt('langsung') - 0.05, vol: 0.5, note: 'Boneng melesat'},
  {file: 'boing_fun', at: wordAt('ninja'), vol: 0.5, note: 'kedip wink (eyes_wink)'},
  {file: 'tv_off', at: wordAt('TV'), vol: 0.7, note: 'TV mati'},
  {file: 'pillow_poof', at: wordAt('bantal') + 0.35, vol: 0.7, note: 'bantal dirapikan'},
  {file: 'whoosh_trans', at: wordAt('memegang'), vol: 0.45, note: 'melesat ke sapu'},
  {file: 'pop_cute', at: wordAt('sapu'), vol: 0.6, note: 'menggenggam sapu'},
  {file: 'ding_cute', at: wordAt('sapu') + 0.1, vol: 0.4, note: 'ding sapu siap'},
  // ---- adegan 4: menyapu
  {file: 'swish', at: wordAt('menyapu'), vol: 0.5, loopFor: 5.4, note: 'swish-swish menyapu'},
  {file: 'boing_fun', at: wordAt('rajin'), vol: 0.4, note: 'wajah paling rajin'},
  {file: 'sparkle_chime', at: wordAt('pujian'), vol: 0.55, note: 'menunggu pujian'},
  // ---- adegan 5: twist
  {file: 'door_creak', at: wordAt('pintu'), vol: 0.6, note: 'pintu dibuka'},
  {file: 'squeak_surprise', at: wordAt('ternyata'), vol: 0.6, note: 'mata kaget'},
  {file: 'meow', at: wordAt('kucing'), vol: 0.8, note: 'miau kucing tetangga'},
  {file: 'scuff', at: wordAt('menyeret'), vol: 0.55, note: 'kucing menyeret sandal'},
  {file: 'wah_wah', at: wordAt('jepit', 2), vol: 0.7, note: 'twist gagal (wah-wah)'},
  {file: 'sparkle_chime', at: wordAt('Pernah'), vol: 0.55, note: 'pertanyaan komentar'},
  {file: 'boing_fun', at: wordAt('gini'), vol: 0.45, note: 'wink penutup'},
  {file: 'pop_cute', at: AUDIO_SEC - 0.55, vol: 0.5, note: 'jahitan loop ke hook'},
];
