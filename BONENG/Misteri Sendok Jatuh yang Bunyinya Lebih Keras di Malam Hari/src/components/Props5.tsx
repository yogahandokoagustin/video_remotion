import React from 'react';
const OL = '#4A2C18';
const FONT = 'Poppins, sans-serif';
const label = (text: string, y = -104, size = 40, fill = '#E5322D') => (
  <text y={y} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={size} fill={fill} stroke="#fff" strokeWidth={9} paintOrder="stroke">{text}</text>
);
const Spoon: React.FC<{s?: number; rot?: number}> = ({s = 1, rot = 0}) => (
  <g transform={`rotate(${rot}) scale(${s})`}>
    <rect x={-6} y={-10} width={130} height={18} rx={9} fill="#D7DDE6" stroke={OL} strokeWidth={6} />
    <ellipse cx={-36} cy={-1} rx={42} ry={27} fill="#E6EBF2" stroke={OL} strokeWidth={6.5} />
    <ellipse cx={-46} cy={-11} rx={16} ry={8} fill="#fff" opacity={0.8} />
  </g>
);
const Disc: React.FC<{fill: string}> = ({fill}) => <circle r={100} fill={fill} stroke={OL} strokeWidth={9} />;
const pop = (t: number, t0: number) => Math.max(0.001, Math.min(1, (t - t0) / 0.2));

/** siang: sendok mungil 'ting' */
export const TinySpoonProp: React.FC<{t: number}> = ({t}) => (
  <g>
    <Disc fill="#FFF0B8" />
    <g transform="translate(14 4)"><Spoon s={0.55} rot={-24 + Math.sin(t * 3) * 3} /></g>
    {t > 2.55 && t < 4.1 && <g transform={`scale(${pop(t, 2.55)})`}>{label('ting!', -112, 38, '#2F7DB5')}</g>}
    <path d="M-70,-60 l-14,-14 M-82,-30 h-20 M70,-62 l14,-14" stroke="#FFB300" strokeWidth={6} strokeLinecap="round" />
  </g>
);
export const KlangProp: React.FC<{t: number}> = ({t}) => {
  const sh = Math.sin(t * 40) * 5;
  return (
    <g transform={`translate(${sh} ${Math.cos(t * 37) * 4})`}>
      <circle r={104} fill="#FF5A4A" stroke={OL} strokeWidth={9} />
      <path d="M-100,0 L-60,-20 L-80,-60 L-30,-50 L-20,-100 L10,-60 L50,-96 L56,-50 L100,-56 L70,-16 L104,10 L60,26 L84,70 L30,56 L10,100 L-14,60 L-56,92 L-52,40 L-100,40Z" fill="#FFD84A" stroke={OL} strokeWidth={6} strokeLinejoin="round" transform="scale(0.78)" />
      <g transform="translate(26 12)"><Spoon s={0.78} rot={-30} /></g>
      {label('1000 DESIBEL!', -118, 36)}
    </g>
  );
};
export const SsstProp: React.FC<{t: number}> = ({t}) => (
  <g>
    <Disc fill="#34467E" />
    <circle cx={-34} cy={-4} r={20} fill="#fff" /><circle cx={34} cy={-4} r={20} fill="#fff" />
    <circle cx={-34 + Math.sin(t * 2) * 6} cy={-4} r={9} fill="#2A1810" /><circle cx={34 + Math.sin(t * 2) * 6} cy={-4} r={9} fill="#2A1810" />
    <path d="M-62,-36 L-12,-22 M62,-36 L12,-22" stroke="#fff" strokeWidth={8} strokeLinecap="round" />
    <path d="M-58,46 Q0,66 58,46" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0} />
    {[0, 1, 2].map((i) => <ellipse key={i} cx={-70 + i * 70} cy={72} rx={10} ry={16} fill="#FFD84A" opacity={((t * 3 - i) % 3) < 1 ? 1 : 0.25} />)}
    {label('ssst... jinjit', -112, 34, '#34467E')}
  </g>
);
export const OopsProp: React.FC<{t: number}> = ({t}) => {
  const u = Math.min(1, Math.max(0, (t - 12.45) / 1.0));
  return (
    <g>
      <Disc fill="#FFE9B8" />
      <rect x={-92} y={0} width={110} height={26} rx={6} fill="#F4E3C0" stroke={OL} strokeWidth={6} />
      <g transform={`translate(${-20 - u * 18} ${-6 + u * 26}) rotate(${-u * 40})`}><Spoon s={0.5} /></g>
      <path d="M-56,36 V84" stroke="#E5322D" strokeWidth={8} strokeLinecap="round" /><path d="M-76,68 L-56,92 L-36,68" stroke="#E5322D" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {label('oops!', -112, 44)}
    </g>
  );
};
export const EchoProp: React.FC<{t: number}> = ({t}) => (
  <g>
    <Disc fill="#CFE6FF" />
    {[0, 1, 2, 3].map((i) => { const u = ((t * 1.6 + i * 0.25) % 1); return <circle key={i} r={14 + u * 84} fill="none" stroke="#2F7DB5" strokeWidth={8 * (1 - u) + 1} opacity={1 - u} />; })}
    <g transform="translate(10 10)"><Spoon s={0.42} rot={-20} /></g>
    {label('KLANG!!', -116, 42)}
  </g>
);
export const NoisyProp: React.FC<{t: number}> = ({t}) => (
  <g>
    <Disc fill="#E8EDF3" />
    <g transform="translate(-6 14)"><circle cx={-40} cy={30} r={20} fill="#333" stroke={OL} strokeWidth={5} /><circle cx={44} cy={30} r={20} fill="#333" stroke={OL} strokeWidth={5} /><path d="M-44,30 L-10,-30 H34 L48,10 L44,30" fill="#E5322D" stroke={OL} strokeWidth={6} strokeLinejoin="round" /><rect x={-26} y={-44} width={50} height={14} rx={6} fill="#555" /></g>
    {[0, 1].map((i) => <path key={i} d={`M${-96 + i * 12},${-30 + i * 14} h-${20 + Math.sin(t * 12 + i) * 6}`} stroke="#888" strokeWidth={6} strokeLinecap="round" />)}
    <path d="M-90,-90 L90,90 M90,-90 L-90,90" stroke="#E5322D" strokeWidth={14} strokeLinecap="round" opacity={0.9} />
    {label('bising hilang', -112, 34)}
  </g>
);
export const ColdProp: React.FC<{t: number}> = ({t}) => (
  <g>
    <Disc fill="#D6EFFF" />
    <g transform={`rotate(${t * 20})`}>{[0, 60, 120].map((r) => <g key={r} transform={`rotate(${r})`}><path d="M0,-70 V70 M-14,-52 L0,-38 L14,-52 M-14,52 L0,38 L14,52" stroke="#2F7DB5" strokeWidth={9} strokeLinecap="round" fill="none" /></g>)}</g>
    {label('udara dingin', -112, 36, '#2F7DB5')}
  </g>
);
export const KrikProp: React.FC<{t: number}> = ({t}) => (
  <g>
    <Disc fill="#262F5C" />
    <circle cx={34} cy={-34} r={30} fill="#FFF6C4" /><circle cx={48} cy={-42} r={28} fill="#262F5C" />
    <g transform={`translate(-28 ${24 + Math.abs(Math.sin(t * 6)) * -6})`}><ellipse rx={32} ry={18} fill="#6AA84F" stroke={OL} strokeWidth={5} /><circle cx={-30} cy={-8} r={11} fill="#6AA84F" stroke={OL} strokeWidth={5} /><path d="M-34,-18 L-52,-44 M-26,-18 L-30,-48" stroke={OL} strokeWidth={4} strokeLinecap="round" /></g>
    {label('krik... krik...', -112, 32, '#FFD84A')}
  </g>
);
export const CountProp: React.FC<{t: number}> = ({t}) => {
  const n = t < 31.1 ? 3 : t < 31.55 ? 2 : 1;
  return (
    <g>
      <Disc fill="#FFE9B8" />
      <text y={36} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={130} fill="#E5322D" stroke="#fff" strokeWidth={10} paintOrder="stroke" transform={`scale(${1 + 0.12 * Math.sin(t * 14)})`}>{n}</text>
      {label('3 detik kemudian', -112, 28)}
    </g>
  );
};
export const SwitchProp: React.FC<{t: number}> = ({t}) => (
  <g>
    <Disc fill="#FFF3A8" />
    <rect x={-44} y={-62} width={88} height={124} rx={14} fill="#fff" stroke={OL} strokeWidth={7} />
    <rect x={-20} y={-40} width={40} height={80} rx={8} fill="#E5322D" stroke={OL} strokeWidth={5} />
    <rect x={-20} y={-40} width={40} height={38} rx={8} fill="#FF8A7A" />
    {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d="M0,-96 V-120" stroke="#FFB300" strokeWidth={7} strokeLinecap="round" transform={`rotate(${i * 60 - 150})`} />)}
    {label('KLEK!', -118, 44)}
  </g>
);
export const SlipperProp: React.FC<{t: number}> = ({t}) => (
  <g>
    <Disc fill="#FFE0C2" />
    <g transform={`rotate(${Math.sin(t * 11) * 12})`}>
      <ellipse rx={40} ry={72} fill="#F59A2F" stroke={OL} strokeWidth={8} /><path d="M-26,-6 Q0,-44 26,-6" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" />
    </g>
    {label('plak plak plak!', -112, 32)}
  </g>
);
export const HeartProp: React.FC<{t: number}> = ({t}) => {
  const b = 1 + 0.1 * Math.max(0, Math.sin(t * 9));
  return (
    <g>
      <Disc fill="#FFD9E2" />
      <g transform={`scale(${b})`}><path d="M0,60 C-100,-10 -60,-70 0,-24 C60,-70 100,-10 0,60Z" fill="#E5322D" stroke={OL} strokeWidth={8} strokeLinejoin="round" /><path d="M-40,-24 q10,-14 24,-8" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.8} /></g>
      <g transform="translate(70 -50)"><circle r={26} fill="#FFD84A" stroke={OL} strokeWidth={5} /><text y={13} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={38} fill={OL}>?</text></g>
      {label('jantungan?', -116, 38)}
    </g>
  );
};
