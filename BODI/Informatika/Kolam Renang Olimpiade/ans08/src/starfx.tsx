import React from 'react';
import {INK} from './world';

export const starPts = (R: number, r: number, n = 5) =>
  Array.from({length: n * 2})
    .map((_, i) => {
      const a = (Math.PI / n) * i - Math.PI / 2;
      const rr = i % 2 ? r : R;
      return `${Math.cos(a) * rr},${Math.sin(a) * rr}`;
    })
    .join(' ');

export const Star: React.FC<{x: number; y: number; R: number; fill?: string; rot?: number; opacity?: number; stroke?: boolean}> = ({x, y, R, fill = '#ffd23f', rot = 0, opacity = 1, stroke = false}) => (
  <polygon points={starPts(R, R * 0.45)} transform={`translate(${x} ${y}) rotate(${rot})`} fill={fill} opacity={opacity} stroke={stroke ? INK : 'none'} strokeWidth={stroke ? 5 : 0} strokeLinejoin="round" />
);

