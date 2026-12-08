import React from 'react';
import {Mosquito} from './Mosquito';
const OL = '#4A2C18';
const FONT = 'Poppins, sans-serif';
const label = (text: string, y = -114, size = 36, fill = '#E5322D') => (
  <text y={y} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={size} fill={fill} stroke="#fff" strokeWidth={9} paintOrder="stroke">{text}</text>
);
const Disc: React.FC<{fill: string}> = ({fill}) => <circle r={100} fill={fill} stroke={OL} strokeWidth={9} />;
const waves = (t: number, col: string) => [0, 1, 2].map((i) => { const u = (t * 1.5 + i / 3) % 1; return <circle key={i} r={30 + u * 70} fill="none" stroke={col} strokeWidth={7 * (1 - u) + 1} opacity={1 - u} />; });

export const NgiungProp: React.FC<{t: number}> = ({t}) => (
  <g><Disc fill="#E4E8FF" />{waves(t, '#6A74C9')}<Mosquito x={0} y={6} s={1.05} rot={0} face={-1} t={t} />{label('ngiiing...', -114, 38)}</g>
);
export const EarProp: React.FC<{t: number}> = ({t}) => (
  <g><Disc fill="#FFE0C2" />
    <path d="M-30,60 Q-60,-10 -20,-50 Q40,-80 56,-20 Q62,20 20,30 Q10,50 -10,70 Q-24,76 -30,60Z" fill="#E0AC84" stroke={OL} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-6,-20 Q18,-30 22,-4 Q20,14 6,18" stroke={OL} strokeWidth={5} fill="none" strokeLinecap="round" />
    {[0, 1].map((i) => <path key={i} d={`M${64 + i * 16},${-30 + i * 12} q14,${10 + i * 8} 0,${30}`} stroke="#6A74C9" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(t * 10 + i * 2)} />)}
    {label('di kuping!', -114, 36)}</g>
);
export const BulbProp: React.FC<{t: number}> = ({t}) => (
  <g><Disc fill="#FFF3A8" />
    {Array.from({length: 8}).map((_, i) => <path key={i} d="M0,-72 V-94" stroke="#FFB300" strokeWidth={7} strokeLinecap="round" transform={`rotate(${i * 45})`} />)}
    <circle r={42} cy={-6} fill="#FFE866" stroke={OL} strokeWidth={7} /><rect x={-20} y={34} width={40} height={30} rx={6} fill="#C9CCD6" stroke={OL} strokeWidth={6} />
    {label('klik! hilang...', -116, 34)}</g>
);
export const ZzzProp: React.FC<{t: number}> = ({t}) => (
  <g><Disc fill="#262F5C" />
    <circle cx={-14} cy={4} r={46} fill="#FFF6C4" /><circle cx={6} cy={-6} r={42} fill="#262F5C" />
    {['z', 'Z', 'Z'].map((z, i) => <text key={i} x={30 + i * 22} y={-20 - i * 26 - ((t * 20 + i * 14) % 18)} fontFamily={FONT} fontWeight={800} fontSize={30 + i * 10} fill="#FFD84A" stroke={OL} strokeWidth={2} opacity={0.9}>{z}</text>)}
    {label('baru mau merem', -114, 30, '#FFD84A')}</g>
);
export const ConcertProp: React.FC<{t: number}> = ({t}) => (
  <g><Disc fill="#E4D2FF" />
    <Mosquito x={-8} y={14} s={0.9} rot={0} face={-1} t={t} />
    {[0, 1, 2].map((i) => <text key={i} x={40 + i * 24} y={-10 - i * 24 - ((t * 25 + i * 11) % 16)} fontFamily={FONT} fontWeight={800} fontSize={44} fill="#7A3FD0" stroke="#fff" strokeWidth={5} paintOrder="stroke">♪</text>)}
    {label('konser solo!', -114, 36, '#7A3FD0')}</g>
);
export const RacketProp: React.FC<{t: number}> = ({t}) => (
  <g><Disc fill="#FFD9D2" />
    <g transform="rotate(32)"><rect x={-9} y={20} width={18} height={70} rx={8} fill="#2A2A33" stroke={OL} strokeWidth={5} /><rect x={-34} y={-92} width={68} height={116} rx={30} fill="#FFFFFF" stroke={OL} strokeWidth={7} /><path d="M-26,-70 H26 M-26,-48 H26 M-26,-26 H26 M-12,-86 V12 M12,-86 V12" stroke="#B9B9C6" strokeWidth={3} /></g>
    {[0, 1, 2, 3].map((i) => <path key={i} d="M0,0 l12,-20 l-8,0 l14,-24" stroke="#FFD84A" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" transform={`translate(${-60 + i * 36} ${-30 + (i % 2) * 40}) scale(${0.6 + 0.4 * Math.abs(Math.sin(t * 14 + i * 2))})`} />)}
    {label('mode ksatria!', -114, 34)}</g>
);
export const EmptyProp: React.FC<{t: number}> = ({t}) => (
  <g><Disc fill="#E8EDF3" />
    <circle cx={-10} cy={-6} r={46} fill="#DDF3FF" stroke={OL} strokeWidth={8} /><path d="M24,28 L66,70" stroke={OL} strokeWidth={14} strokeLinecap="round" />
    <text x={-10} y={14} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={58} fill="#E5322D" stroke="#fff" strokeWidth={6} paintOrder="stroke">?</text>
    {label('mana nyamuknya?', -114, 30)}</g>
);
export const SwitchProp: React.FC<{t: number}> = ({t}) => (
  <g><Disc fill="#D8DCEF" />
    <rect x={-44} y={-62} width={88} height={124} rx={14} fill="#fff" stroke={OL} strokeWidth={7} />
    <rect x={-20} y={-40} width={40} height={80} rx={8} fill="#7A7A8A" stroke={OL} strokeWidth={5} /><rect x={-20} y={2} width={40} height={38} rx={8} fill="#B5B5C5" />
    {label('klik! padam', -114, 36)}</g>
);
export const AgainProp: React.FC<{t: number}> = ({t}) => (
  <g><Disc fill="#E4E8FF" />{waves(t, '#E5322D')}<Mosquito x={0} y={8} s={1.1} rot={0} face={-1} t={t} />{label('NGIIING lagi!', -114, 36)}</g>
);
export const ChoiceProp: React.FC<{t: number}> = ({t}) => (
  <g><Disc fill="#FFE9B8" />
    <path d="M0,-90 V90" stroke={OL} strokeWidth={5} strokeDasharray="10 8" />
    <g transform={`translate(-48 -4) rotate(${Math.sin(t * 9) * 8})`}><circle r={26} fill="#E0AC84" stroke={OL} strokeWidth={6} /><circle r={26} cx={26} fill="#E0AC84" stroke={OL} strokeWidth={6} opacity={0} /></g>
    <g transform="translate(-48 -4)"><path d="M-20,-30 l-10,-16 M20,-30 l10,-16 M0,-34 v-20" stroke="#FFB300" strokeWidth={6} strokeLinecap="round" opacity={Math.abs(Math.sin(t * 9))} /></g>
    <rect x={14} y={-30} width={68} height={52} rx={14} fill="#5FA8D8" stroke={OL} strokeWidth={6} /><circle cx={34} cy={-8} r={6} fill="#fff" /><circle cx={60} cy={-8} r={6} fill="#fff" />
    <text x={-48} y={50} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={24} fill={OL}>tepuk</text><text x={48} y={50} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={24} fill={OL}>selimut</text>
    {label('tim mana?', -114, 38)}</g>
);
