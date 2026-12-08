import React from 'react';
import {HEIGHT, WIDTH} from './data';

const O = '#4A2C18';
const GROUND_Y = 985; // atas trotoar
const SIDEWALK_BOTTOM = 1090; // batas trotoar/jalan (caption berada di atas aspal)

const House: React.FC<{x: number; w: number; h: number; wall: string; roof: string}> = ({x, w, h, wall, roof}) => (
  <g>
    <rect x={x} y={GROUND_Y - h} width={w} height={h} fill={wall} stroke={O} strokeWidth={5} />
    <path d={`M${x - 14} ${GROUND_Y - h} L ${x + w / 2} ${GROUND_Y - h - 62} L ${x + w + 14} ${GROUND_Y - h} Z`} fill={roof} stroke={O} strokeWidth={5} strokeLinejoin="round" />
    <rect x={x + w * 0.12} y={GROUND_Y - h * 0.62} width={w * 0.26} height={h * 0.3} fill="#FFE8A3" stroke={O} strokeWidth={4} />
    <rect x={x + w * 0.58} y={GROUND_Y - h * 0.55} width={w * 0.26} height={h * 0.55} fill="#8B5E3C" stroke={O} strokeWidth={4} />
  </g>
);
const Tree: React.FC<{x: number; s?: number}> = ({x, s = 1}) => (
  <g>
    <rect x={x - 9 * s} y={GROUND_Y - 100 * s} width={18 * s} height={100 * s} fill="#8B5E3C" stroke={O} strokeWidth={4} />
    <circle cx={x} cy={GROUND_Y - 150 * s} r={62 * s} fill="#5DB06F" stroke={O} strokeWidth={5} />
    <circle cx={x - 30 * s} cy={GROUND_Y - 120 * s} r={38 * s} fill="#6CC27C" stroke={O} strokeWidth={4} />
  </g>
);

export const Background: React.FC<{progress: number; dim: number}> = ({progress, dim}) => {
  const far = -((progress * 720) % 720);
  const near = -((progress * 1440) % 720);
  const tiles = (x0: number, el: React.ReactNode, key: string) => (
    <g key={key}>
      <g transform={`translate(${x0} 0)`}>{el}</g>
      <g transform={`translate(${x0 + 720} 0)`}>{el}</g>
    </g>
  );

  const farLayer = (
    <>
      <House x={20} w={140} h={118} wall="#F3D9B5" roof="#C0503A" />
      <Tree x={215} />
      <House x={270} w={160} h={165} wall="#F6C7B6" roof="#9C3A2C" />
      <House x={470} w={130} h={132} wall="#BFE0E8" roof="#C0503A" />
      <Tree x={660} s={0.85} />
    </>
  );
  const nearLayer = (
    <>
      {/* pagar kayu */}
      {Array.from({length: 7}).map((_, i) => (
        <rect key={i} x={10 + i * 38} y={GROUND_Y - 46} width={22} height={46} rx={4} fill="#D9A066" stroke={O} strokeWidth={4} />
      ))}
      <rect x={4} y={GROUND_Y - 36} width={270} height={10} fill="#C98A52" stroke={O} strokeWidth={3} />
      {/* tiang lampu */}
      <rect x={452} y={GROUND_Y - 330} width={14} height={330} fill="#6B6B73" stroke={O} strokeWidth={4} />
      <path d={`M459 ${GROUND_Y - 330} q 0 -26 34 -26`} fill="none" stroke="#6B6B73" strokeWidth={10} strokeLinecap="round" />
      <circle cx={500} cy={GROUND_Y - 352} r={16} fill="#FFE27A" stroke={O} strokeWidth={4} />
      {/* tiang pink kecil seperti di referensi */}
      <rect x={600} y={GROUND_Y - 200} width={58} height={200} rx={26} fill="#F28BB6" stroke={O} strokeWidth={5} />
    </>
  );

  return (
    <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} style={{position: 'absolute', left: 0, top: 0}}>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F59A55" />
          <stop offset="0.55" stopColor="#FBC38A" />
          <stop offset="1" stopColor="#FFE5B8" />
        </linearGradient>
      </defs>
      <rect width={WIDTH} height={HEIGHT} fill="url(#sky)" />
      <circle cx={585} cy={190} r={118} fill="#FFE4A0" opacity={0.45} />
      <circle cx={585} cy={190} r={78} fill="#FFD66B" />
      <g opacity={0.8} fill="#FFF3DC">
        <ellipse cx={130} cy={150} rx={80} ry={24} />
        <ellipse cx={175} cy={134} rx={50} ry={22} />
        <ellipse cx={400} cy={300} rx={70} ry={20} />
        <ellipse cx={440} cy={288} rx={42} ry={18} />
      </g>
      {tiles(far, farLayer, 'far')}
      {/* trotoar */}
      <rect x={0} y={GROUND_Y} width={WIDTH} height={SIDEWALK_BOTTOM - GROUND_Y} fill="#EBCB9B" />
      {Array.from({length: 13}).map((_, i) => (
        <rect key={i} x={((i * 120 + far) % 840 + 840) % 840 - 120} y={GROUND_Y} width={4} height={SIDEWALK_BOTTOM - GROUND_Y} fill="#C9A672" />
      ))}
      <rect x={0} y={GROUND_Y} width={WIDTH} height={6} fill={O} opacity={0.55} />
      {tiles(near, nearLayer, 'near')}
      {/* jalan */}
      <rect x={0} y={SIDEWALK_BOTTOM} width={WIDTH} height={HEIGHT - SIDEWALK_BOTTOM} fill="#6F6F76" />
      <rect x={0} y={SIDEWALK_BOTTOM} width={WIDTH} height={8} fill={O} opacity={0.6} />
      {Array.from({length: 8}).map((_, i) => (
        <rect key={i} x={((i * 120 + far) % 960 + 960) % 960 - 120} y={1236} width={70} height={9} rx={4} fill="#E9E3D2" opacity={0.75} />
      ))}
      {/* redup / "layar gelap gulita" */}
      <rect width={WIDTH} height={HEIGHT} fill="#0C0F2E" opacity={dim} />
      {/* bayangan Boneng */}
      <ellipse cx={WIDTH / 2} cy={1068} rx={200} ry={20} fill="#000" opacity={0.2} />
    </svg>
  );
};
