import {CLIP_STARTS_SEC, wordAt, AUDIO_SEC} from './data/clips';

/** Durasi tiap file SFX (detik) - dihasilkan oleh scripts/make_sfx.py */
export const SFX_DUR: Record<string, number> = {
  splash: 1.4, pop_energetic: 0.2, clink: 0.9, uhoh: 0.7, whip_pan: 0.45, tick: 0.1, bass_drop: 2.2,
  glint_chime: 1.2, sonar_bloop: 1.6, ding: 0.9, wave_bounce: 0.6, floor_thud: 0.5, stopwatch_beep: 0.8,
  crowd_cheer: 3.4, smirk_ting: 0.8, record_flash: 1.8, water_amb: 6.0,
};

export type Cue = {file: string; at: number; vol?: number; loopFor?: number; note: string};

const T = CLIP_STARTS_SEC;
/** Semua SFX diikat ke KATA yang diucapkan (wordAt) atau batas klip; `note` = alasan. */
export const CUES: Cue[] = [
  {file: 'water_amb', at: 0, vol: 0.11, loopFor: AUDIO_SEC, note: 'ambience bawah air'},
  // ---- C1 hook
  {file: 'splash', at: 0.0, vol: 0.8, note: 'SFX IN: water dive Splash!'},
  {file: 'pop_energetic', at: wordAt('3', 1), vol: 0.7, note: 'Bodi menunjuk 3 METER (Pop!)'},
  // ---- C2 penghematan
  {file: 'clink', at: T[1] - 0.1, vol: 0.55, note: 'transisi C1->C2: construction clink'},
  {file: 'uhoh', at: wordAt('hanya'), vol: 0.6, note: 'Bodi khawatir (Uh-oh)'},
  // ---- C3 ejekan
  {file: 'whip_pan', at: T[2] - 0.25, vol: 0.6, note: 'transisi C2->C3: whip-pan'},
  {file: 'tick', at: wordAt('penuh') + 0.1, vol: 0.7, note: 'Bodi berkedip tenang (Tick)'},
  // ---- C4 jembatan 'You see...'
  {file: 'bass_drop', at: T[3], vol: 0.8, note: 'transisi C3->C4: 0,3 dtk hening + bass drop'},
  {file: 'glint_chime', at: wordAt('gelombang'), vol: 0.6, note: 'kacamata Bodi berkilau (Chime!)'},
  {file: 'floor_thud', at: wordAt('dasar'), vol: 0.6, note: 'gelombang menghantam dasar'},
  // ---- C5 analogi bola bekel
  {file: 'sonar_bloop', at: T[4] - 0.1, vol: 0.55, note: 'transisi C4->C5: sonar Bloop!'},
  {file: 'wave_bounce', at: wordAt('memantul'), vol: 0.6, note: 'gelombang memantul'},
  {file: 'floor_thud', at: wordAt('menghantam'), vol: 0.6, note: 'menghantam perenang'},
  {file: 'ding', at: wordAt('teredam'), vol: 0.7, note: 'Bodi: lampu ide (Ding!)'},
  // ---- C6 hard cut climax
  {file: 'stopwatch_beep', at: T[5] - 0.1, vol: 0.55, note: 'transisi C5->C6: stopwatch Beep!'},
  {file: 'crowd_cheer', at: T[5], vol: 0.45, note: 'sorak penonton'},
  {file: 'smirk_ting', at: wordAt('Itulah') + 0.3, vol: 0.5, note: 'Bodi menekan stopwatch, bangga'},
  {file: 'record_flash', at: wordAt('rekor'), vol: 0.65, note: 'papan skor WORLD RECORD'},
  {file: 'crowd_cheer', at: wordAt('terpecahkan'), vol: 0.6, note: 'sorak rekor pecah'},
];
