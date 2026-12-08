import React from 'react';
import {H, HORIZON, X0, XW} from './utils';

const hash = (a: number, b: number) => {
  const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return s - Math.floor(s);
};

export const FloorGrid: React.FC<{base: string; lines: string}> = ({base, lines}) => {
  const bottom = H + 600;
  const els: React.ReactNode[] = [];
  for (let i = -25; i <= 25; i++) els.push(<line key={`r${i}`} x1={540 + i * 28} y1={HORIZON} x2={540 + i * 340} y2={bottom} stroke={lines} strokeWidth={3} opacity={0.5} />);
  for (let k = 0; k < 12; k++) {
    const t = (k + 0.5) / 12;
    const y = HORIZON + (bottom - HORIZON) * t * t;
    els.push(<line key={`b${k}`} x1={X0} x2={X0 + XW} y1={y} y2={y} stroke={lines} strokeWidth={2 + t * 5} opacity={0.45} />);
  }
  return (
    <g>
      <rect x={X0} y={HORIZON} width={XW} height={bottom - HORIZON} fill={base} />
      {els}
    </g>
  );
};

export const Rain: React.FC<{frame: number; amount: number; color?: string}> = ({frame, amount, color = 'rgba(200,225,255,0.65)'}) => {
  const n = Math.floor(90 * amount);
  const els: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const x = ((i * 97) % 1500) - 200;
    const y = ((i * 211 + frame * 34) % 2200) - 200;
    els.push(<line key={i} x1={x} y1={y} x2={x - 26} y2={y + 44} stroke={color} strokeWidth={3} strokeLinecap="round" />);
  }
  return <g>{els}</g>;
};

export const WindStreaks: React.FC<{frame: number; amount: number; y0?: number; y1?: number}> = ({frame, amount, y0 = 100, y1 = 1500}) => {
  const n = Math.floor(26 * amount);
  const els: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const y = y0 + ((i * 137) % (y1 - y0));
    const x = 1500 - (((i * 311 + frame * (22 + (i % 5) * 6)) % 2000) + 0);
    els.push(<line key={i} x1={x} y1={y} x2={x + 140 + (i % 4) * 40} y2={y} stroke="rgba(255,255,255,0.5)" strokeWidth={4} strokeLinecap="round" />);
  }
  return <g>{els}</g>;
};

export const StormSky: React.FC<{frame: number; cx?: number; cy?: number; flash?: number}> = ({frame, cx = 540, cy = 300, flash = 0}) => (
  <g>
    <defs>
      <linearGradient id="stormG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#141a26" />
        <stop offset="1" stopColor="#4d5c72" />
      </linearGradient>
    </defs>
    <rect x={X0} y={-900} width={XW} height={HORIZON + 904} fill="url(#stormG)" />
    {Array.from({length: 14}).map((_, i) => {
      const ang = (i * 27 + frame * 0.6) * (Math.PI / 180);
      const r = 140 + (i % 4) * 120;
      return <ellipse key={i} cx={cx + Math.cos(ang) * r} cy={cy + Math.sin(ang) * r * 0.45} rx={250} ry={66} fill="#222a38" opacity={0.78} transform={`rotate(${i * 8 + frame * 0.2} ${cx + Math.cos(ang) * r} ${cy + Math.sin(ang) * r * 0.45})`} />;
    })}
    {flash > 0 && <rect x={X0} y={-900} width={XW} height={HORIZON + 904} fill="#ffffff" opacity={flash * 0.6} />}
  </g>
);

/** Ruang peredam / dek observasi: kaca panorama, balok baja, lantai mengilap */
export const Interior: React.FC<{frame: number; storm?: boolean; flash?: number}> = ({frame, storm = false, flash = 0}) => {
  const sky: React.ReactNode[] = [];
  if (!storm) {
    for (let i = 0; i < 26; i++) {
      const w = 70 + hash(i, 1) * 90;
      const h = 120 + hash(i, 2) * 320;
      const x = -300 + i * 70;
      sky.push(<rect key={`s${i}`} x={x} y={1000 - h} width={w} height={h} fill="#10213f" />);
      for (let k = 0; k < 8; k++) sky.push(<rect key={`w${i}_${k}`} x={x + 8 + (k % 3) * 18} y={1000 - h + 14 + Math.floor(k / 3) * 34} width={8} height={12} fill={hash(i, k) > 0.4 ? '#ffd98a' : '#233a66'} />);
    }
  }
  return (
    <g>
      <defs>
        <linearGradient id="intWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#141b28" />
          <stop offset="1" stopColor="#2a3a52" />
        </linearGradient>
        <linearGradient id="nightG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b1733" />
          <stop offset="1" stopColor="#2c4a80" />
        </linearGradient>
        <linearGradient id="stormW" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3c4655" />
          <stop offset="1" stopColor="#8b98a8" />
        </linearGradient>
        <clipPath id="winClip">
          <rect x={-300} y={240} width={1700} height={760} />
        </clipPath>
      </defs>
      <rect x={X0} y={-900} width={XW} height={HORIZON + 904} fill="url(#intWall)" />
      <g clipPath="url(#winClip)">
        <rect x={-300} y={240} width={1700} height={760} fill={storm ? 'url(#stormW)' : 'url(#nightG)'} />
        {sky}
        {storm &&
          Array.from({length: 10}).map((_, i) => (
            <ellipse key={i} cx={((i * 260 - frame * 3) % 1900) - 300} cy={380 + (i % 3) * 120} rx={240} ry={60} fill="#2c3542" opacity={0.7} />
          ))}
        {storm && <Rain frame={frame} amount={1} color="rgba(220,235,255,0.55)" />}
        {flash > 0 && <rect x={-300} y={240} width={1700} height={760} fill="#ffffff" opacity={flash * 0.7} />}
      </g>
      {Array.from({length: 11}).map((_, i) => (
        <rect key={i} x={-300 + i * 170 - 6} y={240} width={12} height={760} fill="#0d131d" />
      ))}
      <rect x={-300} y={236} width={1700} height={10} fill="#0d131d" />
      <rect x={-300} y={620} width={1700} height={8} fill="#0d131d" opacity={0.7} />
      <rect x={-300} y={996} width={1700} height={14} fill="#0d131d" />
      <rect x={X0} y={-900} width={XW} height={1000} fill="#10151f" />
      {[-200, 300, 800, 1300].map((x) => (
        <rect key={x} x={x} y={-900} width={40} height={1100} fill="#1b2433" />
      ))}
      <polygon points="560,-200 840,-200 1080,1300 320,1300" fill="rgba(255,240,200,0.06)" />
      <FloorGrid base="#232c3b" lines="#3a4860" />
      <rect x={X0} y={HORIZON - 6} width={XW} height={12} fill="#0d131d" opacity={0.6} />
    </g>
  );
};

/** Lantai konstruksi lantai 88: rangka baja terbuka, langit malam */
export const Site: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <defs>
      <linearGradient id="siteSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#0c1424" />
        <stop offset="1" stopColor="#25406a" />
      </linearGradient>
    </defs>
    <rect x={X0} y={-900} width={XW} height={HORIZON + 904} fill="url(#siteSky)" />
    {Array.from({length: 40}).map((_, i) => (
      <rect key={i} x={-400 + i * 70} y={HORIZON - 40 - hash(i, 7) * 280} width={50 + hash(i, 8) * 30} height={400} fill="#0f1c33" />
    ))}
    {Array.from({length: 9}).map((_, i) => (
      <g key={i}>
        <rect x={-300 + i * 300} y={-900} width={34} height={HORIZON + 904} fill="#59606b" />
        <rect x={-300 + i * 300} y={-900} width={8} height={HORIZON + 904} fill="#7d8591" />
      </g>
    ))}
    <rect x={X0} y={180} width={XW} height={30} fill="#59606b" />
    <rect x={X0} y={640} width={XW} height={22} fill="#59606b" />
    {[120, 520, 920].map((x) => (
      <g key={x}>
        <line x1={x} y1={210} x2={x} y2={290} stroke="#222" strokeWidth={4} />
        <circle cx={x} cy={300} r={80} fill="rgba(255,235,170,0.22)" />
        <circle cx={x} cy={296} r={14} fill="#fff4c0" />
      </g>
    ))}
    <FloorGrid base="#6b7078" lines="#8a9099" />
    <rect x={X0} y={HORIZON - 6} width={XW} height={12} fill="#3e434a" opacity={0.6} />
    {Array.from({length: 24}).map((_, i) => (
      <polygon key={i} points={`${-300 + i * 120},1560 ${-260 + i * 120},1560 ${-240 + i * 120},1590 ${-280 + i * 120},1590`} fill={i % 2 ? '#ffd23f' : '#222'} />
    ))}
  </g>
);
