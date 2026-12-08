export const FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const AUDIO_OFFSET = 0;
export const DEFAULT_DURATION_SEC = 52.5;

export type ArmPose =
  | "arms_idle"
  | "arms_wave"
  | "arms_point"
  | "arms_cheerful"
  | "arms_thinking"
  | "arms_jump";

export type EyeExpression =
  | "eyes_open"
  | "eyes_half"
  | "eyes_closed"
  | "eyes_happy_arc"
  | "eyes_surprised"
  | "eyes_wink";

export type BrowExpression =
  | "brows_neutral"
  | "brows_raised"
  | "brows_cheerful";

export type StudioTheme = "sky" | "forest" | "amber" | "tunnel";

export interface BubbleCalloutItem {
  text: string;
  appearAtRatio: number; // 0..1 di dalam durasi beat
  variant: "green" | "yellow" | "white";
  tiltDeg: number;
  x: number;
  y: number;
}

export interface ClipBeat {
  id: "C1" | "C2" | "C3" | "C4" | "C5" | "C6";
  code: string;
  stage: string;
  startRatio: number; // Proporsi 0..1 terhadap durasi asli narasi.mp3 (anti-drift!)
  endRatio: number;
  theme: StudioTheme;
  armPose: ArmPose;
  eyeExpression: EyeExpression;
  browExpression: BrowExpression;
  glassesGlint?: boolean;
  bodiJump?: boolean;
  propLayer?: "prop_magnifier" | "prop_dimpled_ball";
  pillBadge?: string;
  bubbles: BubbleCalloutItem[];
  sfxTransition: { file: string; label: string };
  sfxExpression: { ratioOffset: number; file: string; label: string };
}

// Kata penegasan yang otomatis berganti warna di TikTokCaptions (@remotion/captions)
export const EMPHASIS_WORD_COLORS: Record<string, string> = {
  mulus: "#facc15",
  setengah: "#4ade80",
  jarak: "#4ade80",
  "1848": "#facc15",
  licin: "#4ade80",
  bodi: "#4ade80",
  "336": "#facc15",
  tertawa: "#facc15",
  masalahnya: "#facc15",
  terlepas: "#f87171",
  ruang: "#f87171",
  hisap: "#f87171",
  "50": "#4ade80",
  persen: "#4ade80",
  dua: "#facc15",
  kali: "#facc15",
  jauh: "#4ade80",
};

export const CLIP_BEATS: ClipBeat[] = [
  {
    id: "C1",
    code: "ANS02-C1",
    stage: "Split Push-In bola mulus vs 336 dimple",
    startRatio: 0.0,
    endRatio: 0.155,
    theme: "forest",
    armPose: "arms_point",
    eyeExpression: "eyes_surprised",
    browExpression: "brows_raised",
    pillBadge: "50% vs 100%",
    bubbles: [
      { text: "BOLA MULUS = 50%", appearAtRatio: 0.28, variant: "yellow", tiltDeg: -3, x: 520, y: 980 },
      { text: "336 CEKUNGAN = 2X!", appearAtRatio: 0.68, variant: "green", tiltDeg: 2.5, x: 470, y: 1110 },
    ],
    sfxTransition: { file: "sfx/whack_pop.wav", label: "Golf Whack!" },
    sfxExpression: { ratioOffset: 0.22, file: "sfx/pop_bloop.wav", label: "Confident Point Pop!" },
  },
  {
    id: "C2",
    code: "ANS02-C2",
    stage: "Wide Shot bengkel bola 1848",
    startRatio: 0.155,
    endRatio: 0.34,
    theme: "amber",
    armPose: "arms_thinking",
    eyeExpression: "eyes_open",
    browExpression: "brows_raised",
    propLayer: "prop_magnifier",
    pillBadge: "BENGKEL 1848",
    bubbles: [
      { text: "LICIN SEPERTI KELERENG", appearAtRatio: 0.4, variant: "white", tiltDeg: -2.5, x: 90, y: 1340 },
    ],
    sfxTransition: { file: "sfx/whoosh_soft.wav", label: "Soft Whoosh" },
    sfxExpression: { ratioOffset: 0.2, file: "sfx/curious_slide.wav", label: "Curious Hmm? Slide" },
  },
  {
    id: "C3",
    code: "ANS02-C3",
    stage: "Medium Shot ruang uji (Pengrajin Tertawa)",
    startRatio: 0.34,
    endRatio: 0.525,
    theme: "amber",
    armPose: "arms_thinking",
    eyeExpression: "eyes_half",
    browExpression: "brows_neutral",
    propLayer: "prop_dimpled_ball",
    pillBadge: "336 CEKUNGAN",
    bubbles: [
      { text: "HAHAHA BOLA PENYOK!", appearAtRatio: 0.55, variant: "white", tiltDeg: 3, x: 470, y: 740 },
    ],
    sfxTransition: { file: "sfx/whip_pan.wav", label: "Whip-Pan" },
    sfxExpression: { ratioOffset: 0.45, file: "sfx/tick_scoff.wav", label: "Calm Eye-Roll Tick" },
  },
  {
    id: "C4",
    code: "ANS02-C4",
    stage: "Macro terowongan angin",
    startRatio: 0.525,
    endRatio: 0.71,
    theme: "tunnel",
    armPose: "arms_point",
    eyeExpression: "eyes_open",
    browExpression: "brows_raised",
    glassesGlint: true,
    pillBadge: "RUANG HISAP",
    bubbles: [
      { text: "TARIKAN VAKUM BESAR!", appearAtRatio: 0.6, variant: "yellow", tiltDeg: -3, x: 460, y: 740 },
    ],
    sfxTransition: { file: "sfx/bass_drop.wav", label: "0.3s Silence + Bass Drop" },
    sfxExpression: { ratioOffset: 0.16, file: "sfx/sparkle_chime.wav", label: "Glasses Glint Chime!" },
  },
  {
    id: "C5",
    code: "ANS02-C5",
    stage: "Cutaway analogi perahu",
    startRatio: 0.71,
    endRatio: 0.875,
    theme: "sky",
    armPose: "arms_cheerful",
    eyeExpression: "eyes_happy_arc",
    browExpression: "brows_cheerful",
    pillBadge: "-50% HAMBATAN",
    bubbles: [
      { text: "-50% HAMBATAN UDARA", appearAtRatio: 0.65, variant: "green", tiltDeg: 2.5, x: 470, y: 1120 },
    ],
    sfxTransition: { file: "sfx/water_whoosh.wav", label: "Water Ripple Whoosh" },
    sfxExpression: { ratioOffset: 0.6, file: "sfx/lightbulb_ding.wav", label: "Lightbulb Ding! + Wind Slice" },
  },
  {
    id: "C6",
    code: "ANS02-C6",
    stage: "Wide Shot jarak 2x -> Hard Cut",
    startRatio: 0.875,
    endRatio: 1.0,
    theme: "forest",
    armPose: "arms_jump",
    eyeExpression: "eyes_wink",
    browExpression: "brows_cheerful",
    bodiJump: true,
    pillBadge: "2X LEBIH JAUH",
    bubbles: [
      { text: "TERBANG 2X LEBIH JAUH!", appearAtRatio: 0.55, variant: "green", tiltDeg: -3, x: 450, y: 1080 },
    ],
    sfxTransition: { file: "sfx/thud_zing_cut.wav", label: "Thud! -> Zing! -> Hard Cut" },
    sfxExpression: { ratioOffset: 0.48, file: "sfx/boing_cheer.wav", label: "Bodi Victory Jump Boing!" },
  },
];
