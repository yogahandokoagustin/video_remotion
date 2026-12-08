/**
 * BONENG RIG v2 — karakter kanonik (vektor SVG, sendi bisa menekuk).
 * JANGAN ubah warna / proporsi / aksesori di sini tanpa memperbarui skill boneng-character.
 *
 * Koordinat lokal: titik (0,0) = tanah di bawah kaki, karakter menghadap +x, satuan "unit rig"
 * (tinggi total ~450 unit). Sudut anggota badan: 0 = lurus ke bawah, +90 = lurus ke depan (+x), 180 = lurus ke atas.
 */
import React from 'react';

export const C = {
  OL: '#4A2C18', // garis tepi cokelat tua
  SKIN: '#E0AC84',
  SKIN_D: '#C98F68',
  HAIR: '#4E3426',
  HAIR_L: '#6A4A38',
  TEE: '#F7F3E8',
  TERRA: '#B84A39',
  BLUE: '#4A8B9C',
  GOLD: '#DAA53E',
  BAG: '#D2BE9E',
  BAG_D: '#B9A27C',
  RED: '#D63A33',
  WHITE: '#FFFFFF',
  BLUSH: '#F2857A',
  MOUTH: '#6B2A2A',
  TONGUE: '#E8707A',
  EYE: '#2A1810',
  SHOE_BLUE: '#4A9BE0',
  SHOE_PINK: '#F06FA6',
  SHOE_YELLOW: '#F6C945',
};

export type EyeKind = 'open' | 'half' | 'closed' | 'happy' | 'surprised' | 'wink';
export type BrowKind = 'neutral' | 'raised' | 'cheerful' | 'worried';
export type Viseme = 'smile' | 'a' | 'i' | 'u' | 'e' | 'o' | 'mbp';
export type HandKind = 'open' | 'peace' | 'point' | 'fist';

export const LIMB = { THIGH: 58, SHIN: 58, FOOT: 12, UPPER: 52, FORE: 50 };

export interface RigParams {
  pelvisH: number; // tinggi pinggul dari tanah
  px: number; // geser pinggul x (unit)
  lean: number; // condong badan atas (derajat, + = ke depan)
  breathe: number; // skala napas badan atas (1 = normal)
  legN: [number, number]; // [sudut paha, sudut betis] kaki dekat
  legF: [number, number];
  footN: number; // rotasi sepatu
  footF: number;
  splay: number; // 0 = sepatu menghadap depan, 1 = tampak depan (V)
  armN: [number, number]; // [sudut lengan atas, sudut lengan bawah]
  armF: [number, number];
  handN: HandKind;
  handF: HandKind;
  headTilt: number;
  headNod: number; // geser y kepala
  look: number; // -1..1 arah pandang (geser fitur wajah)
  eyes: EyeKind;
  brows: BrowKind;
  mouth: Viseme;
  mouthOpen: number; // 0..1
  pigN: number;
  pigF: number;
  ahoge: number;
  skirt: number;
  bag: number;
  foam: number; // 0..1 busa sampo
  foamJ: number; // jiggle busa
  sweat: number; // 0..1
  excl: number; // 0..1 tanda seru
  sparkle: number; // 0..1
  squash: [number, number];
  frame: number;
}

export const REST: RigParams = {
  pelvisH: 125,
  px: 0,
  lean: 0,
  breathe: 1,
  legN: [4, -4],
  legF: [-4, 4],
  footN: 0,
  footF: 0,
  splay: 1,
  armN: [6, 18],
  armF: [-6, 14],
  handN: 'open',
  handF: 'open',
  headTilt: 0,
  headNod: 0,
  look: 0,
  eyes: 'open',
  brows: 'neutral',
  mouth: 'smile',
  mouthOpen: 0,
  pigN: 0,
  pigF: 0,
  ahoge: 0,
  skirt: 0,
  bag: 0,
  foam: 0,
  foamJ: 0,
  sweat: 0,
  excl: 0,
  sparkle: 0,
  squash: [1, 1],
  frame: 0,
};

const rad = (d: number) => (d * Math.PI) / 180;
const vec = (deg: number, len: number): [number, number] => [Math.sin(rad(deg)) * len, Math.cos(rad(deg)) * len];
const add = (a: [number, number], b: [number, number]): [number, number] => [a[0] + b[0], a[1] + b[1]];
const pts = (...p: [number, number][]) => p.map((q) => `${q[0].toFixed(2)},${q[1].toFixed(2)}`).join(' ');

/** Tabung berkontur: garis tepi + isi, sendi membulat */
const Tube: React.FC<{ p: [number, number][]; w: number; fill: string; ol?: number }> = ({ p, w, fill, ol = 6 }) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <polyline points={pts(...p)} stroke={C.OL} strokeWidth={w + ol * 2} />
    <polyline points={pts(...p)} stroke={fill} strokeWidth={w} />
  </g>
);

const Hand: React.FC<{ at: [number, number]; ang: number; kind: HandKind }> = ({ at, ang, kind }) => (
  <g transform={`translate(${at[0]} ${at[1]}) rotate(${-ang}) scale(${kind === 'peace' || kind === 'point' ? 1.25 : 1})`}>
    {/* sumbu +y lokal menunjuk ke arah jari */}
    {kind === 'peace' && (
      <g stroke={C.OL} strokeWidth={4} strokeLinejoin="round" fill={C.SKIN}>
        <rect x={-10} y={6} width={8} height={25} rx={4} transform="rotate(14 -6 6)" />
        <rect x={2} y={6} width={8} height={25} rx={4} transform="rotate(-14 6 6)" />
        <rect x={-12} y={-2} width={24} height={14} rx={6} fill={C.SKIN} stroke="none" />
      </g>
    )}
    {kind === 'point' && (
      <g stroke={C.OL} strokeWidth={4} strokeLinejoin="round" fill={C.SKIN}>
        <rect x={-4.5} y={6} width={9} height={27} rx={4.5} />
      </g>
    )}
    {kind === 'open' && (
      <g stroke={C.OL} strokeWidth={3.8} strokeLinejoin="round" fill={C.SKIN}>
        <ellipse cx={-8} cy={10} rx={3.6} ry={6.5} transform="rotate(14 -8 8)" />
        <ellipse cx={-2.5} cy={12} rx={3.6} ry={7.2} transform="rotate(4 -2.5 8)" />
        <ellipse cx={3.2} cy={12} rx={3.6} ry={7.2} transform="rotate(-4 3.2 8)" />
        <ellipse cx={8.5} cy={10} rx={3.5} ry={6.5} transform="rotate(-14 8.5 8)" />
      </g>
    )}
    <circle r={13} fill={C.SKIN} stroke={C.OL} strokeWidth={5} />
    {kind === 'fist' && <path d="M-8,5 Q0,10 8,5" stroke={C.OL} strokeWidth={3} fill="none" strokeLinecap="round" />}
    {kind === 'open' && <ellipse cx={10.5} cy={-3} rx={4.5} ry={7} transform="rotate(-30 10.5 -3)" fill={C.SKIN} stroke={C.OL} strokeWidth={3.8} />}
    <circle r={10.5} fill={C.SKIN} />
  </g>
);

const Arm: React.FC<{ s: [number, number]; a: [number, number]; hand: HandKind; id: string }> = ({ s, a, hand, id }) => {
  const e = add(s, vec(a[0], LIMB.UPPER));
  const w = add(e, vec(a[1], LIMB.FORE));
  const d = vec(a[1], 1);
  const perp: [number, number] = [-d[1], d[0]];
  const wristCenter: [number, number] = [w[0] - d[0] * 10, w[1] - d[1] * 10];
  const puffCenter: [number, number] = [s[0] + (e[0] - s[0]) * 0.14, s[1] + (e[1] - s[1]) * 0.14];
  return (
    <g>
      <Tube p={[s, e, w]} w={15} fill={C.SKIN} ol={5} />
      {/* gelang manik-manik melingkar di pergelangan */}
      {[
        [C.RED, -7.5],
        [C.GOLD, -2.5],
        [C.BLUE, 2.5],
        [C.SHOE_PINK, 7.5],
      ].map(([c, o], i) => (
        <circle
          key={`${id}b${i}`}
          cx={wristCenter[0] + perp[0] * (o as number)}
          cy={wristCenter[1] + perp[1] * (o as number)}
          r={4.2}
          fill={c as string}
          stroke={C.OL}
          strokeWidth={2}
        />
      ))}
      <Hand at={w} ang={a[1]} kind={hand} />
      {/* lengan kaos puff bulat */}
      <circle cx={puffCenter[0]} cy={puffCenter[1]} r={15} fill={C.TEE} stroke={C.OL} strokeWidth={5.2} />
    </g>
  );
};

const Shoe: React.FC<{ at: [number, number]; rot: number; flip: boolean; id: string }> = ({ at, rot, flip, id }) => {
  const isRight = id === 'N';
  const bodyCol = isRight ? C.SHOE_PINK : C.SHOE_BLUE;
  const toeCol = isRight ? C.SHOE_YELLOW : C.SHOE_PINK;
  const heelCol = isRight ? C.SHOE_BLUE : C.SHOE_YELLOW;
  return (
    <g transform={`translate(${at[0]} ${at[1]}) rotate(${rot}) scale(${flip ? -1 : 1} 1)`}>
      <clipPath id={`shoe-${id}`}>
        <path d="M-12,-6 L7,-6 C20,-5 28,3 27,13 L-13,13 C-16,13 -16,5 -14,-2 Z" />
      </clipPath>
      <path d="M-12,-6 L7,-6 C20,-5 28,3 27,13 L-13,13 C-16,13 -16,5 -14,-2 Z" fill={bodyCol} />
      <g clipPath={`url(#shoe-${id})`}>
        <rect x={13} y={-8} width={20} height={24} fill={toeCol} />
        <rect x={-18} y={-8} width={9} height={24} fill={heelCol} />
        <rect x={-18} y={8.5} width={50} height={5} fill={C.WHITE} />
      </g>
      <path d="M-12,-6 L7,-6 C20,-5 28,3 27,13 L-13,13 C-16,13 -16,5 -14,-2 Z" fill="none" stroke={C.OL} strokeWidth={4.5} strokeLinejoin="round" />
      <path d="M5,-1 L9,3 M10,-2 L14,2" stroke={C.WHITE} strokeWidth={2.2} strokeLinecap="round" />
    </g>
  );
};

const Leg: React.FC<{ hip: [number, number]; l: [number, number]; foot: number; flip: boolean; id: string }> = ({ hip, l, foot, flip, id }) => {
  const k = add(hip, vec(l[0], LIMB.THIGH));
  const a = add(k, vec(l[1], LIMB.SHIN));
  const sockStart: [number, number] = [a[0] + (k[0] - a[0]) * 0.34, a[1] + (k[1] - a[1]) * 0.34];
  return (
    <g>
      <Tube p={[hip, k, a]} w={18} fill={C.SKIN} />
      <Tube p={[sockStart, a]} w={19.5} fill={C.WHITE} ol={5.5} />
      <Shoe at={[a[0], a[1] + 1]} rot={foot} flip={flip} id={id} />
    </g>
  );
};

/* ---------------- WAJAH ---------------- */
const Eye: React.FC<{ kind: EyeKind; side: -1 | 1; blink: boolean }> = ({ kind, side, blink }) => {
  let k = kind;
  if (kind === 'wink') k = side === 1 ? 'happy' : 'open';
  if (blink && (k === 'open' || k === 'half')) k = 'closed';
  const stroke = { stroke: C.OL, strokeWidth: 5.5, fill: 'none', strokeLinecap: 'round' as const };
  if (k === 'closed') return <path d="M-16,0 Q0,12 16,0" {...stroke} />;
  if (k === 'happy') return <path d="M-16,8 Q0,-12 16,8" {...stroke} />;
  if (k === 'surprised')
    return (
      <g>
        <circle r={22} fill={C.WHITE} stroke={C.OL} strokeWidth={4.5} />
        <circle r={9} cx={1} cy={1} fill={C.EYE} />
        <circle r={3.2} cx={4} cy={-2.5} fill={C.WHITE} />
      </g>
    );
  return (
    <g>
      <ellipse rx={16.5} ry={19} fill={C.EYE} />
      <circle r={6.4} cx={4.5} cy={-6.5} fill={C.WHITE} />
      <circle r={3.1} cx={-5.5} cy={6.5} fill={C.WHITE} opacity={0.95} />
      {k === 'half' && (
        <g>
          <path d="M-22,-24 L22,-24 L22,-2 Q0,-9 -22,-2 Z" fill={C.SKIN} />
          <path d="M-18,-3 Q0,-10 18,-3" stroke={C.OL} strokeWidth={5.5} fill="none" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

const Brow: React.FC<{ kind: BrowKind; side: -1 | 1 }> = ({ kind, side }) => {
  const st = { stroke: C.HAIR, strokeWidth: 6, fill: 'none', strokeLinecap: 'round' as const };
  if (kind === 'raised') return <path d="M-14,-24 Q0,-34 14,-24" {...st} />;
  if (kind === 'cheerful') return <path d="M-14,-20 Q0,-31 14,-22" {...st} transform={`scale(${side} 1)`} />;
  if (kind === 'worried') return side === -1 ? <path d="M-14,-12 L14,-26" {...st} /> : <path d="M-14,-26 L14,-12" {...st} />;
  return <path d="M-13,-15 Q0,-20 13,-15" {...st} />;
};

const Mouth: React.FC<{ v: Viseme; open: number }> = ({ v, open }) => {
  const o = Math.max(0, Math.min(1, open));
  const lip = { stroke: C.OL, strokeWidth: 4.5, strokeLinejoin: 'round' as const };
  const Teeth = ({ y = 0 }: { y?: number }) => (
    <g stroke={C.OL} strokeWidth={2.4} fill={C.WHITE} strokeLinejoin="round">
      <rect x={-10} y={y} width={9.5} height={15} rx={3.4} />
      <rect x={0.5} y={y} width={9.5} height={15} rx={3.4} />
    </g>
  );
  if (v === 'smile')
    return (
      <g>
        <rect x={-23} y={53} width={46} height={19} rx={9.5} fill={C.MOUTH} stroke={C.OL} strokeWidth={4} />
        <g stroke={C.OL} strokeWidth={2.2} fill={C.WHITE} strokeLinejoin="round">
          <rect x={-9} y={53} width={8.5} height={11} rx={2.5} />
          <rect x={0.5} y={53} width={8.5} height={11} rx={2.5} />
        </g>
      </g>
    );
  if (v === 'mbp')
    return (
      <g>
        <path d="M-15,61 Q0,66 15,61" stroke={C.OL} strokeWidth={5.5} fill="none" strokeLinecap="round" />
        <path d="M-8,65 Q0,69 8,65" stroke={C.OL} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.6} />
      </g>
    );
  const shape: Record<string, { rx: number; ry: number; teeth: boolean; tongue: boolean }> = {
    a: { rx: 16 + 6 * o, ry: 6 + 17 * o, teeth: true, tongue: true },
    i: { rx: 22, ry: 4 + 6 * o, teeth: true, tongue: false },
    u: { rx: 7 + 3 * o, ry: 7 + 6 * o, teeth: false, tongue: false },
    e: { rx: 19, ry: 5 + 10 * o, teeth: true, tongue: true },
    o: { rx: 10 + 4 * o, ry: 8 + 10 * o, teeth: false, tongue: true },
  };
  const s = shape[v];
  const cy = 57 + s.ry;
  return (
    <g>
      <clipPath id="mouth-clip">
        <ellipse cx={0} cy={cy} rx={s.rx} ry={s.ry} />
      </clipPath>
      <ellipse cx={0} cy={cy} rx={s.rx} ry={s.ry} fill={C.MOUTH} />
      <g clipPath="url(#mouth-clip)">
        {s.tongue && <ellipse cx={0} cy={cy + s.ry * 0.85} rx={s.rx * 0.7} ry={s.ry * 0.55} fill={C.TONGUE} />}
        {s.teeth && (
          <g fill={C.WHITE} stroke={C.OL} strokeWidth={2.2}>
            <rect x={-10} y={55} width={9.5} height={14} rx={3.4} />
            <rect x={0.5} y={55} width={9.5} height={14} rx={3.4} />
          </g>
        )}
      </g>
      <ellipse cx={0} cy={cy} rx={s.rx} ry={s.ry} fill="none" {...lip} />
    </g>
  );
};

const Foam: React.FC<{ amt: number; j: number; f: number }> = ({ amt, j, f }) => {
  if (amt <= 0.01) return null;
  const blobs: [number, number, number][] = [
    [-70, -88, 25], [-38, -112, 29], [0, -122, 31], [38, -112, 29], [72, -86, 25],
    [-92, -52, 17], [92, -50, 17], [-18, -96, 22], [22, -94, 22],
  ];
  return (
    <g>
      {blobs.map(([x, y, r], i) => {
        const k = Math.max(0, Math.min(1, amt * 1.5 - i * 0.07));
        const wob = 1 + j * 0.06 * Math.sin(f * 0.7 + i * 1.7);
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${k * wob})`}>
            <circle r={r} fill={C.WHITE} stroke="#9FD0E6" strokeWidth={3.5} />
            <circle cx={-r * 0.3} cy={-r * 0.35} r={r * 0.22} fill="#DDF1FA" />
            <circle cx={r * 0.35} cy={r * 0.3} r={r * 0.12} fill="#DDF1FA" />
          </g>
        );
      })}
      {amt > 0.7 && (
        <path d="M40,-40 q6,16 0,26 q-9,-8 0,-26Z" fill={C.WHITE} stroke="#9FD0E6" strokeWidth={3} transform={`translate(0 ${((f * 0.8) % 40) - 10})`} opacity={0.9} />
      )}
    </g>
  );
};

const Star: React.FC<{ x: number; y: number; s: number; r?: number }> = ({ x, y, s, r = 0 }) => (
  <path d="M0,-12 L3.2,-3.2 L12,0 L3.2,3.2 L0,12 L-3.2,3.2 L-12,0 L-3.2,-3.2Z" transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} fill="#FFD84A" stroke={C.OL} strokeWidth={1.8} strokeLinejoin="round" />
);

/* ---------------- RAKITAN UTAMA ---------------- */
export const BonengRig: React.FC<{ p: RigParams }> = ({ p }) => {
  const hipN: [number, number] = [8, 0];
  const hipF: [number, number] = [-8, 0];
  const shN: [number, number] = [30, -92];
  const shF: [number, number] = [-30, -92];
  const blink = p.frame % 105 >= 101;
  const lookX = p.look * 15;
  const featX = lookX;
  const sc = 1 - Math.abs(p.look) * 0.07;

  const Pig: React.FC<{ side: -1 | 1; rot: number }> = ({ side, rot }) => (
    <g transform={`translate(${side * 94} -44) rotate(${rot})`}>
      <g transform={`scale(${side} 1)`}>
        <path d="M-2,-6 C28,-8 48,30 42,76 C37,106 10,114 -4,98 C-16,80 -14,34 -2,-6 Z" fill={C.HAIR} stroke={C.OL} strokeWidth={5.5} strokeLinejoin="round" />
        <path d="M16,18 C25,38 27,62 22,82" stroke={C.HAIR_L} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />
      </g>
    </g>
  );
  const Tie: React.FC<{ side: -1 | 1 }> = ({ side }) => (
    <g transform={`translate(${side * 94} -46) rotate(${side * -18})`}>
      <ellipse rx={7} ry={11} fill={C.RED} stroke={C.OL} strokeWidth={4} />
    </g>
  );

  return (
    <g transform={`scale(${p.squash[0]} ${p.squash[1]})`}>
      {/* kaki jauh & dekat (tampak samping, tiga perempat) */}
      <g transform={`translate(${p.px} ${-p.pelvisH})`}>
        <Leg hip={hipF} l={p.legF} foot={p.splay > 0.5 ? -p.footF : p.footF} flip={p.splay > 0.5} id="F" />
        <Leg hip={hipN} l={p.legN} foot={p.footN} flip={false} id="N" />

        {/* rok batik Mega Mendung */}
        <g transform={`rotate(${p.skirt} 0 -26)`}>
          <clipPath id="skirt-clip">
            <path d="M-38,-30 L38,-30 L66,22 Q48,30 30,24 Q14,32 0,25 Q-16,32 -32,24 Q-50,30 -66,22 Z" />
          </clipPath>
          <path d="M-38,-30 L38,-30 L66,22 Q48,30 30,24 Q14,32 0,25 Q-16,32 -32,24 Q-50,30 -66,22 Z" fill={C.TERRA} />
          <g clipPath="url(#skirt-clip)">
            {[
              [-32, 16, 0.85],
              [6, 4, 0.8],
              [34, 20, 0.82],
            ].map(([cx, cy, s], i) => (
              <g key={i} transform={`translate(${cx} ${cy}) scale(${s})`}>
                <path d="M-23,0 A23,23 0 0 1 23,0 Z" fill={C.BLUE} stroke={C.TEE} strokeWidth={2.4} />
                <path d="M-15,0 A15,15 0 0 1 15,0 Z" fill={C.GOLD} stroke={C.TEE} strokeWidth={2.2} />
                <path d="M-8,0 A8,8 0 0 1 8,0 Z" fill={C.TERRA} stroke={C.TEE} strokeWidth={2} />
              </g>
            ))}
          </g>
          <path d="M-38,-30 L38,-30 L66,22 Q48,30 30,24 Q14,32 0,25 Q-16,32 -32,24 Q-50,30 -66,22 Z" fill="none" stroke={C.OL} strokeWidth={6} strokeLinejoin="round" />
        </g>

        {/* badan atas */}
        <g transform={`rotate(${p.lean} 0 0) scale(1 ${p.breathe})`}>
          {/* kaos krem + kerupuk */}
          <path d="M-36,-104 Q-38,-92 -37,-80 L-36,-22 Q0,-15 36,-22 L37,-80 Q38,-92 36,-104 Q0,-112 -36,-104 Z" fill={C.TEE} stroke={C.OL} strokeWidth={6} strokeLinejoin="round" />
          <g transform="translate(0 -52)">
            <circle r={16} fill={C.WHITE} stroke="#E3D0A8" strokeWidth={2.8} />
            <circle r={11.5} fill="none" stroke="#E3D0A8" strokeWidth={2} strokeDasharray="3 3" />
            <circle cx={-3} cy={-3} r={1.8} fill="#E3D0A8" /><circle cx={4} cy={2} r={1.8} fill="#E3D0A8" /><circle cx={-2} cy={5} r={1.5} fill="#E3D0A8" />
          </g>

          {/* tali tas selempang */}
          <path d="M-27,-100 L30,-34" stroke={C.OL} strokeWidth={14} strokeLinecap="round" />
          <path d="M-27,-100 L30,-34" stroke={C.BAG_D} strokeWidth={6.5} strokeLinecap="round" />

          {/* tas kanvas + pin merah putih */}
          <g transform={`translate(34 -34) rotate(${p.bag})`}>
            <rect x={-6} y={-2} width={50} height={42} rx={8} fill={C.BAG} stroke={C.OL} strokeWidth={5.5} />
            <path d="M-6,6 Q-6,-2 2,-2 L36,-2 Q44,-2 44,6 L44,18 Q19,28 -6,18 Z" fill={C.BAG_D} stroke={C.OL} strokeWidth={4.5} strokeLinejoin="round" />
            <g transform="translate(19 14)">
              <circle r={7.5} fill={C.WHITE} stroke={C.OL} strokeWidth={2.4} />
              <path d="M-7.5,0 A7.5,7.5 0 0 1 7.5,0 Z" fill={C.RED} />
            </g>
          </g>

          {/* kepala */}
          <g transform={`translate(0 ${-100 + p.headNod}) rotate(${p.headTilt} 0 90) translate(0 -88)`}>
            <g transform={`rotate(${p.pigN * 0})`}>
              <Pig side={-1} rot={p.pigF} />
              <Pig side={1} rot={p.pigN} />
            </g>
            {/* ahoge */}
            <g transform={`rotate(${p.ahoge} 0 -104)`}>
              <path d="M-5,-104 C-18,-128 -2,-146 18,-136 C8,-136 4,-128 6,-104 Z" fill={C.HAIR} stroke={C.OL} strokeWidth={5} strokeLinejoin="round" />
            </g>
            {/* telinga */}
            <ellipse cx={-99} cy={26} rx={11} ry={15} fill={C.SKIN} stroke={C.OL} strokeWidth={5} />
            <ellipse cx={99} cy={26} rx={11} ry={15} fill={C.SKIN} stroke={C.OL} strokeWidth={5} />
            {/* wajah */}
            <ellipse cx={0} cy={8} rx={101} ry={93} fill={C.SKIN} stroke={C.OL} strokeWidth={6.5} />
            {/* fitur wajah */}
            <g transform={`translate(${featX} 0) scale(${sc} 1)`}>
              <ellipse cx={-64} cy={46} rx={18} ry={11} fill={C.BLUSH} opacity={0.62} />
              <ellipse cx={64} cy={46} rx={18} ry={11} fill={C.BLUSH} opacity={0.62} />
              <g transform="translate(-38 14)"><Eye kind={p.eyes} side={-1} blink={blink} /></g>
              <g transform="translate(38 14)"><Eye kind={p.eyes} side={1} blink={blink} /></g>
              <g transform="translate(-38 14)"><Brow kind={p.brows} side={-1} /></g>
              <g transform="translate(38 14)"><Brow kind={p.brows} side={1} /></g>
              <path d="M-4,38 Q0,42 4,38" stroke={C.OL} strokeWidth={3.4} fill="none" strokeLinecap="round" />
              <Mouth v={p.mouth} open={p.mouthOpen} />
              {p.sweat > 0.01 && (
                <g transform={`translate(88 -20) translate(0 ${p.sweat * 24})`} opacity={Math.min(1, 2 - p.sweat * 1.2)}>
                  <path d="M0,-18 C10,-4 12,6 0,12 C-12,6 -10,-4 0,-18Z" fill="#8FD4F2" stroke={C.OL} strokeWidth={3} />
                </g>
              )}
            </g>
            {/* poni & rambut depan */}
            <path
              d="M-103,14 C-112,-66 -62,-106 0,-106 C62,-106 112,-66 103,14 C98,-6 92,-22 80,-28 C64,-12 42,-28 24,-40 C10,-28 -10,-28 -24,-40 C-42,-28 -64,-12 -80,-28 C-92,-22 -98,-6 -103,14 Z"
              fill={C.HAIR} stroke={C.OL} strokeWidth={6} strokeLinejoin="round"
            />
            <path d="M-60,-84 Q-30,-100 -2,-96" stroke={C.HAIR_L} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.75} />
            <path d="M30,-76 Q60,-80 76,-58" stroke={C.HAIR_L} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.6} />
            <Tie side={-1} />
            <Tie side={1} />
            <Foam amt={p.foam} j={p.foamJ} f={p.frame} />
            {/* efek */}
            {p.excl > 0.01 && (
              <g transform={`translate(110 -120) scale(${p.excl}) rotate(10)`}>
                <text x={0} y={0} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={74} fill="#E5322D" stroke={C.WHITE} strokeWidth={9} paintOrder="stroke" textAnchor="middle">!</text>
              </g>
            )}
            {p.sparkle > 0.01 && (
              <g opacity={Math.min(1, p.sparkle * 2)}>
                <Star x={-120} y={-60} s={1.3 * p.sparkle} r={p.frame * 4} />
                <Star x={130} y={-100} s={1.6 * p.sparkle} r={-p.frame * 3} />
                <Star x={125} y={30} s={1 * p.sparkle} r={p.frame * 5} />
              </g>
            )}
          </g>

          <Arm s={shF} a={p.armF} hand={p.handF} id="F" />
          <Arm s={shN} a={p.armN} hand={p.handN} id="N" />
        </g>
      </g>
    </g>
  );
};
