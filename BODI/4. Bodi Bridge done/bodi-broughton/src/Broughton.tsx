import React from 'react';
import {FONT} from './font';

export const DECK_Y = 1090;
export const XL = 160;
export const XR = 1160;

/** tinggi tepi depan dek; amp = ayunan vertikal, collapse = dek ambruk sisi kiri */
export const deckY = (x: number, amp: number, om: number, f: number, collapse = 0) => {
  if (x <= 215 || x >= 1105) return DECK_Y;
  let d = amp * Math.sin((Math.PI * (x - 215)) / 890) * Math.sin(om * f);
  if (collapse > 0 && x < 660) d += (660 - x) * Math.tan(collapse * 0.42);
  return DECK_Y + d;
};

const chainY = (x: number, amp: number, om: number, f: number, collapse: number) => {
  let y = 900 - 180 * Math.pow((x - 660) / 500, 2);
  y += 0.5 * (deckY(x, amp, om, f, 0) - DECK_Y);
  if (collapse > 0 && x < 660) y += collapse * 160 * Math.sin((Math.PI * (x - 160)) / 500);
  return y;
};

const Tower: React.FC<{x: number}> = ({x}) => (
  <g>
    <rect x={x - 60} y={700} width={120} height={600} fill="#9a9da3" stroke="#5e6168" strokeWidth={4} />
    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => (
      <line key={i} x1={x - 60} y1={730 + i * 44} x2={x + 60} y2={730 + i * 44} stroke="#7d8087" strokeWidth={3} />
    ))}
    <rect x={x - 68} y={686} width={136} height={26} fill="#7d8087" stroke="#5e6168" strokeWidth={3} />
    <rect x={x - 26} y={990} width={52} height={100} fill="#2a2d33" />
    <path d={`M ${x - 26} 990 Q ${x} 950 ${x + 26} 990 Z`} fill="#2a2d33" />
  </g>
);

export const Bridge: React.FC<{frame: number; amp?: number; om?: number; collapse?: number; glow?: number}> = ({frame, amp = 0, om = 0.384, collapse = 0, glow = 0}) => {
  const chain: string[] = [];
  for (let x = XL; x <= XR; x += 20) chain.push(`${x},${chainY(x, amp, om, frame, collapse)}`);
  const hangers: React.ReactNode[] = [];
  for (let x = 230; x <= 1100; x += 50) {
    if (collapse > 0.25 && x < 660) continue;
    hangers.push(<line key={x} x1={x} y1={chainY(x, amp, om, frame, collapse)} x2={x} y2={deckY(x, amp, om, frame, collapse)} stroke="#3a404a" strokeWidth={4} />);
  }
  const faces: React.ReactNode[] = [];
  const edge: string[] = [];
  for (let x = 215; x < 1105; x += 22) {
    const xb = Math.min(1105, x + 22);
    const da = deckY(x, amp, om, frame, collapse);
    const db = deckY(xb, amp, om, frame, collapse);
    faces.push(
      <g key={x}>
        <polygon points={`${x},${da} ${xb},${db} ${xb + 28},${db - 28} ${x + 28},${da - 28}`} fill={(x / 22) % 2 ? '#b08a5a' : '#a37e4f'} stroke="#6b4e2e" strokeWidth={1.5} />
        <polygon points={`${x},${da} ${xb},${db} ${xb},${db + 22} ${x},${da + 22}`} fill="#6b4e2e" />
      </g>,
    );
    edge.push(`${x},${da}`);
  }
  const land = (x0: number, x1: number) => (
    <g>
      <polygon points={`${x0},${DECK_Y} ${x1},${DECK_Y} ${x1 + 28},${DECK_Y - 28} ${x0 + 28},${DECK_Y - 28}`} fill="#b08a5a" stroke="#6b4e2e" strokeWidth={1.5} />
      <rect x={x0} y={DECK_Y} width={x1 - x0} height={22} fill="#6b4e2e" />
    </g>
  );
  return (
    <g>
      <line x1={XL} y1={720} x2={-140} y2={DECK_Y} stroke="#2a2f38" strokeWidth={10} />
      <line x1={XR} y1={720} x2={1460} y2={DECK_Y} stroke="#2a2f38" strokeWidth={10} />
      <Tower x={XL} />
      <Tower x={XR} />
      <polyline points={chain.join(' ')} fill="none" stroke="#2a2f38" strokeWidth={14} strokeLinejoin="round" />
      <polyline points={chain.join(' ')} fill="none" stroke="#8e98a6" strokeWidth={3} opacity={0.6} />
      {hangers}
      {land(-400, 215)}
      {land(1105, 1500)}
      {faces}
      {glow > 0 && (
        <g fill="none" strokeLinecap="round" opacity={glow}>
          <polyline points={edge.join(' ')} stroke="#ffd23f" strokeWidth={10} />
          <polyline points={edge.map((p) => { const [a, b] = p.split(',').map(Number); return `${a},${b - 26}`; }).join(' ')} stroke="#ffe27a" strokeWidth={5} opacity={0.7} />
          <polyline points={edge.map((p) => { const [a, b] = p.split(',').map(Number); return `${a},${b + 26}`; }).join(' ')} stroke="#ffe27a" strokeWidth={5} opacity={0.7} />
        </g>
      )}
    </g>
  );
};

export const AnchorPlate: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g>
    <rect x={x} y={y} width={70} height={52} rx={4} fill="#4b535c" stroke="#2a2f38" strokeWidth={3} />
    {[[10, 10], [60, 10], [10, 42], [60, 42]].map(([a, b], i) => (
      <circle key={i} cx={x + a} cy={y + b} r={6} fill="#9aa3ad" stroke="#2a2f38" strokeWidth={2} />
    ))}
  </g>
);

/** Prajurit berseragam merah (ringan, untuk 74 orang) */
export const Soldier: React.FC<{x: number; y: number; s?: number; ph: number; amp?: number}> = ({x, y, s = 0.5, ph, amp = 0.5}) => {
  const A = 28 * amp;
  const sn = Math.sin(ph);
  const cs = Math.cos(ph);
  const leg = (side: 1 | -1) => {
    const th = (((side === 1 ? A * sn : -A * sn) * Math.PI) / 180);
    const fw = side === 1 ? cs : -cs;
    const kn = (-(5 + 52 * amp * Math.max(0, fw)) * Math.PI) / 180;
    const hx = side * 9;
    const hy = -118;
    const kx = hx + Math.sin(th) * 58;
    const ky = hy + Math.cos(th) * 58;
    const fx = kx + Math.sin(th + kn) * 58;
    const fy = ky + Math.cos(th + kn) * 58;
    return (
      <g key={side}>
        <polyline points={`${hx},${hy} ${kx},${ky} ${fx},${fy}`} fill="none" stroke="#e9e9e9" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx={fx + 7} cy={fy - 3} rx={18} ry={8} fill="#1b1b1b" />
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {leg(-1)}
      {leg(1)}
      <rect x={-28} y={-198} width={56} height={90} rx={8} fill="#b3262e" stroke="#5a1015" strokeWidth={4} />
      <line x1={-22} y1={-192} x2={22} y2={-114} stroke="#f2f2f2" strokeWidth={7} />
      <line x1={22} y1={-192} x2={-22} y2={-114} stroke="#f2f2f2" strokeWidth={7} />
      <line x1={30} y1={-186} x2={46} y2={-140} stroke="#b3262e" strokeWidth={11} strokeLinecap="round" />
      <line x1={40} y1={-130} x2={40} y2={-262} stroke="#6b4a2a" strokeWidth={7} strokeLinecap="round" />
      <circle cx={0} cy={-226} r={27} fill="#e8bc90" stroke="#14141a" strokeWidth={3} />
      <rect x={-24} y={-296} width={48} height={56} rx={4} fill="#1b1b1b" />
      <rect x={-24} y={-250} width={48} height={7} fill="#d2b04c" />
      <rect x={-4} y={-326} width={8} height={32} rx={4} fill="#e6e6e6" />
    </g>
  );
};

/** Lajur 74 prajurit 4 baris menyamping; semua serempak (fase sama) */
export const Column: React.FC<{frontX: number; deck: (x: number) => number; ph: number; amp: number; s?: number}> = ({frontX, deck, ph, amp, s = 0.5}) => {
  const els: React.ReactNode[] = [];
  for (let j = 3; j >= 0; j--) {
    for (let r = 0; r < 19; r++) {
      const n = r * 4 + j;
      if (n >= 74) continue;
      const x = frontX - r * 34 + j * 7;
      if (x < -120 || x > 1300) continue;
      els.push(<Soldier key={`${r}_${j}`} x={x} y={deck(x) - 4 - j * 7} s={s} ph={ph} amp={amp} />);
    }
  }
  return <g>{els}</g>;
};

/** Kereta kuda pembawa meriam berat */
export const Wagon: React.FC<{x: number; y: number; s?: number; frame: number; roll?: number}> = ({x, y, s = 0.55, frame, roll}) => {
  const swing = (k: number) => Math.sin(frame * 0.3 + k) * 22;
  const wheel = (cx: number, rot: number) => (
    <g transform={`translate(${cx} -42) rotate(${rot})`}>
      <circle r={42} fill="#8a5a33" stroke="#3a2412" strokeWidth={6} />
      <circle r={30} fill="none" stroke="#3a2412" strokeWidth={4} />
      {[0, 45, 90, 135].map((a) => (
        <line key={a} x1={-30} y1={0} x2={30} y2={0} stroke="#3a2412" strokeWidth={5} transform={`rotate(${a})`} />
      ))}
      <circle r={7} fill="#3a2412" />
    </g>
  );
  const rot = roll ?? frame * 5;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[[-235, 0], [-205, 3], [-140, 1.5], [-110, 4.5]].map(([lx, k], i) => (
        <polyline key={i} points={`${lx},-100 ${lx + swing(k)},-52 ${lx + swing(k) * 0.6},-6`} fill="none" stroke="#5a3418" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
      ))}
      <ellipse cx={-170} cy={-125} rx={82} ry={42} fill="#7a4b2a" stroke="#3a2412" strokeWidth={4} />
      <polygon points="-110,-150 -76,-215 -44,-205 -80,-125" fill="#7a4b2a" stroke="#3a2412" strokeWidth={4} />
      <ellipse cx={-58} cy={-208} rx={34} ry={20} fill="#7a4b2a" stroke="#3a2412" strokeWidth={4} transform="rotate(25 -58 -208)" />
      <path d="M -250 -130 Q -290 -110 -280 -60" fill="none" stroke="#3a2412" strokeWidth={10} strokeLinecap="round" />
      <line x1={-95} y1={-110} x2={-60} y2={-96} stroke="#3a2412" strokeWidth={6} />
      <rect x={-70} y={-118} width={220} height={26} fill="#7a5a3a" stroke="#3a2412" strokeWidth={4} />
      {wheel(-20, rot)}
      {wheel(110, rot)}
      <g transform="rotate(-14 20 -150)">
        <rect x={-50} y={-168} width={190} height={34} rx={14} fill="#3a3f46" stroke="#1c1f24" strokeWidth={4} />
        <rect x={130} y={-174} width={26} height={46} rx={6} fill="#2b2f35" />
      </g>
    </g>
  );
};

export const Swing: React.FC<{px: number; py: number; L: number; theta: number; A: number; danger: number}> = ({px, py, L, theta, A, danger}) => {
  const sx = px + L * Math.sin(theta);
  const sy = py + L * Math.cos(theta);
  const arc: string[] = [];
  for (let i = 0; i <= 24; i++) {
    const a = -A + (2 * A * i) / 24;
    arc.push(`${px + L * Math.sin(a)},${py + L * Math.cos(a)}`);
  }
  const post = (sgn: number) => (
    <g>
      <line x1={px + sgn * 300} y1={py} x2={px + sgn * 360} y2={1330} stroke="#7a4b2a" strokeWidth={18} strokeLinecap="round" />
      <line x1={px + sgn * 300} y1={py} x2={px + sgn * 240} y2={1330} stroke="#8a5a33" strokeWidth={18} strokeLinecap="round" />
    </g>
  );
  const dl = (sgn: number) => (
    <g>
      <line x1={px} y1={py} x2={px + sgn * L * 1.08 * Math.sin(0.45)} y2={py + L * 1.08 * Math.cos(0.45)} stroke="#ff3b30" strokeWidth={5} strokeDasharray="16 12" opacity={danger} />
      <circle cx={px + sgn * L * 1.08 * Math.sin(0.45)} cy={py + L * 1.08 * Math.cos(0.45)} r={14} fill="#ff3b30" opacity={danger} />
    </g>
  );
  return (
    <g>
      {post(1)}
      {post(-1)}
      <rect x={px - 310} y={py - 14} width={620} height={28} rx={10} fill="#8a5a33" stroke="#5a3418" strokeWidth={4} />
      <polyline points={arc.join(' ')} fill="none" stroke="#5de6ff" strokeWidth={5} strokeDasharray="10 8" opacity={0.7} />
      {dl(1)}
      {dl(-1)}
      <line x1={px - 36} y1={py} x2={sx - 36} y2={sy} stroke="#3a3f46" strokeWidth={6} />
      <line x1={px + 36} y1={py} x2={sx + 36} y2={sy} stroke="#3a3f46" strokeWidth={6} />
      <g transform={`translate(${sx} ${sy}) rotate(${(theta * 180) / Math.PI})`}>
        <rect x={-60} y={-8} width={120} height={20} rx={8} fill="#e0a85a" stroke="#7a4b2a" strokeWidth={4} />
      </g>
    </g>
  );
};

export const Splash: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => {
  if (t < 0 || t > 40) return null;
  return (
    <g opacity={1 - t / 40}>
      {Array.from({length: 12}).map((_, k) => {
        const ang = -Math.PI * (0.1 + 0.8 * (k / 11));
        const v = 7 + (k % 4) * 2;
        return <circle key={k} cx={x + Math.cos(ang) * v * t * 1.2} cy={y + Math.sin(ang) * v * t + 0.55 * t * t} r={9 - (k % 3) * 2} fill="#bfe9ff" stroke="#6dc3e0" strokeWidth={2} />;
      })}
      <ellipse cx={x} cy={y + 8} rx={30 + t * 5} ry={8 + t * 0.8} fill="none" stroke="#e8f6ff" strokeWidth={5} />
    </g>
  );
};

export const Magnifier: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <line x1={20} y1={20} x2={62} y2={62} stroke="#6b4a2a" strokeWidth={12} strokeLinecap="round" />
    <circle r={34} fill="rgba(200,235,255,0.35)" stroke="#d2b04c" strokeWidth={8} />
    <path d="M -18 -8 Q -10 -22 6 -22" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" />
  </g>
);

export const Placard: React.FC<{x: number; y: number; pulse?: number; a?: number}> = ({x, y, pulse = 0, a = 1}) => (
  <g opacity={a} transform={`translate(${x} ${y}) rotate(-3) scale(${1 + 0.04 * pulse})`}>
    <rect x={-215} y={-118} width={430} height={236} rx={14} fill="#f3e6c4" stroke="#6b4a2a" strokeWidth={10} />
    <rect x={-190} y={-94} width={380} height={188} rx={8} fill="none" stroke="#b3262e" strokeWidth={5} />
    <text x={0} y={-12} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={76} fill="#b3262e">
      BREAK STEP
    </text>
    <text x={0} y={58} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={44} fill="#2a2f38">
      ON BRIDGES
    </text>
  </g>
);

/** parameter speed gait agar kecepatan geser v (px/frame) cocok dengan langkah untuk skala s dan amplitudo amp */
export const marchSpeed = (v: number, amp: number, s: number) => (v * 2 * Math.PI) / (540 * s * Math.sin((28 * amp * Math.PI) / 180));
