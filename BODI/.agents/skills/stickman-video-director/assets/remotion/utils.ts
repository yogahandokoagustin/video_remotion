export const W = 1080;
export const H = 1920;
export const FPS = 30;
export const SCENE_FRAMES = 300;
export const GROUND_Y = 1330;
export const HORIZON = 900;
export const CS = 1.5; // skala karakter
export const X0 = -1300;
export const XW = W + 4400;

export const clamp01 = (t: number) => Math.max(0, Math.min(1, t));
export const ease = (t: number) => {
  const x = clamp01(t);
  return x * x * (3 - 2 * x);
};
/** 0..1 dengan easing antara frame a dan b */
export const prog = (f: number, a: number, b: number) => ease((f - a) / (b - a));
/** interpolasi LINEAR (kecepatan konstan) - dipakai untuk gerak berjalan agar kaki tidak meluncur */
export const lin = (f: number, a: number, b: number, v0: number, v1: number) =>
  v0 + (v1 - v0) * clamp01((f - a) / (b - a));
/** interpolasi v0 -> v1 antara frame a dan b */
export const lerp = (f: number, a: number, b: number, v0: number, v1: number) =>
  v0 + (v1 - v0) * prog(f, a, b);

/** interpolasi halus antar keyframe: track(f, [[frame, nilai], ...]) */
export const track = (f: number, keys: [number, number][]) => {
  if (f <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) {
    if (f <= keys[i + 1][0]) {
      const [f0, v0] = keys[i];
      const [f1, v1] = keys[i + 1];
      return v0 + (v1 - v0) * ease((f - f0) / (f1 - f0));
    }
  }
  return keys[keys.length - 1][1];
};
