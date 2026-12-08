import React from 'react';
const OL = '#4A2C18';
const FONT = 'Poppins, sans-serif';

const Bubble: React.FC<{x: number; y: number; w: number; me?: boolean; c: string; tc: string; text: string}> = ({x, y, w, me, c, tc, text}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={me ? -w : 0} y={0} width={w} height={34} rx={14} fill={c} stroke={OL} strokeWidth={3} />
    <text x={me ? -w + 14 : 14} y={23} fontFamily={FONT} fontWeight={700} fontSize={17} fill={tc}>{text}</text>
  </g>
);

const BengongFace: React.FC<{t: number}> = ({t}) => (
  <g>
    <circle cx={-44} cy={-26} r={22} fill="#4E3426" stroke={OL} strokeWidth={4} /><circle cx={44} cy={-26} r={22} fill="#4E3426" stroke={OL} strokeWidth={4} />
    <circle cx={-48} cy={-30} r={7} fill="#D63A33" /><circle cx={48} cy={-30} r={7} fill="#D63A33" />
    <ellipse cx={0} cy={4} rx={56} ry={52} fill="#E0AC84" stroke={OL} strokeWidth={5} />
    <path d="M-58,-6 Q-50,-56 0,-58 Q50,-56 58,-6 Q36,-34 0,-36 Q-36,-34 -58,-6Z" fill="#4E3426" stroke={OL} strokeWidth={4} />
    <path d="M-6,-58 q-4,-22 10,-26 q6,10 -4,26" fill="#4E3426" stroke={OL} strokeWidth={3} />
    <circle cx={-20} cy={2} r={11} fill="#fff" stroke={OL} strokeWidth={3} /><circle cx={20} cy={2} r={11} fill="#fff" stroke={OL} strokeWidth={3} />
    <circle cx={-20 + Math.sin(t * 1.3) * 1.5} cy={4} r={3.2} fill="#2A1810" /><circle cx={20 + Math.sin(t * 1.3) * 1.5} cy={4} r={3.2} fill="#2A1810" />
    <path d="M-30,-14 h20 M10,-14 h20" stroke={OL} strokeWidth={4} strokeLinecap="round" />
    <ellipse cx={-38} cy={22} rx={11} ry={7} fill="#F2857A" opacity={0.6} /><ellipse cx={38} cy={22} rx={11} ry={7} fill="#F2857A" opacity={0.6} />
    <ellipse cx={0} cy={32} rx={8} ry={10} fill="#6B2A2A" stroke={OL} strokeWidth={3} />
    <rect x={-6} y={24} width={5} height={7} rx={1.5} fill="#fff" stroke={OL} strokeWidth={1.5} /><rect x={1} y={24} width={5} height={7} rx={1.5} fill="#fff" stroke={OL} strokeWidth={1.5} />
  </g>
);

export type PhoneMode = 'cam' | 'call' | 'chat' | 'slip' | 'front' | 'hangup';
/** HP besar di atas (kotak 180x330, pusat 0,0). t0 = waktu mulai mode (untuk animasi) */
export const PhoneProp: React.FC<{t: number; mode: PhoneMode; t0: number}> = ({t, mode, t0}) => {
  const u = t - t0;
  const pulse = (Math.sin(t * 12) + 1) / 2;
  const scroll = (u * 90) % 120;
  const slipU = Math.max(0, Math.min(1, (u - 0.2) / 1.2));
  const tapped = mode === 'slip' && u > 1.5;
  return (
    <g>
      <rect x={-92} y={-166} width={184} height={332} rx={30} fill="#2C2F3A" stroke={OL} strokeWidth={9} />
      <clipPath id="scr"><rect x={-80} y={-150} width={160} height={300} rx={20} /></clipPath>
      <g clipPath="url(#scr)">
        <rect x={-80} y={-150} width={160} height={300} fill={mode === 'front' || mode === 'hangup' ? '#EAD7C4' : '#F7F3E8'} />
        {(mode === 'chat' || mode === 'slip' || mode === 'cam') && (
          <g>
            <rect x={-80} y={-150} width={160} height={46} fill="#2E9E6B" />
            <text x={-66} y={-120} fontFamily={FONT} fontWeight={700} fontSize={17} fill="#fff">Chat</text>
            <g transform={`translate(52 -127)`}>
              <rect x={-17} y={-12} width={28} height={22} rx={5} fill="#fff" />
              <path d="M11,-3 l12,-7 v20 l-12,-7Z" fill="#fff" />
            </g>
            <g transform={`translate(0 ${mode === 'chat' ? -scroll : 0})`}>
              {Array.from({length: 7}).map((_, i) => (
                <Bubble key={i} x={i % 2 ? 70 : -70} y={-92 + i * 52 + (i % 2 ? 8 : 0)} w={i % 3 ? 98 : 74} me={!!(i % 2)} c={i % 2 ? '#CDEFC6' : '#FFFFFF'} tc="#7A6A58" text={['........', '.....', '..........', '....', '.......', '...', '.........'][i]} />
              ))}
            </g>
          </g>
        )}
        {mode === 'call' && (
          <g>
            <rect x={-80} y={-150} width={160} height={300} fill="#2E9E6B" />
            {[0, 1, 2].map((i) => <circle key={i} r={30 + ((u * 40 + i * 28) % 84)} fill="none" stroke="#fff" strokeWidth={5} opacity={1 - ((u * 40 + i * 28) % 84) / 84} />)}
            <circle r={44} fill="#fff" stroke={OL} strokeWidth={5} />
            <rect x={-22} y={-14} width={30} height={26} rx={6} fill="#2E9E6B" /><path d="M8,-4 l16,-9 v26 l-16,-9Z" fill="#2E9E6B" />
            <text y={90} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={22} fill="#fff">video call</text>
          </g>
        )}
        {(mode === 'front' || mode === 'hangup') && (
          <g>
            <g transform="translate(0 -20) scale(1.55)"><BengongFace t={t} /></g>
            <rect x={-80} y={-150} width={160} height={36} fill="rgba(0,0,0,0.35)" />
            <text y={-125} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={19} fill="#fff">Memanggil{'.'.repeat(1 + (Math.floor(t * 2.5) % 3))}</text>
            <g transform="translate(0 118)">
              <circle r={26 + (mode === 'hangup' ? pulse * 5 : 0)} fill="#E5322D" stroke={OL} strokeWidth={4} />
              <path d="M-14,4 Q0,-10 14,4" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" />
            </g>
          </g>
        )}
      </g>
      {mode === 'cam' && <rect x={-80} y={-150} width={160} height={300} rx={20} fill="none" stroke="#E5322D" strokeWidth={8 + pulse * 5} opacity={0.4 + pulse * 0.6} />}
      {mode === 'slip' && (
        <g>
          {/* ikon kamera disorot */}
          <circle cx={52} cy={-127} r={26 + (u > 1.2 ? pulse * 6 : 0)} fill="none" stroke="#FFD84A" strokeWidth={6} opacity={u > 0.9 ? 1 : 0} />
          {/* jempol meluncur */}
          <g transform={`translate(${lerp(-10, 52, slipU)} ${lerp(-10, -118, slipU) + (tapped ? 0 : 0)}) rotate(${-24 + slipU * 10})`}>
            <path d="M-14,60 Q-26,10 -10,-30 Q0,-52 14,-30 Q26,10 14,60Z" fill="#E0AC84" stroke={OL} strokeWidth={6} />
            <path d="M-4,-22 q6,-10 10,0" stroke="#FFF" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} />
          </g>
          {tapped && <circle cx={52} cy={-127} r={20 + (u - 1.5) * 220} fill="#fff" opacity={Math.max(0, 0.9 - (u - 1.5) * 2.4)} />}
        </g>
      )}
      {mode === 'hangup' && (
        <g transform={`translate(${6 + (1 - Math.min(1, u / 0.5)) * 30} ${118 + 28 - (1 - Math.min(1, u / 0.5)) * 40}) rotate(-20)`}>
          <path d="M-14,60 Q-26,10 -10,-30 Q0,-52 14,-30 Q26,10 14,60Z" fill="#E0AC84" stroke={OL} strokeWidth={6} />
        </g>
      )}
    </g>
  );
};
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;

export const HeartProp: React.FC<{t: number}> = ({t}) => {
  const s = 1 + 0.16 * Math.pow(Math.abs(Math.sin(t * 7.5)), 3);
  return (
    <g>
      {[0, 1].map((i) => <circle key={i} r={96 + ((t * 120 + i * 50) % 100)} fill="none" stroke="#E5322D" strokeWidth={7} opacity={1 - ((t * 120 + i * 50) % 100) / 100} />)}
      <g transform={`scale(${s})`}>
        <path d="M0,70 C-110,-6 -70,-96 0,-40 C70,-96 110,-6 0,70Z" fill="#E5322D" stroke={OL} strokeWidth={9} strokeLinejoin="round" />
        <path d="M-52,-30 q10,-18 26,-14" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.7} />
      </g>
      <text y={-100} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={42} fill="#E5322D" stroke="#fff" strokeWidth={9} paintOrder="stroke">DEG DEG!</text>
    </g>
  );
};

export const SpeedProp: React.FC<{t: number}> = ({t}) => (
  <g transform={`rotate(${Math.sin(t * 30) * 3})`}>
    <path d="M30,-110 L-44,8 H-4 L-30,110 L52,-16 H8Z" fill="#FFD84A" stroke={OL} strokeWidth={9} strokeLinejoin="round" />
    {[-90, 90].map((x, i) => [0, 1, 2].map((j) => <path key={i + '' + j} d={`M${x + (i ? 40 : -40)},${-50 + j * 50} h${i ? 70 : -70}`} stroke={OL} strokeWidth={7} strokeLinecap="round" opacity={0.7} />))}
    <text y={-104} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={42} fill="#E5322D" stroke="#fff" strokeWidth={9} paintOrder="stroke">WUSSH!</text>
  </g>
);

export const HangupProp: React.FC<{t: number; t0: number}> = ({t, t0}) => {
  const u = t - t0;
  const press = u > 0.35 ? 0.9 : 1;
  return (
    <g>
      <circle r={96} fill="#E5322D" stroke={OL} strokeWidth={9} transform={`scale(${press})`} />
      <path d="M-52,12 Q0,-36 52,12 L40,34 Q0,10 -40,34Z" fill="#fff" stroke={OL} strokeWidth={5} strokeLinejoin="round" />
      <g transform={`translate(${30 - Math.min(1, u / 0.35) * 30} ${60 - Math.min(1, u / 0.35) * 50}) rotate(-20)`}>
        <path d="M-14,70 Q-26,16 -10,-24 Q0,-48 14,-24 Q26,16 14,70Z" fill="#E0AC84" stroke={OL} strokeWidth={6} />
      </g>
      {u > 0.35 && <circle r={96 + (u - 0.35) * 200} fill="none" stroke="#E5322D" strokeWidth={6} opacity={Math.max(0, 1 - (u - 0.35) * 2.4)} />}
      <text y={-102} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill="#E5322D" stroke="#fff" strokeWidth={9} paintOrder="stroke">BIP!</text>
    </g>
  );
};

export const PillowProp: React.FC<{t: number; t0: number}> = ({t, t0}) => {
  const u = Math.max(0, t - t0);
  return (
    <g>
      <g transform={`rotate(${Math.sin(t * 8) * 5}) scale(${1 + Math.max(0, 0.15 - u) * 2})`}>
        <rect x={-100} y={-62} width={200} height={124} rx={40} fill="#F28FB8" stroke={OL} strokeWidth={9} />
        <path d="M-64,-30 q64,-18 128,0" stroke="rgba(255,255,255,0.6)" strokeWidth={10} fill="none" strokeLinecap="round" />
      </g>
      {[[-110, -70, 1.3], [112, -60, 1], [0, -110, 0.9], [100, 70, 0.8], [-100, 66, 0.9]].map(([x, y, s], i) => (
        <path key={i} d="M0,-16 L5,-5 L16,0 L5,5 L0,16 L-5,5 L-16,0 L-5,-5Z" transform={`translate(${x} ${y}) rotate(${t * 100 * (i % 2 ? -1 : 1)}) scale(${(s as number) * (1 + Math.sin(t * 8 + i) * 0.2)})`} fill="#FFD84A" stroke={OL} strokeWidth={2.4} strokeLinejoin="round" />
      ))}
      <text y={-98} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={42} fill="#E5322D" stroke="#fff" strokeWidth={9} paintOrder="stroke">POOF!</text>
    </g>
  );
};

export const MeowProp: React.FC<{t: number}> = ({t}) => (
  <g transform={`rotate(${Math.sin(t * 3) * 3})`}>
    <path d="M-150,-70 Q-150,-110 -110,-110 H110 Q150,-110 150,-70 V30 Q150,70 110,70 H40 L10,120 L-10,70 H-110 Q-150,70 -150,30Z" fill="#FFFDF2" stroke={OL} strokeWidth={8} strokeLinejoin="round" />
    <text y={-34} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill="#C8302F">tadi kepencet</text>
    <text y={22} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={54} fill="#F28C28" stroke="#fff" strokeWidth={6} paintOrder="stroke">kucing!</text>
  </g>
);

export const ThumbProp: React.FC<{t: number}> = ({t}) => (
  <g transform={`rotate(${Math.sin(t * 4) * 6})`}>
    <circle r={100} fill="#FFD84A" stroke={OL} strokeWidth={9} />
    <path d="M-52,50 V-8 H-20 Q4,-34 8,-72 Q8,-92 28,-82 Q46,-66 36,-22 H66 Q82,-22 78,-4 L68,48 Q64,62 48,62 H-40 Q-52,62 -52,50Z" fill="#E0AC84" stroke={OL} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-72,-6 H-52 V56 H-72Z" fill="#6FB1D6" stroke={OL} strokeWidth={6} />
    {[[96, -86], [-104, -72]].map(([x, y], i) => <path key={i} d="M0,-14 L4,-4 L14,0 L4,4 L0,14 L-4,4 L-14,0 L-4,-4Z" transform={`translate(${x} ${y}) rotate(${t * 90}) scale(${1.2 + Math.sin(t * 6 + i) * 0.2})`} fill="#fff" stroke={OL} strokeWidth={2.4} strokeLinejoin="round" />)}
  </g>
);

/** HP dipegang Boneng (digambar di koordinat layar, pusat = posisi telapak) */
export const PhoneHeld: React.FC<{x: number; y: number; rot: number; glow: number}> = ({x, y, rot, glow}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    {glow > 0 && <ellipse cx={-30} cy={-50} rx={120} ry={150} fill="#BFF0FF" opacity={0.18 * glow} />}
    <g transform="translate(0 -62)">
      <rect x={-48} y={-86} width={96} height={172} rx={18} fill="#F28FB8" stroke={OL} strokeWidth={7} />
      <rect x={-48} y={-86} width={96} height={172} rx={18} fill="none" stroke="#BFF0FF" strokeWidth={3} opacity={0.7 * glow} transform="translate(-2 0)" />
      <rect x={-34} y={-72} width={34} height={34} rx={10} fill="#E56A9B" stroke={OL} strokeWidth={4} />
      <circle cx={-26} cy={-64} r={7} fill="#2C2F3A" stroke={OL} strokeWidth={2.5} /><circle cx={-8} cy={-64} r={5} fill="#2C2F3A" stroke={OL} strokeWidth={2.5} />
      <circle cx={0} cy={22} r={16} fill="#FFF3F8" stroke={OL} strokeWidth={4} />
      <path d="M-6,22 h12 M0,16 v12" stroke="#E56A9B" strokeWidth={3} strokeLinecap="round" />
    </g>
  </g>
);
