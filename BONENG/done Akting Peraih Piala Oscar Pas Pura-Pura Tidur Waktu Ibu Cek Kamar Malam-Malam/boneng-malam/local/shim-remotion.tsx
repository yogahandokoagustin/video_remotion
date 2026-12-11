// Shim kecil API `remotion` HANYA untuk render lokal (npm tidak tersedia di sandbox ini).
// Proyek asli memakai paket `remotion` resmi; shim ini meniru semantik useCurrentFrame/Sequence/AbsoluteFill/Img/staticFile.
import React, {createContext, useContext} from 'react';

const FrameCtx = createContext<number>(0);
export const FrameProvider = FrameCtx.Provider;
export const useCurrentFrame = () => useContext(FrameCtx);
export const useVideoConfig = () => ({fps: 30, width: 720, height: 1280, durationInFrames: 1154, id: 'BonengPuraPuraTidur'});
export const staticFile = (p: string) => `/${p}`;
export const AbsoluteFill: React.FC<{style?: React.CSSProperties; children?: React.ReactNode}> = ({style, children}) => (
  <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', ...style}}>{children}</div>
);
export const Sequence: React.FC<{from?: number; durationInFrames?: number; children?: React.ReactNode}> = ({from = 0, durationInFrames = Infinity, children}) => {
  const f = useContext(FrameCtx);
  if (f < from || f >= from + durationInFrames) return null;
  return <FrameCtx.Provider value={f - from}>{children}</FrameCtx.Provider>;
};
export const Audio: React.FC<any> = () => null; // audio dicampur ffmpeg pada render lokal
export const Img: React.FC<React.ImgHTMLAttributes<HTMLImageElement>> = (p) => <img {...p} />;
export const Composition = () => null;
export const registerRoot = () => {};
