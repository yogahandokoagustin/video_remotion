import React from 'react';
import {HEIGHT, WIDTH} from './data';

const O = '#4A2C18';
const FLOOR_Y = 985; // lantai toko (kaki Boneng menapak di sini)
const FRONT_Y = 1090; // lantai depan (area caption)
const COUNTER_X = 500; // posisi dunia
const DOOR_X = 1050; // pusat pintu keluar (dunia)

const PRODUCT_COLORS = ['#F26D5B', '#FFC93C', '#4FB0C6', '#7BC47F', '#E58BB5', '#FF9F43', '#9B8CE0'];

const ShelfUnit: React.FC<{x: number; seed: number}> = ({x, seed}) => (
  <g transform={`translate(${x} 0)`}>
    <rect x={10} y={560} width={300} height={FLOOR_Y - 560} fill="#C98A52" stroke={O} strokeWidth={5} />
    <rect x={22} y={572} width={276} height={FLOOR_Y - 586} fill="#9C6A3F" />
    {[0, 1, 2].map((row) => {
      const y = 640 + row * 110;
      return (
        <g key={row}>
          {Array.from({length: 6}).map((_, i) => {
            const c = PRODUCT_COLORS[(seed * 3 + row * 2 + i) % PRODUCT_COLORS.length];
            const h = 40 + ((seed + i * 7 + row * 3) % 4) * 8;
            return <rect key={i} x={30 + i * 44} y={y + 62 - h} width={36} height={h} rx={5} fill={c} stroke={O} strokeWidth={3.5} />;
          })}
          <rect x={16} y={y + 62} width={288} height={12} fill="#E4B27A" stroke={O} strokeWidth={4} />
        </g>
      );
    })}
  </g>
);

const Cashier: React.FC<{t: number}> = ({t}) => {
  const bob = 3 * Math.sin(t * 3);
  return (
    <g transform={`translate(${COUNTER_X} 0)`}>
      {/* kasir di belakang meja */}
      <g transform={`translate(150 ${bob})`}>
        <rect x={-46} y={850} width={92} height={60} rx={16} fill="#E5383B" stroke={O} strokeWidth={5} />
        <circle cx={0} cy={800} r={48} fill="#F2C09A" stroke={O} strokeWidth={5} />
        <path d="M-50 790 Q -52 744 0 744 Q 52 744 50 790 Q 30 770 0 772 Q -30 770 -50 790 Z" fill="#2A1810" stroke={O} strokeWidth={4} />
        <circle cx={0} cy={738} r={18} fill="#2A1810" stroke={O} strokeWidth={4} />
        <path d="M-26 796 Q -18 784 -10 796 M10 796 Q 18 784 26 796" fill="none" stroke={O} strokeWidth={5} strokeLinecap="round" />
        <path d="M-22 812 Q 0 838 22 812 Z" fill="#fff" stroke={O} strokeWidth={4} strokeLinejoin="round" />
        <ellipse cx={-34} cy={812} rx={11} ry={7} fill="#F08A80" opacity={0.7} />
        <ellipse cx={34} cy={812} rx={11} ry={7} fill="#F08A80" opacity={0.7} />
      </g>
      {/* meja kasir */}
      <rect x={0} y={880} width={240} height={FLOOR_Y - 880} fill="#7FB7C9" stroke={O} strokeWidth={5} />
      <rect x={-8} y={868} width={256} height={20} rx={6} fill="#F3D9B5" stroke={O} strokeWidth={5} />
      <rect x={24} y={830} width={64} height={40} rx={6} fill="#4A4E69" stroke={O} strokeWidth={4} />
      <rect x={34} y={838} width={44} height={14} fill="#9BE0A8" />
    </g>
  );
};

const Door: React.FC<{t: number}> = ({t}) => (
  <g transform={`translate(${DOOR_X} 0)`}>
    <rect x={-150} y={430} width={300} height={FLOOR_Y - 430} fill="#FFE9C7" />
    <rect x={-120} y={500} width={240} height={FLOOR_Y - 500} fill="#FFF6D6" stroke={O} strokeWidth={7} />
    <rect x={-106} y={514} width={100} height={FLOOR_Y - 530} fill="#BEE6F2" stroke={O} strokeWidth={4} />
    <rect x={6} y={514} width={100} height={FLOOR_Y - 530} fill="#BEE6F2" stroke={O} strokeWidth={4} />
    <path d="M-90 560 L -40 520 M-90 640 L -20 560" stroke="#fff" strokeWidth={8} opacity={0.7} strokeLinecap="round" />
    <rect x={-70} y={444} width={140} height={44} rx={8} fill="#2E9B5B" stroke={O} strokeWidth={5} />
    <text x={0} y={476} fontSize={26} fontFamily="'Poppins', Arial" fontWeight={700} fill="#fff" textAnchor="middle" opacity={0.7 + 0.3 * Math.sin(t * 5)}>keluar</text>
    <rect x={-120} y={FLOOR_Y - 4} width={240} height={10} fill="#FFD66B" opacity={0.8} />
  </g>
);

export const Background: React.FC<{worldX: number; t: number}> = ({worldX, t}) => {
  const first = Math.floor(worldX / 340) - 1;
  const units = [first, first + 1, first + 2, first + 3];
  return (
    <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} style={{position: 'absolute', left: 0, top: 0}}>
      <defs>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE0B0" />
          <stop offset="1" stopColor="#FFF1D6" />
        </linearGradient>
      </defs>
      <rect width={WIDTH} height={HEIGHT} fill="url(#wall)" />
      {/* lampu & papan promo menggantung (paralaks ringan) */}
      {[0, 1, 2, 3].map((i) => {
        const x = ((i * 300 - worldX * 0.6) % 1200 + 1200) % 1200 - 200;
        return (
          <g key={i}>
            <rect x={x} y={0} width={120} height={14} rx={7} fill="#FFFBE6" stroke={O} strokeWidth={3} opacity={0.9} />
            <line x1={x + 20} y1={14} x2={x + 20} y2={150} stroke={O} strokeWidth={3} />
            <line x1={x + 100} y1={14} x2={x + 100} y2={150} stroke={O} strokeWidth={3} />
            <rect x={x} y={150} width={120} height={46} rx={8} fill={['#FFD23F', '#F26D5B', '#4FB0C6', '#7BC47F'][i]} stroke={O} strokeWidth={4} />
            <text x={x + 60} y={182} fontSize={22} fontFamily="'Poppins', Arial" fontWeight={700} fill="#fff" stroke={O} strokeWidth={3} paintOrder="stroke" textAnchor="middle">{['promo', 'diskon', 'baru!', 'hemat'][i]}</text>
          </g>
        );
      })}
      <g transform={`translate(${-worldX} 0)`}>
        {units.map((u) => (u * 340 > DOOR_X - 340 && u * 340 < DOOR_X + 180 ? null : <ShelfUnit key={u} x={u * 340} seed={((u % 7) + 7) % 7} />))}
        <Cashier t={t} />
        <Door t={t} />
      </g>
      {/* lantai */}
      <rect x={0} y={FLOOR_Y} width={WIDTH} height={FRONT_Y - FLOOR_Y} fill="#E8D3AE" />
      {Array.from({length: 9}).map((_, i) => (
        <rect key={i} x={((i * 110 - worldX) % 990 + 990) % 990 - 110} y={FLOOR_Y} width={4} height={FRONT_Y - FLOOR_Y} fill="#C9AC7C" />
      ))}
      <rect x={0} y={FLOOR_Y} width={WIDTH} height={6} fill={O} opacity={0.55} />
      <rect x={0} y={FRONT_Y} width={WIDTH} height={HEIGHT - FRONT_Y} fill="#7A6A5E" />
      <rect x={0} y={FRONT_Y} width={WIDTH} height={8} fill={O} opacity={0.6} />
      <ellipse cx={WIDTH / 2} cy={1068} rx={200} ry={20} fill="#000" opacity={0.2} />
    </svg>
  );
};
