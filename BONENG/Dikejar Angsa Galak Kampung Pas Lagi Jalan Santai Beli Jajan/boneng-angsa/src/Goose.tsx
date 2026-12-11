import React from 'react';

/**
 * Angsa galak kampung — Chibi 2D Vector, garis tepi cokelat tua yang sama dengan Boneng (#4A2C18).
 * Koordinat lokal: kaki di (0,0), menghadap +x. `flip = -1` menghadap kiri.
 */
export const OL = '#4A2C18';
const WHITE = '#FFFDF6';
const SHADE = '#E9E1CE';
const ORANGE = '#F5A031';
const ORANGE_D = '#D9801C';

export type GooseProps = {
  x: number; // posisi kaki (layar)
  y: number;
  s?: number;
  flip?: number; // 1 = menghadap kanan, -1 = kiri
  neck?: number; // 0 = leher tegak biasa, 1 = leher memanjang lurus (mode rudal)
  neckAngle?: number; // derajat ke atas dari horizontal saat memanjang
  spread?: number; // 0 = sayap menutup, 1 = sayap terentang lebar
  frame: number;
  walk?: number; // kecepatan langkah (0 = diam)
  anger?: number; // 0 = tenang, 1 = murka (mata merah, urat marah)
  honk?: number; // 0..1 paruh terbuka
  headWobble?: number; // px getar vertikal kepala
};

type Pt = {x: number; y: number};
const B: Pt = {x: 100, y: -205}; // pangkal leher di badan
const REST_H: Pt = {x: 150, y: -330};
const REST_C: Pt = {x: 70, y: -270};
const NECK_LEN = 540;

const mix = (a: Pt, b: Pt, t: number): Pt => ({x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t});

/** Posisi kepala & arah paruh (lokal) — dipakai kamera untuk zoom ke mata angsa. */
export const gooseNeck = (neck: number, neckAngle: number, wobble = 0) => {
  const th = (neckAngle * Math.PI) / 180;
  const extH: Pt = {x: B.x + NECK_LEN * Math.cos(th), y: B.y - NECK_LEN * Math.sin(th)};
  const extC: Pt = {x: B.x + NECK_LEN * 0.5 * Math.cos(th), y: B.y - NECK_LEN * 0.5 * Math.sin(th)};
  const H = mix(REST_H, extH, neck);
  const C = mix(REST_C, extC, neck);
  H.y += wobble;
  return {H, C};
};

export const gooseHeadWorld = (p: Pick<GooseProps, 'x' | 'y' | 's' | 'flip' | 'neck' | 'neckAngle' | 'headWobble'>): Pt => {
  const s = p.s ?? 1;
  const f = p.flip ?? 1;
  const {H} = gooseNeck(p.neck ?? 0, p.neckAngle ?? 0, p.headWobble ?? 0);
  return {x: p.x + H.x * s * f, y: p.y + H.y * s};
};

const WingPath = 'M0,0 C-40,-48 -140,-36 -190,26 C-140,56 -56,50 0,26 Z';

export const Goose: React.FC<GooseProps> = ({
  x, y, s = 1, flip = 1, neck = 0, neckAngle = 0, spread = 0, frame, walk = 0, anger = 0, honk = 0, headWobble = 0,
}) => {
  const ph = frame * 0.42 * walk;
  const bob = walk ? -Math.abs(Math.sin(ph)) * 9 : Math.sin(frame * 0.09) * 1.5;
  const flap = spread > 0.05 ? Math.sin(frame * 0.5) * 9 * spread : 0;
  const {H, C} = gooseNeck(neck, neckAngle, headWobble);
  const ang = (Math.atan2(H.y - C.y, H.x - C.x) * 180) / Math.PI;
  const legSwing = (k: number) => Math.sin(ph + k * Math.PI) * 30 * (walk ? 1 : 0);
  const legLift = (k: number) => Math.max(0, Math.sin(ph + k * Math.PI + Math.PI / 2)) * 16 * (walk ? 1 : 0);
  const eyeCol = anger > 0.5 ? '#D61F1F' : '#2D1A10';
  const wingRot = spread * 105 + flap;
  const wingSc = 1 + 0.85 * spread;

  const Leg: React.FC<{hx: number; k: number}> = ({hx, k}) => {
    const fx = hx + legSwing(k);
    const fy = -legLift(k);
    return (
      <g>
        <path d={`M${hx},-70 L${fx},${fy - 6}`} stroke={OL} strokeWidth={24} strokeLinecap="round" />
        <path d={`M${hx},-70 L${fx},${fy - 6}`} stroke={ORANGE} strokeWidth={14} strokeLinecap="round" />
        <path
          d={`M${fx - 6},${fy - 4} L${fx + 52},${fy} L${fx + 34},${fy - 14} L${fx + 12},${fy - 20} Z`}
          fill={ORANGE}
          stroke={OL}
          strokeWidth={7}
          strokeLinejoin="round"
        />
      </g>
    );
  };

  return (
    <g transform={`translate(${x},${y}) scale(${s * flip},${s})`}>
      {/* bayangan kontak */}
      <ellipse cx={20} cy={4} rx={150} ry={16} fill="#000" opacity={0.18} />
      <g transform={`translate(0,${bob})`}>
        {/* sayap jauh */}
        <g transform={`translate(-6,-196) rotate(${wingRot * 0.85 + 6}) scale(${wingSc})`}>
          <path d={WingPath} fill={SHADE} stroke={OL} strokeWidth={7} strokeLinejoin="round" />
        </g>
        {/* ekor */}
        <path d="M-120,-170 C-190,-200 -240,-230 -250,-250 C-215,-175 -200,-140 -125,-118 Z" fill={WHITE} stroke={OL} strokeWidth={8} strokeLinejoin="round" />
        <Leg hx={-22} k={0} />
        <Leg hx={36} k={1} />
        {/* badan */}
        <ellipse cx={0} cy={-150} rx={138} ry={94} fill={WHITE} stroke={OL} strokeWidth={9} />
        <path d="M-110,-118 C-60,-76 70,-76 120,-120 C80,-84 -70,-84 -110,-118 Z" fill={SHADE} opacity={0.9} />
        {/* sayap dekat */}
        <g transform={`translate(8,-196) rotate(${wingRot}) scale(${wingSc})`}>
          <path d={WingPath} fill={WHITE} stroke={OL} strokeWidth={8} strokeLinejoin="round" />
          <path d="M-60,6 C-90,4 -120,10 -150,24 M-52,20 C-84,22 -110,28 -136,38" stroke={OL} strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.55} />
        </g>
        {/* leher */}
        <path d={`M${B.x},${B.y + 20} Q${C.x},${C.y} ${H.x},${H.y}`} stroke={OL} strokeWidth={56} strokeLinecap="round" fill="none" />
        <path d={`M${B.x},${B.y + 20} Q${C.x},${C.y} ${H.x},${H.y}`} stroke={WHITE} strokeWidth={40} strokeLinecap="round" fill="none" />
        {/* kepala */}
        <g transform={`translate(${H.x},${H.y}) rotate(${ang})`}>
          {/* paruh bawah */}
          <path
            d={`M26,6 Q62,10 92,${14 + honk * 6} Q60,${24 + honk * 26} 26,18 Z`}
            transform={`rotate(${honk * 16} 26 8)`}
            fill={ORANGE_D}
            stroke={OL}
            strokeWidth={6}
            strokeLinejoin="round"
          />
          {honk > 0.15 && <ellipse cx={58} cy={16 + honk * 8} rx={24} ry={8 * honk + 2} fill="#8A2E2E" opacity={0.85} />}
          <ellipse cx={0} cy={0} rx={50} ry={39} fill={WHITE} stroke={OL} strokeWidth={8} />
          {/* paruh atas + benjolan */}
          <path d="M26,-16 Q66,-22 100,4 Q64,10 26,2 Z" fill={ORANGE} stroke={OL} strokeWidth={6} strokeLinejoin="round" />
          <ellipse cx={34} cy={-20} rx={13} ry={9} fill={ORANGE} stroke={OL} strokeWidth={5} />
          <circle cx={62} cy={-6} r={3} fill={OL} />
          {/* mata */}
          <circle cx={8} cy={-10} r={13} fill="#fff" stroke={OL} strokeWidth={4} />
          <circle cx={11} cy={-9} r={8} fill={eyeCol} />
          <circle cx={13} cy={-12} r={2.6} fill="#fff" />
          {/* alis marah */}
          <path
            d={`M-12,${-30 + anger * 2} L${28},${-14 + anger * 7}`}
            stroke={OL}
            strokeWidth={8}
            strokeLinecap="round"
          />
          {anger > 0.5 && (
            <g transform="translate(-18,-30)" stroke="#E23B2E" strokeWidth={5} strokeLinecap="round" fill="none">
              <path d="M-9,-3 Q-3,-3 -3,-9 M9,-3 Q3,-3 3,-9 M-9,3 Q-3,3 -3,9 M9,3 Q3,3 3,9" />
            </g>
          )}
        </g>
      </g>
    </g>
  );
};
