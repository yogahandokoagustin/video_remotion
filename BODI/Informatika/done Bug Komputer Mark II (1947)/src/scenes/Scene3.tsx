import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Defs, Moth, Tag, Vignette, hash, W, H} from '../common';
import {track, prog} from '../utils';

const FX = 70, FY = 260, FW = 940, FH = 1280; // bingkai kabinet
const COLS = 5, ROWS = 8;
const cw = (FW - 120) / COLS, ch = (FH - 140) / ROWS;
const MX = FX + 60 + cw * 3.5; // relay tempat ngengat terjepit
const MY = FY + 70 + ch * 4.5;

/** INFO01-C3 — Penemuan di Panel F: Over-the-Shoulder, sorotan senter */
export const Scene3: React.FC = () => {
  const f = useCurrentFrame();
  // sudut pintu kabinet: menutup -> terbuka (f 6..30)
  const door = 110 * prog(f, 6, 30);
  const doorX = FX + FW * Math.cos((door * Math.PI) / 180);
  const dk = Math.sin((door * Math.PI) / 180);

  // lintasan sorot senter: menyapu kabel lalu mengunci pada ngengat
  const keys = (v: number[]) => v.map((val, i) => [[30, 70, 100, 130, 160, 188][i], val] as [number, number]);
  const lock = f >= 188;
  const jit = lock ? 6 * Math.exp(-(f - 188) / 14) * Math.sin(f * 1.7) : 0;
  const bx = track(f, keys([300, 760, 820, 240, 300, MX])) + jit;
  const by = track(f, keys([1250, 1280, 640, 520, 880, MY])) + jit * 0.6;
  const beamOn = f >= 30 ? (f < 36 ? (hash(f) > 0.4 ? 1 : 0.3) : 1) : 0;
  const R = lock ? 200 : 250;

  // zoom kamera setelah mengunci
  const z = 1 + 0.95 * prog(f, 192, 300);
  const zt = `translate(${MX} ${MY}) scale(${z}) translate(${-MX} ${-MY})`;

  // titik sorot dalam koordinat layar (setelah zoom kamera)
  const hx = MX + (bx - MX) * z;
  const hy = MY + (by - MY) * z;
  const HR = R * z;

  // senter di tangan (OTS)
  const hand = {x: 560, y: 1330};
  const ang = (Math.atan2(hy - hand.y, hx - hand.x) * 180) / Math.PI + 90;
  const rad = ((ang - 90) * Math.PI) / 180;
  const O = {x: hand.x + Math.cos(rad) * 150, y: hand.y + Math.sin(rad) * 150};
  const perp = {x: -Math.sin(rad), y: Math.cos(rad)};

  const relays: React.ReactNode[] = [];
  for (let r = 0; r < ROWS; r++)
    for (let c = 0; c < COLS; c++) {
      const cx = FX + 60 + cw * (c + 0.5);
      const cy = FY + 70 + ch * (r + 0.5);
      const stuck = Math.abs(cx - MX) < 1 && Math.abs(cy - MY) < 1;
      relays.push(
        <g key={`${r}${c}`}>
          <rect x={cx - 52} y={cy - 50} width={104} height={74} rx={14} fill="#a97b35" stroke="#4d3512" strokeWidth={4} />
          <rect x={cx - 38} y={cy - 38} width={76} height={34} rx={8} fill="#7a3f12" />
          {[-30, -18, -6, 6, 18, 30].map((dx) => <line key={dx} x1={cx + dx} y1={cy - 38} x2={cx + dx} y2={cy - 6} stroke="#d68a3c" strokeWidth={3} />)}
          {/* dua lempeng kontak tembaga */}
          <rect x={cx - 40} y={cy + 24} width={22} height={34} fill="#d17a3a" stroke="#6a3510" strokeWidth={3} />
          <rect x={cx + 18} y={cy + 24} width={22} height={34} fill="#d17a3a" stroke="#6a3510" strokeWidth={3} />
          {!stuck && <rect x={cx - 18} y={cy + 28} width={36} height={4} fill="#caa56a" opacity={0.0} />}
        </g>,
      );
    }
  const wires: React.ReactNode[] = [];
  for (let i = 0; i < 14; i++) {
    const y = FY + 70 + ch * (i % ROWS) + 64 + (i % 3) * 8;
    const col = ['#1c1c1c', '#a8231a', '#d3a521', '#2d5fa3', '#2e7d32'][i % 5];
    wires.push(<path key={i} d={`M ${FX + 20} ${y} C ${FX + 300} ${y + 40 * (i % 2 ? 1 : -1)}, ${FX + 640} ${y - 36}, ${FX + FW - 20} ${y + 6}`} fill="none" stroke={col} strokeWidth={7} strokeLinecap="round" />);
  }
  const flap = lock ? (f % 40 < 4 ? 1 : 0) : 0;

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <defs>
        <radialGradient id="beamHole">
          <stop offset="0%" stopColor="#000" stopOpacity={1} />
          <stop offset="68%" stopColor="#000" stopOpacity={0.92} />
          <stop offset="100%" stopColor="#000" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="beamCone" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fff7d1" stopOpacity={0.5} />
          <stop offset="100%" stopColor="#fff7d1" stopOpacity={0.08} />
        </linearGradient>
        <mask id="darkMask">
          <rect width={W} height={H} fill="#fff" />
          <circle cx={hx} cy={hy} r={HR * beamOn} fill="url(#beamHole)" />
        </mask>
      </defs>
      <rect width={W} height={H} fill="#0a0806" />
      <g transform={zt}>
        {/* kabinet */}
        <rect x={FX - 24} y={FY - 24} width={FW + 48} height={FH + 48} rx={20} fill="#3b4148" stroke="#14171a" strokeWidth={8} />
        <rect x={FX} y={FY} width={FW} height={FH} fill="#1b1510" />
        {wires}
        {relays}
        {/* ngengat terjepit di antara dua lempeng tembaga relay */}
        <Moth x={MX} y={MY + 36} s={0.5} rot={0} flap={flap} />
        <rect x={MX - 40} y={MY + 24} width={22} height={34} fill="#d17a3a" stroke="#6a3510" strokeWidth={3} />
        <rect x={MX + 18} y={MY + 24} width={22} height={34} fill="#d17a3a" stroke="#6a3510" strokeWidth={3} />
        {/* pintu kabinet (berengsel kiri) */}
        {door < 105 && (
          <g>
            <polygon points={`${FX},${FY} ${doorX},${FY - 70 * dk} ${doorX},${FY + FH + 70 * dk} ${FX},${FY + FH}`} fill="#4a525b" stroke="#14171a" strokeWidth={8} />
            <text x={(FX + doorX) / 2} y={FY + FH / 2 + 60} textAnchor="middle" fontSize={300 * Math.abs(Math.cos((door * Math.PI) / 180)) + 20} fontFamily="Impact, 'Arial Black', sans-serif" fill="#d9cfa6" opacity={0.9}>F</text>
          </g>
        )}
      </g>
      {/* gelap + sorot senter (koordinat layar) */}
        <rect width={W} height={H} fill="#05040a" opacity={0.95} mask="url(#darkMask)" />
        {beamOn > 0 && (
          <polygon points={`${O.x + perp.x * 26},${O.y + perp.y * 26} ${hx + perp.x * HR * 0.7},${hy + perp.y * HR * 0.7} ${hx - perp.x * HR * 0.7},${hy - perp.y * HR * 0.7} ${O.x - perp.x * 26},${O.y - perp.y * 26}`} fill="url(#beamCone)" style={{mixBlendMode: 'screen'}} opacity={0.65 * beamOn} />
        )}
      {/* tanda seru saat terkunci (di atas lapisan gelap) */}
      {f >= 190 && <Tag x={hx} y={hy - 250 * z} text="!" size={220 * Math.min(1, (f - 190) / 8)} fill="#ff3b2f" op={Math.min(1, (f - 190) / 6)} />}
      {/* ---- Bodi dari belakang bahu (over-the-shoulder), terang redup ---- */}
      <g>
        <path d="M -80 1930 L -80 1590 Q 130 1500 360 1580 Q 470 1640 500 1930 Z" fill="#4a2a10" stroke="#120a05" strokeWidth={6} />
        <polyline points="360,1620 470,1500 560,1330" fill="none" stroke="#5c3412" strokeWidth={74} strokeLinecap="round" strokeLinejoin="round" />
        <rect x={150} y={1470} width={120} height={140} fill="#7a4d27" />
        <circle cx={205} cy={1400} r={215} fill="#8a5a30" stroke="#120a05" strokeWidth={7} />
        <circle cx={402} cy={1420} r={34} fill="#935f33" stroke="#120a05" strokeWidth={6} />
        <path d="M -12 1380 Q -30 1180 150 1150 Q 330 1130 410 1290 Q 420 1370 400 1400 Q 300 1300 205 1310 Q 80 1320 -12 1380 Z" fill="#0c0d11" stroke="#000" strokeWidth={5} />
        <path d="M 100 1180 Q 230 1140 330 1210" fill="none" stroke="#3a3f4a" strokeWidth={8} strokeLinecap="round" />
        <circle cx={hand.x} cy={hand.y} r={46} fill="#9b6a3a" stroke="#120a05" strokeWidth={6} />
        <g transform={`translate(${hand.x} ${hand.y}) rotate(${ang})`}>
          <rect x={-24} y={-150} width={48} height={170} rx={10} fill="#2b2f36" stroke="#000" strokeWidth={5} />
          <rect x={-30} y={-176} width={60} height={34} rx={8} fill="#c9ccd2" stroke="#000" strokeWidth={5} />
          {beamOn > 0 && <ellipse cx={0} cy={-180} rx={26} ry={9} fill="#fff7d1" />}
        </g>
      </g>
      <rect width={W} height={H} fill="url(#vig)" />
      <Tag x={W / 2} y={190} text="PANEL F" size={72} op={Math.min(1, f / 10) * (1 - Math.min(1, Math.max(0, (f - 120) / 12)))} />
    </svg>
  );
};
