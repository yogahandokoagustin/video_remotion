import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import type { StudioTheme } from '../data/storyboard';

const THEME_PALETTES: Record<
  StudioTheme,
  { bgTop: string; bgBottom: string; glow: string; grid: string; cube: string }
> = {
  sky: {
    bgTop: '#0B192C',
    bgBottom: '#1E3A5F',
    glow: 'rgba(56, 189, 248, 0.28)',
    grid: 'rgba(148, 163, 184, 0.14)',
    cube: '#38BDF8',
  },
  amber: {
    bgTop: '#1C1410',
    bgBottom: '#3D2614',
    glow: 'rgba(250, 204, 21, 0.25)',
    grid: 'rgba(251, 191, 36, 0.13)',
    cube: '#FACC15',
  },
  forest: {
    bgTop: '#071F18',
    bgBottom: '#114232',
    glow: 'rgba(34, 197, 94, 0.28)',
    grid: 'rgba(74, 222, 128, 0.14)',
    cube: '#4ADE80',
  },
};

export const VoxelStudioBackground: React.FC<{ theme: StudioTheme }> = ({ theme }) => {
  const frame = useCurrentFrame();
  const pal = THEME_PALETTES[theme];

  // Partikel kubus voxel melayang deterministik
  const particles = Array.from({ length: 14 }, (_, i) => {
    const x = ((i * 173 + 60) % 960) + 40;
    const baseY = ((i * 211 + 100) % 1650) + 80;
    const y = baseY - ((frame * (0.7 + (i % 3) * 0.35)) % 220);
    const size = 18 + (i % 4) * 9;
    const rot = (frame * (0.4 + (i % 2) * 0.3) + i * 27) % 360;
    return { x, y, size, rot, opacity: 0.12 + (i % 3) * 0.06 };
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${pal.bgTop} 0%, ${pal.bgBottom} 100%)`,
        overflow: 'hidden',
      }}
    >
      {/* Radial Studio Spotlight */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '42%',
          width: 980,
          height: 980,
          transform: 'translate(-50%, -50%)',
          background: `radial-gradient(circle, ${pal.glow} 0%, rgba(0,0,0,0) 68%)`,
        }}
      />

      {/* Lantai Grid Perspektif Voxel */}
      <div
        style={{
          position: 'absolute',
          left: -200,
          right: -200,
          bottom: -140,
          height: 760,
          backgroundImage: `
            linear-gradient(${pal.grid} 2px, transparent 2px),
            linear-gradient(90deg, ${pal.grid} 2px, transparent 2px)
          `,
          backgroundSize: '72px 72px',
          backgroundPosition: `0px ${(frame * 1.4) % 72}px`,
          transform: 'perspective(580px) rotateX(62deg)',
          transformOrigin: 'center bottom',
          opacity: 0.85,
        }}
      />

      {/* Partikel Kubus Voxel Melayang */}
      {particles.map((p, idx) => (
        <div
          key={idx}
          style={{
            position: 'absolute',
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            backgroundColor: pal.cube,
            opacity: p.opacity,
            transform: `rotate(${p.rot}deg)`,
            boxShadow: `6px 6px 0px rgba(0,0,0,0.22)`,
          }}
        />
      ))}
    </AbsoluteFill>
  );
};
