import React from 'react';
import {spring, useCurrentFrame, useVideoConfig, interpolate} from 'remotion';
import {FONT} from './font';

export const Caption: React.FC<{text: string; from: number}> = ({text, from}) => {
  const f = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  if (f < from) return null;
  const s = spring({frame: f - from, fps, config: {damping: 9, stiffness: 210, mass: 0.55}});
  const out = interpolate(f, [durationInFrames - 14, durationInFrames - 4], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const size = Math.min(112, Math.floor(940 / (text.length * 0.66)));
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: 1470,
        textAlign: 'center',
        fontFamily: FONT,
        fontWeight: 800,
        fontSize: size,
        color: '#ffffff',
        whiteSpace: 'nowrap',
        transform: `scale(${s}) rotate(${(1 - s) * -6}deg)`,
        opacity: out,
        WebkitTextStroke: `${Math.round(size * 0.13)}px #000`,
        paintOrder: 'stroke fill',
        textShadow: '0 8px 0 rgba(0,0,0,0.45)',
      }}
    >
      {text}
    </div>
  );
};
