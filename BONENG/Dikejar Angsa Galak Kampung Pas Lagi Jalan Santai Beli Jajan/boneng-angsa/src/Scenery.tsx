import React from 'react';
import {H, W} from './utils';

const OL = '#4A2C18';

export type Palette = {
  skyTop: string;
  skyBottom: string;
  sun?: string;
  hill: string;
  hillFar: string;
  walls: string[];
  roof: string;
  roofDark: string;
  road: string;
  roadEdge: string;
  strip: string; // jalur rumput / paving di depan rumah
  foliage: string;
  foliageDark: string;
  wall: string; // pagar tembok
  wallCap: string;
  bloom: string;
};

export const PALETTES: Record<'morning' | 'sunny' | 'dash' | 'fence' | 'pastel', Palette> = {
  morning: {
    skyTop: '#FFD9A8', skyBottom: '#FFF3D6', sun: '#FFB347', hill: '#9CC98A', hillFar: '#C6DDB0',
    walls: ['#F6E3B4', '#BFE3D6', '#F4C9B5', '#D9E6F2'], roof: '#C8553D', roofDark: '#A4402D',
    road: '#D8B88C', roadEdge: '#BE9A6C', strip: '#8DC06B', foliage: '#4FA05A', foliageDark: '#37813F',
    wall: '#EADFC8', wallCap: '#CDBB98', bloom: '#E0407F',
  },
  sunny: {
    skyTop: '#7CCBF2', skyBottom: '#DDF3FF', sun: '#FFE066', hill: '#7FBF74', hillFar: '#AEDCA8',
    walls: ['#FBE7B0', '#CDEBDD', '#F8CFC0', '#DCEBFA'], roof: '#D0583E', roofDark: '#A7412E',
    road: '#DDBE92', roadEdge: '#C29F72', strip: '#7DBB5E', foliage: '#3F9B52', foliageDark: '#2E7B40',
    wall: '#F0E6D0', wallCap: '#D3C2A0', bloom: '#E0407F',
  },
  dash: {
    skyTop: '#FFC98A', skyBottom: '#FFEFC9', sun: '#FF9F43', hill: '#8DBB6C', hillFar: '#BFD79A',
    walls: ['#F4DDA6', '#C6E0CF', '#F2BFA9', '#D3E0EE'], roof: '#C24D37', roofDark: '#9C3A29',
    road: '#D4B186', roadEdge: '#B89466', strip: '#79B35B', foliage: '#47974F', foliageDark: '#347A3C',
    wall: '#E8DCC2', wallCap: '#C9B692', bloom: '#E0407F',
  },
  fence: {
    skyTop: '#8AD3F5', skyBottom: '#E3F6FF', sun: '#FFE066', hill: '#7FBF74', hillFar: '#B0DEA9',
    walls: ['#FBE7B0', '#CDEBDD', '#F8CFC0', '#DCEBFA'], roof: '#D0583E', roofDark: '#A7412E',
    road: '#D9BB90', roadEdge: '#BF9D70', strip: '#7DBB5E', foliage: '#3F9B52', foliageDark: '#2E7B40',
    wall: '#EFE4CC', wallCap: '#CDBB98', bloom: '#E0407F',
  },
  pastel: {
    skyTop: '#C9B8F5', skyBottom: '#FFE3EE', sun: '#FFF0A8', hill: '#A9D3A0', hillFar: '#D3E6CC',
    walls: ['#FDEBC4', '#D6F0E4', '#FBD8CB', '#E4EEFA'], roof: '#D8654C', roofDark: '#B04B36',
    road: '#E2C7A0', roadEdge: '#C9A97D', strip: '#8CC76E', foliage: '#52AA62', foliageDark: '#3C8A4B',
    wall: '#F4EAD6', wallCap: '#D6C4A2', bloom: '#E0407F',
  },
};

const mod = (n: number, m: number) => ((n % m) + m) % m;

/** Gambar satu "ubin" selebar W yang diulang untuk efek parallax tak terhingga. */
const Tile: React.FC<{offset: number; children: React.ReactNode}> = ({offset, children}) => {
  const o = -mod(offset, W);
  return (
    <>
      <g transform={`translate(${o},0)`}>{children}</g>
      <g transform={`translate(${o + W},0)`}>{children}</g>
    </>
  );
};

const Cloud: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} fill="#fff" opacity={0.92}>
    <ellipse cx={0} cy={0} rx={90} ry={34} />
    <ellipse cx={-50} cy={-18} rx={48} ry={34} />
    <ellipse cx={26} cy={-30} rx={58} ry={40} />
  </g>
);

const Hills: React.FC<{p: Palette; base: number; scroll: number}> = ({p, base, scroll}) => (
  <>
    <Tile offset={scroll * 0.06}>
      <path d={`M0,${base - 130} C140,${base - 230} 300,${base - 210} 430,${base - 140} C560,${base - 70} 700,${base - 230} 860,${base - 220} C960,${base - 214} 1030,${base - 170} 1080,${base - 130} L1080,${base + 40} L0,${base + 40} Z`} fill={p.hillFar} />
    </Tile>
    <Tile offset={scroll * 0.12}>
      <path d={`M0,${base - 60} C120,${base - 140} 240,${base - 130} 360,${base - 70} C500,${base - 10} 640,${base - 140} 780,${base - 120} C900,${base - 104} 1000,${base - 60} 1080,${base - 60} L1080,${base + 40} L0,${base + 40} Z`} fill={p.hill} />
    </Tile>
  </>
);

const Palm: React.FC<{x: number; base: number; h: number; p: Palette}> = ({x, base, h, p}) => (
  <g transform={`translate(${x},${base})`}>
    <path d={`M-8,0 Q${-18},${-h * 0.5} 6,${-h}`} stroke={OL} strokeWidth={30} strokeLinecap="round" fill="none" />
    <path d={`M-8,0 Q${-18},${-h * 0.5} 6,${-h}`} stroke="#B98A5A" strokeWidth={18} strokeLinecap="round" fill="none" />
    <g transform={`translate(6,${-h})`}>
      {[-150, -110, -70, -30, 10, 50].map((a, i) => (
        <g key={i} transform={`rotate(${a + 90})`}>
          <path d="M0,0 C30,-30 90,-40 150,-6 C96,-16 40,-6 0,6 Z" fill={i % 2 ? p.foliage : p.foliageDark} stroke={OL} strokeWidth={5} strokeLinejoin="round" />
        </g>
      ))}
      <circle cx={-8} cy={10} r={11} fill="#8C5A32" stroke={OL} strokeWidth={4} />
      <circle cx={10} cy={14} r={11} fill="#8C5A32" stroke={OL} strokeWidth={4} />
    </g>
  </g>
);

const Banana: React.FC<{x: number; base: number; s: number; p: Palette}> = ({x, base, s, p}) => (
  <g transform={`translate(${x},${base}) scale(${s})`}>
    {[-52, -28, 0, 26, 50].map((a, i) => (
      <g key={i} transform={`rotate(${a})`}>
        <path d="M0,0 C-34,-80 -26,-190 0,-250 C28,-190 34,-80 0,0 Z" fill={i % 2 ? p.foliage : p.foliageDark} stroke={OL} strokeWidth={6} strokeLinejoin="round" />
        <path d="M0,-6 L0,-236" stroke={OL} strokeWidth={4} opacity={0.5} />
      </g>
    ))}
  </g>
);

const Pot: React.FC<{x: number; y: number; s?: number; p: Palette}> = ({x, y, s = 1, p}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[-34, -12, 12, 34].map((a, i) => (
      <path key={i} transform={`rotate(${a})`} d="M0,-36 C-26,-70 -16,-112 0,-134 C16,-112 26,-70 0,-36 Z" fill={i % 2 ? p.foliage : p.foliageDark} stroke={OL} strokeWidth={5} strokeLinejoin="round" />
    ))}
    <path d="M-44,-44 L44,-44 L34,0 L-34,0 Z" fill="#D9774E" stroke={OL} strokeWidth={7} strokeLinejoin="round" />
    <rect x={-50} y={-58} width={100} height={20} rx={6} fill="#E88B60" stroke={OL} strokeWidth={7} />
  </g>
);

type HouseSpec = {x: number; w: number; h: number; wall: number; door: number; win: boolean};
const NEAR: HouseSpec[] = [
  {x: 10, w: 380, h: 330, wall: 0, door: 1, win: true},
  {x: 400, w: 310, h: 390, wall: 1, door: 0, win: true},
  {x: 720, w: 350, h: 340, wall: 2, door: 1, win: true},
];
const FAR: HouseSpec[] = [
  {x: 0, w: 250, h: 200, wall: 3, door: 0, win: false},
  {x: 270, w: 300, h: 250, wall: 0, door: 1, win: true},
  {x: 600, w: 220, h: 190, wall: 2, door: 0, win: false},
  {x: 840, w: 240, h: 230, wall: 1, door: 1, win: true},
];

const House: React.FC<{h: HouseSpec; base: number; p: Palette; detail: boolean; k: number}> = ({h, base, p, detail, k}) => {
  const top = base - h.h;
  const sw = detail ? 7 : 4;
  const roofH = h.w * 0.26;
  return (
    <g>
      <rect x={h.x} y={top} width={h.w} height={h.h} fill={p.walls[h.wall % p.walls.length]} stroke={OL} strokeWidth={sw} />
      {/* atap genteng */}
      <path d={`M${h.x - 22},${top + 6} L${h.x + h.w * 0.16},${top - roofH} L${h.x + h.w * 0.84},${top - roofH} L${h.x + h.w + 22},${top + 6} Z`} fill={p.roof} stroke={OL} strokeWidth={sw} strokeLinejoin="round" />
      {detail &&
        [0.25, 0.5, 0.75].map((f, i) => (
          <path key={i} d={`M${h.x - 22 + (h.w + 44) * 0.12 * f * 2},${top + 6 - (roofH + 0) * f * 0.0} L${h.x + h.w * 0.16 + (h.w * 0.68) * f},${top - roofH}`} stroke={p.roofDark} strokeWidth={4} opacity={0.6} />
        ))}
      {detail && (
        <path d={`M${h.x - 10},${top - roofH * 0.34} L${h.x + h.w + 10},${top - roofH * 0.34} M${h.x + 8},${top - roofH * 0.68} L${h.x + h.w - 8},${top - roofH * 0.68}`} stroke={p.roofDark} strokeWidth={5} opacity={0.55} />
      )}
      {/* pintu */}
      <rect x={h.x + h.w * 0.62} y={base - h.h * 0.52} width={h.w * 0.2} height={h.h * 0.52} rx={6} fill={['#6C8EAD', '#B5654A'][h.door]} stroke={OL} strokeWidth={sw} />
      {detail && <circle cx={h.x + h.w * 0.62 + h.w * 0.15} cy={base - h.h * 0.26} r={5} fill="#F4D03F" stroke={OL} strokeWidth={2} />}
      {/* jendela */}
      {h.win && (
        <g>
          <rect x={h.x + h.w * 0.12} y={base - h.h * 0.72} width={h.w * 0.28} height={h.h * 0.3} rx={6} fill="#BDE6F5" stroke={OL} strokeWidth={sw} />
          {detail && (
            <path d={`M${h.x + h.w * 0.26},${base - h.h * 0.72} v${h.h * 0.3} M${h.x + h.w * 0.12},${base - h.h * 0.57} h${h.w * 0.28}`} stroke={OL} strokeWidth={4} />
          )}
          {detail && <rect x={h.x + h.w * 0.07} y={base - h.h * 0.74} width={h.w * 0.05} height={h.h * 0.34} fill="#5E9C7A" stroke={OL} strokeWidth={4} />}
          {detail && <rect x={h.x + h.w * 0.4} y={base - h.h * 0.74} width={h.w * 0.05} height={h.h * 0.34} fill="#5E9C7A" stroke={OL} strokeWidth={4} />}
        </g>
      )}
      {detail && k % 2 === 0 && <Pot x={h.x + h.w * 0.18} y={base} s={0.6} p={p} />}
    </g>
  );
};

export type Scene = {
  pal: keyof typeof PALETTES;
  scroll: number;
  frame: number;
  /** pagar tembok di depan rumah (adegan 4 & 5) */
  fence?: boolean;
  blur?: number;
};

export const WALL_TOP = 1270;
export const WALL_BASE = 1482;
export const STRIP_TOP = 1262;
export const ROAD_TOP = 1346;

export const Bougainvillea: React.FC<{x: number; y: number; s?: number; p: Palette}> = ({x, y, s = 1, p}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[[-60, -10, 40], [-20, -40, 46], [24, -22, 44], [66, -4, 36], [0, 6, 38], [-40, 18, 30], [48, 22, 30]].map(([cx, cy, r], i) => (
      <g key={i}>
        <circle cx={cx} cy={cy} r={r} fill={i % 3 === 0 ? p.foliageDark : p.foliage} stroke={OL} strokeWidth={5} />
      </g>
    ))}
    {[[-62, -22], [-26, -52], [14, -48], [40, -18], [70, -12], [-8, -8], [-44, 6], [30, 14], [-70, 8], [56, 30], [0, 26]].map(([cx, cy], i) => (
      <g key={i} transform={`translate(${cx},${cy})`}>
        <circle r={11} fill={i % 2 ? p.bloom : '#F58BB5'} stroke={OL} strokeWidth={3} />
        <circle r={4} fill="#FFE57A" />
      </g>
    ))}
  </g>
);

export const Village: React.FC<Scene> = ({pal, scroll, frame, fence = false, blur = 0}) => {
  const p = PALETTES[pal];
  const houseBase = fence ? WALL_TOP + 40 : STRIP_TOP;
  const farBase = houseBase - 18;
  const roadTop = fence ? WALL_BASE : ROAD_TOP;
  return (
    <svg
      width={W}
      height={H}
      viewBox={`0 0 ${W} ${H}`}
      style={{position: 'absolute', left: 0, top: 0, filter: blur ? `blur(${blur}px)` : undefined}}
    >
      <defs>
        <linearGradient id={`sky-${pal}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.skyTop} />
          <stop offset="1" stopColor={p.skyBottom} />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={W} height={H} fill={`url(#sky-${pal})`} />
      {p.sun && <circle cx={820} cy={430} r={110} fill={p.sun} opacity={0.9} />}
      <g>
        <Cloud x={mod(150 - frame * 0.25, W + 300) - 150} y={560} s={1.1} />
        <Cloud x={mod(700 - frame * 0.18, W + 300) - 150} y={760} s={0.8} />
        <Cloud x={mod(420 - frame * 0.3, W + 300) - 150} y={400} s={0.9} />
      </g>
      <Hills p={p} base={farBase - 180} scroll={scroll} />
      {/* pohon kelapa jauh */}
      <Tile offset={scroll * 0.3}>
        <Palm x={180} base={farBase - 120} h={420} p={p} />
        <Palm x={760} base={farBase - 120} h={360} p={p} />
      </Tile>
      {/* rumah jauh */}
      <Tile offset={scroll * 0.45}>
        <g opacity={0.85}>
          {FAR.map((h, i) => (
            <House key={i} h={h} base={farBase - 50} p={p} detail={false} k={i} />
          ))}
        </g>
      </Tile>
      {/* rumah dekat */}
      <Tile offset={scroll * 0.85}>
        {NEAR.map((h, i) => (
          <House key={i} h={h} base={houseBase} p={p} detail k={i} />
        ))}
        <Banana x={395} base={houseBase + 4} s={1} p={p} />
        <Banana x={1045} base={houseBase + 4} s={0.85} p={p} />
      </Tile>
      {/* jalur depan rumah */}
      {!fence && (
        <g>
          <rect x={0} y={STRIP_TOP} width={W} height={ROAD_TOP - STRIP_TOP + 8} fill={p.strip} stroke={OL} strokeWidth={6} />
          <Tile offset={scroll * 1.0}>
            {[90, 330, 570, 810].map((x, i) => (
              <Pot key={i} x={x} y={STRIP_TOP + 62} s={0.8} p={p} />
            ))}
          </Tile>
        </g>
      )}
      {/* pagar tembok */}
      {fence && (
        <g>
          <rect x={-10} y={WALL_TOP} width={W + 20} height={WALL_BASE - WALL_TOP} fill={p.wall} stroke={OL} strokeWidth={8} />
          <rect x={-10} y={WALL_TOP - 6} width={W + 20} height={34} fill={p.wallCap} stroke={OL} strokeWidth={8} />
          <Tile offset={scroll * 1.0}>
            {[0, 360, 720].map((x, i) => (
              <g key={i}>
                <rect x={x + 10} y={WALL_TOP + 28} width={26} height={WALL_BASE - WALL_TOP - 28} fill={p.wallCap} opacity={0.55} stroke={OL} strokeWidth={4} />
                <rect x={x + 120} y={WALL_TOP + 70} width={160} height={90} rx={10} fill="none" stroke={p.wallCap} strokeWidth={8} opacity={0.8} />
              </g>
            ))}
          </Tile>
        </g>
      )}
      {/* jalan */}
      <rect x={0} y={roadTop} width={W} height={H - roadTop} fill={p.road} />
      <rect x={0} y={roadTop} width={W} height={18} fill={p.roadEdge} stroke={OL} strokeWidth={5} />
      <Tile offset={scroll * 1.0}>
        {[0, 270, 540, 810].map((x, i) => (
          <g key={i} opacity={0.5}>
            <ellipse cx={x + 90} cy={roadTop + 150 + (i % 2) * 60} rx={46} ry={11} fill={p.roadEdge} />
            <ellipse cx={x + 190} cy={roadTop + 330 + (i % 3) * 50} rx={30} ry={8} fill={p.roadEdge} />
            <ellipse cx={x + 60} cy={roadTop + 520 + (i % 2) * 70} rx={60} ry={13} fill={p.roadEdge} />
          </g>
        ))}
      </Tile>
    </svg>
  );
};
