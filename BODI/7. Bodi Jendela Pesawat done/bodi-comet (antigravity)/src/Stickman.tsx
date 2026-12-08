import React from 'react';

export type Eye = 'normal' | 'wide' | 'happy' | 'wink' | 'angry' | 'smug';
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
  variant?: 'bodi' | 'designer';
  eye?: Eye;
  mouth?: number;
  pose: Pose;
  frame: number;
  anger?: number;
  thumb?: 'L' | 'R' | null;
  point?: number;
  noGlasses?: boolean;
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
  noGlasses = false,
}) => {
  const isDesigner = variant === 'designer';
  const ink = '#14141a';
  const skin = isDesigner ? '#f2ca9f' : '#e0a066';
  const hair = '#1d2027';
  const jacket = isDesigner ? '#2c323d' : '#b5601f';
  const jacketDark = isDesigner ? '#1e232b' : '#8a4616';
  const shirt = '#f4f4f4';
  const tie = isDesigner ? '#8a1f2d' : '#cfa42a';
  const badge = '#d9c27c';
  const trousers = isDesigner ? '#1c2027' : '#161b24';
  const shoes = isDesigner ? '#111216' : '#3a2418';
  const frame2 = '#3a3e47';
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
    const col = '#4a2a1a';
    if (eye === 'happy' || (eye === 'wink' && isRight)) {
      return (
        <path
          key={x}
          d={`M ${x - 10} ${y + 5} Q ${x} ${y - 10} ${x + 10} ${y + 5}`}
          fill="none"
          stroke={ink}
          strokeWidth={5}
          strokeLinecap="round"
        />
      );
    }
    if (eye === 'smug') {
      return (
        <path
          key={x}
          d={`M ${x - 9} ${y} Q ${x} ${y - 6} ${x + 9} ${y}`}
          fill="none"
          stroke={ink}
          strokeWidth={5}
          strokeLinecap="round"
        />
      );
    }
    if (eye === 'wide') {
      return (
        <g key={x}>
          <circle cx={x} cy={y} r={12} fill="#fff" stroke={ink} strokeWidth={3} />
          <circle cx={x} cy={y} r={5.5} fill={col} />
        </g>
      );
    }
    const blink = frame % 90 < 4;
    return <ellipse key={x} cx={x} cy={y} rx={5.5} ry={blink ? 1.5 : 6.5} fill={col} />;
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

      {/* blazer / jas, kemeja, dasi */}
      <g transform={`translate(0 ${D})`}>
        <rect x={-33} y={-225} width={66} height={94} rx={12} fill={jacket} stroke={ink} strokeWidth={4} />
        <polygon points="-13,-225 13,-225 0,-170" fill={shirt} />
        <polygon points="-6,-210 6,-210 9,-166 0,-148 -9,-166" fill={tie} />
        <polygon points="-6,-210 6,-210 3,-200 -3,-200" fill={jacketDark} opacity={0.35} />
        <line x1={-13} y1={-225} x2={-22} y2={-180} stroke={jacketDark} strokeWidth={3} />
        <line x1={13} y1={-225} x2={22} y2={-180} stroke={jacketDark} strokeWidth={3} />
        <line x1={0} y1={-148} x2={0} y2={-132} stroke={jacketDark} strokeWidth={3} />
        {!isDesigner && (
          <rect x={13} y={-190} width={14} height={8} rx={2} fill={badge} stroke={ink} strokeWidth={1.5} />
        )}
        {isDesigner && (
          <path d="M 12 -186 Q 16 -175 22 -178" fill="none" stroke="#d4af37" strokeWidth={2} />
        )}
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

        {/* Rambut */}
        {isDesigner ? (
          // Rambut belah samping rapi klimis desainer 1950-an
          <g>
            <path
              d="M -70 -318 Q -76 -360 -40 -382 Q 10 -395 56 -375 Q 74 -350 72 -320 Q 30 -335 -20 -335 Z"
              fill={hair}
              stroke={ink}
              strokeWidth={3}
            />
            {/* Kumis tipis desainer */}
            <path d="M -16 -272 Q -8 -278 0 -273 Q 8 -278 16 -272" fill="none" stroke="#111" strokeWidth={4} strokeLinecap="round" />
          </g>
        ) : (
          // Jambul hitam khas Bodi
          <g>
            <path
              d="M -70 -312 Q -78 -352 -52 -380 Q -20 -408 24 -404 Q 70 -398 74 -356 Q 76 -330 68 -312 Q 40 -334 6 -334 Q -34 -336 -70 -312 Z"
              fill={hair}
              stroke={ink}
              strokeWidth={3}
            />
            <path d="M -4 -400 Q -10 -372 -2 -344" fill="none" stroke="#3a3f4a" strokeWidth={4} strokeLinecap="round" />
          </g>
        )}

        {/* Kacamata Bodi */}
        {!noGlasses && !isDesigner && (
          <g>
            <rect x={-46} y={-310} width={40} height={32} rx={9} fill="rgba(255,255,255,0.3)" stroke={frame2} strokeWidth={6} />
            <rect x={6} y={-310} width={40} height={32} rx={9} fill="rgba(255,255,255,0.3)" stroke={frame2} strokeWidth={6} />
            <line x1={-6} y1={-298} x2={6} y2={-298} stroke={frame2} strokeWidth={5} />
            <line x1={-46} y1={-300} x2={-70} y2={-302} stroke={frame2} strokeWidth={5} />
            <line x1={46} y1={-300} x2={70} y2={-302} stroke={frame2} strokeWidth={5} />
          </g>
        )}

        {/* Kacamata monokel/bulat desainer */}
        {isDesigner && (
          <g>
            <circle cx={26} cy={-294} r={16} fill="rgba(255,255,255,0.25)" stroke="#d4af37" strokeWidth={3} />
            <line x1={42} y1={-294} x2={52} y2={-260} stroke="#d4af37" strokeWidth={2} />
          </g>
        )}

        {eyeEl(-26, false)}
        {eyeEl(26, true)}

        {eye === 'angry' && (
          <g stroke={ink} strokeWidth={6} strokeLinecap="round">
            <line x1={-46} y1={-320} x2={-10} y2={-308} />
            <line x1={46} y1={-320} x2={10} y2={-308} />
          </g>
        )}

        {mouth < 0.1 ? (
          <path d="M -14 -262 Q 0 -250 14 -262" fill="none" stroke="#7a3a22" strokeWidth={5} strokeLinecap="round" />
        ) : (
          <ellipse cx={0} cy={-258} rx={10 + 10 * mouth} ry={4 + 14 * mouth} fill="#5a1f14" />
        )}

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
