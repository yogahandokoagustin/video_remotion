import React from 'react';

export const HoloPanel: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  a?: number;
  children?: React.ReactNode;
}> = ({x, y, w, h, a = 1, children}) => (
  <g opacity={a} transform={`translate(${x} ${y})`}>
    <rect width={w} height={h} rx={22} fill="rgba(20,50,90,0.35)" stroke="#3bb6ee" strokeWidth={3} />
    <rect x={-5} y={-5} width={w + 10} height={h + 10} rx={26} fill="none" stroke="#7fd8ff" strokeWidth={3} opacity={0.45} />
    {children}
  </g>
);
