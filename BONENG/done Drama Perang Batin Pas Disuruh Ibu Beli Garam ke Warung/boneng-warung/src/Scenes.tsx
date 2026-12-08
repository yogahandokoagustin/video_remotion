import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BonengRigCharacter, ArmPose, EyeKind, BrowKind} from './BonengRig';
import {Pill, Svg, mod, pop, rnd} from './common';
import {cue} from './data';
import {lerp, prog} from './utils';

type P = {g0: number};
const WIDE = {x: -300, width: 1700};
const BX = 540;
const BY = 340;
const OL = '#4A2C18';

/* ───── latar jalan kampung yang bergulir ───── */
const Road: React.FC<{sc: number; id?: string}> = ({sc, id = 'wsky'}) => (
  <>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#FFB878" />
        <stop offset="1" stopColor="#FFE9C7" />
      </linearGradient>
    </defs>
    <rect {...WIDE} y={-100} height={1500} fill={`url(#${id})`} />
    <circle cx={880} cy={560} r={140} fill="#FFE3A3" opacity={0.85} />
    {Array.from({length: 6}).map((_, i) => (
      <g key={i} transform={`translate(${mod(i * 330 - sc * 0.35, 1980) - 300} 1290)`}>
        <rect x={0} y={-170 - (i % 3) * 30} width={230} height={170 + (i % 3) * 30} fill={['#F2D7A6', '#EBC4A0', '#F6E3B8'][i % 3]} stroke={OL} strokeWidth={6} opacity={0.9} />
        <polygon points={`-20,${-170 - (i % 3) * 30} 115,${-270 - (i % 3) * 30} 250,${-170 - (i % 3) * 30}`} fill="#B84A39" stroke={OL} strokeWidth={6} opacity={0.9} />
      </g>
    ))}
    {Array.from({length: 5}).map((_, i) => (
      <g key={i} transform={`translate(${mod(i * 420 - sc * 0.7, 2100) - 400} 1290)`}>
        <path d="M 0 0 Q 18 -190 0 -380" stroke="#6B4A2A" strokeWidth={18} fill="none" strokeLinecap="round" />
        <circle cx={0} cy={-400} r={105} fill="#3F8A4A" stroke={OL} strokeWidth={7} />
      </g>
    ))}
    <rect {...WIDE} y={1290} height={700} fill="#D4B98C" />
    <rect {...WIDE} y={1370} height={550} fill="#A39784" />
    {Array.from({length: 9}).map((_, i) => (
      <rect key={i} x={mod(i * 260 - sc, 2340) - 300} y={1620} width={140} height={14} rx={7} fill="#F7F3E8" />
    ))}
  </>
);

const Ibu: React.FC<{x: number; y: number; s?: number; dress?: string; apron?: boolean; glasses?: boolean; angry?: boolean}> = ({x, y, s = 1, dress = '#E88CA8', apron = false, glasses = false, angry = false}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-90} y={-420} width={180} height={420} rx={40} fill={dress} stroke={OL} strokeWidth={8} />
    {apron && <rect x={-60} y={-340} width={120} height={300} rx={20} fill="#fff" stroke={OL} strokeWidth={6} />}
    <circle cx={0} cy={-500} r={74} fill="#E0AC84" stroke={OL} strokeWidth={8} />
    <circle cx={0} cy={-596} r={40} fill="#4E3426" stroke={OL} strokeWidth={7} />
    <path d="M -72 -520 Q 0 -620 72 -520 Q 40 -560 0 -562 Q -40 -560 -72 -520 Z" fill="#4E3426" stroke={OL} strokeWidth={7} />
    <circle cx={-26} cy={-498} r={8} fill="#2D1A10" />
    <circle cx={26} cy={-498} r={8} fill="#2D1A10" />
    {glasses && (
      <g fill="none" stroke={OL} strokeWidth={6}>
        <circle cx={-26} cy={-498} r={22} />
        <circle cx={26} cy={-498} r={22} />
        <line x1={-4} y1={-498} x2={4} y2={-498} />
      </g>
    )}
    {angry ? (
      <>
        <line x1={-44} y1={-532} x2={-12} y2={-520} stroke={OL} strokeWidth={7} strokeLinecap="round" />
        <line x1={44} y1={-532} x2={12} y2={-520} stroke={OL} strokeWidth={7} strokeLinecap="round" />
        <path d="M -24 -454 Q 0 -470 24 -454" stroke={OL} strokeWidth={7} fill="none" strokeLinecap="round" />
      </>
    ) : (
      <path d="M -26 -462 Q 0 -440 26 -462" stroke={OL} strokeWidth={7} fill="none" strokeLinecap="round" />
    )}
    <ellipse cx={-48} cy={-470} rx={16} ry={10} fill="#F0877A" opacity={0.7} />
    <ellipse cx={48} cy={-470} rx={16} ry={10} fill="#F0877A" opacity={0.7} />
  </g>
);

const Bubble: React.FC<{x: number; y: number; s: number; text: string; tail?: number; w?: number; color?: string}> = ({x, y, s, text, tail = 1, w = 340, color = '#fff'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={s > 0.02 ? 1 : 0}>
    <rect x={-w / 2} y={-62} width={w} height={124} rx={44} fill={color} stroke={OL} strokeWidth={8} />
    <polygon points={`${tail * 40},56 ${tail * 90},120 ${tail * 90},50`} fill={color} stroke={OL} strokeWidth={8} strokeLinejoin="round" />
    <rect x={tail * 40 - 4} y={46} width={54} height={14} fill={color} />
    <text x={0} y={14} textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={40} fill={OL}>{text}</text>
  </g>
);

const Salt: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-40} y={-72} width={80} height={104} rx={14} fill="#E8F4FF" stroke={OL} strokeWidth={7} />
    <rect x={-34} y={-30} width={68} height={56} rx={8} fill="#fff" />
    <rect x={-42} y={-100} width={84} height={34} rx={12} fill="#9AA3B2" stroke={OL} strokeWidth={7} />
    {[-18, 0, 18].map((d) => (
      <circle key={d} cx={d} cy={-84} r={4} fill={OL} />
    ))}
  </g>
);
const Terasi: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-60} y={-40} width={120} height={80} rx={16} fill="#6B3E2A" stroke={OL} strokeWidth={7} />
    <path d="M -60 -6 L 60 -6 M -60 20 L 60 20" stroke="#8A5A3A" strokeWidth={5} />
    <rect x={-18} y={-40} width={36} height={80} fill="#E8D9B0" stroke={OL} strokeWidth={5} />
  </g>
);
const Kemiri: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[[-30, 8], [26, 14], [-2, -26]].map(([dx, dy], i) => (
      <g key={i} transform={`translate(${dx} ${dy})`}>
        <circle r={32} fill="#D8B07A" stroke={OL} strokeWidth={6} />
        <path d="M -16 -14 Q 0 -22 16 -14 M -20 2 Q 0 -8 20 2" stroke="#B88A55" strokeWidth={4} fill="none" />
      </g>
    ))}
  </g>
);
const Kerupuk: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M 0 -70 Q 40 -86 62 -52 Q 92 -14 62 28 Q 34 74 -10 64 Q -64 56 -70 6 Q -78 -48 -36 -64 Q -14 -72 0 -70 Z" fill="#F7DFA0" stroke={OL} strokeWidth={7} />
    <path d="M -30 -20 Q 0 -40 30 -20 M -36 12 Q 0 -6 36 12 M -24 38 Q 0 24 24 38" stroke="#E6C46E" strokeWidth={6} fill="none" strokeLinecap="round" />
  </g>
);

/* ═══ 1 HOOK: misi paling menegangkan = disuruh Ibu beli sesuatu tanpa catatan ═══ */
export const C1: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const tA = cue('agen', 1);
  const tT = cue('tapi', 1);
  const tI = cue('Ibu', 1);
  const tC = cue('catatan', 1);
  const sc = f * 2.2;
  const houseX = 860 - sc;
  const shades = f >= tA && f < tT + 14;
  const fly = prog(f, tT, tT + 12);
  const sur = f >= tC - 4;
  return (
    <>
      <Svg>
        <Road sc={sc} />
        <g transform={`translate(${houseX} 1290)`}>
          <rect x={-200} y={-340} width={400} height={340} fill="#F6E3B8" stroke={OL} strokeWidth={8} />
          <polygon points="-240,-340 0,-520 240,-340" fill="#B84A39" stroke={OL} strokeWidth={8} strokeLinejoin="round" />
          <rect x={-70} y={-240} width={140} height={240} rx={14} fill="#8A5A2E" stroke={OL} strokeWidth={8} />
          <rect x={-180} y={-290} width={80} height={80} fill="#BFE6F5" stroke={OL} strokeWidth={6} />
        </g>
      </Svg>
      <BonengRigCharacter x={BX} y={BY} frame={f} globalFrame={g0 + f} arms="peace" eyes={sur ? 'surprised' : 'open'} brows={sur ? 'raised' : 'neutral'} isWalking />
      <Svg>
        <Ibu x={houseX + 270} y={1290} s={0.9} />
        <Bubble x={houseX + 250} y={640} s={pop(f, tI)} text="beliin garam, ya!" tail={-1} w={400} />
        {shades && (
          <g transform={`translate(${540 + 340 * fly} ${692 - 520 * fly}) rotate(${60 * fly}) scale(${pop(f, tA)})`}>
            <rect x={-132} y={-34} width={108} height={68} rx={22} fill="#14141a" stroke={OL} strokeWidth={6} />
            <rect x={24} y={-34} width={108} height={68} rx={22} fill="#14141a" stroke={OL} strokeWidth={6} />
            <line x1={-24} y1={-10} x2={24} y2={-10} stroke="#14141a" strokeWidth={10} />
            <path d="M -110 -18 L -78 -18 M 46 -18 L 78 -18" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.8} />
          </g>
        )}
        <g transform={`translate(210 520) scale(${pop(f, tC)}) rotate(-6)`}>
          <rect x={-90} y={-110} width={180} height={220} rx={12} fill="#fff" stroke={OL} strokeWidth={8} />
          {[-70, -48, -26].map((y) => (
            <line key={y} x1={-62} y1={y + 20} x2={62} y2={y + 20} stroke="#C9D4E0" strokeWidth={5} />
          ))}
          <line x1={-60} y1={-60} x2={60} y2={80} stroke="#E0463A" strokeWidth={16} strokeLinecap="round" />
          <line x1={60} y1={-60} x2={-60} y2={80} stroke="#E0463A" strokeWidth={16} strokeLinecap="round" />
        </g>
      </Svg>
      <Pill y={200} scale={pop(f, 10)} bg="#E0463A">misi paling sulit!</Pill>
      <Pill y={750} scale={pop(f, tC)} bg="#4A8BD6">tanpa catatan!</Pill>
    </>
  );
};

/* ═══ 2 MANTRA: garam, terasi, kemiri... diulang dua kali ═══ */
export const C2: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const sc = f * 4;
  const slots: {w: string; x: number; Icon: React.FC<{x: number; y: number; s?: number}>; bg: string}[] = [
    {w: 'garam', x: 230, Icon: Salt, bg: '#4A8BD6'},
    {w: 'terasi', x: 540, Icon: Terasi, bg: '#8A5A2E'},
    {w: 'kemiri', x: 850, Icon: Kemiri, bg: '#DAA53E'},
  ];
  const second = f >= cue('garam', 2, 1) - 4;
  return (
    <>
      <Svg>
        <Road sc={sc} id="wsky2" />
      </Svg>
      <BonengRigCharacter x={BX} y={BY} frame={f} globalFrame={g0 + f} arms={second ? 'thinking' : 'peace'} eyes="open" brows={second ? 'raised' : 'neutral'} isWalking />
      <Svg>
        {slots.map(({w, x, Icon}) => {
          const t0 = cue(w, 2, 0);
          const t1 = cue(w, 2, 1);
          const s = Math.max(pop(f, t0) * (f < t1 ? 1 : 0.7), pop(f, t1));
          return <Icon key={w} x={x} y={360 - 14 * Math.sin(f * 0.2 + x)} s={s * 1.3} />;
        })}
        {[0, 1, 2, 3, 4].map((i) => (
          <polygon key={i} points="0,-20 6,-6 20,0 6,6 0,20 -6,6 -20,0 -6,-6" transform={`translate(${200 + i * 170} ${250 + 30 * Math.sin(f * 0.1 + i)}) scale(${0.6 + 0.4 * Math.sin(f * 0.25 + i)})`} fill="#FFE27A" stroke={OL} strokeWidth={3} opacity={second ? 1 : 0.5} />
        ))}
      </Svg>
      {slots.map(({w, x, bg}) => {
        const t0 = cue(w, 2, 0);
        const t1 = cue(w, 2, 1);
        const s = Math.max(pop(f, t0) * (f < t1 ? 1 : 0.7), pop(f, t1));
        return (
          <Pill key={w} x={x} y={200} scale={s} bg={bg}>{w}</Pill>
        );
      })}
    </>
  );
};

/* ═══ 3 GODAAN: aroma cilor + kucing oren, hafalan buyar ═══ */
const Cat: React.FC<{x: number; y: number; f: number; s?: number}> = ({x, y, f, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M 80 -40 Q 150 -60 ${150 + 10 * Math.sin(f * 0.2)} -150`} stroke="#F59A3D" strokeWidth={26} fill="none" strokeLinecap="round" />
    <ellipse cx={0} cy={-60} rx={90} ry={72} fill="#F59A3D" stroke={OL} strokeWidth={8} />
    <path d="M -50 -110 l 10 30 M -10 -118 l 4 34 M 30 -112 l -6 30" stroke="#D9762A" strokeWidth={9} strokeLinecap="round" />
    <circle cx={-50} cy={-150} r={58} fill="#F59A3D" stroke={OL} strokeWidth={8} />
    <polygon points="-96,-186 -92,-250 -56,-198" fill="#F59A3D" stroke={OL} strokeWidth={7} strokeLinejoin="round" />
    <polygon points="-18,-196 -4,-246 10,-180" fill="#F59A3D" stroke={OL} strokeWidth={7} strokeLinejoin="round" />
    <circle cx={-68} cy={-154} r={8} fill="#2D1A10" />
    <circle cx={-34} cy={-154} r={8} fill="#2D1A10" />
    <path d="M -58 -134 q 8 10 16 0" stroke={OL} strokeWidth={5} fill="none" strokeLinecap="round" />
    <g transform={`rotate(${-30 + 28 * Math.sin(f * 0.5)} 60 -60)`}>
      <ellipse cx={86} cy={-110} rx={20} ry={42} fill="#F59A3D" stroke={OL} strokeWidth={7} />
    </g>
  </g>
);

export const C3: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const tA = cue('aroma', 3);
  const tK = cue('kucing', 3);
  const tB = cue('buyar', 3);
  const walking = f < tA;
  const sc = Math.min(f, tA) * 4;
  const cartX = lerp(f, tA - 12, tA + 24, 1500, 830);
  const catX = lerp(f, tK - 8, tK + 20, -240, 190);
  const fall = Math.max(0, f - tB);
  const arms: ArmPose = f < tA ? 'peace' : 'thinking';
  return (
    <>
      <Svg>
        <Road sc={sc} id="wsky3" />
        <g transform={`translate(${lerp(f, cue('sepuluh', 3) - 6, cue('sepuluh', 3) + 10, -200, 190)} 1290)`} opacity={pop(f, cue('sepuluh', 3)) > 0 ? 1 : 0}>
          <rect x={-8} y={-380} width={16} height={380} fill="#6B4A2A" stroke={OL} strokeWidth={5} />
          <rect x={-100} y={-460} width={200} height={90} rx={14} fill="#3F8A4A" stroke={OL} strokeWidth={7} />
          <text x={0} y={-396} textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={52} fill="#fff">10 m</text>
        </g>
      </Svg>
      <BonengRigCharacter x={BX} y={BY} frame={f} globalFrame={g0 + f} arms={arms} eyes={f < tA ? 'open' : f < tB + 20 ? 'surprised' : 'half'} brows={f < tA ? 'neutral' : 'raised'} isWalking={walking} />
      <Svg>
        <g transform={`translate(${cartX} 1290)`}>
          <rect x={-130} y={-120} width={260} height={30} rx={8} fill="#8A5A2E" stroke={OL} strokeWidth={7} />
          <rect x={-150} y={-250} width={300} height={140} rx={14} fill="#D0212A" stroke={OL} strokeWidth={8} />
          <rect x={-136} y={-350} width={272} height={100} rx={12} fill="rgba(190,235,255,0.55)" stroke={OL} strokeWidth={7} />
          {[-90, -40, 10, 60, 100].map((x, i) => (
            <g key={x}>
              <line x1={x} y1={-340} x2={x} y2={-262} stroke="#8A5A2E" strokeWidth={5} />
              <circle cx={x} cy={-320 + (i % 2) * 6} r={20} fill="#E8A83E" stroke={OL} strokeWidth={5} />
            </g>
          ))}
          <rect x={-110} y={-440} width={220} height={64} rx={14} fill="#F4D03F" stroke={OL} strokeWidth={7} />
          <text x={0} y={-394} textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={44} fill="#8A3A1E">CILOR</text>
          <path d="M -170 -440 Q 0 -620 170 -440 Z" fill="#fff" stroke={OL} strokeWidth={7} />
          <path d="M -120 -450 Q -60 -560 0 -520 M 0 -520 Q 60 -580 120 -450" fill="none" stroke="#D0212A" strokeWidth={22} opacity={0.9} />
          <circle cx={-90} cy={-40} r={46} fill="#2B2F3A" stroke={OL} strokeWidth={8} />
          <circle cx={90} cy={-40} r={46} fill="#2B2F3A" stroke={OL} strokeWidth={8} />
          {[0, 1, 2].map((i) => {
            const k = mod(f * 2 + i * 22, 66);
            return <circle key={i} cx={-60 + i * 60} cy={-380 - k * 1.6} r={14 + k * 0.3} fill="#fff" opacity={0.7 * (1 - k / 66)} stroke="#C9D4E0" strokeWidth={3} />;
          })}
        </g>
        {f >= tA &&
          [0, 1, 2, 3].map((i) => (
            <path key={i} d={`M 700 ${700 + i * 30} q -30 -22 -60 0 t -60 0 t -60 0`} stroke="#FFB347" strokeWidth={8} fill="none" strokeLinecap="round" strokeDasharray="20 14" strokeDashoffset={f * 3} opacity={0.8 * pop(f, tA)} />
          ))}
        <Cat x={catX} y={1290} f={f} />
        <Bubble x={catX + 120} y={940} s={pop(f, tK)} text="meong~" w={240} tail={-1} />
      </Svg>
      {[['garam', 230, '#4A8BD6'], ['terasi', 540, '#8A5A2E'], ['kemiri', 850, '#DAA53E']].map(([w, x, bg], i) => (
        <div key={w as string} style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `translate(${fall * (i - 1) * 6}px, ${fall * fall * 0.35}px) rotate(${fall * (i - 1) * 3}deg)`, opacity: Math.max(0, 1 - fall / 40)}}>
          <Pill x={x as number} y={210} scale={pop(f, 4 + i * 3)} bg={bg as string}>{w as string}</Pill>
        </div>
      ))}
    </>
  );
};

/* ═══ 4 LAYAR BIRU: depan ibu warung, otak error, cuma ingat kerupuk ═══ */
export const C4: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const tL = cue('layar', 4);
  const tK = cue('kerupuk', 4);
  const bsod = pop(f, tL) * (f < tK ? 1 : 1 - prog(f, tK, tK + 8));
  const glitch = f > tL && f < tK ? (f % 6 < 2 ? 8 : 0) : 0;
  const kk = pop(f, tK);
  return (
    <>
      <Svg>
        <rect {...WIDE} y={-100} height={1500} fill="#FBEBC8" />
        <path d={`M -20 200 ${Array.from({length: 12}).map((_, i) => `L ${i * 100 + 50} ${i % 2 ? 200 : 270}`).join(' ')} L 1100 330 L -20 330 Z`} fill="#9AA3B2" stroke={OL} strokeWidth={7} />
        <rect x={-20} y={330} width={1120} height={20} fill="#8A5A2E" stroke={OL} strokeWidth={6} />
        {[0, 1, 2].map((r) => (
          <g key={r}>
            <rect x={60} y={560 + r * 190} width={960} height={14} fill="#8A5A2E" stroke={OL} strokeWidth={5} />
            {Array.from({length: 9}).map((_, i) => (
              <rect key={i} x={80 + i * 104} y={500 + r * 190} width={80} height={60} rx={8} fill={['#E0463A', '#4A8BD6', '#F4D03F', '#3ECF5A', '#F277A8'][(i + r) % 5]} stroke={OL} strokeWidth={5} />
            ))}
          </g>
        ))}
        {Array.from({length: 9}).map((_, i) => (
          <rect key={i} x={50 + i * 120} y={350} width={56} height={90} rx={6} fill={['#F4D03F', '#E0463A', '#4A8BD6'][i % 3]} stroke={OL} strokeWidth={4} transform={`rotate(${Math.sin(f * 0.1 + i) * 2} ${78 + i * 120} 350)`} />
        ))}
        <rect {...WIDE} y={1290} height={700} fill="#C79B63" />
      </Svg>
      <Svg>
        <Ibu x={850} y={1230} s={0.95} dress="#4A8B9C" apron glasses />
        <Bubble x={820} y={580} s={pop(f, cue('warung', 4) + 6)} text="mau beli apa, Neng?" w={470} tail={-1} />
      </Svg>
      <BonengRigCharacter x={400} y={BY} frame={f} globalFrame={g0 + f} arms={f < tK ? 'thinking' : 'cheerful'} eyes={f < tL - 4 ? 'open' : f < tK ? 'surprised' : 'wink'} brows={f < tL - 4 ? 'neutral' : 'raised'} />
      <Svg>
        <rect {...WIDE} y={1130} height={90} fill="#B07A43" stroke={OL} strokeWidth={8} />
        <rect {...WIDE} y={1220} height={300} fill="#8A5A2E" stroke={OL} strokeWidth={8} />
        <g transform={`translate(${390 + glitch} 220) scale(${bsod})`} opacity={bsod > 0.02 ? 1 : 0}>
          <rect x={-300} y={-150} width={600} height={300} rx={22} fill="#1B4FD8" stroke={OL} strokeWidth={9} />
          <text x={-250} y={-30} fontFamily="Arial Black, Arial" fontSize={150} fill="#fff">:(</text>
          <text x={-250} y={60} fontFamily="Arial Black, Arial" fontSize={40} fill="#fff">otak error: lupa pesanan</text>
          <rect x={-250} y={90} width={500} height={16} rx={8} fill="#7FA0F0" />
          <rect x={-250} y={90} width={500 * Math.min(1, (f - tL) / 40)} height={16} rx={8} fill="#fff" />
        </g>
        {[0, 1, 2].map((i) => (
          <Kerupuk key={i} x={290 + i * 110} y={220 + (i % 2) * 40} s={kk * 1.0} rot={-12 + i * 12} />
        ))}
      </Svg>
      <Pill y={470} scale={kk} bg="#F4B03F" color="#4A2C18">cuma ingat: kerupuk!</Pill>
    </>
  );
};

/* ═══ 5 TWIST & LOOP: pulang bawa kerupuk, disuruh putar balik, kembali ke hook ═══ */
export const C5: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const tD = cue('disuruh', 5);
  const tP = cue('putar', 5);
  const tK = cue('Kamu', 5);
  const tW = cue('warung', 5);
  const turned = f >= tP + 10;
  const flip = turned ? -1 : 1;
  const sc = turned ? -(f - tP - 10) * 4 : 0;
  const eyes: EyeKind = f < tD ? 'open' : f < tK ? 'surprised' : 'wink';
  const brows: BrowKind = f < tD ? 'cheerful' : f < tK ? 'raised' : 'cheerful';
  const handX = 420 + (820 - 512) * flip;
  return (
    <>
      <Svg>
        <Road sc={sc} id="wsky5" />
        <g transform="translate(920 1290)">
          <rect x={-190} y={-340} width={380} height={340} fill="#F6E3B8" stroke={OL} strokeWidth={8} />
          <polygon points="-230,-340 0,-510 230,-340" fill="#B84A39" stroke={OL} strokeWidth={8} strokeLinejoin="round" />
          <rect x={-70} y={-240} width={140} height={240} rx={14} fill="#8A5A2E" stroke={OL} strokeWidth={8} />
        </g>
      </Svg>
      <BonengRigCharacter x={420} y={BY} frame={f} globalFrame={g0 + f} arms="cheerful" eyes={eyes} brows={brows} flip={flip} isWalking={turned} />
      <Svg>
        <Ibu x={830} y={1290} s={0.9} angry={f >= tD} />
        <Bubble x={810} y={640} s={pop(f, tD)} text="garamnya mana?!" w={420} tail={-1} color="#FFE9E5" />
        <Bubble x={810} y={640} s={pop(f, tW)} text="beliin garam, ya!" w={420} tail={-1} />
        <g transform={`translate(${handX} 724) scale(${pop(f, cue('kerupuk', 5))})`}>
          <path d="M -70 -10 Q -84 120 -56 150 L 56 150 Q 84 120 70 -10 Z" fill="rgba(235,245,255,0.75)" stroke={OL} strokeWidth={8} strokeLinejoin="round" />
          <path d="M -60 -10 L -30 -50 L 0 -10 L 30 -50 L 60 -10 Z" fill="#E0463A" stroke={OL} strokeWidth={6} strokeLinejoin="round" />
          {[[-26, 56], [24, 40], [-4, 104], [30, 108]].map(([x, y], i) => (
            <Kerupuk key={i} x={x} y={y} s={0.34} rot={i * 25} />
          ))}
        </g>
        <g opacity={pop(f, tP)} transform={`translate(540 560) scale(${pop(f, tP)})`}>
          <path d="M -120 40 A 120 120 0 1 1 100 80" stroke="#E0463A" strokeWidth={22} fill="none" strokeLinecap="round" />
          <polygon points="76,30 140,100 56,110" fill="#E0463A" stroke={OL} strokeWidth={5} strokeLinejoin="round" />
        </g>
        <Salt x={160} y={600} s={pop(f, tD + 6) * 1.5} />
        {f >= tW && [0, 1, 2, 3].map((i) => (
          <polygon key={i} points="0,-20 6,-6 20,0 6,6 0,20 -6,6 -20,0 -6,-6" transform={`translate(${160 + Math.cos(i * 1.6 + f * 0.1) * 90} ${600 + Math.sin(i * 1.6 + f * 0.1) * 90}) scale(${pop(f, tW + i * 3)})`} fill="#FFE27A" stroke={OL} strokeWidth={3} />
        ))}
      </Svg>
      <Pill y={200} scale={pop(f, tD)} bg="#E0463A">garamnya ketinggalan!</Pill>
      <Pill y={320} scale={pop(f, tK)} bg="#4A8BD6">tim lupa pesanan warung?</Pill>
    </>
  );
};
