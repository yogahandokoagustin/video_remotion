import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BonengRigCharacter, EyeKind, BrowKind} from './BonengRig';
import {Pill, Svg, mod, pop, rnd} from './common';
import {cue} from './data';
import {lerp, prog} from './utils';

type P = {g0: number};
const WIDE = {x: -300, width: 1700};
const BX = 540;
const BY = 696; // kanvas rig 1024px: kaki di y=1650, kepala mulai y~750 (Boneng di tengah bawah)
const OL = '#4A2C18';
const DESK = 1400;
const PROP_TOP = 255; // prop mengambang mulai top: 255px
const PY = PROP_TOP + 190;

/* ───── kamar belajar: dinding, kasur (belakang punggung), kipas nomor 2 ───── */
const Room: React.FC<{f: number; wind?: number; pillow?: number; pull?: number}> = ({f, wind = 0, pillow = 0, pull = 0}) => (
  <>
    <rect {...WIDE} y={-100} height={1600} fill="#FBE3C0" />
    {Array.from({length: 10}).map((_, i) => (
      <rect key={i} x={i * 130 - 20} y={-100} width={64} height={1600} fill="#E0AC84" opacity={0.16} />
    ))}
    <rect {...WIDE} y={1180} height={330} fill="#E8B98A" />
    {Array.from({length: 12}).map((_, i) => (
      <path key={i} d={`M ${i * 100 - 20} 1280 q 50 -60 100 0`} stroke="#DAA53E" strokeWidth={6} fill="none" opacity={0.7} />
    ))}
    <rect {...WIDE} y={1500} height={500} fill="#C79B63" />
    <rect {...WIDE} y={1490} height={16} fill="#8A5A2E" />
    <g transform="translate(540 -100)">
      <line x1={0} y1={0} x2={0} y2={260} stroke={OL} strokeWidth={6} />
      <path d="M -90 330 Q 0 230 90 330 Z" fill="#FFE27A" stroke={OL} strokeWidth={7} strokeLinejoin="round" />
    </g>
    {/* kasur */}
    <g transform={`translate(${-8 * pull * Math.sin(f * 0.2)} 0)`}>
      <rect x={16} y={1090} width={36} height={330} rx={10} fill="#8A5A2E" stroke={OL} strokeWidth={7} />
      <rect x={20} y={1260} width={400} height={150} rx={14} fill="#8A5A2E" stroke={OL} strokeWidth={7} />
      <rect x={30} y={1200} width={380} height={90} rx={26} fill="#4A8BD6" stroke={OL} strokeWidth={7} />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M ${70 + i * 90} 1210 q 20 40 0 76`} stroke="#8FBFF0" strokeWidth={9} fill="none" strokeLinecap="round" />
      ))}
      <ellipse cx={118} cy={1176} rx={92} ry={42} fill="#fff" stroke={OL} strokeWidth={7} />
      {pillow > 0 && (
        <g transform="translate(118 1176)" opacity={pillow}>
          <circle cx={-26} cy={-4} r={7} fill={OL} />
          <circle cx={26} cy={-4} r={7} fill={OL} />
          <path d="M -20 14 Q 0 30 20 14" stroke={OL} strokeWidth={6} fill="none" strokeLinecap="round" />
          <ellipse cx={-52} cy={10} rx={14} ry={8} fill="#F0877A" opacity={0.7} />
          <ellipse cx={52} cy={10} rx={14} ry={8} fill="#F0877A" opacity={0.7} />
        </g>
      )}
    </g>
    {/* kipas angin nomor 2 */}
    <ellipse cx={900} cy={1440} rx={78} ry={20} fill="#6B7280" stroke={OL} strokeWidth={7} />
    <rect x={890} y={1090} width={20} height={350} fill="#9AA3B2" stroke={OL} strokeWidth={6} />
    <circle cx={900} cy={990} r={126} fill="#E8F4FF" opacity={0.85} stroke={OL} strokeWidth={8} />
    {[0, 1, 2].map((i) => (
      <ellipse key={i} cx={900} cy={920} rx={30} ry={72} fill="#6FD6C8" stroke={OL} strokeWidth={6} transform={`rotate(${i * 120 + f * 38} 900 990)`} />
    ))}
    <circle cx={900} cy={990} r={104} fill="none" stroke="#9AA3B2" strokeWidth={5} />
    <circle cx={900} cy={990} r={22} fill="#D0212A" stroke={OL} strokeWidth={6} />
    <g transform="translate(900 1250)">
      <circle r={34} fill="#fff" stroke={OL} strokeWidth={6} />
      <text y={15} textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={44} fill="#D0212A">2</text>
    </g>
    {wind > 0 &&
      [0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M 780 ${900 + i * 52} q -30 -18 -60 0 t -60 0 t -60 0 t -60 0`} stroke="#8FD0FF" strokeWidth={8} fill="none" strokeLinecap="round" strokeDasharray="26 16" strokeDashoffset={f * 4 + i * 9} opacity={0.85 * wind} />
      ))}
  </>
);

const Book: React.FC<{open: boolean; flip?: number}> = ({open, flip = 1}) =>
  open ? (
    <g stroke={OL} strokeWidth={6} strokeLinejoin="round">
      <polygon points="330,1440 540,1424 540,1494 318,1512" fill="#FFFDF4" />
      <polygon points="540,1424 750,1440 762,1512 540,1494" fill="#FFFDF4" />
      {[0, 1, 2].map((i) => (
        <g key={i} stroke="#C9D4E0" strokeWidth={4}>
          <line x1={350} y1={1452 + i * 14} x2={520} y2={1440 + i * 14} />
          <line x1={560} y1={1440 + i * 14} x2={730} y2={1454 + i * 14} />
        </g>
      ))}
      <polygon points={`540,1424 ${540 + 210 * flip},1440 ${540 + 222 * flip},1512 540,1494`} fill="#F4F0E2" opacity={flip < 0.98 ? 1 : 0} />
      <line x1={540} y1={1424} x2={540} y2={1494} stroke={OL} strokeWidth={7} />
    </g>
  ) : (
    <g stroke={OL} strokeWidth={7} strokeLinejoin="round">
      <polygon points="370,1426 710,1426 736,1506 344,1506" fill="#4A8BD6" />
      <polygon points="344,1506 736,1506 736,1520 344,1520" fill="#FFFDF4" />
      <text x={540} y={1486} textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={44} fill="#fff" stroke="none">MTK</text>
    </g>
  );

const DeskFg: React.FC<{open: boolean; flip?: number}> = ({open, flip = 1}) => (
  <>
    <rect {...WIDE} y={DESK} height={92} fill="#C98F55" stroke={OL} strokeWidth={8} />
    <rect {...WIDE} y={DESK + 92} height={500} fill="#A8703F" stroke={OL} strokeWidth={8} />
    <g transform="translate(140 1400)">
      <ellipse cx={0} cy={8} rx={60} ry={14} fill="#6B7280" stroke={OL} strokeWidth={6} />
      <path d="M 0 0 L 40 -150 L 120 -170" stroke={OL} strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d="M 90 -190 L 190 -150 L 150 -100 Z" fill="#F4D03F" stroke={OL} strokeWidth={6} strokeLinejoin="round" />
    </g>
    <Book open={open} flip={flip} />
  </>
);

/* ───── prop mengambang (top: 255px) ───── */
const Gamepad: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-120} y={-56} width={240} height={116} rx={50} fill="#3D6FB5" stroke={OL} strokeWidth={8} />
    <rect x={-90} y={-20} width={50} height={16} fill="#fff" /><rect x={-73} y={-37} width={16} height={50} fill="#fff" />
    <circle cx={60} cy={-16} r={14} fill="#E0463A" stroke={OL} strokeWidth={4} /><circle cx={92} cy={6} r={14} fill="#F4D03F" stroke={OL} strokeWidth={4} />
    <circle cx={-26} cy={-110} r={34} fill="#fff" stroke={OL} strokeWidth={7} /><circle cx={26} cy={-110} r={34} fill="#fff" stroke={OL} strokeWidth={7} />
    <circle cx={-22} cy={-108} r={14} fill="#2D1A10" /><circle cx={30} cy={-108} r={14} fill="#2D1A10" />
  </g>
);
const Clock: React.FC<{x: number; y: number; s: number; f: number}> = ({x, y, s, f}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={100} fill="#fff" stroke={OL} strokeWidth={9} />
    {Array.from({length: 12}).map((_, i) => (
      <line key={i} x1={Math.sin((i * Math.PI) / 6) * 78} y1={-Math.cos((i * Math.PI) / 6) * 78} x2={Math.sin((i * Math.PI) / 6) * 92} y2={-Math.cos((i * Math.PI) / 6) * 92} stroke={OL} strokeWidth={6} />
    ))}
    <line x1={0} y1={0} x2={Math.sin(f * 0.3) * 70} y2={-Math.cos(f * 0.3) * 70} stroke="#E0463A" strokeWidth={8} strokeLinecap="round" />
    <line x1={0} y1={0} x2={Math.sin(f * 0.03) * 46} y2={-Math.cos(f * 0.03) * 46} stroke={OL} strokeWidth={10} strokeLinecap="round" />
    <text y={-118} textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={44} fill="#E0463A" stroke={OL} strokeWidth={8} paintOrder="stroke">5 menit</text>
  </g>
);
const Textbook: React.FC<{x: number; y: number; s: number; f: number; sleepy?: boolean}> = ({x, y, s, f, sleepy = true}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-100} y={-90} width={200} height={170} rx={12} fill="#4A8BD6" stroke={OL} strokeWidth={8} />
    <rect x={-100} y={-90} width={30} height={170} rx={8} fill="#2F6AA6" stroke={OL} strokeWidth={6} />
    <text x={14} y={-4} textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={52} fill="#fff">MTK</text>
    {sleepy && (
      <>
        <path d="M -20 -60 q 14 14 28 0 M 36 -60 q 14 14 28 0" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" />
        {[0, 1].map((i) => {
          const k = mod(f * 1.2 + i * 30, 60);
          return <text key={i} x={80 + k * 0.8} y={-90 - k * 1.2} fontFamily="Arial Black, Arial" fontSize={40 + i * 12} fill="#8FD0FF" stroke={OL} strokeWidth={6} paintOrder="stroke" opacity={1 - k / 60}>z</text>;
        })}
      </>
    )}
  </g>
);
const Battery: React.FC<{x: number; y: number; s: number; level: number}> = ({x, y, s, level}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-110} y={-56} width={210} height={112} rx={20} fill="#fff" stroke={OL} strokeWidth={9} />
    <rect x={100} y={-26} width={22} height={52} rx={8} fill={OL} />
    <rect x={-96} y={-42} width={Math.max(8, 182 * level)} height={84} rx={12} fill={level > 0.5 ? '#3ECF5A' : level > 0.25 ? '#F4D03F' : '#E0463A'} />
    <text y={104} textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={44} fill="#fff" stroke={OL} strokeWidth={8} paintOrder="stroke">{Math.round(level * 100)}%</text>
  </g>
);
const Brain: React.FC<{x: number; y: number; s: number; f: number}> = ({x, y, s, f}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -90 10 Q -130 -50 -70 -80 Q -50 -130 10 -110 Q 70 -130 90 -70 Q 140 -30 100 20 Q 110 70 50 74 Q 10 100 -30 74 Q -90 80 -90 10 Z" fill="#F29AB8" stroke={OL} strokeWidth={8} strokeLinejoin="round" />
    <path d="M -50 -30 Q -20 -60 10 -30 M 20 -20 Q 50 -50 70 -10 M -60 30 Q -20 10 20 40" stroke="#D86C92" strokeWidth={7} fill="none" strokeLinecap="round" />
    <circle cx={-26} cy={-6} r={8} fill="#2D1A10" /><circle cx={30} cy={-6} r={8} fill="#2D1A10" />
    <path d="M -14 20 Q 2 32 18 20" stroke={OL} strokeWidth={6} fill="none" strokeLinecap="round" />
    {['7×8', 'x²', '∑', '÷'].map((t, i) => (
      <text key={t} x={Math.cos(f * 0.04 + i * 1.57) * 150} y={Math.sin(f * 0.04 + i * 1.57) * 100 - 10} textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={42} fill="#fff" stroke={OL} strokeWidth={7} paintOrder="stroke">{t}</text>
    ))}
  </g>
);

const Sparkles: React.FC<{f: number; at: number}> = ({f, at}) => (
  <>
    {Array.from({length: 7}).map((_, i) => (
      <polygon key={i} points="0,-22 7,-7 22,0 7,7 0,22 -7,7 -22,0 -7,-7" transform={`translate(${540 + Math.cos(i * 0.9 + f * 0.04) * 380} ${1050 + Math.sin(i * 0.9 + f * 0.04) * 260}) scale(${pop(f, at + i * 3) * (0.7 + 0.3 * Math.sin(f * 0.2 + i))})`} fill="#FFE27A" stroke={OL} strokeWidth={3} />
    ))}
  </>
);

/* ═══ 1 HOOK: main game melek 100%, buka buku 5 menit langsung ngantuk ═══ */
export const C1: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const tG = cue('game', 1);
  const tB = cue('buka', 1);
  const tN = cue('ngantuk', 1);
  const sleepy = f >= tN - 4;
  const eyes: EyeKind = sleepy ? 'half' : 'surprised';
  const brows: BrowKind = sleepy ? 'neutral' : 'raised';
  return (
    <>
      <Svg>
        <Room f={f} />
      </Svg>
      <BonengRigCharacter x={BX} y={BY} frame={f} globalFrame={g0 + f} arms="thinking" eyes={eyes} brows={brows} isSwaying={sleepy} />
      <Svg>
        <DeskFg open={f >= tB} flip={1 - prog(f, tB, tB + 10)} />
        <Gamepad x={230} y={PY} s={pop(f, tG)} />
        <Clock x={540} y={PY + 10} s={pop(f, cue('lima', 1)) * 0.95} f={f} />
        <Textbook x={850} y={PY} s={pop(f, cue('buku', 1))} f={f} sleepy={f >= tN - 4} />
      </Svg>
      <Pill y={175} scale={f < tB ? pop(f, 8) : 0} bg="#4A8BD6">main game: melek 100%</Pill>
      <Pill y={175} scale={f >= tB ? pop(f, tB) : 0} bg="#E0463A">buka buku: ngantuk!</Pill>
    </>
  );
};

/* ═══ 2 KIPAS: angin sepoi-sepoi pantai Bali ═══ */
export const C2: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const tO = cue('membuka', 2);
  const tP = cue('pantai', 2);
  const bub = pop(f, tP);
  return (
    <>
      <Svg>
        <Room f={f} wind={prog(f, cue('angin', 2) - 10, cue('angin', 2) + 10)} />
      </Svg>
      <BonengRigCharacter x={BX} y={BY} frame={f} globalFrame={g0 + f} arms="idle" eyes="half" brows="neutral" isSwaying />
      <Svg>
        <DeskFg open flip={1 - prog(f, tO, tO + 12)} />
        <g transform={`translate(540 ${PY}) scale(${bub})`} opacity={bub > 0.02 ? 1 : 0}>
          <defs>
            <clipPath id="k2bub"><ellipse rx={250} ry={160} /></clipPath>
            <linearGradient id="k2sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#8FD0FF" />
              <stop offset="1" stopColor="#FFE9C7" />
            </linearGradient>
          </defs>
          <ellipse rx={262} ry={172} fill="#fff" stroke={OL} strokeWidth={9} />
          <g clipPath="url(#k2bub)">
            <rect x={-260} y={-170} width={520} height={340} fill="url(#k2sky)" />
            <circle cx={150} cy={-70} r={46} fill="#FFD23F" stroke={OL} strokeWidth={5} />
            <rect x={-260} y={30} width={520} height={140} fill="#3FA7D6" />
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M -260 ${50 + i * 28} q 40 -18 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0`} stroke="#fff" strokeWidth={5} fill="none" transform={`translate(${(f * 1.5 + i * 20) % 80 - 40} 0)`} />
            ))}
            <path d="M -150 40 Q -140 -40 -170 -90" stroke="#6B4A2A" strokeWidth={16} fill="none" strokeLinecap="round" />
            {[-60, -20, 20, 60].map((a) => (
              <path key={a} d={`M -170 -90 Q ${-170 + a * 1.4} ${-130 - Math.abs(a) * 0.3} ${-170 + a * 2.2} ${-80 + Math.abs(a) * 0.4}`} stroke="#3F8A4A" strokeWidth={14} fill="none" strokeLinecap="round" />
            ))}
          </g>
          {[0, 1].map((i) => (
            <circle key={i} cx={-210 + i * 36} cy={196 + i * 28} r={16 - i * 5} fill="#fff" stroke={OL} strokeWidth={6} />
          ))}
        </g>
      </Svg>
      <Pill y={175} scale={pop(f, cue('kipas', 2))} bg="#6FD6C8" color={OL}>kipas nomor 2 = angin pantai bali</Pill>
    </>
  );
};

/* ═══ 3 KASUR: gravitasi 10x memanggil nama Boneng ═══ */
export const C3: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const tK = cue('gravitasi', 3);
  const tC = cue('memanggil', 3);
  const pull = prog(f, tK, tK + 20);
  return (
    <>
      <Svg>
        <Room f={f} wind={0.5} pillow={pop(f, tC)} pull={pull} />
      </Svg>
      <BonengRigCharacter x={BX} y={BY} frame={f} globalFrame={g0 + f} arms="idle" eyes="closed" brows="neutral" isSwaying lean={-5 * pull} />
      <Svg>
        <DeskFg open />
        {[0, 1, 2].map((i) => (
          <g key={i} opacity={pull} transform={`translate(${-14 * Math.abs(Math.sin(f * 0.2 + i))} 0)`}>
            <polyline points={`${470 - i * 40},${1060 + i * 70} ${400 - i * 40},${1100 + i * 70} ${470 - i * 40},${1140 + i * 70}`} stroke="#B84A39" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ))}
        <g transform={`translate(540 ${PY}) scale(${pop(f, tK)})`}>
          <circle r={130} fill="#2A1C3A" stroke={OL} strokeWidth={9} />
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M ${-100 + i * 28} 0 A ${100 - i * 28} ${100 - i * 28} 0 1 1 ${100 - i * 28} 0`} stroke="#B58CFF" strokeWidth={9} fill="none" strokeLinecap="round" transform={`rotate(${f * (4 + i * 2)})`} />
          ))}
          <text y={22} textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={72} fill="#fff" stroke={OL} strokeWidth={9} paintOrder="stroke">10×</text>
        </g>
        <g transform={`translate(230 940) scale(${pop(f, tC)})`}>
          <rect x={-190} y={-52} width={380} height={104} rx={40} fill="#fff" stroke={OL} strokeWidth={8} />
          <polygon points="-60,50 -30,110 0,50" fill="#fff" stroke={OL} strokeWidth={8} strokeLinejoin="round" />
          <rect x={-66} y={44} width={70} height={12} fill="#fff" />
          <text y={14} textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={36} fill={OL}>Boneeeng… sini…</text>
        </g>
      </Svg>
      <Pill y={175} scale={pop(f, tK)} bg="#7B52C9">gravitasi kasur 10× lipat!</Pill>
    </>
  );
};

/* ═══ 4 HEMAT BATERAI: otak lagi mode hemat gara-gara angka matematika ═══ */
export const C4: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const tO = cue('otak', 4);
  const tH = cue('hemat', 4);
  const level = 1 - 0.85 * prog(f, tH - 6, tH + 50);
  return (
    <>
      <Svg>
        <Room f={f} wind={0.3} />
      </Svg>
      <BonengRigCharacter x={BX} y={BY} frame={f} globalFrame={g0 + f} arms="point" eyes="open" brows="raised" />
      <Svg>
        <DeskFg open />
        <Brain x={760} y={PY + 10} s={pop(f, tO) * 1.05} f={f} />
        <Battery x={290} y={PY - 10} s={pop(f, cue('baterai', 4) - 10)} level={level} />
      </Svg>
      <Pill y={175} scale={pop(f, tO)} bg="#E88CA8">otak lagi mode hemat baterai</Pill>
    </>
  );
};

/* ═══ 5 TWIST & LOOP: buku ditutup, ngantuk sembuh total, kembali ke hook ═══ */
export const C5: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const tD = cue('ditutup', 5);
  const tH = cue('hilang', 5);
  const tS = cue('siapa', 5);
  const eyes: EyeKind = f < tD ? 'half' : 'wink';
  return (
    <>
      <Svg>
        <Room f={f} />
      </Svg>
      <BonengRigCharacter x={BX} y={BY} frame={f} globalFrame={g0 + f} arms={f < tD ? 'idle' : 'peace'} eyes={eyes} brows={f < tD ? 'neutral' : 'cheerful'} isSwaying={f < tD} />
      <Svg>
        <DeskFg open={f < tD} flip={f < tD ? 1 : 1} />
        {f >= tH && <Sparkles f={f} at={tH} />}
        <Battery x={290} y={PY - 10} s={pop(f, tH) * (f < tS ? 1 : 0)} level={Math.min(1, 0.15 + 0.85 * prog(f, tH, tH + 24))} />
        <Gamepad x={230} y={PY} s={pop(f, tS)} />
        <Textbook x={850} y={PY} s={pop(f, tS + 6)} f={f} sleepy />
      </Svg>
      <Pill y={175} scale={f < tS ? pop(f, tH) : 0} bg="#3ECF5A">ngantuk sembuh total!</Pill>
      <Pill y={175} scale={pop(f, tS)} bg="#4A8BD6">siapa yang penyakitnya sama?</Pill>
    </>
  );
};
