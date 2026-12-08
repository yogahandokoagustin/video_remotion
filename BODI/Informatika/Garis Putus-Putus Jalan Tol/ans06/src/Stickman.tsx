import React from 'react';

/**
 * Rig stickman BODI (drop-in pengganti Stickman.tsx).
 * Desain: kepala tan bulat, jambul hitam tinggi, kacamata tebal persegi membulat,
 * blazer cokelat karat + kemeja putih + dasi emas + lencana, celana navy, sepatu cokelat tua.
 * Referensi: assets/bodi-reference.jpg dan references/character-bodi.md
 */
export type Eye = 'normal' | 'wide' | 'happy' | 'wink' | 'angry' | 'squint';
export type Pose = {
  armL: number;
  armR: number;
  bendL?: number;
  bendR?: number;
  legL: number;
  legR: number;
  kneeL?: number; // tekukan lutut (negatif = betis menekuk ke belakang)
  kneeR?: number;
  crouch?: number;
  tilt?: number;
  lean?: number;
};

const ARM = 55;
const THIGH = 68;
const SHIN = 67;
const DROP = 67;

// sudut 0 = lurus ke bawah, positif = ayun ke +x (depan)
const seg = (sx: number, sy: number, a: number, b: number, l1: number, l2: number) => {
  const r1 = (a * Math.PI) / 180;
  const ex = sx + Math.sin(r1) * l1;
  const ey = sy + Math.cos(r1) * l1;
  const r2 = ((a + b) * Math.PI) / 180;
  return {ex, ey, hx: ex + Math.sin(r2) * l2, hy: ey + Math.cos(r2) * l2};
};

/** Posisi tangan (koordinat lokal karakter, kaki di titik 0,0) */
export const handOf = (pose: Pose, side: 'L' | 'R') => {
  const d = DROP * (pose.crouch ?? 0);
  const left = side === 'L';
  const r = seg(
    left ? -32 : 32,
    -210 + d,
    left ? pose.armL : pose.armR,
    (left ? pose.bendL : pose.bendR) ?? 0,
    ARM,
    ARM,
  );
  return {x: r.hx, y: r.hy};
};

type Props = {
  variant?: 'bodi' | 'shadow';
  eye?: Eye;
  mouth?: number;
  pose: Pose;
  frame: number;
  anger?: number;
  thumb?: 'L' | 'R' | null;
  point?: number;
  brow?: 'none' | 'focus' | 'raise' | 'sad'; // alis: fokus (menukik pelan) / satu alis terangkat
  blinkNow?: boolean; // kedip datar (deadpan)
  smirk?: boolean; // senyum miring bangga
  roll?: number; // 0..1: mata berputar (eye-roll tenang); -1 = mati
  glint?: number; // 0..1 kilau putih melintas di lensa kacamata
  outfit?: 'none' | 'slicker' | 'hardhat' | 'goggles' | 'conductor' | 'hoodie'; // kostum Bodi per adegan
  role?: 'bodi' | 'engineer' | 'chef' | 'passenger'; // engineer = figuran (teknisi Angkatan Laut); Bodi tetap tokoh utama
};

export const Stickman: React.FC<Props> = ({
  variant = 'bodi',
  eye = 'normal',
  mouth = 0,
  pose,
  frame,
  anger = 0,
  thumb = null,
  point = 0,
  brow = 'none',
  blinkNow = false,
  smirk = false,
  glint = -1,
  roll = -1,
  outfit = 'none',
  role = 'bodi',
}) => {
  const sh = variant === 'shadow';
  const ink = sh ? '#06060c' : '#14141a';
  const eng = role === 'engineer' && !sh;
  const chef = role === 'chef' && !sh;
  const pass = role === 'passenger' && !sh;
  const uni = eng || chef || pass;
  const skin = sh ? '#06060c' : eng ? '#f6f1e7' : chef ? '#e8b88a' : pass ? '#f0c9a0' : '#e0a066';
  const hair = sh ? '#06060c' : eng ? '#1c2a4a' : chef ? '#f7f7f7' : pass ? '#5a3a1f' : '#1d2027';
  const jacket = sh ? ink : eng ? '#e9e2d0' : chef ? '#f7f7f7' : pass ? '#7ab0e0' : outfit === 'slicker' ? '#f2c230' : outfit === 'conductor' ? '#1c2a4a' : outfit === 'hoodie' ? '#7a8494' : '#b5601f';
  const jacketDark = sh ? ink : eng ? '#b9b19a' : chef ? '#cfcfcf' : pass ? '#4a80b0' : outfit === 'slicker' ? '#c99a12' : outfit === 'conductor' ? '#0f1a30' : outfit === 'hoodie' ? '#566070' : '#8a4616';
  const shirt = sh ? ink : '#f4f4f4';
  const tie = sh ? ink : eng ? '#1c2a4a' : chef ? '#f7f7f7' : pass ? '#7ab0e0' : outfit === 'conductor' ? '#d9a62e' : outfit === 'hoodie' ? '#566070' : '#cfa42a';
  const badge = sh ? ink : '#d9c27c';
  const trousers = sh ? ink : eng ? '#6f6a52' : chef ? '#3a3a48' : pass ? '#3a3a48' : outfit === 'slicker' ? '#d9a920' : outfit === 'conductor' ? '#0f1a30' : '#161b24';
  const shoes = sh ? ink : '#3a2418';
  const frame2 = sh ? '#2a2a3c' : '#3a3e47';
  const c = pose.crouch ?? 0;
  const D = DROP * c;

  const legs = (['L', 'R'] as const).map((side) => {
    const left = side === 'L';
    const hx = left ? -16 : 16;
    const a = (left ? pose.legL : pose.legR) + c * 60;
    const b = ((left ? pose.kneeL : pose.kneeR) ?? 0) - c * 120;
    return {hx, r: seg(hx, -135 + D, a, b, THIGH, SHIN)};
  });

  const arms = (['L', 'R'] as const).map((side) => {
    const left = side === 'L';
    const sx = left ? -32 : 32;
    const a = left ? pose.armL : pose.armR;
    const b = (left ? pose.bendL : pose.bendR) ?? 0;
    return {side, sx, r: seg(sx, -210 + D, a, b, ARM, ARM)};
  });

  const eyeEl = (x: number, isRight: boolean) => {
    const y = -294;
    const col = sh ? '#3ff2ff' : '#4a2a1a';
    const filt = sh ? 'url(#cyanGlow)' : undefined;
    if (eye === 'happy' || (eye === 'wink' && isRight)) {
      return (
        <path
          key={x}
          d={`M ${x - 10} ${y + 5} Q ${x} ${y - 10} ${x + 10} ${y + 5}`}
          fill="none"
          stroke={sh ? col : ink}
          strokeWidth={5}
          strokeLinecap="round"
          filter={filt}
        />
      );
    }
    if (eye === 'wide') {
      return (
        <g key={x} filter={filt}>
          <circle cx={x} cy={y} r={12} fill={sh ? col : '#fff'} stroke={sh ? col : ink} strokeWidth={3} />
          {!sh && <circle cx={x} cy={y} r={5.5} fill={col} />}
        </g>
      );
    }
    if (roll >= 0 && roll <= 1 && !sh) {
      const th = -Math.PI / 2 + roll * Math.PI * 2;
      return (
        <g key={x}>
          <circle cx={x} cy={y} r={11} fill="#fff" stroke={ink} strokeWidth={3} />
          <circle cx={x + Math.cos(th) * 6} cy={y + Math.sin(th) * 6} r={4.5} fill={col} />
        </g>
      );
    }
    if (eye === 'squint' && !sh) {
      return (
        <g key={x}>
          <ellipse cx={x} cy={y} rx={11} ry={4} fill="#fff" stroke={ink} strokeWidth={3} />
          <circle cx={x} cy={y} r={3} fill={col} />
        </g>
      );
    }
    const blink = blinkNow || frame % 90 < 4;
    return <ellipse key={x} cx={x} cy={y} rx={sh ? 8 : 5.5} ry={blink ? 1.5 : sh ? 8 : 6.5} fill={col} filter={filt} />;
  };

  const drawArm = (a: (typeof arms)[number]) => (
    <g key={a.side}>
      <polyline
        points={`${a.sx},${-210 + D} ${a.r.ex},${a.r.ey} ${a.r.hx},${a.r.hy}`}
        fill="none"
        stroke={jacket}
        strokeWidth={10}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={a.r.ex} cy={a.r.ey} r={5} fill={jacketDark} />
      {thumb === a.side && (
        <line x1={a.r.hx + 1} y1={a.r.hy - 6} x2={a.r.hx + 1} y2={a.r.hy - 22} stroke={skin} strokeWidth={7} strokeLinecap="round" />
      )}
      <circle cx={a.r.hx} cy={a.r.hy} r={9} fill={skin} stroke={ink} strokeWidth={2.5} />
    </g>
  );

  return (
    <g transform={`rotate(${pose.lean ?? 0} 0 0)`}>
      {sh && (
        <defs>
          <filter id="cyanGlow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="4" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      )}
      {/* celana + kaki */}
      <g transform={`translate(0 ${D})`}>
        <rect x={-28} y={-140} width={56} height={26} rx={6} fill={trousers} />
      </g>
      {legs.map((l, i) => (
        <g key={i}>
          <polyline
            points={`${l.hx},${-135 + D} ${l.r.ex},${l.r.ey} ${l.r.hx},${l.r.hy}`}
            fill="none"
            stroke={trousers}
            strokeWidth={10}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <ellipse cx={l.r.hx + 9} cy={l.r.hy - 4} rx={22} ry={10} fill={shoes} stroke={ink} strokeWidth={3} />
        </g>
      ))}

      {/* blazer, kemeja, dasi, lencana */}
      <g transform={`translate(0 ${D})`}>
        <rect x={-33} y={-225} width={66} height={94} rx={12} fill={jacket} stroke={ink} strokeWidth={4} />
        <polygon points="-13,-225 13,-225 0,-170" fill={shirt} />
        <polygon points="-6,-210 6,-210 9,-166 0,-148 -9,-166" fill={tie} />
        <polygon points="-6,-210 6,-210 3,-200 -3,-200" fill={jacketDark} opacity={sh ? 0 : 0.35} />
        <line x1={-13} y1={-225} x2={-22} y2={-180} stroke={jacketDark} strokeWidth={3} />
        <line x1={13} y1={-225} x2={22} y2={-180} stroke={jacketDark} strokeWidth={3} />
        <line x1={0} y1={-148} x2={0} y2={-132} stroke={jacketDark} strokeWidth={3} />
        <rect x={13} y={-190} width={14} height={8} rx={2} fill={badge} stroke={ink} strokeWidth={1.5} />
      </g>

      {/* lengan */}
      {point > 0 ? (
        <g>
          <polyline
            points={`-32,${-210 + D} -48,${-200 + D} -54,${-196 + D}`}
            fill="none"
            stroke={jacket}
            strokeWidth={10}
            strokeLinecap="round"
          />
          <circle cx={-56} cy={-196 + D} r={10 + 18 * point} fill={skin} stroke={ink} strokeWidth={5} />
          <circle cx={-56} cy={-196 + D} r={5 + 8 * point} fill="none" stroke={ink} strokeWidth={3} />
        </g>
      ) : (
        drawArm(arms[0])
      )}
      {drawArm(arms[1])}

      {/* kepala */}
      <g transform={`translate(0 ${D}) rotate(${pose.tilt ?? 0} 0 -228)`}>
        <circle cx={-72} cy={-296} r={11} fill={skin} stroke={ink} strokeWidth={4} />
        <circle cx={72} cy={-296} r={11} fill={skin} stroke={ink} strokeWidth={4} />
        <circle cx={0} cy={-300} r={72} fill={skin} stroke={ink} strokeWidth={6} />
        {anger > 0 && <circle cx={0} cy={-300} r={70} fill="#ff5a4d" opacity={anger * 0.7} />}
        {chef ? (
          <g>
            <rect x={-60} y={-350} width={120} height={34} rx={8} fill="#f7f7f7" stroke={ink} strokeWidth={4} />
            <path d="M -64 -350 Q -96 -430 -40 -450 Q -10 -480 24 -452 Q 80 -440 64 -350 Z" fill="#f7f7f7" stroke={ink} strokeWidth={4} />
          </g>
        ) : pass ? (
          <g>
            <path d="M -74 -316 Q -70 -392 0 -394 Q 70 -392 74 -316 Q 40 -352 0 -350 Q -40 -352 -74 -316 Z" fill={hair} stroke={ink} strokeWidth={3} />
          </g>
        ) : eng ? (
          <g>
            <path d="M -74 -322 Q -66 -392 0 -394 Q 66 -392 74 -322 Q 0 -346 -74 -322 Z" fill={hair} stroke={ink} strokeWidth={3} />
            <path d="M 10 -330 Q 70 -326 96 -312 Q 60 -304 10 -316 Z" fill={hair} stroke={ink} strokeWidth={3} />
          </g>
        ) : (
          <g>
        <path
          d="M -70 -312 Q -78 -352 -52 -380 Q -20 -408 24 -404 Q 70 -398 74 -356 Q 76 -330 68 -312 Q 40 -334 6 -334 Q -34 -336 -70 -312 Z"
          fill={hair}
          stroke={ink}
          strokeWidth={3}
        />
        <path d="M -4 -400 Q -10 -372 -2 -344" fill="none" stroke={sh ? '#06060c' : '#3a3f4a'} strokeWidth={4} strokeLinecap="round" />
        </g>
        )}
        {!uni && (
          <g>
        <rect x={-46} y={-310} width={40} height={32} rx={9} fill="rgba(255,255,255,0.3)" stroke={frame2} strokeWidth={6} />
        <rect x={6} y={-310} width={40} height={32} rx={9} fill="rgba(255,255,255,0.3)" stroke={frame2} strokeWidth={6} />
        <line x1={-6} y1={-298} x2={6} y2={-298} stroke={frame2} strokeWidth={5} />
        <line x1={-46} y1={-300} x2={-70} y2={-302} stroke={frame2} strokeWidth={5} />
        <line x1={46} y1={-300} x2={70} y2={-302} stroke={frame2} strokeWidth={5} />
        </g>
        )}
        {eyeEl(-26, false)}
        {eyeEl(26, true)}
        {outfit === 'hardhat' && !sh && (
          <g>
            <path d="M -82 -334 Q -78 -440 0 -444 Q 78 -440 82 -334 Z" fill="#fafafa" stroke={ink} strokeWidth={4} />
            <rect x={-96} y={-338} width={192} height={18} rx={8} fill="#e8e8e8" stroke={ink} strokeWidth={4} />
            <rect x={-14} y={-444} width={28} height={110} fill="#e8e8e8" opacity={0.7} />
          </g>
        )}
        {outfit === 'conductor' && !sh && (
          <g>
            <path d="M -76 -334 Q -70 -420 0 -424 Q 70 -420 76 -334 Z" fill="#1c2a4a" stroke={ink} strokeWidth={4} />
            <rect x={-80} y={-340} width={160} height={16} rx={6} fill="#0f1a30" stroke={ink} strokeWidth={4} />
            <circle cx={0} cy={-370} r={13} fill="#d9a62e" stroke={ink} strokeWidth={3} />
          </g>
        )}
        {outfit === 'goggles' && !sh && (
          <g>
            <rect x={-90} y={-318} width={180} height={12} fill="#2a2a30" />
            <ellipse cx={-26} cy={-294} rx={34} ry={26} fill="#9fe7ff" opacity={0.35} stroke="#2a2a30" strokeWidth={6} />
            <ellipse cx={26} cy={-294} rx={34} ry={26} fill="#9fe7ff" opacity={0.35} stroke="#2a2a30" strokeWidth={6} />
          </g>
        )}
        {brow === 'sad' && (
          <g stroke={ink} strokeWidth={7} strokeLinecap="round">
            <line x1={-48} y1={-318} x2={-10} y2={-330} />
            <line x1={48} y1={-318} x2={10} y2={-330} />
          </g>
        )}
        {brow === 'focus' && (
          <g stroke={ink} strokeWidth={7} strokeLinecap="round">
            <line x1={-48} y1={-326} x2={-10} y2={-318} />
            <line x1={48} y1={-326} x2={10} y2={-318} />
          </g>
        )}
        {brow === 'raise' && (
          <g stroke={ink} strokeWidth={7} strokeLinecap="round" fill="none">
            <line x1={-48} y1={-322} x2={-10} y2={-322} />
            <path d="M 10 -332 Q 30 -358 50 -338" />
          </g>
        )}
        {glint >= 0 && glint <= 1 && !uni && (
          <g>
            <clipPath id="lensL"><rect x={-46} y={-310} width={40} height={32} rx={9} /></clipPath>
            <clipPath id="lensR"><rect x={6} y={-310} width={40} height={32} rx={9} /></clipPath>
            {[['lensL', 0], ['lensR', 52]].map(([id, off]) => (
              <g key={id as string} clipPath={`url(#${id})`}>
                <polygon points={`${-70 + (off as number) + glint * 120},-312 ${-56 + (off as number) + glint * 120},-312 ${-76 + (off as number) + glint * 120},-276 ${-90 + (off as number) + glint * 120},-276`} fill="#fff" opacity={0.95} />
              </g>
            ))}
          </g>
        )}
        {eye === 'angry' && (
          <g stroke={ink} strokeWidth={6} strokeLinecap="round">
            <line x1={-46} y1={-320} x2={-10} y2={-308} />
            <line x1={46} y1={-320} x2={10} y2={-308} />
          </g>
        )}
        {!sh && smirk && mouth < 0.1 ? (
          <path d="M -14 -260 Q 6 -254 18 -270" fill="none" stroke="#7a3a22" strokeWidth={5} strokeLinecap="round" />
        ) : null}
        {!sh && !(smirk && mouth < 0.1) &&
          (mouth < 0.1 ? (
            <path d="M -14 -262 Q 0 -250 14 -262" fill="none" stroke="#7a3a22" strokeWidth={5} strokeLinecap="round" />
          ) : (
            <ellipse cx={0} cy={-258} rx={10 + 10 * mouth} ry={4 + 14 * mouth} fill="#5a1f14" />
          ))}
        {anger > 0.3 &&
          [-1, 1].map((k) => {
            const t = ((frame * 2 + (k > 0 ? 14 : 0)) % 44) / 44;
            return (
              <circle
                key={k}
                cx={k * (96 + t * 14)}
                cy={-290 - t * 50}
                r={9 + t * 12}
                fill="#fff"
                stroke="#9a9aa2"
                strokeWidth={3}
                opacity={(1 - t) * anger}
              />
            );
          })}
      </g>
    </g>
  );
};

export const Actor: React.FC<{
  x: number;
  y: number;
  s?: number;
  flip?: number;
  flat?: number;
  thin?: number;
  rot?: number;
  dir?: number;
  contact?: boolean;
  children: React.ReactNode;
}> = ({x, y, s = 1.5, flip = 1, flat = 0, thin = 0, rot = 0, dir = 1, contact = false, children}) => {
  const sy = s * (1 - 0.68 * flat) * (1 - 0.88 * thin);
  const sk = -52 * flat * dir;
  const fl = Math.abs(flip) < 0.03 ? 0.03 : flip;
  return (
    <g transform={`translate(${x} ${y}) skewX(${sk}) rotate(${rot} 0 ${-190 * s}) scale(${fl * s} ${sy})`}>
      {contact && <ellipse cx={0} cy={4} rx={52} ry={10} fill="rgba(0,0,0,0.28)" />}
      {children}
    </g>
  );
};
