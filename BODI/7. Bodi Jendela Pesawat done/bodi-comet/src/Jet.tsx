import React from 'react';
import {hash} from './Env';

export {hash};

const WIN_X = [-170, -122, -74, -26, 22, 70, 118, 166];

const Body: React.FC<{crack: number; hot: number; frame: number}> = ({crack, hot, frame}) => (
  <g>
    <polygon points="-250,-35 -310,-150 -250,-150 -190,-35" fill="#c9d0da" stroke="#8b95a3" strokeWidth={4} />
    <polygon points="-60,8 120,8 40,170 -140,170" fill="#b8c0cc" stroke="#8b95a3" strokeWidth={4} />
    <ellipse cx={-20} cy={80} rx={48} ry={15} fill="#9aa3b0" stroke="#6b7480" strokeWidth={3} />
    <ellipse cx={-52} cy={122} rx={48} ry={15} fill="#9aa3b0" stroke="#6b7480" strokeWidth={3} />
    <path d="M -280 0 Q -280 -40 -200 -42 L 180 -42 Q 262 -32 282 0 Q 262 32 180 40 L -200 40 Q -280 32 -280 0 Z" fill="#dde2ea" stroke="#8b95a3" strokeWidth={5} />
    <rect x={-270} y={14} width={540} height={8} fill="#2b6cb0" />
    <polygon points="212,-26 252,-12 252,-2 212,-2" fill="#2b3a52" />
    {WIN_X.map((x, i) => (
      <g key={x}>
        <rect x={x} y={-20} width={26} height={26} fill="#2b3a52" stroke="#6b7480" strokeWidth={3} />
        {crack > 0 && (i === 2 || i === 5) && (
          <g opacity={crack}>
            <circle cx={x} cy={-20} r={16 + 8 * Math.sin(frame * 0.5)} fill="rgba(255,60,50,0.55)" />
            <polyline points={`${x},-20 ${x - 14},-34 ${x - 6},-44 ${x - 24},-56`} fill="none" stroke="#ff3b30" strokeWidth={4} strokeLinecap="round" />
          </g>
        )}
      </g>
    ))}
    {hot > 0 && <ellipse cx={-286} cy={0} rx={22} ry={18} fill="rgba(255,200,120,0.35)" opacity={hot} />}
  </g>
);

/** De Havilland Comet 1954 tampak samping; split memecah fuselage di tengah, crack = retakan di sudut jendela */
export const Comet: React.FC<{x: number; y: number; s?: number; flip?: number; split?: number; crack?: number; frame?: number; uid: string; rot?: number; a?: number}> = ({x, y, s = 1, flip = 1, split = 0, crack = 0, frame = 0, uid, rot = 0, a = 1}) => (
  <g opacity={a} transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip * s} ${s})`}>
    <defs>
      <clipPath id={`cl${uid}`}>
        <rect x={-400} y={-400} width={400} height={900} />
      </clipPath>
      <clipPath id={`cr${uid}`}>
        <rect x={0} y={-400} width={400} height={900} />
      </clipPath>
    </defs>
    {split <= 0 ? (
      <Body crack={crack} hot={1} frame={frame} />
    ) : (
      <g>
        <g clipPath={`url(#cl${uid})`} transform={`translate(${-split * 90} ${split * 40}) rotate(${-split * 14})`}>
          <Body crack={crack} hot={1} frame={frame} />
        </g>
        <g clipPath={`url(#cr${uid})`} transform={`translate(${split * 90} ${-split * 20}) rotate(${split * 10})`}>
          <Body crack={crack} hot={1} frame={frame} />
        </g>
        <circle cx={0} cy={0} r={60 * Math.max(0, 1 - split * 1.2)} fill="#fff3c0" opacity={0.8} />
      </g>
    )}
  </g>
);
