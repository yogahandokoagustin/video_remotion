import {captions} from './captionData';
import {wordToIndonesianVisemes, Viseme} from './visemes';

export type ArmsPose = 'arms_idle' | 'arms_wave' | 'arms_peace' | 'arms_point' | 'arms_cheerful' | 'arms_thinking';
export type EyesPose = 'eyes_open' | 'eyes_half' | 'eyes_closed' | 'eyes_happy_arc' | 'eyes_surprised' | 'eyes_wink';
export type BrowsPose = 'brows_neutral' | 'brows_raised' | 'brows_cheerful';
export type PropKind = 'eraserQ' | 'eraserFall' | 'poof' | 'question' | 'portal' | 'magnifier' | 'none' | 'eraserDoodle';

type Key<T> = {t: number; v: T};

// ---- Adegan (detik, diukur dari jeda antar-kalimat narasi.mp3) ----------------
export const SCENES = [
  {id: 1, from: 0, badge: 'misteri dunia sekolah!'}, // Hook
  {id: 2, from: 7.95, badge: 'penghapus jatuh!'}, // Konflik 1
  {id: 3, from: 14.95, badge: 'tersedot portal gaib?!'}, // Eskalasi
  {id: 4, from: 23.2, badge: 'dicari ke mana-mana...'}, // Pencarian
  {id: 5, from: 29.5, badge: 'plot twist!'}, // Twist
  {id: 6, from: 39.15, badge: 'misteri dunia sekolah!'}, // Loop mulus -> sama dengan hook
] as const;

// ---- Pose tangan: peace -> thinking -> point(berjalan) -> cheerful -> peace (loop) ----
export const armsTrack: Key<ArmsPose>[] = [
  {t: 0, v: 'arms_peace'},
  {t: 7.95, v: 'arms_thinking'},
  {t: 23.2, v: 'arms_point'},
  {t: 28.38, v: 'arms_idle'},
  {t: 29.76, v: 'arms_cheerful'},
  {t: 37.22, v: 'arms_wave'},
  {t: 39.15, v: 'arms_peace'},
];
// ---- Mata: open -> surprised -> happy_arc (+ variasi untuk komedi) ------------------
export const eyesTrack: Key<EyesPose>[] = [
  {t: 0, v: 'eyes_open'},
  {t: 6.96, v: 'eyes_surprised'}, // "habis!"
  {t: 7.7, v: 'eyes_open'},
  {t: 10.37, v: 'eyes_surprised'}, // "jatuh"
  {t: 11.6, v: 'eyes_open'},
  {t: 12.19, v: 'eyes_closed'}, // menunduk
  {t: 12.9, v: 'eyes_open'},
  {t: 17.37, v: 'eyes_half'}, // "bersih mulus" curiga
  {t: 20.79, v: 'eyes_surprised'}, // "tersedot portal"
  {t: 22.7, v: 'eyes_open'},
  {t: 26.26, v: 'eyes_half'}, // mengintip kolong
  {t: 28.38, v: 'eyes_closed'}, // "tetap nihil"
  {t: 29.35, v: 'eyes_half'},
  {t: 29.76, v: 'eyes_happy_arc'}, // "Eh, besok paginya"
  {t: 31.82, v: 'eyes_surprised'}, // "muncul lagi"
  {t: 32.6, v: 'eyes_happy_arc'},
  {t: 34.89, v: 'eyes_surprised'}, // "tato coretan pulpen"
  {t: 35.9, v: 'eyes_happy_arc'},
  {t: 37.22, v: 'eyes_wink'}, // "Siapa yang ..."
  {t: 39.15, v: 'eyes_open'},
];
export const browsTrack: Key<BrowsPose>[] = [
  {t: 0, v: 'brows_neutral'},
  {t: 2.74, v: 'brows_raised'},
  {t: 4.4, v: 'brows_neutral'},
  {t: 6.96, v: 'brows_raised'},
  {t: 7.95, v: 'brows_neutral'},
  {t: 10.37, v: 'brows_raised'},
  {t: 12.9, v: 'brows_neutral'},
  {t: 20.79, v: 'brows_raised'},
  {t: 22.9, v: 'brows_neutral'},
  {t: 23.56, v: 'brows_raised'},
  {t: 28.38, v: 'brows_neutral'},
  {t: 29.76, v: 'brows_cheerful'},
  {t: 39.15, v: 'brows_neutral'},
];
// ---- Prop melayang (top: 255px) ----------------------------------------------------
export const propTrack: Key<PropKind>[] = [
  {t: 0, v: 'eraserQ'},
  {t: 7.95, v: 'eraserQ'},
  {t: 10.37, v: 'eraserFall'},
  {t: 12.4, v: 'poof'},
  {t: 12.9, v: 'none'},
  {t: 14.95, v: 'question'},
  {t: 20.79, v: 'portal'},
  {t: 23.2, v: 'magnifier'},
  {t: 29.5, v: 'none'},
  {t: 31.82, v: 'eraserDoodle'},
  {t: 39.15, v: 'eraserQ'},
];
export const DOODLE_AT = 34.89; // "tato"
export const CHAR_PLATFORM: Key<number>[] = []; // dicadangkan

// ---- Gerak jalan keliling (adegan 4) ---------------------------------------------------
export const WALK = {from: 23.2, to: 28.3};
export const walkX = {
  t: [23.2, 24.58, 25.29, 26.1, 27.3, 28.3],
  x: [0, 62, -62, -62, -62, 0],
};
// ---- Jongkok (squash) ---------------------------------------------------------------------
export const crouches = [
  {from: 12.19, to: 13.0}, // "menunduk"
  {from: 26.26, to: 27.3}, // "kolong kursi"
];
export const SHAKE_AT = 10.8; // eraser menyentuh lantai

export const pick = <T,>(track: Key<T>[], time: number): T => {
  let r = track[0].v;
  for (const k of track) {
    if (time >= k.t) r = k.v;
    else break;
  }
  return r;
};
export const pickKey = <T,>(track: Key<T>[], time: number): Key<T> => {
  let r = track[0];
  for (const k of track) {
    if (time >= k.t) r = k;
    else break;
  }
  return r;
};

// ---- SFX ---------------------------------------------------------------------------------------
export type Sfx = {t: number; file: string; vol: number};
const explicit: Sfx[] = [
  {t: 0.02, file: 'pop_cute', vol: 0.55}, // badge hook
  {t: 2.74, file: 'ding_question', vol: 0.45}, // "belum ada satu pun"
  {t: 7.85, file: 'whoosh_trans', vol: 0.5}, // transisi 1->2
  {t: 8.0, file: 'pop_cute', vol: 0.5},
  {t: 10.8, file: 'tuk', vol: 0.8}, // penghapus menyentuh lantai
  {t: 12.19, file: 'whoosh_trans', vol: 0.4}, // Boneng menunduk
  {t: 12.4, file: 'pop_cute', vol: 0.6}, // penghapus lenyap
  {t: 14.85, file: 'whoosh_trans', vol: 0.5}, // transisi 2->3
  {t: 15.0, file: 'pop_cute', vol: 0.5},
  {t: 15.16, file: 'ding_question', vol: 0.5}, // "Tapi anehnya,"
  {t: 20.79, file: 'magic_suck', vol: 0.65}, // portal gaib
  {t: 22.4, file: 'sparkle_chime', vol: 0.35},
  {t: 23.1, file: 'whoosh_trans', vol: 0.5}, // transisi 3->4
  {t: 23.25, file: 'pop_cute', vol: 0.5},
  {t: 24.58, file: 'boing_fun', vol: 0.45}, // ke kanan
  {t: 25.29, file: 'boing_fun', vol: 0.45}, // ke kiri
  {t: 26.26, file: 'whoosh_trans', vol: 0.35}, // ke kolong
  {t: 28.45, file: 'wah_wah', vol: 0.65}, // tetap nihil
  {t: 29.4, file: 'whoosh_trans', vol: 0.5}, // transisi 4->5
  {t: 29.55, file: 'pop_cute', vol: 0.5},
  {t: 31.82, file: 'sparkle_chime', vol: 0.65}, // penghapus muncul lagi
  {t: 33.08, file: 'pop_cute', vol: 0.5}, // teman sebangku muncul
  {t: 34.89, file: 'scribble', vol: 0.55}, // tato coretan pulpen
  {t: 36.2, file: 'giggle_blip', vol: 0.5},
  {t: 37.22, file: 'ding_question', vol: 0.5}, // pertanyaan penutup
  {t: 39.1, file: 'whoosh_trans', vol: 0.35}, // jembatan loop
];
const autoFrom = <T extends string>(track: Key<T>[], fn: (v: T, prev: T) => Sfx | null): Sfx[] => {
  const out: Sfx[] = [];
  for (let i = 1; i < track.length; i++) {
    const s = fn(track[i].v, track[i - 1].v);
    if (s) out.push({...s, t: track[i].t + s.t});
  }
  return out;
};
const autoSfx: Sfx[] = [
  ...autoFrom(armsTrack, () => ({t: 0.03, file: 'boing_fun', vol: 0.4})),
  ...autoFrom(eyesTrack, (v) =>
    v === 'eyes_surprised'
      ? {t: 0.05, file: 'gasp_cute', vol: 0.45}
      : v === 'eyes_happy_arc' || v === 'eyes_wink'
      ? {t: 0.05, file: 'giggle_blip', vol: 0.3}
      : {t: 0.05, file: 'pop_cute', vol: 0.25},
  ),
];
// Langkah kaki selama berjalan (setiap 12 frame)
const stepSfx: Sfx[] = [];
for (let f = Math.round(WALK.from * 30) + 6; f < WALK.to * 30; f += 12) {
  const t = f / 30;
  const crouching = crouches.some((c) => t >= c.from && t <= c.to);
  const moving = t < 26.1 || t > 27.3;
  if (!crouching && moving) stepSfx.push({t, file: 'step_blip', vol: 0.22});
}
export const sfxEvents: Sfx[] = [...explicit, ...autoSfx, ...stepSfx].sort((a, b) => a.t - b.t);

// ---- Lip-sync -----------------------------------------------------------------------------------------
const wordVis = captions.map((c) => ({
  s: c.startMs / 1000,
  e: c.endMs / 1000,
  v: wordToIndonesianVisemes(c.text),
}));
export const mouthAt = (t: number): Viseme => {
  for (const w of wordVis) {
    if (t >= w.s && t < w.e + 0.04) {
      const p = Math.min(0.999, Math.max(0, (t - w.s) / Math.max(0.05, w.e - w.s)));
      return w.v[Math.floor(p * w.v.length)];
    }
  }
  return 'mouth_smile';
};
