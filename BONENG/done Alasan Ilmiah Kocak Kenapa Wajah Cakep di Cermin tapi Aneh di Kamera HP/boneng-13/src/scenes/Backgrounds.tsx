import React from 'react';
import {FLOOR_Y, H, W} from '../theme';

// Latar vektor tanpa karakter (sesuai kolom "Prompt Aset Background AI 9:16 Tanpa Karakter")
const Fill: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{children}</svg>
);
const Floor: React.FC<{a: string; b: string; planks?: boolean}> = ({a, b, planks = true}) => (
  <g>
    <rect x={0} y={FLOOR_Y} width={W} height={H - FLOOR_Y} fill={a} />
    <rect x={0} y={FLOOR_Y} width={W} height={34} fill={b} />
    {planks && [0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={i * 220 - 40} y1={FLOOR_Y + 34} x2={i * 260 - 200} y2={H} stroke="rgba(0,0,0,0.08)" strokeWidth={4} />)}
  </g>
);
const Sparkle: React.FC<{x: number; y: number; r: number; o: number; c?: string}> = ({x, y, r, o, c = '#fff'}) => (
  <path d={`M${x} ${y - r} Q${x} ${y} ${x + r} ${y} Q${x} ${y} ${x} ${y + r} Q${x} ${y} ${x - r} ${y} Q${x} ${y} ${x} ${y - r} Z`} fill={c} opacity={o} />
);
const tw = (f: number, i: number) => 0.35 + 0.65 * Math.abs(Math.sin((f + i * 17) / 14));

// C1: split-screen kiri cermin hangat vs kanan layar HP dingin
export const BgSplit: React.FC<{f: number}> = ({f}) => (
  <Fill>
    <defs>
      <linearGradient id="warm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE9C2" /><stop offset="1" stopColor="#FFB88C" /></linearGradient>
      <linearGradient id="cool" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#DCEBFF" /><stop offset="1" stopColor="#9DBDF0" /></linearGradient>
    </defs>
    <rect x={0} y={0} width={W / 2} height={H} fill="url(#warm)" />
    <rect x={W / 2} y={0} width={W / 2} height={H} fill="url(#cool)" />
    {[[120, 900], [380, 820], [200, 1150], [430, 1050], [90, 760]].map(([x, y], i) => <Sparkle key={i} x={x} y={y} r={26 + (i % 3) * 8} o={tw(f, i)} c="#FFF6D0" />)}
    {[[640, 860], [900, 960], [760, 1120], [980, 800], [620, 1060]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={14 + (i % 3) * 8} fill="#fff" opacity={0.25 + 0.2 * Math.sin((f + i * 11) / 18)} />)}
    <rect x={W / 2 - 4} y={0} width={8} height={H} fill="#fff" opacity={0.9} />
    <Floor a="#C99A6B" b="#E0B88C" />
  </Fill>
);

// C2 & C6: kamar tidur Indonesia + meja rias (variant 'corner' = pojok cermin kamar)
export const BgBedroom: React.FC<{f: number; corner?: boolean}> = ({f, corner}) => (
  <Fill>
    <defs>
      <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE9DC" /><stop offset="1" stopColor="#FFCFC0" /></linearGradient>
      <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F3FBFF" /><stop offset="1" stopColor="#BFE3F5" /></linearGradient>
    </defs>
    <rect width={W} height={FLOOR_Y} fill="url(#wall)" />
    {Array.from({length: 7}).map((_, r) => Array.from({length: 6}).map((__, c) => (
      <circle key={`${r}-${c}`} cx={90 + c * 190 + (r % 2) * 95} cy={80 + r * 230} r={9} fill="#FFB7A6" opacity={0.35} />
    )))}
    {/* jendela + tirai */}
    <rect x={770} y={760} width={240} height={420} rx={14} fill="#fff" stroke="#E8C7B8" strokeWidth={10} />
    <rect x={786} y={776} width={208} height={388} rx={8} fill="#BFE6FA" />
    <line x1={890} y1={776} x2={890} y2={1164} stroke="#fff" strokeWidth={8} /><line x1={786} y1={970} x2={994} y2={970} stroke="#fff" strokeWidth={8} />
    <path d="M750 740 Q800 900 770 1200 L840 1200 Q860 900 830 740 Z" fill="#F9A8C0" opacity={0.9} />
    {/* meja rias di kiri */}
    <rect x={-30} y={1340} width={420} height={26} rx={10} fill="#8C5A3A" stroke="#4A2C18" strokeWidth={6} />
    <rect x={-10} y={1366} width={380} height={FLOOR_Y - 1366 + 10} fill="#A8714A" stroke="#4A2C18" strokeWidth={6} />
    <ellipse cx={corner ? 175 : 160} cy={corner ? 1010 : 1040} rx={corner ? 150 : 120} ry={corner ? 220 : 190} fill="url(#glass)" stroke="#DAA53E" strokeWidth={16} />
    <path d="M110 960 Q150 900 210 930" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.8} />
    <Sparkle x={corner ? 90 : 100} y={corner ? 1100 : 1130} r={30} o={tw(f, 3)} c="#fff" />
    <rect x={230} y={1312} width={86} height={28} rx={8} fill="#F4A7C0" stroke="#4A2C18" strokeWidth={5} />
    <path d="M60 1340 L60 1290 M60 1290 q20 -20 40 0" stroke="#4A2C18" strokeWidth={6} fill="none" />
    <Floor a="#C98F5E" b="#DDAA7C" />
  </Fill>
);

// C3: kuning pastel dengan ikon garis otak & cermin
export const BgExplainer: React.FC<{f: number}> = ({f}) => (
  <Fill>
    <defs><linearGradient id="yel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF6C9" /><stop offset="1" stopColor="#FFE79B" /></linearGradient></defs>
    <rect width={W} height={FLOOR_Y} fill="url(#yel)" />
    {[[140, 820], [900, 900], [500, 780], [220, 1180], [860, 1230], [560, 1100]].map(([x, y], i) => (
      <g key={i} transform={`translate(${x} ${y + 8 * Math.sin((f + i * 20) / 30)})`} opacity={0.5} fill="none" stroke="#E2C25F" strokeWidth={7} strokeLinecap="round">
        {i % 2 === 0 ? (
          <path d="M-34 8 Q-52 -10 -30 -26 Q-24 -46 0 -40 Q24 -46 30 -26 Q52 -10 34 8 Q30 30 0 26 Q-30 30 -34 8 Z M0 -40 L0 26" />
        ) : (
          <><circle r={32} /><path d="M0 32 L0 62 M-14 62 L14 62" /></>
        )}
      </g>
    ))}
    <Floor a="#EBD9A4" b="#F6E9BF" planks={false} />
  </Fill>
);

// C4: kartu perbandingan bersih
export const BgCompare: React.FC<{f: number}> = ({f}) => (
  <Fill>
    <rect width={W} height={FLOOR_Y} fill="#FFF8EC" />
    {Array.from({length: 14}).map((_, i) => <line key={`v${i}`} x1={i * 80} y1={0} x2={i * 80} y2={FLOOR_Y} stroke="#CFE3F7" strokeWidth={3} opacity={0.7} />)}
    {Array.from({length: 20}).map((_, i) => <line key={`h${i}`} x1={0} y1={i * 80} x2={W} y2={i * 80} stroke="#CFE3F7" strokeWidth={3} opacity={0.7} />)}
    <path d="M60 1000 Q540 880 1020 1000" stroke="#9DBDF0" strokeWidth={8} strokeDasharray="4 22" strokeLinecap="round" fill="none" strokeDashoffset={-f * 2} />
    <Floor a="#D9CDB8" b="#EADFCB" planks={false} />
  </Fill>
);

// C5: cerah hangat berkilau bintang emas
export const BgSunny: React.FC<{f: number}> = ({f}) => (
  <Fill>
    <defs><radialGradient id="sun" cx="0.5" cy="0.4" r="0.8"><stop offset="0" stopColor="#FFF3C4" /><stop offset="0.6" stopColor="#FFD58A" /><stop offset="1" stopColor="#FFB070" /></radialGradient></defs>
    <rect width={W} height={FLOOR_Y} fill="url(#sun)" />
    <g transform={`translate(540 760) rotate(${f * 0.25})`} opacity={0.35}>
      {Array.from({length: 12}).map((_, i) => <polygon key={i} points="0,0 -60,-1300 60,-1300" fill="#fff" transform={`rotate(${i * 30})`} />)}
    </g>
    {[[130, 900], [930, 860], [210, 1250], [880, 1200], [520, 760], [80, 1080], [990, 1060]].map(([x, y], i) => (
      <Sparkle key={i} x={x} y={y + 10 * Math.sin((f + i * 13) / 16)} r={34 + (i % 3) * 10} o={tw(f, i)} c="#FFC93C" />
    ))}
    <Floor a="#E9B96C" b="#F4CF8D" />
  </Fill>
);
