import React from 'react';
import {interpolate, random, spring} from 'remotion';
import {FPS} from './utils';

export const OL = '#4A2C18';
export const clamp = (f: number, a: number, b: number, o: [number, number] = [0, 1]) =>
  interpolate(f, [a, b], o, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

/* ---------------- Props: bungkus keripik ---------------- */
export const Bag: React.FC<{w?: number; open?: number; glow?: number; stretch?: number}> = ({w = 380, open = 0, glow = 0, stretch = 0}) => {
  const zig = (y: number, dir: number) => {
    let d = `M30,${y}`;
    for (let i = 0; i < 12; i++) d += ` L${30 + i * 20 + 10},${y + 16 * dir} L${30 + (i + 1) * 20},${y}`;
    return d;
  };
  return (
    <svg width={w * (1 + stretch * 0.25)} height={w * 1.4} viewBox="0 0 300 420" style={{overflow: 'visible'}} preserveAspectRatio="none">
      <defs>
        <linearGradient id="foil" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E9F4FF" /><stop offset="0.35" stopColor="#8EC5F0" /><stop offset="0.6" stopColor="#F4FAFF" /><stop offset="1" stopColor="#6FA8DC" />
        </linearGradient>
        <radialGradient id="aura"><stop offset="0" stopColor="#FFF3A0" stopOpacity="0.95" /><stop offset="1" stopColor="#FFB800" stopOpacity="0" /></radialGradient>
      </defs>
      {glow > 0 && <circle cx="150" cy="210" r={230 * glow} fill="url(#aura)" />}
      <path d="M30,50 Q10,215 24,380 L276,380 Q290,215 270,50 Z" fill="url(#foil)" stroke={OL} strokeWidth="8" strokeLinejoin="round" />
      {open < 0.5 ? (
        <>
          <path d={zig(52, -1) + ' L270,52 L270,26 L30,26 Z'} fill="#CFE5F7" stroke={OL} strokeWidth="7" />
          <path d={zig(378, 1) + ' L270,378 L270,404 L30,404 Z'} fill="#CFE5F7" stroke={OL} strokeWidth="7" />
        </>
      ) : (
        <>
          <path d="M30,50 L70,18 L105,52 L150,14 L195,52 L235,20 L270,50 Z" fill="#CFE5F7" stroke={OL} strokeWidth="7" strokeLinejoin="round" />
          <path d={zig(378, 1) + ' L270,378 L270,404 L30,404 Z'} fill="#CFE5F7" stroke={OL} strokeWidth="7" />
        </>
      )}
      <ellipse cx="150" cy="215" rx="98" ry="92" fill="#E8362E" stroke={OL} strokeWidth="7" />
      <ellipse cx="150" cy="185" rx="62" ry="38" fill="#F5C242" stroke={OL} strokeWidth="6" />
      <path d="M105,185 q12,-14 24,0 q12,14 24,0 q12,-14 24,0 q8,8 14,0" fill="none" stroke={OL} strokeWidth="5" strokeLinecap="round" />
      <text x="150" y="268" textAnchor="middle" fontFamily="'DejaVu Sans', Arial, sans-serif" fontWeight="900" fontSize="46" fill="#fff" stroke={OL} strokeWidth="6" paintOrder="stroke">CIKI</text>
    </svg>
  );
};

export const Chip: React.FC<{size?: number; rot?: number}> = ({size = 70, rot = 0}) => (
  <svg width={size} height={size * 0.8} viewBox="0 0 70 56" style={{transform: `rotate(${rot}deg)`, overflow: 'visible'}}>
    <path d="M6,30 Q4,8 28,6 Q52,2 64,20 Q70,40 48,50 Q22,58 6,30 Z" fill="#F5C242" stroke={OL} strokeWidth="4" strokeLinejoin="round" />
    <path d="M18,24 Q32,14 50,24" fill="none" stroke="#D98E1F" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

export const Rings: React.FC<{f: number; cx: number; cy: number; color?: string}> = ({f, cx, cy, color = '#FFD93D'}) => (
  <svg width="1080" height="900" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
    {[0, 1, 2, 3].map((i) => {
      const p = ((f * 0.018 + i * 0.25) % 1);
      return <circle key={i} cx={cx} cy={cy} r={160 + p * 380} fill="none" stroke={color} strokeWidth={14 * (1 - p) + 2} opacity={1 - p} strokeDasharray="40 22" />;
    })}
  </svg>
);

/* ---------------- Latar ruangan ---------------- */
type Tone = 'night' | 'hush' | 'cozy';
const PAL: Record<Tone, {wall1: string; wall2: string; floor: string; floor2: string; sofa: string; accent: string}> = {
  night: {wall1: '#16213f', wall2: '#2f3f72', floor: '#4a3a5c', floor2: '#3b2d4b', sofa: '#6d3b5e', accent: '#FFD93D'},
  hush: {wall1: '#cfe0d6', wall2: '#a9c4b6', floor: '#c9a97c', floor2: '#b4936a', sofa: '#6f8fa8', accent: '#e8b86a'},
  cozy: {wall1: '#ffd9a8', wall2: '#f6a96a', floor: '#c98558', floor2: '#b4714a', sofa: '#b8473a', accent: '#fff2c4'},
};
export const BgRoom: React.FC<{tone: Tone; f: number; zoom?: number}> = ({tone, f, zoom = 0}) => {
  const P = PAL[tone];
  const sc = 1 + zoom;
  return (
    <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
      <defs>
        <linearGradient id={`w${tone}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={P.wall1} /><stop offset="1" stopColor={P.wall2} /></linearGradient>
        <radialGradient id={`v${tone}`} cx="0.5" cy="0.45" r="0.8"><stop offset="0.55" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity={tone === 'night' ? 0.55 : 0.22} /></radialGradient>
      </defs>
      <g transform={`translate(540 960) scale(${sc}) translate(-540 -960)`}>
        <rect width="1080" height="1920" fill={`url(#w${tone})`} />
        {/* lantai */}
        <rect y="1330" width="1080" height="600" fill={P.floor} />
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} y={1330 + i * 110} width="1080" height="8" fill={P.floor2} />)}
        <rect y="1322" width="1080" height="14" fill={OL} opacity="0.5" />
        {/* jendela */}
        <rect x="70" y="520" width="300" height="420" rx="18" fill={tone === 'night' ? '#0c1330' : '#bfe3ff'} stroke={OL} strokeWidth="10" />
        <line x1="220" y1="520" x2="220" y2="940" stroke={OL} strokeWidth="8" /><line x1="70" y1="730" x2="370" y2="730" stroke={OL} strokeWidth="8" />
        {tone === 'night' && (<><circle cx="290" cy="620" r="46" fill="#FFF3B0" /><circle cx="310" cy="608" r="40" fill="#0c1330" />
          {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={110 + random(`sx${i}`) * 230} cy={560 + random(`sy${i}`) * 150} r={3 + (Math.sin(f * 0.15 + i) + 1)} fill="#fff" />)}</>)}
        {/* jam dinding (hush) / bingkai */}
        {tone === 'hush' ? (
          <g transform="translate(790 640)">
            <circle r="110" fill="#fff" stroke={OL} strokeWidth="10" />
            {Array.from({length: 12}).map((_, i) => <line key={i} x1="0" y1="-92" x2="0" y2="-78" stroke={OL} strokeWidth="6" transform={`rotate(${i * 30})`} />)}
            <line x1="0" y1="0" x2="0" y2="-62" stroke={OL} strokeWidth="8" strokeLinecap="round" transform={`rotate(${(f / FPS) * 6 * 3})`} />
            <line x1="0" y1="0" x2="40" y2="0" stroke={OL} strokeWidth="9" strokeLinecap="round" transform="rotate(-50)" />
            <circle r="9" fill={OL} />
          </g>
        ) : (
          <g transform="translate(760 620)"><rect width="230" height="170" rx="12" fill={P.accent} opacity="0.85" stroke={OL} strokeWidth="9" /><path d="M20,140 L80,70 L120,115 L160,80 L210,140 Z" fill="#E36A4F" stroke={OL} strokeWidth="6" strokeLinejoin="round" /><circle cx="170" cy="50" r="20" fill="#fff" stroke={OL} strokeWidth="5" /></g>
        )}
        {/* sofa */}
        <g transform="translate(130 1060)">
          <rect x="0" y="40" width="820" height="260" rx="60" fill={P.sofa} stroke={OL} strokeWidth="10" />
          <rect x="-40" y="130" width="130" height="260" rx="50" fill={P.sofa} stroke={OL} strokeWidth="10" />
          <rect x="730" y="130" width="130" height="260" rx="50" fill={P.sofa} stroke={OL} strokeWidth="10" />
          <rect x="60" y="150" width="740" height="240" rx="40" fill={P.sofa} stroke={OL} strokeWidth="10" opacity="0.92" />
          <rect x="90" y="190" width="200" height="130" rx="26" fill="#fff" opacity="0.18" /><rect x="530" y="190" width="200" height="130" rx="26" fill="#fff" opacity="0.18" />
        </g>
        {/* lampu / mangkuk camilan */}
        {tone === 'night' && (<g transform="translate(900 760)"><rect x="-6" y="40" width="12" height="360" fill={OL} /><path d="M-70,50 L70,50 L40,-30 L-40,-30 Z" fill="#FFE08A" stroke={OL} strokeWidth="8" /><ellipse cx="0" cy="60" rx="110" ry="30" fill="#FFE08A" opacity="0.18" /></g>)}
        {tone === 'cozy' && (<g transform="translate(110 1280)"><path d="M0,0 L190,0 Q175,90 95,96 Q15,90 0,0 Z" fill="#fff" stroke={OL} strokeWidth="8" /><ellipse cx="95" cy="0" rx="95" ry="20" fill="#F5C242" stroke={OL} strokeWidth="6" />
          {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={40 + i * 36} cy={-8 - (i % 2) * 10} rx="22" ry="12" fill="#F5C242" stroke={OL} strokeWidth="4" />)}</g>)}
      </g>
      <rect width="1080" height="1920" fill={`url(#v${tone})`} />
    </svg>
  );
};

/* ---------------- Latar kartun: ledakan suara / speedlines / confetti ---------------- */
export const BgBurst: React.FC<{f: number; pulse: number}> = ({f, pulse}) => {
  const n = 28;
  return (
    <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
      <rect width="1080" height="1920" fill="#FFE46B" />
      <g transform={`translate(540 760) rotate(${f * 0.6})`}>
        {Array.from({length: n}).map((_, i) => {
          const a1 = (i / n) * Math.PI * 2, a2 = ((i + 0.5) / n) * Math.PI * 2, R = 2400;
          return <polygon key={i} points={`0,0 ${Math.cos(a1) * R},${Math.sin(a1) * R} ${Math.cos(a2) * R},${Math.sin(a2) * R}`} fill={i % 2 ? '#FF8A3D' : '#FFD13D'} opacity={0.9} />;
        })}
      </g>
      <rect y="1330" width="1080" height="600" fill="#7A4E8C" /><rect y="1322" width="1080" height="14" fill={OL} opacity="0.5" />
      {[0, 1, 2].map((i) => {
        const x = 150 + i * 390, look = Math.sin(f * 0.12 + i) * 6 * (1 + pulse);
        return (
          <g key={i} transform={`translate(${x} 1010)`}>
            <rect x="-100" y="-120" width="200" height="260" rx="20" fill="#2a1a3a" opacity="0.92" stroke={OL} strokeWidth="8" />
            <circle cx="0" cy="-30" r="52" fill="#120a1c" /><path d="M-85,140 Q-85,40 0,30 Q85,40 85,140 Z" fill="#120a1c" />
            <circle cx={-18 + look} cy="-34" r="9" fill="#fff" /><circle cx={18 + look} cy="-34" r="9" fill="#fff" />
            <text x="0" y="-92" textAnchor="middle" fontSize="44" fontWeight="900" fill="#FFD93D" fontFamily="'DejaVu Sans', Arial" opacity={0.4 + 0.6 * pulse}>!?</text>
          </g>
        );
      })}
    </svg>
  );
};

export const BgSpeed: React.FC<{f: number; charge: number; flash: number}> = ({f, charge, flash}) => (
  <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
    <defs><radialGradient id="sp" cx="0.5" cy="0.4" r="0.8"><stop offset="0" stopColor="#6a2bb8" /><stop offset="1" stopColor="#190a3a" /></radialGradient></defs>
    <rect width="1080" height="1920" fill="url(#sp)" />
    {Array.from({length: 70}).map((_, i) => {
      const a = random(`a${i}`) * Math.PI * 2, r1 = 260 + random(`r${i}`) * 140 - charge * 40, len = 500 + random(`l${i}`) * 900;
      const jit = ((f + i * 3) % 6 < 3 ? 1 : 0.7);
      return <line key={i} x1={540 + Math.cos(a) * r1} y1={760 + Math.sin(a) * r1} x2={540 + Math.cos(a) * (r1 + len * jit)} y2={760 + Math.sin(a) * (r1 + len * jit)} stroke={i % 3 ? '#fff' : '#FFD93D'} strokeWidth={2 + random(`w${i}`) * 7} opacity={0.15 + charge * 0.6} strokeLinecap="round" />;
    })}
    <rect y="1330" width="1080" height="600" fill="#2b1457" /><rect y="1322" width="1080" height="14" fill={OL} opacity="0.5" />
    <rect width="1080" height="1920" fill="#fff" opacity={flash} />
  </svg>
);

export const BgConfetti: React.FC<{f: number}> = ({f}) => (
  <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
    <defs><radialGradient id="gold" cx="0.5" cy="0.4" r="0.8"><stop offset="0" stopColor="#FFF3B0" /><stop offset="1" stopColor="#F5A623" /></radialGradient></defs>
    <rect width="1080" height="1920" fill="url(#gold)" />
    {Array.from({length: 46}).map((_, i) => {
      const x = random(`cx${i}`) * 1080, sp = 120 + random(`cs${i}`) * 260, y = ((random(`cy${i}`) * 1920 + (f / FPS) * sp) % 2100) - 100;
      return <rect key={i} x={x} y={y} width="16" height="30" rx="4" fill={['#E8362E', '#4A8BD6', '#F277A8', '#fff', '#4CAF50'][i % 5]} transform={`rotate(${f * (3 + (i % 5)) + i * 40} ${x + 8} ${y + 15})`} opacity="0.85" />;
    })}
    <rect y="1330" width="1080" height="600" fill="#C98558" /><rect y="1322" width="1080" height="14" fill={OL} opacity="0.5" />
  </svg>
);

/* ---------------- Hujan keripik (depan Boneng) ---------------- */
export const ChipBurst: React.FC<{t: number}> = ({t}) => {
  if (t < 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
      {Array.from({length: 70}).map((_, i) => {
        const vx = (random(`vx${i}`) - 0.5) * 900, vy = -(700 + random(`vy${i}`) * 1500), g = 2300;
        const delay = random(`dl${i}`) * 0.35, tt = Math.max(0, t - delay);
        const x = 540 + vx * tt, y = 560 + vy * tt + 0.5 * g * tt * tt;
        if (y > 2050 || t < delay) return null;
        return <div key={i} style={{position: 'absolute', left: x - 35, top: y - 28, transform: `rotate(${tt * (200 + random(`rt${i}`) * 500)}deg)`}}><Chip size={60 + random(`sz${i}`) * 50} /></div>;
      })}
    </div>
  );
};

/* ---------------- Props lain ---------------- */
export const BangBurst: React.FC<{p: number; text: string}> = ({p, text}) => {
  const pts = Array.from({length: 24}).map((_, i) => { const a = (i / 24) * Math.PI * 2, r = i % 2 ? 150 : 250; return `${300 + Math.cos(a) * r},${280 + Math.sin(a) * r}`; }).join(' ');
  return (
    <svg width="600" height="560" viewBox="0 0 600 560" style={{transform: `scale(${0.55 + 0.5 * p}) rotate(${(p - 0.5) * -10}deg)`, overflow: 'visible'}}>
      <polygon points={pts} fill="#E8362E" stroke={OL} strokeWidth="12" strokeLinejoin="round" />
      <text x="300" y="320" textAnchor="middle" fontFamily="'DejaVu Sans', Arial" fontWeight="900" fontSize="108" fill="#FFF" stroke={OL} strokeWidth="14" paintOrder="stroke">{text}</text>
    </svg>
  );
};

export const SubscribeButton: React.FC<{f: number}> = ({f}) => {
  const press = Math.abs(Math.sin(f * 0.14)) > 0.93 ? 0.94 : 1;
  const bell = Math.sin(f * 0.5) * 16;
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 28, transform: `scale(${press})`}}>
      <div style={{background: '#E8362E', border: `10px solid ${OL}`, borderRadius: 70, padding: '26px 60px', color: '#fff', fontFamily: "'DejaVu Sans', Arial", fontWeight: 900, fontSize: 72, whiteSpace: 'nowrap', boxShadow: `0 12px 0 ${OL}`}}>SUBSCRIBE</div>
      <svg width="130" height="130" viewBox="0 0 100 100" style={{transform: `rotate(${bell}deg)`, transformOrigin: '50px 10px'}}>
        <path d="M50,10 Q22,14 22,52 L22,68 L12,80 L88,80 L78,68 L78,52 Q78,14 50,10 Z" fill="#F5C242" stroke={OL} strokeWidth="6" strokeLinejoin="round" /><circle cx="50" cy="90" r="9" fill="#F5C242" stroke={OL} strokeWidth="5" />
      </svg>
    </div>
  );
};

export const Pill: React.FC<{text: string; f: number}> = ({text, f}) => {
  const s = spring({frame: f, fps: FPS, config: {damping: 9, stiffness: 160}});
  return (
    <div style={{position: 'absolute', top: 130, left: 0, width: '100%', display: 'flex', justifyContent: 'center', transform: `scale(${s}) translateY(${Math.sin(f * 0.12) * 6}px)`}}>
      <div style={{whiteSpace: 'nowrap', background: '#FFF8E1', border: `8px solid ${OL}`, borderRadius: 80, padding: '14px 52px', fontFamily: "'DejaVu Sans', Arial", fontWeight: 900, fontSize: 60, color: OL, boxShadow: `0 8px 0 ${OL}`}}>{text}</div>
    </div>
  );
};
