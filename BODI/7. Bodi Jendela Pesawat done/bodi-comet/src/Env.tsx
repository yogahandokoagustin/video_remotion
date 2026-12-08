import React from 'react';
import {H, HORIZON, X0, XW} from './utils';

export const hash = (a: number, b: number) => {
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

export const Hills: React.FC<{c1: string; c2: string; base: number; amp: number; seed: number}> = ({c1, c2, base, amp, seed}) => {
  const pts: number[][] = [];
  for (let x = X0; x <= X0 + XW; x += 160) pts.push([x, base - 30 - hash(x / 160, seed) * amp]);
  const tris: React.ReactNode[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    tris.push(<polygon key={`a${i}`} points={`${pts[i][0]},${pts[i][1]} ${pts[i + 1][0]},${pts[i + 1][1]} ${pts[i][0]},${base}`} fill={c1} />);
    tris.push(<polygon key={`b${i}`} points={`${pts[i + 1][0]},${pts[i + 1][1]} ${pts[i + 1][0]},${base} ${pts[i][0]},${base}`} fill={c2} />);
  }
  return <g>{tris}</g>;
};

/** Tepi sungai Irwell (Manchester, 1831): langit hangat, perbukitan, sungai, tanggul batu di kedua ujung jembatan */
export const Riverside: React.FC<{frame: number}> = ({frame}) => {
  const ripples: React.ReactNode[] = [];
  for (let i = 0; i < 30; i++) {
    const x = ((i * 173 + frame * (1 + (i % 3) * 0.6)) % 1900) - 300;
    const y = 960 + ((i * 53) % 330);
    ripples.push(<line key={i} x1={x} y1={y} x2={x + 50 + (i % 4) * 14} y2={y} stroke="rgba(255,255,255,0.35)" strokeWidth={3} strokeLinecap="round" />);
  }
  const blocks = (x0: number, x1: number) => {
    const els: React.ReactNode[] = [];
    for (let y = 1110; y < 1330; y += 36) {
      els.push(<line key={`h${x0}${y}`} x1={x0} y1={y} x2={x1} y2={y} stroke="#6f7176" strokeWidth={3} opacity={0.7} />);
      for (let x = x0 + ((y / 36) % 2) * 30; x < x1; x += 60) els.push(<line key={`v${x0}${y}${x}`} x1={x} y1={y} x2={x} y2={y + 36} stroke="#6f7176" strokeWidth={3} opacity={0.6} />);
    }
    return els;
  };
  return (
    <g>
      <defs>
        <linearGradient id="rvSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fcdf5" />
          <stop offset="1" stopColor="#ffe9c2" />
        </linearGradient>
        <linearGradient id="rvWater" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6dc3e0" />
          <stop offset="1" stopColor="#2f7ea8" />
        </linearGradient>
      </defs>
      <rect x={X0} y={-900} width={XW} height={HORIZON + 904} fill="url(#rvSky)" />
      <circle cx={860} cy={520} r={190} fill="#fff4c9" opacity={0.3} />
      <circle cx={860} cy={520} r={110} fill="#fff4c9" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} fill="#ffffff" opacity={0.85}>
          <ellipse cx={((i * 520 + frame * 0.5) % 2600) - 500} cy={300 + (i % 3) * 110} rx={190} ry={44} />
          <ellipse cx={((i * 520 + frame * 0.5) % 2600) - 560} cy={272 + (i % 3) * 110} rx={100} ry={42} />
        </g>
      ))}
      <Hills c1="#9cc5a8" c2="#88b496" base={HORIZON} amp={150} seed={4} />
      <Hills c1="#7fb08a" c2="#6c9d78" base={HORIZON + 30} amp={70} seed={11} />
      {Array.from({length: 12}).map((_, i) => (
        <g key={i}>
          <rect x={250 + i * 52} y={860 - hash(i, 5) * 40} width={40} height={90} fill="#7b8aa0" />
          {i % 3 === 0 && <rect x={262 + i * 52} y={820 - hash(i, 5) * 40} width={10} height={44} fill="#5e6b80" />}
        </g>
      ))}
      <rect x={X0} y={940} width={XW} height={390} fill="url(#rvWater)" />
      {ripples}
      <rect x={X0} y={1090} width={220 - X0} height={240} fill="#8d8f93" />
      <rect x={1100} y={1090} width={X0 + XW - 1100} height={240} fill="#8d8f93" />
      {blocks(X0, 220)}
      {blocks(1100, X0 + XW)}
      <rect x={X0} y={1084} width={220 - X0} height={10} fill="#6aa84f" />
      <rect x={1100} y={1084} width={X0 + XW - 1100} height={10} fill="#6aa84f" />
    </g>
  );
};

export const Foreground: React.FC = () => (
  <g>
    <rect x={X0} y={1330} width={XW} height={H + 600} fill="#6aa84f" />
    <rect x={X0} y={1330} width={XW} height={92} fill="#b9a98c" />
    <rect x={X0} y={1330} width={XW} height={8} fill="#8f8165" opacity={0.6} />
    {Array.from({length: 60}).map((_, i) => (
      <polygon key={i} points={`${-300 + i * 70},1560 ${-292 + i * 70},1530 ${-284 + i * 70},1560`} fill={i % 2 ? '#528a3a' : '#7bbf5e'} />
    ))}
  </g>
);

/** Taman bermain hangat untuk analogi ayunan */
export const Park: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <defs>
      <linearGradient id="pkSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#bfe8ff" />
        <stop offset="1" stopColor="#fff0c8" />
      </linearGradient>
    </defs>
    <rect x={X0} y={-900} width={XW} height={HORIZON + 904} fill="url(#pkSky)" />
    <circle cx={880} cy={400} r={100} fill="#fff4c9" />
    {[0, 1, 2].map((i) => (
      <ellipse key={i} cx={((i * 600 + frame * 0.4) % 2200) - 300} cy={300 + i * 70} rx={170} ry={40} fill="#ffffff" opacity={0.9} />
    ))}
    <Hills c1="#a8d98f" c2="#92c97a" base={HORIZON} amp={140} seed={2} />
    {[-150, 120, 960, 1250].map((x, i) => (
      <g key={x} transform={`translate(${x} ${HORIZON + 10})`}>
        <rect x={-14} y={-150} width={28} height={150} fill="#8a5a33" />
        <circle cx={0} cy={-200} r={90} fill={i % 2 ? '#4fa04a' : '#5db255'} />
        <circle cx={-50} cy={-160} r={60} fill="#4fa04a" />
        <circle cx={55} cy={-165} r={62} fill="#5db255" />
      </g>
    ))}
    <FloorGrid base="#7cc062" lines="#5ea348" />
    {Array.from({length: 40}).map((_, i) => (
      <circle key={i} cx={-200 + ((i * 97) % 1500)} cy={1380 + ((i * 53) % 400)} r={7} fill={['#ff7aa8', '#ffd23f', '#ffffff', '#b58cff'][i % 4]} />
    ))}
  </g>
);

/** Laboratorium: dinding ubin, rak berisi labu, tanda peringatan, lantai abu-abu */
export const Lab: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <rect x={X0} y={-900} width={XW} height={HORIZON + 904} fill="#cfe6e3" />
    {Array.from({length: 40}).map((_, i) => (
      <line key={`v${i}`} x1={-600 + i * 120} y1={-900} x2={-600 + i * 120} y2={HORIZON} stroke="#aac9c5" strokeWidth={3} />
    ))}
    {Array.from({length: 18}).map((_, j) => (
      <line key={`h${j}`} x1={X0} y1={-800 + j * 120} x2={X0 + XW} y2={-800 + j * 120} stroke="#aac9c5" strokeWidth={3} />
    ))}
    {[80, 760, 1400].map((x, k) => (
      <g key={x}>
        <rect x={x} y={470} width={420} height={16} fill="#7a5a3a" stroke="#4a3520" strokeWidth={3} />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect x={x + 30 + i * 95} y={400 + (i % 2) * 10} width={44} height={70 - (i % 2) * 10} rx={8} fill={['#7fd0e8', '#ffd23f', '#9be3a0', '#e79bd0'][(i + k) % 4]} opacity={0.85} stroke="#4a6a72" strokeWidth={3} />
            <rect x={x + 42 + i * 95} y={380 + (i % 2) * 10} width={20} height={24} fill="#d9eef2" stroke="#4a6a72" strokeWidth={3} />
          </g>
        ))}
      </g>
    ))}
    <polygon points="580,230 660,230 620,170" fill="#ffd23f" stroke="#222" strokeWidth={6} />
    <rect x={613} y={190} width={14} height={26} fill="#222" />
    <circle cx={620} cy={224} r={6} fill="#222" />
    <FloorGrid base="#c8ccd2" lines="#aeb4bc" />
    <rect x={X0} y={HORIZON - 6} width={XW} height={12} fill="#8d939b" opacity={0.6} />
  </g>
);

/** Selat Puget 1940: langit mendung, pegunungan, air dingin berombak, daratan berbatu di depan */
export const Strait: React.FC<{frame: number; frontWater?: boolean}> = ({frame, frontWater = false}) => {
  const caps: React.ReactNode[] = [];
  for (let i = 0; i < 34; i++) {
    const x = ((i * 191 + frame * (2 + (i % 4))) % 2200) - 400;
    const y = 960 + ((i * 47) % 330);
    caps.push(<line key={i} x1={x} y1={y} x2={x + 40 + (i % 5) * 16} y2={y} stroke="rgba(255,255,255,0.45)" strokeWidth={3} strokeLinecap="round" />);
  }
  if (frontWater) {
    return (
      <g>
        <rect x={X0} y={955} width={XW} height={380} fill="rgba(60,100,120,0.5)" />
        {caps}
      </g>
    );
  }
  return (
    <g>
      <defs>
        <linearGradient id="stSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#59636e" />
          <stop offset="1" stopColor="#c9ced4" />
        </linearGradient>
        <linearGradient id="stWater" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4a6a7c" />
          <stop offset="1" stopColor="#1f3a48" />
        </linearGradient>
      </defs>
      <rect x={X0} y={-900} width={XW} height={HORIZON + 904} fill="url(#stSky)" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <ellipse key={i} cx={((i * 480 + frame * 1.6) % 2600) - 500} cy={200 + (i % 3) * 120} rx={260} ry={60} fill="#3e4650" opacity={0.7} />
      ))}
      <Hills c1="#7c8a96" c2="#6b7986" base={HORIZON + 30} amp={170} seed={6} />
      <Hills c1="#5e6c78" c2="#4f5d69" base={HORIZON + 50} amp={80} seed={13} />
      <rect x={X0} y={940} width={XW} height={400} fill="url(#stWater)" />
      {caps}
      <rect x={X0} y={1330} width={XW} height={H + 600} fill="#6b6a5c" />
      <rect x={X0} y={1330} width={XW} height={10} fill="#8a897a" />
      {Array.from({length: 40}).map((_, i) => (
        <polygon key={i} points={`${-300 + i * 90},1500 ${-270 + i * 90},1450 ${-230 + i * 90},1500`} fill={i % 2 ? '#585748' : '#7b7a6a'} />
      ))}
    </g>
  );
};

/** Ruang dewan insinyur 1940: panel kayu gelap, jendela lengkung, bingkai, lampu gantung */
export const Boardroom: React.FC = () => (
  <g>
    <rect x={X0} y={-900} width={XW} height={HORIZON + 904} fill="#5a3a22" />
    {Array.from({length: 40}).map((_, i) => (
      <rect key={i} x={-600 + i * 110} y={-900} width={8} height={HORIZON + 904} fill="#43291a" />
    ))}
    <rect x={X0} y={620} width={XW} height={280} fill="#3e2616" />
    <rect x={X0} y={612} width={XW} height={16} fill="#2c1a0e" />
    {[120, 1300].map((x) => (
      <g key={x}>
        <path d={`M ${x} 560 L ${x} 220 A 110 110 0 0 1 ${x + 220} 220 L ${x + 220} 560 Z`} fill="#bcd8ec" stroke="#2c1a0e" strokeWidth={14} />
        <line x1={x + 110} y1={110} x2={x + 110} y2={560} stroke="#2c1a0e" strokeWidth={8} />
        <line x1={x} y1={380} x2={x + 220} y2={380} stroke="#2c1a0e" strokeWidth={8} />
      </g>
    ))}
    {[480, 860].map((x, i) => (
      <g key={x}>
        <rect x={x} y={250} width={170} height={210} fill="#d9c9a0" stroke="#2c1a0e" strokeWidth={12} />
        <polyline points={`${x + 20},${420} ${x + 60},${330} ${x + 100},${390} ${x + 150},${290}`} fill="none" stroke="#6b5a3a" strokeWidth={8} opacity={i ? 1 : 0.7} />
      </g>
    ))}
    <line x1={640} y1={-900} x2={640} y2={90} stroke="#2c1a0e" strokeWidth={6} />
    <ellipse cx={640} cy={110} rx={90} ry={30} fill="#d2b04c" stroke="#2c1a0e" strokeWidth={5} />
    <ellipse cx={640} cy={96} rx={40} ry={14} fill="#fff4c0" />
    <FloorGrid base="#7a5a3a" lines="#5d4329" />
    <rect x={X0} y={HORIZON - 6} width={XW} height={12} fill="#3e2616" opacity={0.6} />
  </g>
);

const hexc = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mixc = (a: string, b: string, t: number) => {
  const A = hexc(a);
  const B = hexc(b);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',')})`;
};

/** Pos pemadam kebakaran Livermore 1901: dinding bata, balok kayu, jendela berpanel, tiang kuningan, kereta selang */
export const Firehouse: React.FC<{frame: number; night?: number; shift?: number; cart?: boolean}> = ({frame, night = 0, shift = 0, cart = false}) => {
  const bricks: React.ReactNode[] = [];
  for (let r = 0; r < 30; r++) {
    const y = -300 + r * 40;
    bricks.push(<line key={`h${r}`} x1={-400} y1={y} x2={1600} y2={y} stroke="#5e2616" strokeWidth={3} />);
    for (let c = 0; c < 22; c++) bricks.push(<line key={`v${r}_${c}`} x1={-400 + c * 90 + (r % 2) * 45} y1={y} x2={-400 + c * 90 + (r % 2) * 45} y2={y + 40} stroke="#5e2616" strokeWidth={3} />);
  }
  const win = (x: number) => (
    <g key={x}>
      <polygon points={`${x},700 ${x + 190},700 ${x + 330 + shift},1330 ${x - 140 + shift},1330`} fill="rgba(255,205,110,0.12)" opacity={1 - night * 0.85} />
      <rect x={x - 12} y={288} width={214} height={432} fill="#2b1d12" />
      <rect x={x} y={300} width={190} height={400} fill={mixc('#9fd0f2', '#0b1633', night)} />
      {night > 0.4 && (
        <g opacity={night}>
          <circle cx={x + 130} cy={380} r={26} fill="#fff4c9" />
          {[0, 1, 2, 3, 4].map((i) => (
            <circle key={i} cx={x + 30 + i * 32} cy={340 + (i % 3) * 46} r={3} fill="#ffffff" />
          ))}
        </g>
      )}
      {[1, 2].map((i) => (
        <line key={i} x1={x + (190 / 3) * i} y1={300} x2={x + (190 / 3) * i} y2={700} stroke="#2b1d12" strokeWidth={8} />
      ))}
      {[1, 2, 3].map((i) => (
        <line key={`h${i}`} x1={x} y1={300 + i * 100} x2={x + 190} y2={300 + i * 100} stroke="#2b1d12" strokeWidth={8} />
      ))}
    </g>
  );
  return (
    <g>
      <rect x={X0} y={-900} width={XW} height={HORIZON + 904} fill="#8c3b2a" />
      {bricks}
      <rect x={X0} y={-900} width={XW} height={1180} fill="#2b1d12" />
      {Array.from({length: 24}).map((_, i) => (
        <rect key={i} x={-400 + i * 110} y={-900} width={36} height={1160} fill="#3a2716" />
      ))}
      <rect x={X0} y={240} width={XW} height={40} fill="#4a3220" stroke="#1d130b" strokeWidth={4} />
      {win(60)}
      {win(860)}
      <rect x={1010} y={-900} width={16} height={2230} fill="#d2a82f" />
      <rect x={1014} y={-900} width={5} height={2230} fill="#fff0a8" opacity={0.7} />
      <FloorGrid base="#8a6a44" lines="#5d4329" />
      <rect x={X0} y={HORIZON - 6} width={XW} height={12} fill="#3a2716" opacity={0.7} />
      {cart && (
        <g transform="translate(820 1330)">
          <rect x={-150} y={-190} width={300} height={90} rx={10} fill="#a8201c" stroke="#4a0f0d" strokeWidth={5} />
          <circle cx={-70} cy={-150} r={42} fill="#8a1a16" stroke="#4a0f0d" strokeWidth={5} />
          <circle cx={-70} cy={-150} r={18} fill="#d2a82f" />
          <rect x={20} y={-250} width={60} height={70} rx={8} fill="#d2a82f" stroke="#7a5e10" strokeWidth={4} />
          {[-90, 90].map((cx) => (
            <g key={cx}>
              <circle cx={cx} cy={-60} r={60} fill="#7a5a3a" stroke="#2b1d12" strokeWidth={8} />
              <circle cx={cx} cy={-60} r={14} fill="#d2a82f" />
              {[0, 45, 90, 135].map((a) => (
                <line key={a} x1={cx - 54} y1={-60} x2={cx + 54} y2={-60} stroke="#2b1d12" strokeWidth={6} transform={`rotate(${a} ${cx} -60)`} />
              ))}
            </g>
          ))}
        </g>
      )}
      {Array.from({length: 22}).map((_, i) => (
        <circle key={i} cx={200 + hash(i, 5) * 800 + Math.sin(frame * 0.02 + i) * 30} cy={400 + ((hash(i, 6) * 900 + frame * 0.6) % 900)} r={2 + (i % 3)} fill="#ffe7a8" opacity={0.5} />
      ))}
    </g>
  );
};

/** Showroom produsen lampu modern: dinding putih, panel neon, rak penuh bohlam terang */
export const Showroom: React.FC = () => (
  <g>
    <rect x={X0} y={-900} width={XW} height={HORIZON + 904} fill="#eef2f6" />
    {Array.from({length: 10}).map((_, i) => (
      <rect key={i} x={-200 + i * 250} y={60} width={200} height={26} rx={6} fill="#ffffff" stroke="#c9d1d9" strokeWidth={4} />
    ))}
    {[0, 1, 2].map((r) => (
      <g key={r}>
        <rect x={-200} y={380 + r * 150} width={1500} height={12} fill="#9aa3ad" />
        {Array.from({length: 18}).map((_, c) => (
          <g key={c}>
            <circle cx={-170 + c * 84} cy={346 + r * 150} r={46} fill="#fff7c2" opacity={0.35} />
            <circle cx={-170 + c * 84} cy={348 + r * 150} r={24} fill="#fffdf0" stroke="#d9d3b0" strokeWidth={3} />
            <rect x={-179 + c * 84} y={366 + r * 150} width={18} height={14} fill="#9aa3ad" />
          </g>
        ))}
      </g>
    ))}
    <FloorGrid base="#d5d9de" lines="#b9bfc7" />
    <rect x={X0} y={HORIZON - 6} width={XW} height={12} fill="#aab1ba" opacity={0.7} />
  </g>
);

/** Pelabuhan Stockholm 1628: langit cerah, bukit, rumah-rumah berwarna, menara gereja, air berkilau */
export const Harbor: React.FC<{frame: number}> = ({frame}) => {
  const sparkles: React.ReactNode[] = [];
  for (let i = 0; i < 40; i++) {
    const x = ((i * 157 + frame * (1 + (i % 3) * 0.5)) % 2300) - 400;
    const y = 960 + ((i * 53) % 340);
    sparkles.push(<line key={i} x1={x} y1={y} x2={x + 36 + (i % 4) * 12} y2={y} stroke="rgba(255,255,255,0.55)" strokeWidth={3} strokeLinecap="round" />);
  }
  const houses = Array.from({length: 22}).map((_, i) => {
    const x = -300 + i * 130;
    const h = 90 + hash(i, 7) * 90;
    const col = ['#c9553a', '#e0b13e', '#d98a5a', '#b5473a', '#e8c46a'][i % 5];
    return (
      <g key={i}>
        <rect x={x} y={HORIZON - h + 20} width={104} height={h} fill={col} stroke="#6b3a28" strokeWidth={3} />
        <polygon points={`${x - 6},${HORIZON - h + 20} ${x + 52},${HORIZON - h - 36} ${x + 110},${HORIZON - h + 20}`} fill="#7a3a2a" stroke="#4a2418" strokeWidth={3} />
        <rect x={x + 20} y={HORIZON - h + 46} width={20} height={26} fill="#2b3a52" />
        <rect x={x + 64} y={HORIZON - h + 46} width={20} height={26} fill="#2b3a52" />
      </g>
    );
  });
  return (
    <g>
      <defs>
        <linearGradient id="hbSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6fb8ee" />
          <stop offset="1" stopColor="#d8efff" />
        </linearGradient>
        <linearGradient id="hbWater" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4aa3c8" />
          <stop offset="1" stopColor="#1f5f84" />
        </linearGradient>
      </defs>
      <rect x={X0} y={-900} width={XW} height={HORIZON + 904} fill="url(#hbSky)" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} fill="#ffffff" opacity={0.9}>
          <ellipse cx={((i * 560 + frame * 0.5) % 2600) - 500} cy={260 + (i % 3) * 120} rx={190} ry={44} />
          <ellipse cx={((i * 560 + frame * 0.5) % 2600) - 560} cy={232 + (i % 3) * 120} rx={100} ry={42} />
        </g>
      ))}
      <Hills c1="#7fb08a" c2="#6c9d78" base={HORIZON} amp={90} seed={4} />
      {houses}
      <rect x={640} y={HORIZON - 330} width={56} height={330} fill="#d9cfa8" stroke="#6b5a3a" strokeWidth={4} />
      <polygon points={`630,${HORIZON - 330} 668,${HORIZON - 420} 706,${HORIZON - 330}`} fill="#4a6a5a" stroke="#2a3a30" strokeWidth={4} />
      <rect x={X0} y={940} width={XW} height={400} fill="url(#hbWater)" />
      {sparkles}
    </g>
  );
};

/** Dermaga kayu di depan */
export const Dock: React.FC = () => (
  <g>
    <rect x={X0} y={1330} width={XW} height={H + 600} fill="#8a6a44" />
    {Array.from({length: 60}).map((_, i) => (
      <line key={i} x1={-300 + i * 70} y1={1330} x2={-360 + i * 100} y2={H + 400} stroke="#5d4329" strokeWidth={4} />
    ))}
    {[0, 1, 2].map((i) => (
      <line key={i} x1={X0} y1={1370 + i * 60} x2={X0 + XW} y2={1370 + i * 60} stroke="#5d4329" strokeWidth={4} />
    ))}
    <rect x={X0} y={1326} width={XW} height={12} fill="#6b4c2c" />
  </g>
);

/** Langit stratosfer biru dengan awan yang bergulir ke kiri (kesan kamera melacak pesawat) */
export const SkyScroll: React.FC<{frame: number; speed?: number; gold?: number}> = ({frame, speed = 14, gold = 0}) => {
  const puffs: React.ReactNode[] = [];
  for (let i = 0; i < 16; i++) {
    const x = ((((i * 330 - frame * speed * (0.6 + (i % 3) * 0.3)) % 4400) + 4400) % 4400) - 800;
    const y = 280 + ((i * 131) % 900);
    puffs.push(
      <g key={i} opacity={0.92}>
        <ellipse cx={x} cy={y} rx={140 + (i % 4) * 30} ry={34} fill="#ffffff" />
        <ellipse cx={x - 60} cy={y - 22} rx={80} ry={30} fill="#ffffff" />
        <ellipse cx={x + 70} cy={y - 26} rx={90} ry={32} fill="#ffffff" />
      </g>,
    );
  }
  return (
    <g>
      <defs>
        <linearGradient id="skyBlue" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={gold > 0 ? '#e8a95a' : '#2f7fd6'} />
          <stop offset="1" stopColor={gold > 0 ? '#ffe3a8' : '#bfe3ff'} />
        </linearGradient>
      </defs>
      <rect x={X0} y={-1200} width={XW} height={H + 2600} fill="url(#skyBlue)" />
      {Array.from({length: 8}).map((_, i) => (
        <ellipse key={`w${i}`} cx={((i * 560 - frame * speed * 1.4) % 3600) - 700} cy={180 + (i % 3) * 140} rx={300} ry={7} fill="#ffffff" opacity={0.7} />
      ))}
      {puffs}
    </g>
  );
};

/** Kabin pesawat 1952: panel kayu, karpet merah, lampu kabin */
export const Cabin: React.FC = () => (
  <g>
    <rect x={X0} y={-900} width={XW} height={HORIZON + 904} fill="#7a5230" />
    {Array.from({length: 40}).map((_, i) => (
      <line key={i} x1={-600 + i * 110} y1={-900} x2={-600 + i * 110} y2={HORIZON} stroke="#5d3a1c" strokeWidth={4} />
    ))}
    <rect x={X0} y={-900} width={XW} height={1250} fill="#d9d2c0" />
    <rect x={X0} y={330} width={XW} height={30} fill="#5d3a1c" />
    {Array.from({length: 12}).map((_, i) => (
      <rect key={i} x={-300 + i * 220} y={120} width={160} height={14} rx={7} fill="#fff4c0" />
    ))}
    <FloorGrid base="#8a2f2f" lines="#6b1f1f" />
    <rect x={X0} y={HORIZON - 6} width={XW} height={12} fill="#3a2716" opacity={0.7} />
  </g>
);

/** Studio desain teknik 1950-an */
export const DraftStudio: React.FC = () => (
  <g>
    <rect x={X0} y={-900} width={XW} height={HORIZON + 904} fill="#d9d2c0" />
    {Array.from({length: 18}).map((_, i) =>
      Array.from({length: 8}).map((__, j) => <circle key={`${i}${j}`} cx={-200 + i * 110} cy={250 + j * 60} r={4} fill="#a89f88" />),
    )}
    {[200, 700, 1200].map((x) => (
      <g key={x}>
        <line x1={x} y1={-900} x2={x} y2={120} stroke="#2a2a2a" strokeWidth={6} />
        <polygon points={`${x - 60},170 ${x + 60},170 ${x + 30},120 ${x - 30},120`} fill="#2f6f4a" stroke="#1a3a28" strokeWidth={4} />
        <polygon points={`${x - 60},170 ${x + 60},170 ${x + 200},700 ${x - 200},700`} fill="rgba(255,240,180,0.12)" />
      </g>
    ))}
    <FloorGrid base="#8a8f96" lines="#6b7078" />
    <rect x={X0} y={HORIZON - 6} width={XW} height={12} fill="#4a4d52" opacity={0.7} />
  </g>
);
