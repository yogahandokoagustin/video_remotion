import React from 'react';
import {C} from '../theme';
import type {Viseme} from '../visemes';

// ===== Rig 6-layer Boneng (kanvas 1024x1024, digambar vektor) =====
export type ArmsPose = 'idle' | 'wave' | 'peace' | 'point' | 'cheerful' | 'thinking' | 'surprised';
export type EyesKind = 'open' | 'half' | 'closed' | 'happy_arc' | 'surprised' | 'wink';
export type BrowsKind = 'neutral' | 'raised' | 'cheerful';
export type Walk = 'none' | 'left' | 'right';

const SW = 8; // tebal garis tepi
const O = {stroke: C.outline, strokeWidth: SW, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

// ---------- Lapisan 1: tubuh & kaki ----------
export const BodyLayer: React.FC<{walk?: Walk}> = ({walk = 'none'}) => {
  const lift = (side: 'left' | 'right') => (walk === side ? 'translate(0,-16)' : '');
  return (
    <g>
      <defs>
        <clipPath id="skirtClip">
          <path d="M374 780 L650 780 L700 905 Q512 932 324 905 Z" />
        </clipPath>
      </defs>
      {/* kaki + kaus kaki + sepatu */}
      <g transform={lift('left')}>
        <rect x="438" y="896" width="44" height="64" fill={C.skin} {...O} />
        <rect x="436" y="946" width="48" height="36" rx="8" fill="#fff" {...O} />
        <path d="M388 1000 Q388 962 440 962 L486 962 Q504 962 504 992 L504 1000 Z" fill={C.blue} {...O} />
        <path d="M388 1000 Q388 986 404 980 L404 1000 Z" fill="#F4A7C0" stroke={C.outline} strokeWidth={5} />
        <rect x="388" y="994" width="116" height="12" rx="6" fill="#F5D44B" {...O} strokeWidth={5} />
      </g>
      <g transform={lift('right')}>
        <rect x="542" y="896" width="44" height="64" fill={C.skin} {...O} />
        <rect x="540" y="946" width="48" height="36" rx="8" fill="#fff" {...O} />
        <path d="M536 1000 L536 992 Q536 962 554 962 L600 962 Q652 962 652 1000 Z" fill="#F4A7C0" {...O} />
        <path d="M652 1000 Q652 986 636 980 L636 1000 Z" fill={C.blue} stroke={C.outline} strokeWidth={5} />
        <rect x="536" y="994" width="116" height="12" rx="6" fill="#F5D44B" {...O} strokeWidth={5} />
      </g>
      {/* rok batik mega mendung */}
      <path d="M374 780 L650 780 L700 905 Q512 932 324 905 Z" fill={C.terracotta} {...O} />
      <g clipPath="url(#skirtClip)" fill="none" strokeLinecap="round">
        {[[420, 884], [512, 862], [604, 884]].map(([cx, cy], i) => (
          <g key={i}>
            <path d={`M${cx - 40} ${cy + 20} a40 40 0 0 1 80 0`} stroke={C.gold} strokeWidth={9} />
            <path d={`M${cx - 28} ${cy + 20} a28 28 0 0 1 56 0`} stroke={C.blue} strokeWidth={9} />
            <path d={`M${cx - 16} ${cy + 20} a16 16 0 0 1 32 0`} stroke="#F7F3E8" strokeWidth={8} />
          </g>
        ))}
      </g>
      {/* kaos krem */}
      <path d="M390 650 Q512 626 634 650 L652 790 Q512 814 372 790 Z" fill={C.shirt} {...O} />
      <circle cx="512" cy="716" r="36" fill="#fff" stroke="#D9C9A8" strokeWidth={5} />
      <g fill="#D9C9A8">{[[500, 705], [525, 712], [508, 730], [528, 733], [494, 722]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3.4} />)}</g>
      {/* tali & tas selempang + pin merah putih */}
      <path d="M424 644 L632 806" stroke={C.outline} strokeWidth={30} strokeLinecap="round" fill="none" />
      <path d="M424 644 L632 806" stroke={C.bag} strokeWidth={20} strokeLinecap="round" fill="none" />
      <rect x="598" y="796" width="116" height="96" rx="16" fill={C.bag} {...O} />
      <path d="M598 818 Q656 850 714 818" fill="none" {...O} strokeWidth={6} />
      <rect x="640" y="832" width="30" height="10" fill={C.red} stroke={C.outline} strokeWidth={3} />
      <rect x="640" y="842" width="30" height="10" fill="#fff" stroke={C.outline} strokeWidth={3} />
    </g>
  );
};

// ---------- Lapisan 2: lengan & tangan (7 pose) ----------
type Pt = [number, number];
const Arm: React.FC<{s: Pt; e: Pt; h: Pt; children?: React.ReactNode}> = ({s, e, h, children}) => {
  const d = `M${s[0]} ${s[1]} Q${e[0]} ${e[1]} ${h[0]} ${h[1]}`;
  const dx = h[0] - e[0], dy = h[1] - e[1], len = Math.hypot(dx, dy) || 1;
  const bx = h[0] - (dx / len) * 44, by = h[1] - (dy / len) * 44;
  return (
    <g>
      <path d={d} stroke={C.outline} strokeWidth={50} strokeLinecap="round" fill="none" />
      <path d={d} stroke={C.skin} strokeWidth={36} strokeLinecap="round" fill="none" />
      <circle cx={h[0]} cy={h[1]} r={32} fill={C.skin} {...O} />
      {children}
      {/* gelang manik-manik */}
      {['#E4573D', '#F5C842', '#4A8B9C'].map((c, i) => (
        <circle key={i} cx={bx + (i - 1) * 9} cy={by + (i - 1) * 4} r={7.5} fill={c} stroke={C.outline} strokeWidth={2.5} />
      ))}
    </g>
  );
};
const Sleeve: React.FC<{c: Pt}> = ({c}) => <circle cx={c[0]} cy={c[1]} r={46} fill={C.shirt} {...O} />;
const Finger: React.FC<{x: number; y: number; rot: number; len?: number}> = ({x, y, rot, len = 38}) => (
  <ellipse cx={x} cy={y} rx={12} ry={len} transform={`rotate(${rot} ${x} ${y})`} fill={C.skin} {...O} strokeWidth={6} />
);
const SL: Pt = [396, 676];
const SR: Pt = [628, 676];

export const ArmsLayer: React.FC<{pose: ArmsPose}> = ({pose}) => {
  let left: React.ReactNode, right: React.ReactNode;
  const idleL = <Arm s={SL} e={[356, 760]} h={[348, 836]} />;
  const idleR = <Arm s={SR} e={[668, 760]} h={[678, 836]} />;
  switch (pose) {
    case 'idle': left = idleL; right = idleR; break;
    case 'wave':
      left = idleL;
      right = <Arm s={SR} e={[790, 690]} h={[925, 500]}><Finger x={925} y={452} rot={-6} /><Finger x={896} y={462} rot={-24} len={30} /></Arm>;
      break;
    case 'peace':
      left = idleL;
      right = <Arm s={SR} e={[790, 700]} h={[925, 520]}><Finger x={905} y={462} rot={-16} len={46} /><Finger x={950} y={462} rot={16} len={46} /></Arm>;
      break;
    case 'point':
      left = <Arm s={SL} e={[316, 764]} h={[396, 822]} />;
      right = <Arm s={SR} e={[780, 724]} h={[900, 690]}><ellipse cx={948} cy={662} rx={44} ry={12} transform="rotate(-30 948 662)" fill={C.skin} {...O} strokeWidth={6} /></Arm>;
      break;
    case 'cheerful':
      left = <Arm s={SL} e={[280, 736]} h={[150, 702]}><Finger x={116} y={690} rot={80} len={26} /><Finger x={122} y={668} rot={60} len={24} /></Arm>;
      right = <Arm s={SR} e={[744, 736]} h={[874, 702]}><Finger x={908} y={690} rot={-80} len={26} /><Finger x={902} y={668} rot={-60} len={24} /></Arm>;
      break;
    case 'thinking':
      left = <Arm s={SL} e={[420, 790]} h={[560, 772]} />;
      right = <Arm s={SR} e={[706, 750]} h={[568, 650]} />;
      break;
    case 'surprised':
      left = <Arm s={SL} e={[250, 730]} h={[112, 570]}><Finger x={92} y={528} rot={-12} len={26} /><Finger x={112} y={522} rot={0} len={30} /><Finger x={134} y={528} rot={12} len={26} /></Arm>;
      right = <Arm s={SR} e={[774, 730]} h={[912, 570]}><Finger x={890} y={528} rot={-12} len={26} /><Finger x={912} y={522} rot={0} len={30} /><Finger x={934} y={528} rot={12} len={26} /></Arm>;
      break;
  }
  return (
    <g>
      {left}
      {right}
      <Sleeve c={SL} />
      <Sleeve c={SR} />
    </g>
  );
};

// ---------- Lapisan 3: kepala polos ----------
export const HeadLayer: React.FC<{ahogeFlip?: boolean}> = ({ahogeFlip = false}) => (
  <g>
    {/* kuncir dua */}
    <ellipse cx={232} cy={472} rx={80} ry={170} transform="rotate(8 232 472)" fill={C.hair} {...O} />
    <ellipse cx={792} cy={472} rx={80} ry={170} transform="rotate(-8 792 472)" fill={C.hair} {...O} />
    <path d="M200 400 Q190 480 214 560" stroke={C.hairLight} strokeWidth={10} fill="none" strokeLinecap="round" />
    <path d="M824 400 Q834 480 810 560" stroke={C.hairLight} strokeWidth={10} fill="none" strokeLinecap="round" />
    {/* wajah */}
    <ellipse cx={512} cy={398} rx={262} ry={242} fill={C.skin} {...O} />
    {/* pipi merona */}
    <ellipse cx={346} cy={474} rx={52} ry={34} fill={C.blush} opacity={0.6} />
    <ellipse cx={678} cy={474} rx={52} ry={34} fill={C.blush} opacity={0.6} />
    {/* hidung */}
    <path d="M500 442 Q512 452 524 442" stroke={C.outline} strokeWidth={6} fill="none" strokeLinecap="round" />
    {/* poni */}
    <path d="M246 376 C222 214 372 124 512 124 C652 124 802 214 778 376 Q720 240 650 264 Q590 292 512 240 Q434 292 374 264 Q304 240 246 376 Z" fill={C.hair} {...O} />
    <path d="M330 220 Q420 160 520 160" stroke={C.hairLight} strokeWidth={9} fill="none" strokeLinecap="round" />
    {/* jambul ahoge (cermin membalik ke kiri) */}
    <g transform={ahogeFlip ? 'translate(1024 0) scale(-1 1)' : undefined}>
      <path d="M512 130 C498 84 534 54 578 80" stroke={C.outline} strokeWidth={26} fill="none" strokeLinecap="round" />
      <path d="M512 130 C498 84 534 54 578 80" stroke={C.hair} strokeWidth={12} fill="none" strokeLinecap="round" />
    </g>
    {/* ikat rambut merah-putih */}
    {[[286, 326, -22], [738, 326, 22]].map(([x, y, r], i) => (
      <g key={i} transform={`rotate(${r} ${x} ${y})`}>
        <ellipse cx={x} cy={y} rx={34} ry={24} fill={C.red} {...O} strokeWidth={6} />
        <rect x={x - 6} y={y - 24} width={12} height={48} fill="#fff" />
        <ellipse cx={x} cy={y} rx={34} ry={24} fill="none" {...O} strokeWidth={6} />
      </g>
    ))}
  </g>
);

// ---------- Lapisan 4: mata ----------
const EX = [400, 624];
const EY = 396;
const Eye: React.FC<{x: number; kind: Exclude<EyesKind, 'wink'>}> = ({x, kind}) => {
  const dark = '#2A1A12';
  switch (kind) {
    case 'open':
      return <g><circle cx={x} cy={EY} r={40} fill={dark} /><circle cx={x - 12} cy={EY - 14} r={13} fill="#fff" /><circle cx={x + 14} cy={EY + 12} r={6} fill="#fff" /></g>;
    case 'half':
      return <g><path d={`M${x - 40} ${EY} A40 40 0 0 0 ${x + 40} ${EY} Z`} fill={dark} /><line x1={x - 42} y1={EY} x2={x + 42} y2={EY} stroke={dark} strokeWidth={8} strokeLinecap="round" /><circle cx={x - 10} cy={EY + 12} r={7} fill="#fff" /></g>;
    case 'closed':
      return <path d={`M${x - 36} ${EY} Q${x} ${EY + 24} ${x + 36} ${EY}`} stroke={dark} strokeWidth={9} fill="none" strokeLinecap="round" />;
    case 'happy_arc':
      return <path d={`M${x - 38} ${EY + 14} Q${x} ${EY - 32} ${x + 38} ${EY + 14}`} stroke={dark} strokeWidth={10} fill="none" strokeLinecap="round" />;
    case 'surprised':
      return <g><circle cx={x} cy={EY} r={50} fill="#fff" stroke={C.outline} strokeWidth={7} /><circle cx={x} cy={EY} r={15} fill={dark} /><circle cx={x - 4} cy={EY - 5} r={5} fill="#fff" /></g>;
  }
};
export const EyesLayer: React.FC<{kind: EyesKind}> = ({kind}) => (
  <g>
    {kind === 'wink' ? (
      <>
        <Eye x={EX[0]} kind="open" />
        <Eye x={EX[1]} kind="happy_arc" />
      </>
    ) : (
      EX.map((x) => <Eye key={x} x={x} kind={kind} />)
    )}
  </g>
);

// ---------- Lapisan 5: alis ----------
export const BrowsLayer: React.FC<{kind: BrowsKind}> = ({kind}) => {
  const st = {stroke: C.outline, strokeWidth: 9, fill: 'none', strokeLinecap: 'round' as const};
  if (kind === 'raised')
    return <g><path d="M358 322 Q400 292 442 322" {...st} /><path d="M582 322 Q624 292 666 322" {...st} /></g>;
  if (kind === 'cheerful')
    return <g><path d="M360 330 Q396 300 440 316" {...st} /><path d="M584 316 Q628 300 664 330" {...st} /></g>;
  return <g><path d="M362 334 Q400 322 438 334" {...st} /><path d="M586 334 Q624 322 662 334" {...st} /></g>;
};

// ---------- Lapisan 6: mulut viseme (gigi kelinci) ----------
const Teeth: React.FC<{y: number; w?: number}> = ({y, w = 22}) => (
  <g>
    <rect x={512 - w} y={y} width={w} height={30} rx={7} fill="#fff" stroke={C.outline} strokeWidth={5} />
    <rect x={512} y={y} width={w} height={30} rx={7} fill="#fff" stroke={C.outline} strokeWidth={5} />
  </g>
);
export const MouthLayer: React.FC<{v: Viseme}> = ({v}) => {
  const red = C.mouth;
  switch (v) {
    case 'a':
      return <g><ellipse cx={512} cy={540} rx={44} ry={38} fill={red} {...O} /><ellipse cx={512} cy={558} rx={24} ry={12} fill="#E5706A" /><Teeth y={506} /></g>;
    case 'i':
      return <g><path d="M446 516 Q512 546 578 516 Q512 576 446 516 Z" fill={red} {...O} /><Teeth y={520} w={20} /></g>;
    case 'u':
      return <g><circle cx={512} cy={538} r={21} fill={red} {...O} /></g>;
    case 'e':
      return <g><path d="M456 520 Q512 510 568 520 Q560 566 512 568 Q464 566 456 520 Z" fill={red} {...O} /><Teeth y={514} w={24} /></g>;
    case 'o':
      return <g><ellipse cx={512} cy={540} rx={30} ry={36} fill={red} {...O} /><Teeth y={508} w={18} /></g>;
    case 'mbp':
      return <path d="M466 532 Q512 544 558 532" stroke={C.outline} strokeWidth={8} fill="none" strokeLinecap="round" />;
    case 'smile':
    default:
      return <g><path d="M452 508 Q512 566 572 508" stroke={C.outline} strokeWidth={8} fill="none" strokeLinecap="round" /><Teeth y={528} /></g>;
  }
};

// wajah kecil (kepala+mata+alis+mulut) untuk ikon di cermin / layar HP / diagram
export const MiniFace: React.FC<{eyes: EyesKind; brows: BrowsKind; mouth: Viseme; ahogeFlip?: boolean; tilt?: number}> = ({eyes, brows, mouth, ahogeFlip, tilt = 0}) => (
  <svg viewBox="140 40 744 620" width="100%" height="100%" style={{overflow: 'visible'}}>
    <g transform={`rotate(${tilt} 512 600)`}>
      <HeadLayer ahogeFlip={ahogeFlip} />
      <EyesLayer kind={eyes} />
      <BrowsLayer kind={brows} />
      <MouthLayer v={mouth} />
    </g>
  </svg>
);
