import React from 'react';

/**
 * Rig stickman. Bodi (tokoh utama, lihat references/character-bodi.md di skill) + tokoh pendukung:
 * 'general' (jenderal), 'rival' (komandan skuadron lawan), 'tech' (teknisi).
 */
export type Eye = 'normal' | 'wide' | 'happy' | 'wink' | 'angry';
export type Variant = 'bodi' | 'shadow' | 'general' | 'rival' | 'tech' | 'redcoat' | 'labcoat' | 'suit' | 'suit2';
export type Pose = {
  armL: number;
  armR: number;
  bendL?: number;
  bendR?: number;
  legL: number;
  legR: number;
  kneeL?: number;
  kneeR?: number;
  crouch?: number;
  tilt?: number;
  lean?: number;
};

const ARM = 55;
const THIGH = 68;
const SHIN = 67;
const DROP = 67;

const seg = (sx: number, sy: number, a: number, b: number, l1: number, l2: number) => {
  const r1 = (a * Math.PI) / 180;
  const ex = sx + Math.sin(r1) * l1;
  const ey = sy + Math.cos(r1) * l1;
  const r2 = ((a + b) * Math.PI) / 180;
  return {ex, ey, hx: ex + Math.sin(r2) * l2, hy: ey + Math.cos(r2) * l2};
};

export const handOf = (pose: Pose, side: 'L' | 'R') => {
  const d = DROP * (pose.crouch ?? 0);
  const left = side === 'L';
  const r = seg(left ? -32 : 32, -210 + d, left ? pose.armL : pose.armR, (left ? pose.bendL : pose.bendR) ?? 0, ARM, ARM);
  return {x: r.hx, y: r.hy};
};

const COSTUME = {
  general: {skin: '#f1cfa6', jacket: '#5b6b3a', jacketDark: '#434f2a', trousers: '#3b4527', shoes: '#1b1b1b', cap: '#5b6b3a', capDark: '#3f4b27', band: '#d2b04c', hat: 'peak'},
  rival: {skin: '#e8bc90', jacket: '#2f4f7f', jacketDark: '#223a5e', trousers: '#1f2f4a', shoes: '#1b1b1b', cap: '#2f4f7f', capDark: '#1d3556', band: '#d2b04c', hat: 'peak'},
  redcoat: {skin: '#e8bc90', jacket: '#b3262e', jacketDark: '#8a1c22', trousers: '#e8e8e8', shoes: '#1b1b1b', cap: '#1b1b1b', capDark: '#0f0f0f', band: '#d2b04c', hat: 'shako'},
  labcoat: {skin: '#ecc79f', jacket: '#f4f6f8', jacketDark: '#c3c8ce', trousers: '#44546a', shoes: '#222222', cap: '#9aa0a8', capDark: '#7d838b', band: '#9aa0a8', hat: 'hair'},
  suit: {skin: '#e8bc90', jacket: '#4b4f58', jacketDark: '#2f3238', trousers: '#363a42', shoes: '#1b1b1b', cap: '#9aa0a8', capDark: '#7d838b', band: '#9aa0a8', hat: 'hair'},
  suit2: {skin: '#d9a97c', jacket: '#2f4a6e', jacketDark: '#1f334d', trousers: '#2b3646', shoes: '#1b1b1b', cap: '#4a3626', capDark: '#3a2a1c', band: '#4a3626', hat: 'hair'},
  tech: {skin: '#e0b48a', jacket: '#e07a1f', jacketDark: '#b85c10', trousers: '#a85410', shoes: '#3a2418', cap: '#ffd23f', capDark: '#d9a800', band: '#ffd23f', hat: 'hard'},
};

type Props = {
  variant?: Variant;
  eye?: Eye;
  mouth?: number;
  pose: Pose;
  frame: number;
  anger?: number;
  angerColor?: string;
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
  angerColor = '#ff5a4d',
  thumb = null,
  point = 0,
  noGlasses = false,
}) => {
  const sh = variant === 'shadow';
  const isBodi = variant === 'bodi' || sh;
  const cs = !isBodi ? COSTUME[variant as 'general' | 'rival' | 'tech' | 'redcoat' | 'labcoat' | 'suit' | 'suit2'] : null;
  const ink = sh ? '#06060c' : '#14141a';
  const skin = sh ? '#06060c' : cs ? cs.skin : '#e0a066';
  const hair = sh ? '#06060c' : '#1d2027';
  const jacket = sh ? ink : cs ? cs.jacket : '#b5601f';
  const jacketDark = sh ? ink : cs ? cs.jacketDark : '#8a4616';
  const shirt = sh ? ink : '#f4f4f4';
  const tie = sh ? ink : '#cfa42a';
  const badge = sh ? ink : '#d9c27c';
  const trousers = sh ? ink : cs ? cs.trousers : '#161b24';
  const shoes = sh ? ink : cs ? cs.shoes : '#3a2418';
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
    return {side, sx, r: seg(sx, -210 + D, left ? pose.armL : pose.armR, (left ? pose.bendL : pose.bendR) ?? 0, ARM, ARM)};
  });

  const eyeEl = (x: number, isRight: boolean) => {
    const y = -294;
    const col = sh ? '#3ff2ff' : isBodi ? '#4a2a1a' : '#222222';
    const filt = sh ? 'url(#cyanGlow)' : undefined;
    if (eye === 'happy' || (eye === 'wink' && isRight)) {
      return <path key={x} d={`M ${x - 10} ${y + 5} Q ${x} ${y - 10} ${x + 10} ${y + 5}`} fill="none" stroke={sh ? col : ink} strokeWidth={5} strokeLinecap="round" filter={filt} />;
    }
    if (eye === 'wide') {
      return (
        <g key={x} filter={filt}>
          <circle cx={x} cy={y} r={12} fill={sh ? col : '#fff'} stroke={sh ? col : ink} strokeWidth={3} />
          {!sh && <circle cx={x} cy={y} r={5.5} fill={col} />}
        </g>
      );
    }
    const blink = frame % 90 < 4;
    return <ellipse key={x} cx={x} cy={y} rx={sh ? 8 : 5.5} ry={blink ? 1.5 : sh ? 8 : 6.5} fill={col} filter={filt} />;
  };

  const drawArm = (a: (typeof arms)[number]) => (
    <g key={a.side}>
      <polyline points={`${a.sx},${-210 + D} ${a.r.ex},${a.r.ey} ${a.r.hx},${a.r.hy}`} fill="none" stroke={jacket} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={a.r.ex} cy={a.r.ey} r={5} fill={jacketDark} />
      {thumb === a.side && <line x1={a.r.hx + 1} y1={a.r.hy - 6} x2={a.r.hx + 1} y2={a.r.hy - 22} stroke={skin} strokeWidth={7} strokeLinecap="round" />}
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
      <g transform={`translate(0 ${D})`}>
        <rect x={-28} y={-140} width={56} height={26} rx={6} fill={trousers} />
      </g>
      {legs.map((l, i) => (
        <g key={i}>
          <polyline points={`${l.hx},${-135 + D} ${l.r.ex},${l.r.ey} ${l.r.hx},${l.r.hy}`} fill="none" stroke={trousers} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx={l.r.hx + 9} cy={l.r.hy - 4} rx={22} ry={10} fill={shoes} stroke={ink} strokeWidth={3} />
        </g>
      ))}

      <g transform={`translate(0 ${D})`}>
        <rect x={-33} y={-225} width={66} height={94} rx={12} fill={jacket} stroke={ink} strokeWidth={4} />
        <polygon points="-13,-225 13,-225 0,-170" fill={shirt} />
        {isBodi ? (
          <g>
            <polygon points="-6,-210 6,-210 9,-166 0,-148 -9,-166" fill={tie} />
            <line x1={-13} y1={-225} x2={-22} y2={-180} stroke={jacketDark} strokeWidth={3} />
            <line x1={13} y1={-225} x2={22} y2={-180} stroke={jacketDark} strokeWidth={3} />
            <rect x={13} y={-190} width={14} height={8} rx={2} fill={badge} stroke={ink} strokeWidth={1.5} />
          </g>
        ) : (
          <g>
            <line x1={0} y1={-170} x2={0} y2={-132} stroke={jacketDark} strokeWidth={3} />
            {variant !== 'tech' ? (
              <g>
                {[-160, -146, -132].map((y) => (
                  <circle key={y} cx={0} cy={y} r={3.5} fill="#d2b04c" />
                ))}
                <rect x={-26} y={-200} width={9} height={7} fill="#d94a3d" />
                <rect x={-16} y={-200} width={9} height={7} fill="#e6c13a" />
                <rect x={-26} y={-191} width={9} height={7} fill="#3d7fd9" />
              </g>
            ) : (
              <g>
                <rect x={12} y={-195} width={16} height={18} rx={3} fill={jacketDark} />
                <rect x={-33} y={-150} width={66} height={7} fill={jacketDark} />
              </g>
            )}
          </g>
        )}
      </g>

      {point > 0 ? (
        <g>
          <polyline points={`-32,${-210 + D} -48,${-200 + D} -54,${-196 + D}`} fill="none" stroke={jacket} strokeWidth={10} strokeLinecap="round" />
          <circle cx={-56} cy={-196 + D} r={10 + 18 * point} fill={skin} stroke={ink} strokeWidth={5} />
          <circle cx={-56} cy={-196 + D} r={5 + 8 * point} fill="none" stroke={ink} strokeWidth={3} />
        </g>
      ) : (
        drawArm(arms[0])
      )}
      {drawArm(arms[1])}

      <g transform={`translate(0 ${D}) rotate(${pose.tilt ?? 0} 0 -228)`}>
        <circle cx={-72} cy={-296} r={11} fill={skin} stroke={ink} strokeWidth={4} />
        <circle cx={72} cy={-296} r={11} fill={skin} stroke={ink} strokeWidth={4} />
        <circle cx={0} cy={-300} r={72} fill={skin} stroke={ink} strokeWidth={6} />
        {anger > 0 && <circle cx={0} cy={-300} r={70} fill={angerColor} opacity={anger * 0.85} />}
        {isBodi && (
          <g>
            <path d="M -70 -312 Q -78 -352 -52 -380 Q -20 -408 24 -404 Q 70 -398 74 -356 Q 76 -330 68 -312 Q 40 -334 6 -334 Q -34 -336 -70 -312 Z" fill={hair} stroke={ink} strokeWidth={3} />
            <path d="M -4 -400 Q -10 -372 -2 -344" fill="none" stroke={sh ? '#06060c' : '#3a3f4a'} strokeWidth={4} strokeLinecap="round" />
            <rect x={-46} y={-310} width={40} height={32} rx={9} fill="rgba(255,255,255,0.3)" stroke={frame2} strokeWidth={6} opacity={noGlasses ? 0 : 1} />
            <rect x={6} y={-310} width={40} height={32} rx={9} fill="rgba(255,255,255,0.3)" stroke={frame2} strokeWidth={6} opacity={noGlasses ? 0 : 1} />
            <line x1={-6} y1={-298} x2={6} y2={-298} stroke={frame2} strokeWidth={5} opacity={noGlasses ? 0 : 1} />
            <line x1={-46} y1={-300} x2={-70} y2={-302} stroke={frame2} strokeWidth={5} opacity={noGlasses ? 0 : 1} />
            <line x1={46} y1={-300} x2={70} y2={-302} stroke={frame2} strokeWidth={5} opacity={noGlasses ? 0 : 1} />
          </g>
        )}
        {eyeEl(-26, false)}
        {eyeEl(26, true)}
        {(eye === 'angry' || variant === 'general') && (
          <g stroke={ink} strokeWidth={eye === 'angry' ? 7 : 6} strokeLinecap="round">
            {eye === 'angry' ? (
              <g>
                <line x1={-46} y1={-318} x2={-10} y2={-306} />
                <line x1={46} y1={-318} x2={10} y2={-306} />
              </g>
            ) : (
              <g>
                <line x1={-44} y1={-312} x2={-10} y2={-312} />
                <line x1={44} y1={-312} x2={10} y2={-312} />
              </g>
            )}
          </g>
        )}
        {variant === 'general' && <path d="M -28 -272 Q -14 -284 0 -274 Q 14 -284 28 -272 Q 14 -262 0 -267 Q -14 -262 -28 -272 Z" fill="#3a2a1a" />}
        {!sh &&
          (mouth < 0.1 ? (
            <path d="M -14 -258 Q 0 -246 14 -258" fill="none" stroke="#7a3a22" strokeWidth={5} strokeLinecap="round" />
          ) : (
            <ellipse cx={0} cy={-254} rx={10 + 10 * mouth} ry={4 + 14 * mouth} fill="#5a1f14" />
          ))}
        {cs && cs.hat === 'peak' && (
          <g>
            <path d="M -66 -328 Q -68 -392 0 -394 Q 68 -392 66 -328 Z" fill={cs.cap} stroke={ink} strokeWidth={4} />
            <rect x={-68} y={-344} width={136} height={16} fill={cs.band} stroke={ink} strokeWidth={3} />
            <path d="M -62 -326 Q 0 -300 62 -326 L 74 -320 Q 0 -288 -74 -320 Z" fill={cs.capDark} stroke={ink} strokeWidth={3} />
            <circle cx={0} cy={-366} r={7} fill="#d2b04c" stroke={ink} strokeWidth={2} />
          </g>
        )}
        {cs && cs.hat === 'shako' && (
          <g>
            <rect x={-52} y={-424} width={104} height={96} rx={6} fill={cs.cap} stroke={ink} strokeWidth={4} />
            <rect x={-52} y={-342} width={104} height={12} fill={cs.band} stroke={ink} strokeWidth={2} />
            <circle cx={0} cy={-378} r={14} fill="#d2b04c" stroke={ink} strokeWidth={2} />
            <rect x={-6} y={-470} width={12} height={50} rx={5} fill="#e6e6e6" stroke={ink} strokeWidth={2} />
            <path d="M -62 -326 Q 0 -306 62 -326 L 68 -320 Q 0 -296 -68 -320 Z" fill={cs.capDark} stroke={ink} strokeWidth={3} />
          </g>
        )}
        {cs && cs.hat === 'hair' && (
          <path d="M -70 -318 Q -74 -372 -20 -378 Q 40 -384 68 -340 Q 74 -322 68 -314 Q 30 -346 -10 -344 Q -50 -344 -70 -318 Z" fill={cs.cap} stroke={ink} strokeWidth={3} />
        )}
        {cs && cs.hat === 'hard' && (
          <g>
            <path d="M -72 -326 Q -72 -398 0 -400 Q 72 -398 72 -326 Z" fill={cs.cap} stroke={ink} strokeWidth={4} />
            <rect x={-86} y={-332} width={172} height={14} rx={7} fill={cs.capDark} stroke={ink} strokeWidth={3} />
            <line x1={0} y1={-398} x2={0} y2={-334} stroke={cs.capDark} strokeWidth={6} />
          </g>
        )}
        {anger > 0.3 &&
          [-1, 1].map((k) => {
            const t = ((frame * 2 + (k > 0 ? 14 : 0)) % 44) / 44;
            return <circle key={k} cx={k * (96 + t * 14)} cy={-290 - t * 50} r={9 + t * 12} fill="#fff" stroke="#9a9aa2" strokeWidth={3} opacity={(1 - t) * anger} />;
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
