export type CameraMode = 'presenter' | 'diorama';
export type StudioTheme = 'sky' | 'amber' | 'forest';
export type ArmPose = 'idle' | 'wave' | 'point' | 'cheerful' | 'thinking' | 'jump';
export type EyeExpr = 'open' | 'happy_arc' | 'surprised' | 'wink';
export type BrowExpr = 'neutral' | 'raised' | 'cheerful';

export interface StoryBeat {
  id: 'D01-C1' | 'D01-C2' | 'D01-C3' | 'D01-C4' | 'D01-C5' | 'D01-C6';
  stage: string;
  startMs: number;
  endMs: number;
  cameraMode: CameraMode;
  studioTheme: StudioTheme;
  bodiArm: ArmPose;
  bodiEye: EyeExpr;
  bodiBrow: BrowExpr;
  bodiJump?: boolean;
  bubbleText: string;
  bubbleColor: 'yellow' | 'blue' | 'white' | 'green' | 'gold';
  bubbleTiltDeg: number;
  bubbleAppearOffsetMs: number;
  sfxOnEnter: 'sfx_pop.wav' | 'sfx_whoosh.wav' | 'sfx_sparkle.wav' | 'sfx_boing.wav' | 'sfx_tumble.wav';
  sfxOnBubble?: 'sfx_pop.wav' | 'sfx_sparkle.wav' | 'sfx_boing.wav';
}

export const VIDEO_CONFIG = {
  width: 1080,
  height: 1920,
  fps: 30,
  audioDurationMs: 58752,
  totalFrames: 1763,
  hardCutFrames: 10, // Hard cut hitam di 0.33 detik terakhir tanpa CTA
};

export const STORY_BEATS: StoryBeat[] = [
  {
    id: 'D01-C1',
    stage: 'Hook 3 Detik Pertama',
    startMs: 0,
    endMs: 9000,
    cameraMode: 'diorama',
    studioTheme: 'amber',
    bodiArm: 'point',
    bodiEye: 'surprised',
    bodiBrow: 'raised',
    bubbleText: '24 TAHUN?!',
    bubbleColor: 'yellow',
    bubbleTiltDeg: -3,
    bubbleAppearOffsetMs: 4200,
    sfxOnEnter: 'sfx_pop.wav',
    sfxOnBubble: 'sfx_boing.wav',
  },
  {
    id: 'D01-C2',
    stage: 'Setup & Konflik',
    startMs: 9000,
    endMs: 18960,
    cameraMode: 'diorama',
    studioTheme: 'sky',
    bodiArm: 'thinking',
    bodiEye: 'open',
    bodiBrow: 'neutral',
    bubbleText: 'SKP SANGAT BAIK',
    bubbleColor: 'blue',
    bubbleTiltDeg: 2.5,
    bubbleAppearOffsetMs: 3200,
    sfxOnEnter: 'sfx_whoosh.wav',
    sfxOnBubble: 'sfx_pop.wav',
  },
  {
    id: 'D01-C3',
    stage: 'Ejekan Otoritas',
    startMs: 18960,
    endMs: 27240,
    cameraMode: 'presenter',
    studioTheme: 'amber',
    bodiArm: 'cheerful',
    bodiEye: 'open',
    bodiBrow: 'raised',
    bubbleText: 'CARI JALAN SUSAH?',
    bubbleColor: 'white',
    bubbleTiltDeg: -2.5,
    bubbleAppearOffsetMs: 4800,
    sfxOnEnter: 'sfx_whoosh.wav',
    sfxOnBubble: 'sfx_pop.wav',
  },
  {
    id: 'D01-C4',
    stage: 'Jembatan Namun Masalahnya & Analogi',
    startMs: 27240,
    endMs: 39888,
    cameraMode: 'diorama',
    studioTheme: 'sky',
    bodiArm: 'point',
    bodiEye: 'surprised',
    bodiBrow: 'raised',
    bubbleText: 'AK KONVERSI: 16–24 TAHUN',
    bubbleColor: 'white',
    bubbleTiltDeg: 2,
    bubbleAppearOffsetMs: 8500,
    sfxOnEnter: 'sfx_whoosh.wav',
    sfxOnBubble: 'sfx_pop.wav',
  },
  {
    id: 'D01-C5',
    stage: 'Payoff & Jalur Ekspres AK Prestasi',
    startMs: 39888,
    endMs: 49728,
    cameraMode: 'diorama',
    studioTheme: 'forest',
    bodiArm: 'cheerful',
    bodiEye: 'happy_arc',
    bodiBrow: 'cheerful',
    bubbleText: 'AK PRESTASI: 10 TAHUN!',
    bubbleColor: 'green',
    bubbleTiltDeg: -3,
    bubbleAppearOffsetMs: 2400,
    sfxOnEnter: 'sfx_sparkle.wav',
    sfxOnBubble: 'sfx_sparkle.wav',
  },
  {
    id: 'D01-C6',
    stage: 'Hard Cut Climax',
    startMs: 49728,
    endMs: 58752,
    cameraMode: 'presenter',
    studioTheme: 'forest',
    bodiArm: 'jump',
    bodiEye: 'happy_arc',
    bodiBrow: 'cheerful',
    bodiJump: true,
    bubbleText: 'PROFESOR (10 TAHUN)',
    bubbleColor: 'gold',
    bubbleTiltDeg: 2.5,
    bubbleAppearOffsetMs: 3500,
    sfxOnEnter: 'sfx_tumble.wav',
    sfxOnBubble: 'sfx_sparkle.wav',
  },
];
