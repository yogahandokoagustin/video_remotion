import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {W, H, clamp01} from './utils';

export const INK = '#14141a';
export const IRON = '#4b4f58';
export const IRON_L = '#7b818f';
export const IRON_D = '#2c2f36';
export const ORANGE = '#ff7a1a';
export const RED = '#e5383b';
export const GOLD = '#ffd23f';

/** Perspektif lantai low-poly: garis menuju titik hilang + garis horizontal makin rapat ke horizon */
export const Floor: React.FC<{
  y: number;
  top: string;
  bottom: string;
  line?: string;
  vpx?: number;
  scroll?: number;
  facets?: boolean;
}> = ({y, top, bottom, line = 'rgba(255,255,255,0.10)', vpx = W / 2, scroll = 0, facets = true}) => {
  const id = `fl-${y}-${top.replace('#', '')}`;
  const rows = 9;
  const ys: number[] = [];
  for (let i = 0; i < rows; i++) {
    const t = ((i + scroll) % 1) / rows + i / rows;
    ys.push(y + Math.pow((i + (scroll % 1)) / rows, 2.1) * (H - y + 200));
  }
  const xs: number[] = [];
  for (let k = -9; k <= 9; k++) xs.push(vpx + k * 300);
  return (
    <g>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={bottom} />
        </linearGradient>
      </defs>
      <rect x={-1500} y={y} width={W + 3000} height={H - y + 1500} fill={`url(#${id})`} />
      {facets &&
        xs.map((x, i) =>
          i % 2 === 0 ? (
            <polygon
              key={i}
              points={`${vpx},${y} ${x},${H + 1200} ${x + 300},${H + 1200}`}
              fill="rgba(0,0,0,0.07)"
            />
          ) : null,
        )}
      {xs.map((x, i) => (
        <line key={`v${i}`} x1={vpx} y1={y} x2={x} y2={H + 1200} stroke={line} strokeWidth={3} />
      ))}
      {ys.map((yy, i) => (
        <line key={`h${i}`} x1={-1500} y1={yy} x2={W + 1500} y2={yy} stroke={line} strokeWidth={3} />
      ))}
    </g>
  );
};

/** Siluet gedung low-poly di horizon */
export const Skyline: React.FC<{y: number; color: string; dark: string; seed?: number; x0?: number; x1?: number}> = ({
  y,
  color,
  dark,
  seed = 1,
  x0 = -300,
  x1 = W + 300,
}) => {
  const els: React.ReactNode[] = [];
  let x = x0;
  let i = 0;
  while (x < x1) {
    const w = 90 + ((i * 53 + seed * 37) % 110);
    const h = 160 + ((i * 97 + seed * 61) % 330);
    els.push(
      <g key={i}>
        <rect x={x} y={y - h} width={w} height={h} fill={color} />
        <polygon points={`${x + w},${y - h} ${x + w + 34},${y - h + 26} ${x + w + 34},${y} ${x + w},${y}`} fill={dark} />
        <polygon points={`${x},${y - h} ${x + w},${y - h} ${x + w + 34},${y - h + 26} ${x + 34},${y - h + 26}`} fill="rgba(255,255,255,0.18)" />
      </g>,
    );
    x += w + 34 + ((i * 29) % 30);
    i++;
  }
  return <g>{els}</g>;
};

/** Teks onomatope (SFX ekspresi) yang "pop" pada frame `at`, tampil selama `len` frame */
export const Boom: React.FC<{
  text: string;
  at: number;
  x: number;
  y: number;
  rot?: number;
  size?: number;
  color?: string;
  len?: number;
}> = ({text, at, x, y, rot = -8, size = 120, color = GOLD, len = 34}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < at || f > at + len) return null;
  const p = spring({frame: f - at, fps, config: {damping: 8, stiffness: 240, mass: 0.5}});
  const fade = clamp01((at + len - f) / 8);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${0.3 + 0.7 * p})`} opacity={fade}>
      <text
        textAnchor="middle"
        fontFamily="'Arial Black', Impact, sans-serif"
        fontWeight={900}
        fontSize={size}
        fill={color}
        stroke={INK}
        strokeWidth={size * 0.17}
        paintOrder="stroke"
        strokeLinejoin="round"
      >
        {text}
      </text>
    </g>
  );
};

/** Label fisik tebal (mis. "100 KG") */
export const Tag: React.FC<{text: string; at: number; x: number; y: number; w?: number; color?: string}> = ({
  text,
  at,
  x,
  y,
  w = 300,
  color = ORANGE,
}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < at) return null;
  const p = spring({frame: f - at, fps, config: {damping: 10, stiffness: 200, mass: 0.6}});
  return (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      <polygon points={`${-w / 2},-50 ${w / 2},-50 ${w / 2 + 24},0 ${w / 2},50 ${-w / 2},50 ${-w / 2 - 24},0`} fill={color} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <polygon points={`${-w / 2},-50 ${w / 2},-50 ${w / 2 + 24},0 ${-w / 2 - 24},0`} fill="rgba(255,255,255,0.28)" />
      <text textAnchor="middle" y={22} fontFamily="'Arial Black', Impact, sans-serif" fontWeight={900} fontSize={70} fill="#fff" stroke={INK} strokeWidth={10} paintOrder="stroke" strokeLinejoin="round">
        {text}
      </text>
    </g>
  );
};

/** Tutup besi bulat berbaring (tampak perspektif: elips + tebal) */
export const DiscTop: React.FC<{cx: number; cy: number; rx: number; ry: number; thick?: number; rot?: number}> = ({
  cx,
  cy,
  rx,
  ry,
  thick = 46,
  rot = 0,
}) => (
  <g>
    <ellipse cx={cx} cy={cy + thick + 14} rx={rx * 1.02} ry={ry * 1.1} fill="rgba(0,0,0,0.32)" />
    <path d={`M ${cx - rx} ${cy} L ${cx - rx} ${cy + thick} A ${rx} ${ry} 0 0 0 ${cx + rx} ${cy + thick} L ${cx + rx} ${cy} Z`} fill={IRON_D} stroke={INK} strokeWidth={5} />
    <path d={`M ${cx - rx * 0.2} ${cy + ry + thick - 3} A ${rx} ${ry} 0 0 0 ${cx + rx} ${cy + thick} L ${cx + rx} ${cy} L ${cx + rx * 0.4} ${cy + ry - 4} Z`} fill="rgba(255,255,255,0.10)" />
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={IRON} stroke={INK} strokeWidth={5} />
    <ellipse cx={cx} cy={cy} rx={rx * 0.84} ry={ry * 0.84} fill={IRON_L} opacity={0.35} />
    <ellipse cx={cx} cy={cy} rx={rx * 0.84} ry={ry * 0.84} fill="none" stroke={INK} strokeWidth={4} />
    {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => {
      const a = ((k * 45 + rot) * Math.PI) / 180;
      return <line key={k} x1={cx} y1={cy} x2={cx + Math.cos(a) * rx * 0.84} y2={cy + Math.sin(a) * ry * 0.84} stroke={INK} strokeWidth={4} opacity={0.5} />;
    })}
    <ellipse cx={cx} cy={cy} rx={rx * 0.22} ry={ry * 0.22} fill={IRON_D} stroke={INK} strokeWidth={4} />
  </g>
);

/** Tutup bulat tampak depan (untuk menggelinding): faset low-poly + rusuk berputar */
export const WheelCover: React.FC<{cx: number; cy: number; r: number; rot?: number}> = ({cx, cy, r, rot = 0}) => (
  <g transform={`translate(${cx} ${cy})`}>
    <circle r={r} fill={IRON_D} stroke={INK} strokeWidth={6} />
    <g transform={`rotate(${rot})`}>
      {Array.from({length: 12}).map((_, k) => {
        const a0 = (k * 30 * Math.PI) / 180;
        const a1 = ((k + 1) * 30 * Math.PI) / 180;
        return (
          <polygon
            key={k}
            points={`0,0 ${Math.cos(a0) * r * 0.9},${Math.sin(a0) * r * 0.9} ${Math.cos(a1) * r * 0.9},${Math.sin(a1) * r * 0.9}`}
            fill={k % 2 ? IRON : IRON_L}
            opacity={0.9}
          />
        );
      })}
      <circle r={r * 0.9} fill="none" stroke={INK} strokeWidth={4} />
      <circle r={r * 0.36} fill={IRON_D} stroke={INK} strokeWidth={4} />
      <rect x={-r * 0.12} y={-r * 0.78} width={r * 0.24} height={r * 0.18} rx={5} fill={INK} opacity={0.65} />
    </g>
  </g>
);

/** Pekerja bertopi (kontraktor besar atau pekerja bawah tanah kecil) */
export const Worker: React.FC<{
  x: number;
  y: number;
  s?: number;
  hat?: string;
  vest?: string;
  mouth?: number;
  anger?: number;
  armL?: number;
  armR?: number;
  lean?: number;
  frame: number;
}> = ({x, y, s = 1, hat = '#ffc21a', vest = ORANGE, mouth = 0, anger = 0, armL = -10, armR = 10, lean = 0, frame}) => {
  const arm = (side: number, a: number) => {
    const r = (a * Math.PI) / 180;
    const sx = side * 34;
    return <polyline points={`${sx},-205 ${sx + Math.sin(r) * 60},${-205 + Math.cos(r) * 60} ${sx + Math.sin(r) * 100},${-205 + Math.cos(r) * 100 - 14}`} fill="none" stroke={vest} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />;
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${lean} 0 0)`}>
      <ellipse cx={0} cy={4} rx={58} ry={11} fill="rgba(0,0,0,0.3)" />
      <polyline points="-16,-135 -22,-60 -26,-6" fill="none" stroke="#2b2f3a" strokeWidth={12} strokeLinecap="round" />
      <polyline points="16,-135 22,-60 26,-6" fill="none" stroke="#2b2f3a" strokeWidth={12} strokeLinecap="round" />
      <ellipse cx={-12} cy={-2} rx={22} ry={9} fill="#3a2418" stroke={INK} strokeWidth={3} />
      <ellipse cx={40} cy={-2} rx={22} ry={9} fill="#3a2418" stroke={INK} strokeWidth={3} />
      <rect x={-38} y={-228} width={76} height={100} rx={14} fill={vest} stroke={INK} strokeWidth={4} />
      <rect x={-38} y={-190} width={76} height={12} fill="#fff6c8" opacity={0.9} />
      {arm(-1, armL)}
      {arm(1, armR)}
      <circle cx={0} cy={-300} r={70} fill={anger > 0 ? '#c78bff' : '#f4f4f4'} stroke={INK} strokeWidth={6} />
      {anger > 0 && <circle cx={0} cy={-300} r={68} fill="#8a3ff0" opacity={anger * 0.55} />}
      <path d="M -74 -318 Q 0 -420 74 -318 Z" fill={hat} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <rect x={-86} y={-324} width={172} height={16} rx={8} fill={hat} stroke={INK} strokeWidth={5} />
      <circle cx={-24} cy={-296} r={7} fill={INK} />
      <circle cx={24} cy={-296} r={7} fill={INK} />
      {anger > 0 && (
        <g stroke={INK} strokeWidth={7} strokeLinecap="round">
          <line x1={-42} y1={-320} x2={-10} y2={-306} />
          <line x1={42} y1={-320} x2={10} y2={-306} />
        </g>
      )}
      {mouth < 0.1 ? (
        <path d="M -22 -258 Q 0 -246 22 -258" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      ) : (
        <ellipse cx={0} cy={-256} rx={14 + 16 * mouth} ry={6 + 20 * mouth} fill="#5a1f14" stroke={INK} strokeWidth={4} />
      )}
      {anger > 0.3 &&
        [-1, 1].map((k) => {
          const t = ((frame * 2 + (k > 0 ? 14 : 0)) % 44) / 44;
          return <circle key={k} cx={k * (92 + t * 14)} cy={-300 - t * 50} r={9 + t * 12} fill="#fff" stroke="#9a9aa2" strokeWidth={3} opacity={(1 - t) * anger} />;
        })}
    </g>
  );
};

export const Vignette: React.FC = () => (
  <g pointerEvents="none">
    <defs>
      <radialGradient id="vig" cx="50%" cy="50%" r="75%">
        <stop offset="0.55" stopColor="#000" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity="0.45" />
      </radialGradient>
    </defs>
    <rect x={0} y={0} width={W} height={H} fill="url(#vig)" />
  </g>
);

/** Kamera 2.5D: zoom/putar/geser dunia di sekitar titik fokus (cx,cy) -> pusat layar */
export const Camera: React.FC<{cx: number; cy: number; zoom?: number; rot?: number; children: React.ReactNode}> = ({
  cx,
  cy,
  zoom = 1,
  rot = 0,
  children,
}) => <g transform={`translate(${W / 2} ${H / 2}) rotate(${rot}) scale(${zoom}) translate(${-cx} ${-cy})`}>{children}</g>;

/** Balok voxel isometrik ringan: muka depan + atas + samping */
export const Cube: React.FC<{x: number; y: number; s: number; front: string; top: string; side: string; stroke?: string}> = ({x, y, s, front, top, side, stroke = INK}) => {
  const o = s * 0.38;
  return (
    <g strokeLinejoin="round" stroke={stroke} strokeWidth={Math.max(2, s * 0.05)}>
      <rect x={x} y={y} width={s} height={s} fill={front} />
      <polygon points={`${x},${y} ${x + o},${y - o} ${x + s + o},${y - o} ${x + s},${y}`} fill={top} />
      <polygon points={`${x + s},${y} ${x + s + o},${y - o} ${x + s + o},${y + s - o} ${x + s},${y + s}`} fill={side} />
    </g>
  );
};

/** Helm keselamatan kuning, digambar dalam koordinat lokal Actor (kepala di 0,-300) */
export const Helmet: React.FC = () => (
  <g stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <path d="M -84 -318 Q -84 -420 0 -420 Q 84 -420 84 -318 Z" fill="#ffc21a" />
    <path d="M -84 -318 Q -84 -420 0 -420 L 0 -318 Z" fill="rgba(255,255,255,0.28)" stroke="none" />
    <rect x={-98} y={-326} width={196} height={20} rx={10} fill="#ffb000" />
    <rect x={-12} y={-420} width={24} height={64} fill="#ffb000" />
  </g>
);

/** Partikel semburan air: n butir mengalir dari (x,y) ke arah ang (derajat), siklus `period` frame */
export const Jet: React.FC<{x: number; y: number; ang: number; spread?: number; dist: number; f: number; n?: number; period?: number; size?: number; gravity?: number; color?: string}> = ({
  x, y, ang, spread = 14, dist, f, n = 22, period = 34, size = 26, gravity = 140, color = '#eaffff',
}) => (
  <g>
    {Array.from({length: n}).map((_, i) => {
      const h = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
      const u = (((f / period) + i / n) % 1);
      const a = ((ang + (h - 0.5) * 2 * spread) * Math.PI) / 180;
      const d = u * dist * (0.7 + 0.5 * h);
      const px = x + Math.cos(a) * d;
      const py = y + Math.sin(a) * d + gravity * u * u;
      const r = 5 + u * size * (0.6 + h * 0.8);
      return <circle key={i} cx={px} cy={py} r={r} fill={i % 3 ? color : '#7fe3ff'} opacity={(1 - u) * 0.9} />;
    })}
  </g>
);
