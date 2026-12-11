import type {ArmPose, BrowKind, EyeKind} from './BonengRig';
import {msToFrame, track} from './utils';

/** Awal tiap adegan (ms) = tengah jeda napas antar kalimat pada narasi.mp3. */
export const SCENE_START_MS = [0, 6600, 13370, 19600, 26570];
export const SCENE_FRAMES = SCENE_START_MS.map(msToFrame); // [0,198,401,588,797]
export const sceneAt = (frame: number) => {
  let s = 0;
  SCENE_FRAMES.forEach((f, i) => {
    if (frame >= f) s = i;
  });
  return s;
};

/** Momen penting (ms) yang jadi jangkar kamera, prop, dan SFX. */
export const RIP_MS = 24050; // "bret!"
export const RIP_FRAME = msToFrame(RIP_MS);
export const SLIDE_START_FRAME = msToFrame(27600); // "langsung meluncur"
export const SLIDE_END_FRAME = msToFrame(30460); // "kolong"

// ---------------------------------------------------------------- pose & ekspresi
export type Pose = {ms: number; arms: ArmPose; eyes: EyeKind; brows: BrowKind; walking: boolean};
const P = (ms: number, arms: ArmPose, eyes: EyeKind, brows: BrowKind, walking = false): Pose => ({ms, arms, eyes, brows, walking});

/** Hanya memakai aset rig yang benar-benar ada (6 pose lengan, 6 mata, 3 alis). */
export const POSES: Pose[] = [
  // C1 Hook: arms_cheerful, eyes_surprised, brows_raised
  P(0, 'cheerful', 'surprised', 'raised'),
  P(4200, 'cheerful', 'half', 'raised'), // "bom waktu" -> tegang
  P(5160, 'cheerful', 'surprised', 'raised'), // "meledak"
  // C2 Eskalasi: body_walk, cheerful, surprised
  P(6600, 'cheerful', 'surprised', 'raised', true),
  P(8100, 'cheerful', 'half', 'raised', true), // keringat dingin
  P(9400, 'cheerful', 'surprised', 'raised', true),
  // C3 Klimaks aksi: arms_idle, eyes_open, brows_neutral
  P(13370, 'idle', 'open', 'neutral', true),
  P(16140, 'thinking', 'half', 'neutral', true), // "menghindari" -> mikir
  P(17810, 'idle', 'open', 'neutral', true),
  P(18000, 'idle', 'surprised', 'raised', true), // "ayam"
  P(18950, 'idle', 'open', 'neutral', true),
  // C4 Twist setup
  P(19600, 'idle', 'open', 'neutral', true),
  P(22100, 'idle', 'half', 'raised', false), // sampai teras, dengar sesuatu
  P(24050, 'cheerful', 'surprised', 'raised', false), // bret! (arms_surprised tidak ada di rig -> arms_cheerful)
  // C5 Punchline & loop
  P(26570, 'cheerful', 'surprised', 'raised', false),
  P(28440, 'idle', 'half', 'neutral', false), // bengong
  P(31000, 'thinking', 'happy_arc', 'cheerful', false), // pasrah tersenyum
  P(33720, 'thinking', 'wink', 'cheerful', false), // kedip ajak loop
];
export const poseAt = (ms: number): Pose => {
  let p = POSES[0];
  for (const q of POSES) if (ms >= q.ms) p = q;
  return p;
};

// ---------------------------------------------------------------- SFX (lucu) di tiap transisi & ekspresi
export type SfxName =
  | 'pop_cute' | 'water_drip' | 'stretch_squeak' | 'tiptoe_pluck' | 'rip_tear' | 'whoosh_trans'
  | 'boing_fun' | 'sparkle_chime' | 'slide_whistle' | 'gulp' | 'cluck' | 'sad_trombone' | 'gasp_squeak' | 'bonk';
export type SfxCue = {ms: number; name: SfxName; vol?: number};
export const SFX: SfxCue[] = [
  // C1
  {ms: 30, name: 'pop_cute'},
  {ms: 2950, name: 'water_drip'},
  {ms: 4200, name: 'gulp'},
  {ms: 5160, name: 'gasp_squeak'},
  {ms: 5700, name: 'water_drip', vol: 0.45},
  // transisi 1 -> 2
  {ms: 6350, name: 'whoosh_trans', vol: 0.5},
  {ms: 6630, name: 'pop_cute'},
  // C2
  {ms: 8100, name: 'gulp'},
  {ms: 9450, name: 'water_drip'},
  {ms: 11250, name: 'stretch_squeak', vol: 0.5},
  {ms: 12630, name: 'boing_fun'},
  // transisi 2 -> 3
  {ms: 13120, name: 'whoosh_trans', vol: 0.5},
  {ms: 13400, name: 'pop_cute'},
  // C3
  {ms: 14000, name: 'tiptoe_pluck', vol: 0.45},
  {ms: 14700, name: 'tiptoe_pluck', vol: 0.45},
  {ms: 15400, name: 'tiptoe_pluck', vol: 0.45},
  {ms: 16140, name: 'pop_cute'},
  {ms: 16900, name: 'tiptoe_pluck', vol: 0.45},
  {ms: 17600, name: 'tiptoe_pluck', vol: 0.45},
  {ms: 18000, name: 'cluck'},
  {ms: 18050, name: 'gasp_squeak', vol: 0.45},
  // transisi 3 -> 4
  {ms: 19350, name: 'whoosh_trans', vol: 0.5},
  {ms: 19630, name: 'pop_cute'},
  // C4
  {ms: 20250, name: 'tiptoe_pluck', vol: 0.45}, // langkah 1
  {ms: 20750, name: 'tiptoe_pluck', vol: 0.45}, // langkah 2
  {ms: 22360, name: 'gulp'},
  {ms: 23300, name: 'sparkle_chime', vol: 0.35}, // "keramat"
  {ms: 24050, name: 'rip_tear', vol: 0.75}, // bret!
  {ms: 24080, name: 'gasp_squeak'},
  {ms: 24600, name: 'bonk'}, // es batu mendarat
  {ms: 25000, name: 'boing_fun'},
  // transisi 4 -> 5
  {ms: 26320, name: 'whoosh_trans', vol: 0.5},
  {ms: 26600, name: 'pop_cute'},
  // C5
  {ms: 27600, name: 'slide_whistle'},
  {ms: 28440, name: 'gulp', vol: 0.4},
  {ms: 29110, name: 'sparkle_chime', vol: 0.4}, // "atlet"
  {ms: 30460, name: 'gasp_squeak', vol: 0.45},
  {ms: 30800, name: 'bonk'},
  {ms: 31000, name: 'sad_trombone', vol: 0.3},
  {ms: 33250, name: 'sparkle_chime', vol: 0.35},
  {ms: 33730, name: 'pop_cute'},
];

// ---------------------------------------------------------------- teks pill di layar ([ON SCREEN] panduan)
export const BADGES = [
  {fromMs: 4210, toMs: 6350, text: 'bawa bom waktu'},
  {fromMs: 11270, toMs: 13100, text: 'melar kayak ketapel'},
  {fromMs: 14290, toMs: 18700, text: 'mode jalan jinjit'},
  {fromMs: 23210, toMs: 26150, text: 'suara keramat: bret!'},
  {fromMs: 27000, toMs: 31140, text: 'sisa gagang plastik'},
];

// ---------------------------------------------------------------- kamera
export type Cam = {cx: number; cy: number; s: number; rot: number};
export const cameraAt = (f: number): Cam => {
  const sc = SCENE_FRAMES;
  if (f < sc[1]) {
    // C1: Medium Shot -> Zoom-In dramatis ke tetesan air (+-3 dtk)
    return {
      s: track(f, [[0, 1], [62, 1], [102, 1.45], [150, 1.5], [194, 1]]),
      cx: 540,
      cy: track(f, [[0, 960], [62, 960], [102, 690], [150, 700], [194, 960]]),
      rot: 0,
    };
  }
  if (f < sc[2]) {
    // C2: Close-Up wajah keringat dingin + Zoom-In ke plastik makin tipis
    return {
      s: track(f, [[sc[1], 1], [250, 1.3], [330, 1.38], [385, 1.55], [397, 1]]),
      cx: 540,
      cy: track(f, [[sc[1], 960], [250, 900], [330, 850], [385, 740], [397, 960]]),
      rot: 0,
    };
  }
  if (f < sc[3]) {
    // C3: Low-Angle Wide Shot mengikuti langkah kaki berjinjit
    return {
      s: track(f, [[sc[2], 1], [430, 1.3], [570, 1.3], [585, 1]]),
      cx: track(f, [[sc[2], 540], [430, 540], [500, 585], [570, 540]]),
      cy: track(f, [[sc[2], 960], [430, 1180], [570, 1180], [585, 960]]),
      rot: track(f, [[sc[2], 0], [430, -2.2], [570, -2.2], [585, 0]]),
    };
  }
  if (f < sc[4]) {
    // C4: tegang -> Crash Zoom-In ke plastik robek -> ikuti es batu jatuh
    return {
      s: track(f, [[sc[3], 1], [700, 1.1], [RIP_FRAME - 1, 1.12], [RIP_FRAME + 4, 1.75], [RIP_FRAME + 26, 1.75], [RIP_FRAME + 48, 1.15], [sc[4] - 1, 1.12]]),
      cx: 540,
      cy: track(f, [[sc[3], 960], [RIP_FRAME - 1, 1000], [RIP_FRAME + 4, 600], [RIP_FRAME + 26, 640], [RIP_FRAME + 48, 1180], [sc[4] - 1, 1230]]),
      rot: 0,
    };
  }
  // C5: Zoom-Out cepat ke Boneng bengong, lalu dorong pelan
  return {
    s: track(f, [[sc[4], 1.5], [sc[4] + 30, 1], [940, 1], [1020, 1.08]]),
    cx: 540,
    cy: track(f, [[sc[4], 1230], [sc[4] + 30, 960], [940, 960], [1020, 1060]]),
    rot: 0,
  };
};
