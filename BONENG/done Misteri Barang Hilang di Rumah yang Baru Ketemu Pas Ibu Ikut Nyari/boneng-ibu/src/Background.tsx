import React from 'react';
import {HEIGHT, WIDTH, ibuPointing, ibuWorldX, scissorsAlpha, spotAlpha, worldX as wx} from './data';

const O = '#4A2C18';
const FLOOR_Y = 985; // lantai kamar (kaki Boneng menapak di sini)
const FRONT_Y = 1090; // lantai depan (area caption)
const DESK_X = 520;
const DOOR_X = 1100;

const Bed: React.FC = () => (
  <g transform="translate(20 0)">
    {/* kolong kasur */}
    <rect x={10} y={930} width={260} height={55} fill="#3B2A1E" />
    <rect x={0} y={780} width={290} height={150} rx={14} fill="#8B5E3C" stroke={O} strokeWidth={6} />
    <rect x={10} y={790} width={270} height={52} rx={12} fill="#4FB0C6" stroke={O} strokeWidth={5} />
    {[40, 100, 160, 220].map((x) => <circle key={x} cx={x} cy={816} r={10} fill="#BEE6F2" opacity={0.8} />)}
    <rect x={14} y={756} width={96} height={42} rx={16} fill="#FFFDF5" stroke={O} strokeWidth={5} />
    <rect x={-8} y={700} width={22} height={230} rx={8} fill="#6F4A2B" stroke={O} strokeWidth={5} />
    <rect x={276} y={760} width={22} height={170} rx={8} fill="#6F4A2B" stroke={O} strokeWidth={5} />
  </g>
);
const Closet: React.FC = () => (
  <g transform="translate(330 0)">
    <rect x={0} y={520} width={170} height={FLOOR_Y - 520} rx={8} fill="#B7824F" stroke={O} strokeWidth={6} />
    <rect x={10} y={532} width={74} height={FLOOR_Y - 556} fill="#CF9A62" stroke={O} strokeWidth={4} />
    <rect x={88} y={532} width={74} height={FLOOR_Y - 556} fill="#CF9A62" stroke={O} strokeWidth={4} />
    <circle cx={74} cy={760} r={7} fill="#FFD66B" stroke={O} strokeWidth={3} />
    <circle cx={98} cy={760} r={7} fill="#FFD66B" stroke={O} strokeWidth={3} />
    {/* baju menjuntai */}
    <path d="M84 960 q 20 -10 40 4 l -4 21 H 84 Z" fill="#E58BB5" stroke={O} strokeWidth={4} />
  </g>
);
const Backpack: React.FC = () => (
  <g transform="translate(470 0)">
    <path d="M0 985 Q -4 925 34 920 Q 72 925 68 985 Z" fill="#7B6CE0" stroke={O} strokeWidth={5} />
    <rect x={14} y={946} width={40} height={26} rx={6} fill="#5A4CC0" stroke={O} strokeWidth={4} />
  </g>
);
const Window: React.FC = () => (
  <g transform="translate(560 0)">
    <rect x={0} y={470} width={150} height={220} rx={8} fill="#BEE6F2" stroke={O} strokeWidth={6} />
    <line x1={75} y1={470} x2={75} y2={690} stroke={O} strokeWidth={5} />
    <line x1={0} y1={580} x2={150} y2={580} stroke={O} strokeWidth={5} />
    <path d="M-14 460 H 60 Q 40 560 56 700 H -14 Z M164 460 H 90 Q 110 560 94 700 H 164 Z" fill="#F48FB1" stroke={O} strokeWidth={5} opacity={0.95} />
  </g>
);
const Desk: React.FC<{t: number}> = ({t}) => {
  const sa = scissorsAlpha(t);
  return (
    <g transform={`translate(${DESK_X} 0)`}>
      <rect x={14} y={915} width={16} height={70} fill="#8B5E3C" stroke={O} strokeWidth={4} />
      <rect x={190} y={915} width={16} height={70} fill="#8B5E3C" stroke={O} strokeWidth={4} />
      <rect x={0} y={896} width={220} height={22} rx={6} fill="#CF9A62" stroke={O} strokeWidth={5} />
      {/* buku & gelas pensil */}
      <rect x={20} y={868} width={60} height={14} fill="#F26D5B" stroke={O} strokeWidth={3.5} />
      <rect x={24} y={854} width={52} height={14} fill="#4FB0C6" stroke={O} strokeWidth={3.5} />
      <rect x={172} y={860} width={28} height={36} rx={5} fill="#FFC93C" stroke={O} strokeWidth={4} />
      <line x1={180} y1={860} x2={176} y2={838} stroke="#E5383B" strokeWidth={5} strokeLinecap="round" />
      <line x1={190} y1={860} x2={194} y2={836} stroke="#3B82F6" strokeWidth={5} strokeLinecap="round" />
      {/* gunting: nyata / garis putus-putus saat invisible */}
      <g transform="translate(112 884) rotate(-8)">
        <g opacity={Math.max(sa, 0)}>
          <path d="M0 0 L 46 -8 M0 0 L 46 8" stroke="#C9CED8" strokeWidth={8} strokeLinecap="round" />
          <path d="M0 0 L 46 -8 M0 0 L 46 8" stroke={O} strokeWidth={2.5} strokeLinecap="round" />
          <circle cx={-14} cy={-10} r={11} fill="none" stroke="#E5383B" strokeWidth={6} />
          <circle cx={-14} cy={10} r={11} fill="none" stroke="#E5383B" strokeWidth={6} />
        </g>
        {t >= 22.23 && sa < 1 && (
          <g opacity={0.8} fill="none" stroke="#3B82F6" strokeWidth={3} strokeDasharray="5 5">
            <path d="M0 0 L 46 -8 M0 0 L 46 8" />
            <circle cx={-14} cy={-10} r={11} />
            <circle cx={-14} cy={10} r={11} />
          </g>
        )}
      </g>
    </g>
  );
};
const Door: React.FC = () => (
  <g transform={`translate(${DOOR_X} 0)`}>
    <rect x={0} y={470} width={170} height={FLOOR_Y - 470} fill="#FFF8D8" stroke={O} strokeWidth={7} />
    <rect x={0} y={470} width={170} height={FLOOR_Y - 470} fill="#FFE9A8" opacity={0.5} />
    <rect x={-10} y={456} width={190} height={20} rx={5} fill="#8B5E3C" stroke={O} strokeWidth={5} />
  </g>
);

const Ibu: React.FC<{t: number}> = ({t}) => {
  const x = ibuWorldX(t);
  const moving = Math.abs(ibuWorldX(t + 0.03) - x) > 0.05;
  const bob = moving ? 9 * Math.abs(Math.sin(t * 12)) : 1.5 * Math.sin(t * 2);
  const pointing = ibuPointing(t);
  return (
    <g transform={`translate(${x} ${-bob})`}>
      {/* kaki & sandal */}
      <rect x={-26} y={940} width={18} height={40} fill="#F2C09A" stroke={O} strokeWidth={4} />
      <rect x={8} y={940} width={18} height={40} fill="#F2C09A" stroke={O} strokeWidth={4} />
      <ellipse cx={-17} cy={984} rx={20} ry={8} fill="#4A78B8" stroke={O} strokeWidth={4} />
      <ellipse cx={17} cy={984} rx={20} ry={8} fill="#4A78B8" stroke={O} strokeWidth={4} />
      {/* daster batik */}
      <path d="M-46 790 H 46 L 64 946 H -64 Z" fill="#F48FB1" stroke={O} strokeWidth={6} strokeLinejoin="round" />
      {[[-24, 840], [10, 870], [-8, 910], [30, 826], [-38, 900]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={8} fill="#FFE3EC" opacity={0.9} />)}
      {/* lengan */}
      {pointing ? (
        <>
          <path d="M-44 806 L -118 790" stroke={O} strokeWidth={26} strokeLinecap="round" />
          <path d="M-44 806 L -118 790" stroke="#F2C09A" strokeWidth={14} strokeLinecap="round" />
          <circle cx={-124} cy={789} r={13} fill="#F2C09A" stroke={O} strokeWidth={4} />
        </>
      ) : (
        <>
          <path d="M-44 806 Q -64 850 -56 892" stroke={O} strokeWidth={26} strokeLinecap="round" fill="none" />
          <path d="M-44 806 Q -64 850 -56 892" stroke="#F2C09A" strokeWidth={14} strokeLinecap="round" fill="none" />
        </>
      )}
      <path d="M44 806 Q 64 850 56 892" stroke={O} strokeWidth={26} strokeLinecap="round" fill="none" />
      <path d="M44 806 Q 64 850 56 892" stroke="#F2C09A" strokeWidth={14} strokeLinecap="round" fill="none" />
      {/* kepala + sanggul */}
      <circle cx={0} cy={724} r={54} fill="#F2C09A" stroke={O} strokeWidth={6} />
      <path d="M-56 714 Q -58 660 0 658 Q 58 660 56 714 Q 34 690 0 692 Q -34 690 -56 714 Z" fill="#2A1810" stroke={O} strokeWidth={5} />
      <circle cx={0} cy={648} r={22} fill="#2A1810" stroke={O} strokeWidth={5} />
      <circle cx={-22} cy={724} r={7} fill="#2A1810" />
      <circle cx={22} cy={724} r={7} fill="#2A1810" />
      <path d="M-18 746 Q 0 764 18 746" fill="none" stroke={O} strokeWidth={5} strokeLinecap="round" />
      <ellipse cx={-36} cy={742} rx={10} ry={6} fill="#F08A80" opacity={0.7} />
      <ellipse cx={36} cy={742} rx={10} ry={6} fill="#F08A80" opacity={0.7} />
    </g>
  );
};

export const Background: React.FC<{worldX: number; t: number}> = ({worldX, t}) => {
  const sp = spotAlpha(t);
  return (
    <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} style={{position: 'absolute', left: 0, top: 0}}>
      <defs>
        <pattern id="stripe" width={90} height={20} patternUnits="userSpaceOnUse" patternTransform={`translate(${-worldX} 0)`}>
          <rect width={90} height={20} fill="#FFF0D9" />
          <rect width={44} height={20} fill="#FFE6C2" />
        </pattern>
        <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE27A" stopOpacity={0.05} />
          <stop offset="1" stopColor="#FFE27A" stopOpacity={0.75} />
        </linearGradient>
      </defs>
      <rect width={WIDTH} height={HEIGHT} fill="url(#stripe)" />
      <rect x={0} y={945} width={WIDTH} height={FLOOR_Y - 945} fill="#D9B98A" />
      <g transform={`translate(${-worldX} 0)`}>
        {/* poster */}
        <rect x={90} y={440} width={92} height={120} rx={6} fill="#FFFDF5" stroke={O} strokeWidth={5} />
        <circle cx={136} cy={490} r={22} fill="#FFC93C" stroke={O} strokeWidth={4} />
        <rect x={104} y={528} width={64} height={10} rx={5} fill="#F26D5B" />
        <Window />
        <Bed />
        <Closet />
        <Backpack />
        <Desk t={t} />
        <Door />
        <Ibu t={t} />
        {sp > 0 && <path d={`M${DESK_X + 60} 0 L ${DESK_X + 170} 0 L ${DESK_X + 220} 900 L ${DESK_X + 10} 900 Z`} fill="url(#beam)" opacity={sp} />}
      </g>
      {/* lantai kayu */}
      <rect x={0} y={FLOOR_Y} width={WIDTH} height={FRONT_Y - FLOOR_Y} fill="#E1B77C" />
      {Array.from({length: 9}).map((_, i) => (
        <rect key={i} x={((i * 120 - worldX) % 1080 + 1080) % 1080 - 120} y={FLOOR_Y} width={4} height={FRONT_Y - FLOOR_Y} fill="#B98B54" />
      ))}
      <rect x={0} y={FLOOR_Y} width={WIDTH} height={6} fill={O} opacity={0.55} />
      <rect x={0} y={FRONT_Y} width={WIDTH} height={HEIGHT - FRONT_Y} fill="#7A5C45" />
      <rect x={0} y={FRONT_Y} width={WIDTH} height={8} fill={O} opacity={0.6} />
      <ellipse cx={WIDTH / 2} cy={1068} rx={200} ry={20} fill="#000" opacity={0.2} />
    </svg>
  );
};
