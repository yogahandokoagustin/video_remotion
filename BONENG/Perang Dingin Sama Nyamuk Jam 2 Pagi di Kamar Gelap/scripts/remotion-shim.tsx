// Shim minimal API Remotion — HANYA untuk pratinjau lokal (esbuild + Playwright) saat npm install tidak tersedia.
// Proyek asli tetap memakai paket `remotion` resmi.
import React, {createContext, useContext} from 'react';
const FrameCtx = createContext(0);
export const __FrameProvider = FrameCtx.Provider;
export const useCurrentFrame = () => useContext(FrameCtx);
export const useVideoConfig = () => ({fps: 30, width: 1080, height: 1920, durationInFrames: (globalThis as any).__TOTAL || 1293, id: 'BonengNyamuk'});
export const AbsoluteFill: React.FC<any> = ({style, children, ...r}) => (
  <div style={{position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, display: 'flex', flexDirection: 'column', ...style}} {...r}>{children}</div>
);
export const Sequence: React.FC<any> = ({from = 0, durationInFrames = Infinity, children, layout}) => {
  const f = useCurrentFrame();
  const rel = f - from;
  if (rel < 0 || rel >= durationInFrames) return null;
  const inner = <FrameCtx.Provider value={rel}>{children}</FrameCtx.Provider>;
  return layout === 'none' ? inner : <AbsoluteFill>{inner}</AbsoluteFill>;
};
export const Audio: React.FC<any> = () => null;
export const staticFile = (s: string) => '/public/' + s;
export const delayRender = () => 0;
export const continueRender = () => {};
export const registerRoot = () => {};
export const Composition: React.FC<any> = () => null;
export const Img: React.FC<any> = (p) => <img {...p} />;
const ease = {
  linear: (t: number) => t,
  quad: (t: number) => t * t,
  cubic: (t: number) => t * t * t,
  sin: (t: number) => 1 - Math.cos((t * Math.PI) / 2),
  in: (f: (t: number) => number) => f,
  out: (f: (t: number) => number) => (t: number) => 1 - f(1 - t),
  inOut: (f: (t: number) => number) => (t: number) => (t < 0.5 ? f(t * 2) / 2 : 1 - f((1 - t) * 2) / 2),
  bezier: (x1: number, y1: number, x2: number, y2: number) => (t: number) => {
    let lo = 0, hi = 1, u = t;
    for (let i = 0; i < 24; i++) { u = (lo + hi) / 2; const x = 3 * (1 - u) ** 2 * u * x1 + 3 * (1 - u) * u * u * x2 + u ** 3; if (x < t) lo = u; else hi = u; }
    return 3 * (1 - u) ** 2 * u * y1 + 3 * (1 - u) * u * u * y2 + u ** 3;
  },
  back: (s = 1.70158) => (t: number) => t * t * ((s + 1) * t - s),
};
export const Easing = ease;
export function interpolate(input: number, inR: number[], outR: number[], o: any = {}) {
  const n = inR.length;
  let i = 0;
  while (i < n - 2 && input > inR[i + 1]) i++;
  let t = (input - inR[i]) / (inR[i + 1] - inR[i]);
  if (t < 0 && o.extrapolateLeft === 'clamp') t = 0;
  if (t > 1 && o.extrapolateRight === 'clamp') t = 1;
  if (o.easing) t = o.easing(Math.max(0, Math.min(1, t))) + (t < 0 ? t : t > 1 ? t - 1 : 0) * 0;
  return outR[i] + (outR[i + 1] - outR[i]) * t;
}
