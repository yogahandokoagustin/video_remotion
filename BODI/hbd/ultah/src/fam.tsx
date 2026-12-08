import React from 'react';
import {INK} from './world';

export type Kind = 'teteh' | 'dede' | 'ayah';
type Arm = [number, number]; // [sudut lengan atas, tekukan] derajat; positif = ke luar badan

const LOOK = {
  teteh: {skin: '#f3c9a0', cloth: '#f06292', cloth2: '#c2185b', hair: '#1b1117'},
  dede: {skin: '#f3c9a0', cloth: '#ffd23f', cloth2: '#e0a800', hair: '#2a1a12'},
  ayah: {skin: '#e3a672', cloth: '#3a7bd5', cloth2: '#245ba8', hair: '#15110f'},
};

/** Teteh / Dede / Ayah: tokoh stickman-cutout bergaya sama dengan Bodi (kaki di y=0, tinggi ~400 pada s=1) */
export const Fam: React.FC<{
  kind: Kind;
  x: number;
  y: number;
  s?: number;
  armL?: Arm;
  armR?: Arm;
  eye?: 'happy' | 'open' | 'wink';
  mouth?: 'smile' | 'open';
  lean?: number;
  squash?: number;
  children?: React.ReactNode;
}> = ({kind, x, y, s = 1, armL = [12, 14], armR = [12, 14], eye = 'happy', mouth = 'smile', lean = 0, squash = 0, children}) => {
  const L = LOOK[kind];
  const g = kind === 'ayah';
  const arm = (side: number, [a, b]: Arm) => {
    const ra = (a * Math.PI) / 180;
    const rt = ((a + b) * Math.PI) / 180;
    const sx = side * (g ? 36 : 30);
    const ex = sx + side * Math.sin(ra) * 55;
    const ey = -218 + Math.cos(ra) * 55;
    const hx = ex + side * Math.sin(rt) * 55;
    const hy = ey + Math.cos(rt) * 55;
    return (
      <g>
        <polyline points={`${sx},-218 ${ex},${ey} ${hx},${hy}`} fill="none" stroke={INK} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" />
        <polyline points={`${sx},-218 ${ex},${ey} ${hx},${hy}`} fill="none" stroke={L.cloth} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={hx} cy={hy} r={10} fill={L.skin} stroke={INK} strokeWidth={4} />
      </g>
    );
  };
  const eyeEl = (ex: number, right: boolean) => {
    if (eye === 'happy' || (eye === 'wink' && right)) {
      return <path d={`M ${ex - 11} -297 Q ${ex} -315 ${ex + 11} -297`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />;
    }
    return (
      <g>
        <circle cx={ex} cy={-300} r={8} fill={INK} />
        <circle cx={ex + 2.5} cy={-303} r={2.8} fill="#fff" />
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${s} ${s * (1 - squash)}) rotate(${lean} 0 0)`}>
      <ellipse cx={0} cy={4} rx={60} ry={11} fill="rgba(0,0,0,0.25)" />
      {/* rambut belakang */}
      {kind === 'teteh' && <path d="M -66 -300 Q -76 -200 -52 -178 L 52 -178 Q 76 -200 66 -300 Q 60 -372 0 -372 Q -60 -372 -66 -300 Z" fill={L.hair} stroke={INK} strokeWidth={5} />}
      {kind === 'dede' && (
        <g fill={L.hair} stroke={INK} strokeWidth={5}>
          <circle cx={-72} cy={-286} r={26} />
          <circle cx={72} cy={-286} r={26} />
        </g>
      )}
      {/* kaki */}
      {g ? (
        <g stroke={INK} strokeLinecap="round">
          <line x1={-17} y1={-128} x2={-20} y2={-6} strokeWidth={22} />
          <line x1={17} y1={-128} x2={20} y2={-6} strokeWidth={22} />
          <line x1={-17} y1={-128} x2={-20} y2={-6} stroke="#2b2f3a" strokeWidth={15} />
          <line x1={17} y1={-128} x2={20} y2={-6} stroke="#2b2f3a" strokeWidth={15} />
        </g>
      ) : (
        <g stroke={INK} strokeLinecap="round">
          <line x1={-17} y1={-110} x2={-19} y2={-8} strokeWidth={16} />
          <line x1={17} y1={-110} x2={19} y2={-8} strokeWidth={16} />
          <line x1={-17} y1={-110} x2={-19} y2={-8} stroke={L.skin} strokeWidth={9} />
          <line x1={17} y1={-110} x2={19} y2={-8} stroke={L.skin} strokeWidth={9} />
        </g>
      )}
      <ellipse cx={-22} cy={-4} rx={22} ry={9} fill="#4a2b22" stroke={INK} strokeWidth={4} />
      <ellipse cx={22} cy={-4} rx={22} ry={9} fill="#4a2b22" stroke={INK} strokeWidth={4} />
      {/* badan */}
      {g ? (
        <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
          <rect x={-40} y={-236} width={80} height={118} rx={16} fill={L.cloth} />
          <polygon points="-14,-236 0,-208 14,-236" fill="#fff" />
          <rect x={-40} y={-140} width={80} height={22} fill={L.cloth2} />
        </g>
      ) : (
        <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
          <polygon points={`-28,-236 28,-236 ${kind === 'dede' ? 62 : 56},-104 ${kind === 'dede' ? -62 : -56},-104`} fill={L.cloth} />
          <polygon points={`-52,-132 52,-132 ${kind === 'dede' ? 62 : 56},-104 ${kind === 'dede' ? -62 : -56},-104`} fill={L.cloth2} />
        </g>
      )}
      {arm(-1, armL)}
      {arm(1, armR)}
      {/* kepala */}
      <circle cx={0} cy={-300} r={62} fill={L.skin} stroke={INK} strokeWidth={6} />
      {/* rambut depan */}
      {kind === 'teteh' && <path d="M -62 -304 Q -50 -366 0 -366 Q 50 -366 62 -304 Q 30 -338 -10 -330 Q -40 -326 -62 -304 Z" fill={L.hair} stroke={INK} strokeWidth={4} />}
      {kind === 'dede' && <path d="M -62 -306 Q -52 -362 0 -362 Q 52 -362 62 -306 Q 24 -340 -6 -330 Q -38 -330 -62 -306 Z" fill={L.hair} stroke={INK} strokeWidth={4} />}
      {kind === 'ayah' && <path d="M -64 -304 Q -66 -372 0 -372 Q 66 -372 64 -304 Q 40 -344 0 -346 Q -40 -344 -64 -304 Z" fill={L.hair} stroke={INK} strokeWidth={4} />}
      {/* pita */}
      {kind !== 'ayah' && (
        <g transform={`translate(${kind === 'teteh' ? 38 : -34} -358) rotate(${kind === 'teteh' ? 14 : -12})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <polygon points="0,0 -26,-18 -26,18" fill="#ff80ab" />
          <polygon points="0,0 26,-18 26,18" fill="#ff80ab" />
          <circle r={7} fill="#c2185b" />
        </g>
      )}
      {/* wajah */}
      {eyeEl(-22, false)}
      {eyeEl(22, true)}
      <circle cx={-38} cy={-278} r={11} fill="#ff7a8a" opacity={0.45} />
      <circle cx={38} cy={-278} r={11} fill="#ff7a8a" opacity={0.45} />
      {mouth === 'open' ? (
        <path d="M -17 -268 Q 0 -238 17 -268 Z" fill="#7a2a2a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      ) : (
        <path d="M -16 -268 Q 0 -250 16 -268" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
      )}
      {kind === 'ayah' && (
        <g fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round">
          <path d="M -22 -276 Q -10 -286 0 -279 Q 10 -286 22 -276" />
        </g>
      )}
      {children}
    </g>
  );
};

export const heartPath = (r: number) =>
  `M 0 ${r * 0.9} C ${-r * 1.6} ${-r * 0.2} ${-r * 0.8} ${-r * 1.3} 0 ${-r * 0.5} C ${r * 0.8} ${-r * 1.3} ${r * 1.6} ${-r * 0.2} 0 ${r * 0.9} Z`;

export const Heart: React.FC<{x: number; y: number; r: number; color?: string; rot?: number; opacity?: number}> = ({x, y, r, color = '#ff4d6d', rot = 0, opacity = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={opacity}>
    <path d={heartPath(r)} fill={color} stroke={INK} strokeWidth={Math.max(3, r * 0.12)} strokeLinejoin="round" />
    <ellipse cx={-r * 0.5} cy={-r * 0.38} rx={r * 0.22} ry={r * 0.13} fill="#fff" opacity={0.6} transform={`rotate(-30 ${-r * 0.5} ${-r * 0.38})`} />
  </g>
);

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

/** hujan konfeti voxel: n keping jatuh berputar, siklus berulang */
export const Confetti: React.FC<{f: number; start: number; n?: number}> = ({f, start, n = 150}) => {
  if (f < start) return null;
  const colors = ['#ffd23f', '#ff4d6d', '#46d8ff', '#35d07f', '#b388ff', '#ff9a3d', '#ffffff'];
  return (
    <g>
      {Array.from({length: n}).map((_, i) => {
        const h = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
        const h2 = Math.abs(Math.sin(i * 78.233) * 12345.678) % 1;
        const h3 = Math.abs(Math.sin(i * 39.346) * 4321.987) % 1;
        const speed = 5 + h2 * 6;
        const age = f - start - h * 40;
        if (age < 0) return null;
        const y = -60 + ((age * speed) % 2100);
        const x = h3 * 1080 + Math.sin(age * 0.06 + i) * 40;
        const w = 14 + h2 * 20;
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${age * (4 + h * 8)})`}>
            <rect x={-w / 2} y={-w / 3} width={w} height={(w * 2) / 3} fill={colors[i % colors.length]} stroke={INK} strokeWidth={2} />
          </g>
        );
      })}
    </g>
  );
};

/** bintang emas berkilau yang melayang */
export const GoldStars: React.FC<{f: number; n?: number; y0?: number; y1?: number}> = ({f, n = 36, y0 = 120, y1 = 1500}) => (
  <g>
    {Array.from({length: n}).map((_, i) => {
      const h = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
      const h2 = Math.abs(Math.sin(i * 4.1414) * 998.77) % 1;
      const tw = 0.35 + 0.65 * Math.abs(Math.sin(f * 0.07 + i));
      const y = y1 - ((f * (0.5 + h2) + h * (y1 - y0)) % (y1 - y0));
      return <Star key={i} x={h2 * 1080 + Math.sin(f * 0.02 + i) * 20} y={y} R={8 + h * 16} fill="#ffd23f" opacity={tw} rot={f * (1 + h)} />;
    })}
  </g>
);
