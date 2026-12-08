import React from 'react';
import {spring} from 'remotion';
import {CAPTIONS, cue} from './data';
import {FPS, H, W} from './utils';

export const FONT = "'Arial Black','Montserrat','Impact','Helvetica Neue',Arial,sans-serif";
const R2D = 180 / Math.PI;
export const mod = (a: number, m: number) => ((a % m) + m) % m;

/** IK dua ruas: sudut lengan Bodi agar tangan sampai ke (tx,ty) pada koordinat lokal Bodi. */
export const reach = (side: 'L' | 'R', tx: number, ty: number) => {
  const sx = side === 'L' ? -32 : 32;
  const dx = tx - sx;
  const dy = ty + 210;
  const d = Math.min(Math.hypot(dx, dy), 109);
  const phi = Math.atan2(dx, dy) * R2D;
  const al = Math.acos(d / 110) * R2D;
  return side === 'L' ? {a: phi + al, b: -2 * al} : {a: phi - al, b: 2 * al};
};

/** Bukaan mulut Bodi mengikuti kata yang sedang diucapkan. */
export const mouthAt = (globalFrame: number) => {
  const t = (globalFrame / FPS) * 1000;
  const c = CAPTIONS.find((k) => t >= k.startMs && t < k.endMs);
  if (!c) return 0;
  return 0.2 + 0.7 * Math.abs(Math.sin(((t - c.startMs) / 1000) * Math.PI * 4));
};

/** Pop spring mulai di frame `at` (0 sebelum itu). */
export const pop = (f: number, at: number) =>
  f >= at ? spring({frame: f - at, fps: FPS, config: {damping: 9, stiffness: 220, mass: 0.5}}) : 0;

export const Cam: React.FC<{z?: number; fx?: number; fy?: number; dx?: number; dy?: number; children: React.ReactNode}> = ({z = 1, fx = W / 2, fy = H / 2, dx = 0, dy = 0, children}) => (
  <g transform={`translate(${W / 2 + dx} ${H / 2 + dy}) scale(${z}) translate(${-fx} ${-fy})`}>{children}</g>
);

export const Svg: React.FC<{filter?: string; children: React.ReactNode}> = ({filter, children}) => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', left: 0, top: 0, filter}}>
    {children}
  </svg>
);

export const Txt: React.FC<{x: number; y: number; size?: number; fill?: string; stroke?: string; anchor?: 'start' | 'middle' | 'end'; rot?: number; scale?: number; children: React.ReactNode}> = ({
  x, y, size = 64, fill = '#fff', stroke = '#000', anchor = 'middle', rot = 0, scale = 1, children,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${scale})`}>
    <text textAnchor={anchor} fontFamily={FONT} fontWeight={900} fontSize={size} fill={fill} stroke={stroke} strokeWidth={size * 0.2} paintOrder="stroke" strokeLinejoin="round">
      {children}
    </text>
  </g>
);

/** Tokoh pendukung gaya A8: kepala bulat putih, rompi peran, anggota badan mi hitam. Titik asal = telapak kaki. */
export const Mini: React.FC<{
  x: number; y: number; s?: number; vest?: string; hat?: 'hard' | 'top' | 'cap' | 'bowler' | 'none'; hatColor?: string;
  flip?: number; aL?: number; aR?: number; rot?: number; face?: 'neutral' | 'laugh' | 'worry' | 'angry';
}> = ({x, y, s = 1, vest = '#3d6fb5', hat = 'none', hatColor = '#f2c230', flip = 1, aL = -8, aR = 8, rot = 0, face = 'neutral'}) => {
  const arm = (sx: number, a: number) => {
    const r = (a * Math.PI) / 180;
    return <line x1={sx} y1={-82} x2={sx + Math.sin(r) * 40} y2={-82 + Math.cos(r) * 40} stroke="#14141a" strokeWidth={5} strokeLinecap="round" />;
  };
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * flip} ${s})`}>
      <ellipse cx={0} cy={3} rx={30} ry={7} fill="rgba(0,0,0,0.25)" />
      <line x1={-7} y1={-44} x2={-11} y2={0} stroke="#14141a" strokeWidth={5} strokeLinecap="round" />
      <line x1={7} y1={-44} x2={11} y2={0} stroke="#14141a" strokeWidth={5} strokeLinecap="round" />
      {arm(-15, aL)}
      {arm(15, aR)}
      <rect x={-17} y={-92} width={34} height={50} rx={8} fill={vest} stroke="#14141a" strokeWidth={3} />
      <circle cx={0} cy={-118} r={25} fill="#fff" stroke="#14141a" strokeWidth={4} />
      <path d="M -20 -102 Q 0 -90 20 -102" fill="none" stroke="rgba(0,0,0,0.18)" strokeWidth={4} />
      {hat === 'hard' && <path d="M -27 -128 Q 0 -166 27 -128 Z" fill={hatColor} stroke="#14141a" strokeWidth={3} />}
      {hat === 'top' && (
        <g>
          <rect x={-30} y={-142} width={60} height={9} rx={3} fill="#1d2027" />
          <rect x={-19} y={-176} width={38} height={36} fill="#1d2027" />
        </g>
      )}
      {hat === 'cap' && <path d="M -26 -128 Q 0 -158 26 -128 L 38 -126 L -26 -122 Z" fill={hatColor} stroke="#14141a" strokeWidth={3} />}
      {hat === 'bowler' && <path d="M -26 -130 Q 0 -168 26 -130 Z M -34 -130 L 34 -130" fill="#2b2f3a" stroke="#14141a" strokeWidth={3} />}
      <circle cx={-9} cy={-118} r={3.5} fill="#14141a" />
      <circle cx={9} cy={-118} r={3.5} fill="#14141a" />
      {face === 'laugh' ? (
        <path d="M -9 -108 Q 0 -94 9 -108 Z" fill="#5a1f14" stroke="#14141a" strokeWidth={2} />
      ) : face === 'worry' ? (
        <path d="M -8 -104 Q 0 -110 8 -104" fill="none" stroke="#14141a" strokeWidth={3} strokeLinecap="round" />
      ) : face === 'angry' ? (
        <g stroke="#14141a" strokeWidth={4} strokeLinecap="round">
          <line x1={-16} y1={-130} x2={-4} y2={-124} />
          <line x1={16} y1={-130} x2={4} y2={-124} />
          <line x1={-7} y1={-104} x2={7} y2={-104} />
        </g>
      ) : (
        <path d="M -8 -106 Q 0 -100 8 -106" fill="none" stroke="#14141a" strokeWidth={3} strokeLinecap="round" />
      )}
    </g>
  );
};

/** Gedung bata 2.5D (muka, sisi gelap, atap). cx = tengah, yb = dasar. */
export const Building: React.FC<{
  cx: number; yb: number; w: number; floors: number; fh?: number; wall?: string; side?: string; roof?: string; f?: number;
  guests?: boolean; sign?: string; wood?: boolean;
}> = ({cx, yb, w, floors, fh = 105, wall = '#b5503b', side = '#8a3b2b', roof = '#5a2a22', f = 0, guests = false, sign, wood = false}) => {
  const x0 = cx - w / 2;
  const x1 = cx + w / 2;
  const top = yb - floors * fh;
  const d = 70;
  const cols = Math.max(2, Math.floor(w / 130));
  const lines: number[] = [];
  for (let y = top + 14; y < yb; y += wood ? 12 : 16) lines.push(y);
  const wins: React.ReactNode[] = [];
  for (let r = 0; r < floors; r++) {
    for (let c = 0; c < cols; c++) {
      const wx = x0 + (w * (c + 0.5)) / cols - 28;
      const wy = yb - (r + 1) * fh + fh * 0.2;
      if (r === 0 && c === Math.floor(cols / 2)) {
        wins.push(<rect key={`d${c}`} x={wx - 4} y={yb - fh * 0.72} width={64} height={fh * 0.72} fill="#5b3a21" stroke="#14141a" strokeWidth={3} />);
        continue;
      }
      wins.push(
        <g key={`${r}-${c}`}>
          <rect x={wx} y={wy} width={56} height={fh * 0.52} fill={r === 0 ? '#bfe6ff' : '#ffe9a8'} stroke="#14141a" strokeWidth={3} />
          {guests && (r + c) % 2 === 0 && <circle cx={wx + 28 + Math.sin(f * 0.1 + r * 2 + c) * 6} cy={wy + fh * 0.36} r={9} fill="#fff" stroke="#14141a" strokeWidth={2} />}
        </g>,
      );
    }
  }
  return (
    <g>
      <polygon points={`${x1},${top} ${x1 + d},${top - d * 0.5} ${x1 + d},${yb - d * 0.5} ${x1},${yb}`} fill={side} stroke="#14141a" strokeWidth={4} />
      <polygon points={`${x0},${top} ${x0 + d},${top - d * 0.5} ${x1 + d},${top - d * 0.5} ${x1},${top}`} fill={roof} stroke="#14141a" strokeWidth={4} />
      <rect x={x0} y={top} width={w} height={yb - top} fill={wall} stroke="#14141a" strokeWidth={4} />
      {lines.map((y) => (
        <line key={y} x1={x0} y1={y} x2={x1} y2={y} stroke="rgba(0,0,0,0.1)" strokeWidth={2} />
      ))}
      <rect x={x0 - 8} y={top - 12} width={w + 16} height={16} fill={roof} stroke="#14141a" strokeWidth={3} />
      {wins}
      {sign && (
        <g>
          <rect x={cx - 150} y={top + 8} width={300} height={34} rx={6} fill="#1d2027" stroke="#e8c43a" strokeWidth={3} />
          <text x={cx} y={top + 33} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={24} fill="#e8c43a">{sign}</text>
        </g>
      )}
    </g>
  );
};

/** Gedung + ruang bawah tanah terpotong (x-ray) berisi dongkrak sekrup dan pekerja. */
export const LiftRig: React.FC<{cx: number; w: number; floors: number; lift: number; f: number; groundY?: number; fh?: number; jacks?: number; sign?: string; guests?: boolean; wall?: string; side?: string}> = ({
  cx, w, floors, lift, f, groundY = 790, fh = 105, jacks = 5, sign, guests, wall, side,
}) => {
  const x0 = cx - w / 2 - 60;
  const wd = w + 120;
  const cavBot = groundY + 190;
  const yb = groundY - lift;
  const jx = Array.from({length: jacks}, (_, i) => cx - w / 2 + (w * (i + 0.5)) / jacks);
  return (
    <g>
      <rect x={x0} y={groundY} width={wd} height={cavBot + 40 - groundY} fill="#7a5a3a" stroke="#14141a" strokeWidth={4} />
      <rect x={x0 + 24} y={groundY + 12} width={wd - 48} height={cavBot - groundY - 12} fill="#1b1410" />
      {jx.map((x, i) => (
        <g key={i}>
          <rect x={x - 30} y={cavBot - 12} width={60} height={12} fill="#6b7280" stroke="#14141a" strokeWidth={3} />
          <rect x={x - 7} y={yb} width={14} height={cavBot - 12 - yb} fill="#9aa3b2" stroke="#14141a" strokeWidth={3} />
          {Array.from({length: 7}).map((_, k) => (
            <line key={k} x1={x - 7} y1={cavBot - 40 - k * 22 + ((f * 0.8) % 22)} x2={x + 7} y2={cavBot - 33 - k * 22 + ((f * 0.8) % 22)} stroke="#4a4f59" strokeWidth={2} />
          ))}
          <rect x={x - 34} y={yb - 2} width={68} height={10} fill="#6b7280" stroke="#14141a" strokeWidth={3} />
          <line x1={x - 28 * Math.abs(Math.cos(f * 0.12 + i))} y1={cavBot - 60} x2={x + 28 * Math.abs(Math.cos(f * 0.12 + i))} y2={cavBot - 60} stroke="#e8c43a" strokeWidth={6} strokeLinecap="round" />
        </g>
      ))}
      {jx.slice(0, -1).map((x, i) => (
        <Mini key={i} x={(x + jx[i + 1]) / 2} y={cavBot} s={0.8} vest={i % 2 ? '#e0a42b' : '#3d6fb5'} hat="hard" aR={70 + 30 * Math.sin(f * 0.2 + i)} aL={-30} />
      ))}
      <Building cx={cx} yb={yb} w={w} floors={floors} fh={fh} f={f} guests={guests} sign={sign} wall={wall} side={side} />
    </g>
  );
};

export const Panel: React.FC<{x: number; y: number; w: number; h: number; fill?: string; stroke?: string; children?: React.ReactNode}> = ({x, y, w, h, fill = '#0d1b33', stroke = '#58a6ff', children}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={14} fill={fill} stroke={stroke} strokeWidth={5} />
    {children}
  </g>
);

export {cue, W as CW, H as CH};

export const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** Aksesori Bodi (koordinat lokal Actor). Jambul tetap terlihat (Identity Lock). */
export const Slicker: React.FC = () => (
  <g stroke="#14141a" strokeWidth={3} strokeLinejoin="round">
    <polygon points="-40,-214 40,-214 52,-104 -52,-104" fill="#f2c230" opacity={0.96} />
    <line x1={0} y1={-214} x2={0} y2={-104} stroke="#a8841a" strokeWidth={3} />
  </g>
);
export const Hardhat: React.FC = () => (
  <g stroke="#14141a" strokeWidth={4} strokeLinejoin="round">
    <path d="M -76 -362 Q -74 -424 0 -424 Q 74 -424 76 -362 Z" fill="#ffffff" />
    <path d="M -12 -423 L 12 -423 L 9 -366 L -9 -366 Z" fill="#e9eef7" />
    <rect x={-86} y={-366} width={172} height={13} rx={6} fill="#f2c230" />
  </g>
);
export const Goggles: React.FC = () => (
  <g fill="none" strokeLinecap="round">
    <path d="M -76 -300 Q 0 -330 76 -300" stroke="#e8c43a" strokeWidth={9} />
    <circle cx={-26} cy={-294} r={31} stroke="#e8c43a" strokeWidth={7} fill="rgba(170,230,255,0.28)" />
    <circle cx={26} cy={-294} r={31} stroke="#e8c43a" strokeWidth={7} fill="rgba(170,230,255,0.28)" />
  </g>
);
export const JRCap: React.FC = () => (
  <g stroke="#14141a" strokeWidth={4} strokeLinejoin="round">
    <path d="M -72 -362 L -80 -398 Q 0 -424 80 -398 L 72 -362 Z" fill="#1d3a73" />
    <circle cx={0} cy={-388} r={9} fill="#e8c43a" strokeWidth={2.5} />
    <rect x={-76} y={-368} width={152} height={12} rx={4} fill="#e8c43a" />
    <path d="M -76 -358 Q 0 -346 76 -358 L 66 -344 Q 0 -334 -66 -344 Z" fill="#14264d" />
  </g>
);
export const Badge: React.FC = () => (
  <g>
    <circle cx={-14} cy={-170} r={14} fill="#e8c43a" stroke="#14141a" strokeWidth={3} />
    <circle cx={-14} cy={-170} r={6} fill="#fff3b0" />
  </g>
);

/** Kereta klasik berhidung tumpul. Titik asal = muka depan, y=0 di atas rel. */
export const Loco: React.FC<{len?: number; h?: number}> = ({len = 900, h = 190}) => {
  const wins: number[] = [];
  for (let x = 70; x < len - 80; x += 96) wins.push(x);
  return (
    <g strokeLinejoin="round">
      <path d={`M 44 ${-h} L ${len} ${-h} L ${len} -12 L 44 -12 Q 0 -12 0 -56 L 0 ${-h + 44} Q 0 ${-h} 44 ${-h} Z`} fill="#f2f2ee" stroke="#14141a" strokeWidth={5} />
      <rect x={0} y={-72} width={len} height={20} fill="#1b5fb5" />
      <rect x={14} y={-168} width={46} height={64} rx={8} fill="#274a73" />
      {wins.map((x) => (
        <rect key={x} x={x} y={-160} width={64} height={44} rx={8} fill="#274a73" />
      ))}
      {[90, 300, 520, 740].map((x) => (
        <circle key={x} cx={x} cy={-10} r={16} fill="#2b2f3a" stroke="#14141a" strokeWidth={3} />
      ))}
    </g>
  );
};

/** Shinkansen E5 hijau toska berhidung panjang. Titik asal = ujung hidung, y=0 di atas rel. */
export const Bullet: React.FC<{nose?: number; len?: number; h?: number}> = ({nose = 420, len = 1400, h = 190}) => {
  const wins: number[] = [];
  for (let x = nose + 40; x < len - 90; x += 98) wins.push(x);
  return (
    <g strokeLinejoin="round">
      <path d={`M 0 ${-h * 0.3} Q ${nose * 0.45} ${-h * 0.34} ${nose} ${-h} L ${len} ${-h} L ${len} -12 L ${nose} -12 Q ${nose * 0.4} ${-h * 0.16} 0 ${-h * 0.3} Z`} fill="#19a58a" stroke="#14141a" strokeWidth={5} />
      <rect x={nose * 0.6} y={-80} width={len - nose * 0.6} height={68} fill="#f1f7f4" />
      <rect x={nose * 0.6} y={-92} width={len - nose * 0.6} height={12} fill="#e8a0c0" />
      <polygon points={`${nose * 0.55},${-h * 0.56} ${nose * 0.92},${-h * 0.9} ${nose * 1.03},${-h * 0.9} ${nose * 1.03},${-h * 0.56}`} fill="#1f3b3a" />
      {wins.map((x) => (
        <rect key={x} x={x} y={-160} width={70} height={42} rx={8} fill="#1f3b3a" />
      ))}
    </g>
  );
};
