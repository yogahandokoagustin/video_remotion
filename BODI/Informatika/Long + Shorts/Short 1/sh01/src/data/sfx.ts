import {CLIP_STARTS_SEC, wordAt} from './clips';

/** Durasi tiap file SFX (detik) - dihasilkan oleh scripts/make_sfx.py */
export const SFX_DUR: Record<string, number> = {
  whoosh_hit: 0.7, stinger_shock: 0.9, pop: 0.18, ding: 0.8, chime: 1.2, holo_beep: 0.45, rock_crack: 0.9,
  concrete_crack: 0.7, crush: 1.6, rumble: 9.2, water_burst: 1.8, water_rush: 4.0, hiss: 3.0, siren: 6.0,
  slip_whoosh: 0.8, clatter: 1.4, pump: 3.0, fizz: 3.0, clank_win: 1.6, pointer_whoosh: 0.55,
};

export type Cue = {file: string; at: number; vol?: number; loopFor?: number; note: string};

const T = CLIP_STARTS_SEC;
/**
 * Semua SFX diikat ke KATA yang diucapkan (wordAt) atau ke batas klip, sehingga ikut bergeser
 * bila narasi disejajarkan ulang. `note` = alasan (transisi / ekspresi Bodi / aksi).
 */
export const CUES: Cue[] = [
  // ---- transisi antar klip (whoosh + hantaman rendah, puncaknya tepat di potongan)
  ...T.slice(1).map((s, i) => ({file: 'whoosh_hit', at: s - 0.3, vol: 0.7, note: `transisi C${i + 1}->C${i + 2}`})),

  // ---- C1 hook
  {file: 'rock_crack', at: 0.0, vol: 0.9, note: 'dinding batu retak mendadak'},
  {file: 'stinger_shock', at: 0.05, vol: 0.7, note: 'ekspresi Bodi syok'},
  {file: 'rumble', at: 0.0, vol: 0.3, note: 'gemuruh bawah laut'},
  {file: 'water_burst', at: 0.35, vol: 0.7, note: 'air menyembur'},
  {file: 'rock_crack', at: wordAt('jebol') - 0.05, vol: 0.8, note: 'jebol'},
  {file: 'water_burst', at: wordAt('jebol'), vol: 0.9, note: 'semburan besar'},
  // ---- C2 Seikan
  {file: 'ding', at: wordAt('Seikan'), vol: 0.35, note: 'label Terowongan Seikan'},
  {file: 'pop', at: wordAt('patahan') - 0.1, vol: 0.7, note: 'Bodi menunjuk patahan'},
  {file: 'siren', at: wordAt('patahan'), vol: 0.2, loopFor: 5.8, note: 'sirene industri jauh'},
  {file: 'water_rush', at: wordAt('membuat'), vol: 0.5, loopFor: 3.8, note: 'air deras 70 ton/menit'},
  // ---- C3 tekanan
  {file: 'holo_beep', at: wordAt('mencatat'), vol: 0.55, note: 'papan hologram muncul'},
  {file: 'holo_beep', at: wordAt('24'), vol: 0.55, note: 'angka 24 ATM'},
  {file: 'concrete_crack', at: wordAt('tekanan', 2) + 0.2, vol: 0.7, note: 'beton mulai retak'},
  {file: 'crush', at: wordAt('menghancurkan'), vol: 0.85, note: 'beton hancur'},
  // ---- C4 tutup panci
  {file: 'pop', at: wordAt('Mencoba') + 0.1, vol: 0.6, note: 'Bodi bertekad menutup lubang'},
  {file: 'hiss', at: wordAt('Mencoba'), vol: 0.4, loopFor: 5.0, note: 'desis air bertekanan'},
  {file: 'slip_whoosh', at: wordAt('hanya'), vol: 0.8, note: 'Bodi terpental'},
  {file: 'water_burst', at: wordAt('hanya'), vol: 0.45, note: 'cipratan'},
  {file: 'clatter', at: wordAt('panci') + 0.05, vol: 0.8, note: 'tutup panci berdentang'},
  // ---- C5 grouting
  {file: 'pop', at: wordAt('membangun'), vol: 0.35, note: 'blok dinding 1'},
  {file: 'pop', at: wordAt('dinding', 3), vol: 0.35, note: 'blok dinding 2'},
  {file: 'pop', at: wordAt('penyekat'), vol: 0.35, note: 'blok dinding 3'},
  {file: 'pop', at: wordAt('raksasa'), vol: 0.35, note: 'blok dinding 4'},
  {file: 'pump', at: wordAt('menyuntikkan'), vol: 0.5, loopFor: 3.5, note: 'pompa hidrolik'},
  {file: 'fizz', at: wordAt('bertekanan'), vol: 0.45, note: 'kristalisasi grout'},
  {file: 'ding', at: wordAt('membekukan'), vol: 0.4, note: 'grout membeku'},
  {file: 'clank_win', at: wordAt('batu', 3), vol: 0.8, note: 'Bodi acungkan jempol'},
  // ---- C6 ajakan klik
  {file: 'chime', at: wordAt('lihat'), vol: 0.65, note: 'chime perhatian'},
  {file: 'pointer_whoosh', at: wordAt('lihat'), vol: 0.6, note: 'Bodi menunjuk ke bawah'},
  {file: 'pointer_whoosh', at: wordAt('terowongan', 2), vol: 0.35, note: 'kereta melintas'},
  {file: 'pointer_whoosh', at: wordAt('bawah', 4), vol: 0.6, note: 'panah neon berdenyut'},
];
