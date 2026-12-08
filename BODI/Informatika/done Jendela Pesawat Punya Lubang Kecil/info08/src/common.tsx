import React from 'react';
import {Actor} from './Stickman';
import {W, H, FPS} from './utils';

export {W, H, FPS};
export const IMPACT = "'Impact','Arial Black','Anton','Haettenschweiler',sans-serif";
export const HAND = "'Segoe Script','Bradley Hand','Brush Script MT','Comic Sans MS',cursive";

/** noise deterministik 0..1 (tanpa Math.random agar render stabil) */
export const hash = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/* ---------- Kamera 3D palsu (proyeksi perspektif) untuk dunia "low-poly" ---------- */
export type Cam = {x: number; y: number; z: number};
export const F = 900;
export const VPX = 540;
export const VPY = 820;
/** titik dunia (meter; Y ke bawah, lantai Y=1.5) -> layar; null bila terlalu dekat/di belakang kamera */
export const P = (c: Cam, X: number, Y: number, Z: number) => {
  const d = Z - c.z;
  if (d < 0.3) return null;
  return {x: VPX + (F * (X - c.x)) / d, y: VPY + (F * (Y - c.y)) / d, s: F / d, d};
};
export type V3 = [number, number, number];
export const Q = (c: Cam, pts: V3[]) => {
  const ps = pts.map((p) => P(c, p[0], p[1], p[2]));
  if (ps.some((p) => !p)) return null;
  return ps.map((p) => `${p!.x.toFixed(1)},${p!.y.toFixed(1)}`).join(' ');
};
export const Poly: React.FC<{c: Cam; pts: V3[]; fill: string; stroke?: string; sw?: number; op?: number}> = ({c, pts, fill, stroke, sw = 2, op = 1}) => {
  const q = Q(c, pts);
  return q ? <polygon points={q} fill={fill} stroke={stroke} strokeWidth={stroke ? sw : 0} opacity={op} strokeLinejoin="round" /> : null;
};

/** lantai ubin papan catur; bergerak mengikuti kamera sehingga gerak terasa */
export const Floor: React.FC<{c: Cam; x0: number; x1: number; z1: number; a: string; b: string; y?: number; size?: number}> = ({c, x0, x1, z1, a, b, y = 1.5, size = 1}) => {
  const out: React.ReactNode[] = [];
  const zs = Math.floor((c.z + 0.35) / size) * size;
  for (let z = zs; z < z1; z += size) {
    const za = Math.max(z, c.z + 0.35);
    const zb = z + size;
    if (zb <= za + 0.01) continue;
    for (let x = Math.floor(x0 / size) * size; x < x1; x += size) {
      const pts = Q(c, [[x, y, za], [x + size, y, za], [x + size, y, zb], [x, y, zb]]);
      if (!pts) continue;
      const k = (Math.round(x / size) + Math.round(z / size)) & 1;
      out.push(<polygon key={`${x}_${z}`} points={pts} fill={k ? a : b} />);
    }
  }
  return <g>{out}</g>;
};

/** Bodi (atau figuran) berpijak di lantai dunia 3D; skala mengikuti jarak (tinggi 1.75 m). */
export const WA: React.FC<{c: Cam; X: number; Z: number; Y?: number; k?: number; flip?: number; yoff?: number; children: React.ReactNode}> = ({c, X, Z, Y = 1.5, k = 1, flip = 1, yoff = 0, children}) => {
  const p = P(c, X, Y, Z);
  if (!p) return null;
  const s = ((p.s * 1.75) / 410) * k;
  return (
    <Actor x={p.x} y={p.y + yoff * p.s} s={s} flip={flip} contact>
      {children}
    </Actor>
  );
};

/* ---------- Teks & overlay ---------- */
export const Tag: React.FC<{x: number; y: number; text: string; size?: number; fill?: string; op?: number; anchor?: 'start' | 'middle' | 'end'; rot?: number; font?: string}> = ({x, y, text, size = 64, fill = '#fff', op = 1, anchor = 'middle', rot = 0, font = IMPACT}) => (
  <text x={x} y={y} fontFamily={font} fontWeight={900} fontSize={size} textAnchor={anchor} fill={fill} stroke="#000" strokeWidth={size * 0.2} strokeLinejoin="round" paintOrder="stroke" opacity={op} transform={`rotate(${rot} ${x} ${y})`}>
    {text}
  </text>
);

export const Defs: React.FC = () => (
  <defs>
    <radialGradient id="vig" cx="50%" cy="50%" r="75%">
      <stop offset="55%" stopColor="#000" stopOpacity={0} />
      <stop offset="100%" stopColor="#000" stopOpacity={0.62} />
    </radialGradient>
    <radialGradient id="glowAmber">
      <stop offset="0%" stopColor="#fff3b0" stopOpacity={1} />
      <stop offset="35%" stopColor="#ffb347" stopOpacity={0.75} />
      <stop offset="100%" stopColor="#ff7a00" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="glowWarm">
      <stop offset="0%" stopColor="#ffe6b0" stopOpacity={0.85} />
      <stop offset="100%" stopColor="#ffb25a" stopOpacity={0} />
    </radialGradient>
  </defs>
);
export const Vignette: React.FC<{warm?: number}> = ({warm = 0.1}) => (
  <g pointerEvents="none">
    {warm > 0 && <rect width={W} height={H} fill="#ff9a2e" opacity={warm} style={{mixBlendMode: 'multiply'}} />}
    <rect width={W} height={H} fill="url(#vig)" />
  </g>
);

/** Ngengat tampak depan/atas (satuan ~ 240 px lebar). flap 0..1 = kepakan sayap. */
export const Moth: React.FC<{x: number; y: number; s?: number; rot?: number; flap?: number}> = ({x, y, s = 1, rot = 0, flap = 0}) => {
  const wing = (
    <g transform={`scale(1 ${1 - 0.1 * flap})`}>
      <path d="M0 4 C -34 -58 -118 -50 -126 10 C -118 56 -52 66 0 24 Z" fill="#b08a5c" stroke="#4a3320" strokeWidth={4} strokeLinejoin="round" />
      <path d="M-18 14 C -50 -10 -86 -8 -100 14" fill="none" stroke="#7a5a38" strokeWidth={5} strokeLinecap="round" />
      <circle cx={-78} cy={8} r={11} fill="#5b4129" />
      <circle cx={-48} cy={30} r={7} fill="#5b4129" />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {wing}
      <g transform="scale(-1 1)">{wing}</g>
      <ellipse cx={0} cy={12} rx={13} ry={40} fill="#5e4630" stroke="#2a1d12" strokeWidth={4} />
      <circle cx={0} cy={-30} r={13} fill="#6e5238" stroke="#2a1d12" strokeWidth={4} />
      <path d="M-6 -40 Q -26 -74 -50 -80 M6 -40 Q 26 -74 50 -80" fill="none" stroke="#2a1d12" strokeWidth={4} strokeLinecap="round" />
    </g>
  );
};

export const mouthAt = (talking: boolean, f: number) => (talking ? 0.25 + 0.75 * Math.abs(Math.sin(f * 0.9)) : 0);

/** Uap putih di kedua telinga (ekspresi Angry A8), koordinat lokal Actor */
export const Steam: React.FC<{f: number}> = ({f}) => (
  <g opacity={0.9}>
    {[-1, 1].map((sd) => [0, 1, 2].map((k) => {
      const p = ((f * 0.04 + k / 3) % 1);
      return <circle key={`${sd}${k}`} cx={sd * (84 + 10 * p)} cy={-300 - 80 * p} r={10 + 18 * p} fill="#fff" opacity={1 - p} />;
    }))}
  </g>
);

/** Jendela bundar (porthole) berisi Bodi; anak = <Actor> dalam koordinat layar. */
export const BodiInset: React.FC<{x: number; y: number; r: number; scale?: number; id: string; bg?: string; children: React.ReactNode}> = ({x, y, r, scale = 1, id, bg = '#0b1020', children}) => (
  <g transform={`translate(${x} ${y}) scale(${scale}) translate(${-x} ${-y})`}>
    <clipPath id={id}><circle cx={x} cy={y} r={r} /></clipPath>
    <circle cx={x} cy={y} r={r + 14} fill="#d9a62e" stroke="#000" strokeWidth={8} />
    <circle cx={x} cy={y} r={r} fill={bg} />
    <g clipPath={`url(#${id})`}>{children}</g>
  </g>
);

/** Bebek karet kuning (vektor), pusat di badan. s = skala (1 = ~110 px). */
export const Duck: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={0} cy={8} rx={52} ry={34} fill="#ffd21f" stroke="#a87b00" strokeWidth={4} />
    <path d="M 22 -4 Q 46 -30 60 -2 Q 40 4 22 -4 Z" fill="#ffd21f" stroke="#a87b00" strokeWidth={3} />
    <circle cx={30} cy={-26} r={24} fill="#ffd21f" stroke="#a87b00" strokeWidth={4} />
    <path d="M 50 -26 L 76 -22 L 52 -14 Z" fill="#ff8a1e" stroke="#a85a00" strokeWidth={3} />
    <circle cx={34} cy={-32} r={4} fill="#222" />
    <ellipse cx={-6} cy={10} rx={24} ry={14} fill="#f2bd00" opacity={0.8} />
  </g>
);

/** Bola golf: putih; dimples = true menampilkan titik cekungan. */
export const Ball: React.FC<{x: number; y: number; r?: number; dimples?: boolean; spin?: number}> = ({x, y, r = 20, dimples = false, spin = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${spin})`}>
    <circle r={r} fill="#fff" stroke="#9aa5b2" strokeWidth={Math.max(2, r * 0.1)} />
    {dimples && [[-0.45, -0.3], [0, -0.55], [0.45, -0.3], [-0.55, 0.15], [-0.1, 0.0], [0.4, 0.15], [-0.3, 0.5], [0.2, 0.55]].map(([a, b], i) => <circle key={i} cx={a * r} cy={b * r} r={r * 0.12} fill="#c9d1da" />)}
    <ellipse cx={-r * 0.35} cy={-r * 0.4} rx={r * 0.25} ry={r * 0.14} fill="#fff" opacity={0.9} />
  </g>
);

/** Jendela pesawat oval (tampak dari dalam kabin). hole = posisi lubang jarum relatif pusat. */
export const PlaneWindow: React.FC<{cx: number; cy: number; rx: number; ry: number; sky?: string; f?: number; hole?: boolean; holeGlow?: number}> = ({cx, cy, rx, ry, sky = 'url(#skyW)', f = 0, hole = true, holeGlow = 0}) => (
  <g>
    <ellipse cx={cx} cy={cy} rx={rx + 46} ry={ry + 46} fill="#d9d2c0" stroke="#8a826c" strokeWidth={8} />
    <ellipse cx={cx} cy={cy} rx={rx + 14} ry={ry + 14} fill="#b9b19a" />
    <clipPath id={`win${cx}${cy}`}><ellipse cx={cx} cy={cy} rx={rx} ry={ry} /></clipPath>
    <g clipPath={`url(#win${cx}${cy})`}>
      <rect x={cx - rx} y={cy - ry} width={rx * 2} height={ry * 2} fill={sky} />
      {[[-0.4, -0.2, 0.5], [0.3, 0.2, 0.6], [-0.1, 0.55, 0.45]].map(([a, b, c], i) => <ellipse key={i} cx={cx + a * rx + ((f * 0.4 + i * 80) % 120) - 60} cy={cy + b * ry} rx={rx * c} ry={ry * 0.1} fill="#fff" opacity={0.85} />)}
      <polygon points={`${cx - rx},${cy + ry * 0.5} ${cx + rx * 0.2},${cy + ry * 0.62} ${cx - rx},${cy + ry * 0.7}`} fill="#cfd5dc" opacity={0.9} />
    </g>
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke="#6f6a56" strokeWidth={6} />
    {hole && (
      <g>
        {holeGlow > 0 && <circle cx={cx} cy={cy + ry * 0.78} r={20 + 14 * holeGlow} fill="url(#glowAmber)" opacity={0.7 * holeGlow} />}
        <circle cx={cx} cy={cy + ry * 0.78} r={3.2} fill="#10131a" />
      </g>
    )}
  </g>
);
export const SkyDefs: React.FC = () => (
  <defs>
    <linearGradient id="skyW" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2f86e8" /><stop offset="100%" stopColor="#bfe2ff" /></linearGradient>
    <linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#f4a65a" /><stop offset="55%" stopColor="#ffd98a" /><stop offset="100%" stopColor="#fff0c8" /></linearGradient>
  </defs>
);
