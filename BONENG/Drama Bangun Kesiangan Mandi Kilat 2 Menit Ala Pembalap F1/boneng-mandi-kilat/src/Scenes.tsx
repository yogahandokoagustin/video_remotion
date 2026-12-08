import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BonengRigCharacter} from './BonengRig';
import {Pill, Svg, mod, pop, rnd} from './common';
import {cue} from './data';
import {lerp, prog} from './utils';

type P = {g0: number};
const WIDE = {x: -300, width: 1700};
const BX = 540;
const BY = 696; // kanvas rig: kaki di y=1650, kepala mulai y~750 (Boneng di tengah bawah)
const GROUND = 1650;
const OL = '#4A2C18';
const PROP_TOP = 255; // prop mengambang mulai top: 255px
const PY = PROP_TOP + 190;

const Zoom: React.FC<{z?: number; dx?: number; dy?: number; ox?: string; children: React.ReactNode}> = ({z = 1, dx = 0, dy = 0, ox = '50% 72%', children}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `translate(${dx}px, ${dy}px) scale(${z})`, transformOrigin: ox}}>{children}</div>
);

const Punch: React.FC<{x?: number; y: number; s: number; lines: string[]; color?: string; size?: number}> = ({x = 540, y, s, lines, color = '#FFD23F', size = 112}) => (
  <g transform={`translate(${x} ${y}) rotate(-4) scale(${s})`} opacity={s > 0.02 ? 1 : 0}>
    {lines.map((t, i) => (
      <text key={i} y={i * size * 0.95} textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={size} fill={color} stroke={OL} strokeWidth={size * 0.17} paintOrder="stroke" strokeLinejoin="round">{t}</text>
    ))}
  </g>
);

const Dust: React.FC<{x: number; y: number; f: number; t0: number}> = ({x, y, f, t0}) =>
  f >= t0 ? (
    <>
      {[0, 1, 2, 3, 4].map((i) => {
        const k = Math.min(60, f - t0 - i * 3);
        if (k < 0) return null;
        return <circle key={i} cx={x + (i - 2) * 60 + k * (i - 2) * 1.2} cy={y - k * 1.1 - (i % 2) * 20} r={30 + k * 0.7} fill="#E8D9B0" stroke="#C9B58A" strokeWidth={4} opacity={Math.max(0, 0.9 - k / 60)} />;
      })}
    </>
  ) : null;

/* ───── latar ───── */
const Bedroom: React.FC<{f: number}> = ({f}) => (
  <>
    <rect {...WIDE} y={-100} height={1800} fill="#FFE9B8" />
    {Array.from({length: 9}).map((_, i) => (
      <rect key={i} x={i * 140 - 30} y={-100} width={70} height={1800} fill="#F5C76A" opacity={0.14} />
    ))}
    <g transform="translate(790 620)">
      <rect x={-170} y={-230} width={340} height={440} rx={14} fill="#BFE6F5" stroke={OL} strokeWidth={12} />
      <line x1={0} y1={-230} x2={0} y2={210} stroke={OL} strokeWidth={10} />
      <line x1={-170} y1={0} x2={170} y2={0} stroke={OL} strokeWidth={10} />
      <circle cx={80} cy={-120} r={50} fill="#FFE27A" stroke={OL} strokeWidth={6} />
      {Array.from({length: 10}).map((_, i) => (
        <line key={i} x1={80 + Math.cos(i * 0.628) * 62} y1={-120 + Math.sin(i * 0.628) * 62} x2={80 + Math.cos(i * 0.628) * 92} y2={-120 + Math.sin(i * 0.628) * 92} stroke="#FFD23F" strokeWidth={8} strokeLinecap="round" />
      ))}
    </g>
    <rect {...WIDE} y={GROUND - 30} height={500} fill="#C79B63" />
    <rect {...WIDE} y={GROUND - 40} height={16} fill="#8A5A2E" />
    <g transform="translate(130 1650)">
      <rect x={-130} y={-180} width={340} height={150} rx={20} fill="#4A8BD6" stroke={OL} strokeWidth={9} />
      <rect x={-130} y={-260} width={340} height={100} rx={34} fill="#fff" stroke={OL} strokeWidth={9} />
      <rect x={-146} y={-300} width={40} height={300} rx={12} fill="#8A5A2E" stroke={OL} strokeWidth={9} />
      {f < 40 && <path d="M 20 -150 q 60 -60 120 0" stroke="#fff" strokeWidth={0} fill="none" />}
    </g>
  </>
);

const Hallway: React.FC<{f: number}> = ({f}) => (
  <>
    <rect {...WIDE} y={-100} height={1800} fill="#FDE2B5" />
    <polygon points="-300,-100 320,640 320,1400 -300,2200" fill="#EBC890" stroke={OL} strokeWidth={8} />
    <polygon points="1380,-100 760,640 760,1400 1380,2200" fill="#EBC890" stroke={OL} strokeWidth={8} />
    <polygon points="-300,2200 320,1400 760,1400 1380,2200" fill="#C79B63" stroke={OL} strokeWidth={8} />
    <rect x={320} y={640} width={440} height={760} fill="#FFF0D0" stroke={OL} strokeWidth={8} />
    <rect x={430} y={760} width={220} height={640} rx={10} fill="#4A8BD6" stroke={OL} strokeWidth={9} />
    <path d="M 540 900 Q 500 960 540 1000 Q 580 960 540 900 Z" fill="#fff" stroke={OL} strokeWidth={6} />
    <circle cx={620} cy={1100} r={12} fill="#FFD23F" stroke={OL} strokeWidth={4} />
    {Array.from({length: 26}).map((_, i) => {
      const a = (i / 26) * Math.PI * 2;
      const k = mod(f * 9 + i * 37, 400);
      return <line key={i} x1={540 + Math.cos(a) * (120 + k)} y1={1050 + Math.sin(a) * (120 + k) * 0.9} x2={540 + Math.cos(a) * (200 + k * 1.6)} y2={1050 + Math.sin(a) * (200 + k * 1.6) * 0.9} stroke="#fff" strokeWidth={6} opacity={0.5} strokeLinecap="round" />;
    })}
  </>
);

const Flames: React.FC<{f: number; x: number; y: number}> = ({f, x, y}) => (
  <>
    {Array.from({length: 7}).map((_, i) => {
      const fl = 0.8 + 0.4 * Math.sin(f * 0.9 + i * 1.7);
      return (
        <g key={i} transform={`translate(${x + (i - 3) * 75} ${y + Math.abs(i - 3) * 22}) scale(${fl})`}>
          <path d="M 0 0 Q -46 -90 0 -210 Q 56 -100 0 0 Z" fill="#FF8A1E" stroke={OL} strokeWidth={6} strokeLinejoin="round" />
          <path d="M 0 -20 Q -22 -80 0 -150 Q 26 -80 0 -20 Z" fill="#FFE27A" />
        </g>
      );
    })}
  </>
);

const Gate: React.FC<{f: number; locked: boolean; swing?: number; lockX?: number}> = ({f, locked, swing = 0, lockX = 540}) => (
  <>
    <defs>
      <linearGradient id="gsky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#BFE3F7" />
        <stop offset="1" stopColor="#EAF6FF" />
      </linearGradient>
    </defs>
    <rect {...WIDE} y={-100} height={1800} fill="url(#gsky)" />
    <rect x={-100} y={700} width={1300} height={420} fill="#F2D7A6" stroke={OL} strokeWidth={8} />
    <polygon points="-100,700 540,520 1180,700" fill="#B84A39" stroke={OL} strokeWidth={8} strokeLinejoin="round" />
    {[100, 300, 780, 980].map((x) => (
      <rect key={x} x={x - 40} y={800} width={80} height={90} fill="#BFE6F5" stroke={OL} strokeWidth={6} />
    ))}
    <rect {...WIDE} y={GROUND - 40} height={500} fill="#D4B98C" />
    <rect {...WIDE} y={GROUND - 40} height={16} fill="#A39784" />
    <rect x={30} y={1120} width={150} height={480} fill="#CFC7B8" stroke={OL} strokeWidth={8} />
    <rect x={900} y={1120} width={150} height={480} fill="#CFC7B8" stroke={OL} strokeWidth={8} />
    {Array.from({length: 9}).map((_, i) => (
      <g key={i}>
        <rect x={190 + i * 78} y={1160} width={18} height={440} fill="#2B2F3A" stroke={OL} strokeWidth={4} />
        <polygon points={`${186 + i * 78},1160 ${199 + i * 78},1120 ${212 + i * 78},1160`} fill="#2B2F3A" />
      </g>
    ))}
    <rect x={180} y={1230} width={720} height={16} fill="#2B2F3A" />
    <rect x={180} y={1500} width={720} height={16} fill="#2B2F3A" />
    {locked && (
      <g transform={`translate(${lockX} 1370) rotate(${swing})`}>
        <path d="M -60 -50 Q -60 -130 0 -130 Q 60 -130 60 -50" stroke="#9AA3B2" strokeWidth={26} fill="none" strokeLinecap="round" />
        <path d="M -60 -50 Q -60 -130 0 -130 Q 60 -130 60 -50" stroke={OL} strokeWidth={6} fill="none" strokeLinecap="round" />
        <rect x={-96} y={-56} width={192} height={150} rx={22} fill="#E8C43A" stroke={OL} strokeWidth={9} />
        <circle cx={0} cy={4} r={20} fill={OL} />
        <rect x={-8} y={10} width={16} height={46} rx={6} fill={OL} />
      </g>
    )}
  </>
);

/* ═══ BN19-C1: jam weker 06:50, Boneng melompat dari kasur, MODE KILAT! ═══ */
export const C1: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const jump = f < 78 ? -170 * Math.abs(Math.sin(f * 0.12)) * (1 - f / 100) : 0;
  const ring = f < 200 ? 7 * Math.sin(f * 1.6) : 2 * Math.sin(f * 1.6);
  return (
    <Zoom z={lerp(f, 0, 60, 1, 1.14)}>
      <Svg>
        <Bedroom f={f} />
        <g transform={`translate(300 ${PY + 180})`}>
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M ${-150 - i * 24} -40 q -20 40 0 80 M ${150 + i * 24} -40 q 20 40 0 80`} stroke="#E0463A" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.7 - i * 0.2} />
          ))}
          <g transform={`rotate(${ring})`}>
            <circle cx={-70} cy={-110} r={34} fill="#FFD23F" stroke={OL} strokeWidth={8} />
            <circle cx={70} cy={-110} r={34} fill="#FFD23F" stroke={OL} strokeWidth={8} />
            <circle r={112} fill="#E0463A" stroke={OL} strokeWidth={10} />
            <circle r={84} fill="#fff" stroke={OL} strokeWidth={7} />
            <line x1={0} y1={0} x2={Math.sin((205 * Math.PI) / 180) * 44} y2={-Math.cos((205 * Math.PI) / 180) * 44} stroke={OL} strokeWidth={10} strokeLinecap="round" />
            <line x1={0} y1={0} x2={Math.sin((300 * Math.PI) / 180) * 66} y2={-Math.cos((300 * Math.PI) / 180) * 66} stroke="#E0463A" strokeWidth={8} strokeLinecap="round" />
            <circle r={9} fill={OL} />
          </g>
          <text y={190} textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={52} fill="#fff" stroke={OL} strokeWidth={10} paintOrder="stroke">06:50</text>
        </g>
      </Svg>
      <BonengRigCharacter x={BX} y={BY} frame={f} globalFrame={g0 + f} arms="surprised" eyes="surprised" brows="raised" talking={false} mouthOverride="o" yOffset={jump} />
      <Svg>
        <Punch y={PROP_TOP + 90} s={pop(f, 22)} lines={['MODE KILAT!']} color="#FF6B2B" size={128} />
      </Svg>
    </Zoom>
  );
};

/* ═══ BN19-C2: mode turbo pembalap, lari di lorong menuju kamar mandi ═══ */
export const C2: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const tJ = cue('jam', 2, 1);
  return (
    <Zoom z={1.02} dx={5 * Math.sin(f * 1.3)}>
      <Svg>
        <Hallway f={f} />
        <Flames f={f} x={BX - 40} y={1560} />
        <g transform={`translate(780 ${PY + 40}) scale(${pop(f, tJ)})`}>
          <circle r={96} fill="#fff" stroke={OL} strokeWidth={9} />
          {Array.from({length: 12}).map((_, i) => (
            <line key={i} x1={Math.sin((i * Math.PI) / 6) * 76} y1={-Math.cos((i * Math.PI) / 6) * 76} x2={Math.sin((i * Math.PI) / 6) * 88} y2={-Math.cos((i * Math.PI) / 6) * 88} stroke={OL} strokeWidth={5} />
          ))}
          <line x1={0} y1={0} x2={Math.sin((210 * Math.PI) / 180) * 44} y2={-Math.cos((210 * Math.PI) / 180) * 44} stroke={OL} strokeWidth={9} strokeLinecap="round" />
          <line x1={0} y1={0} x2={Math.sin((348 * Math.PI) / 180) * 66} y2={-Math.cos((348 * Math.PI) / 180) * 66} stroke="#E0463A" strokeWidth={7} strokeLinecap="round" />
          <text y={140} textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={42} fill="#fff" stroke={OL} strokeWidth={9} paintOrder="stroke">hampir 07:00</text>
        </g>
      </Svg>
      <BonengRigCharacter x={BX} y={BY} frame={f} globalFrame={g0 + f} arms="wave" eyes="open" brows="raised" talking={false} mouthOverride="a" isWalking cadence={4} />
      <Svg>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} x={mod(i * 260 - f * 40, 1700) - 300} y={900 + i * 110} width={300} height={8} rx={4} fill="#fff" opacity={0.55} />
        ))}
      </Svg>
      <Pill y={175} scale={pop(f, cue('turbo', 2))} bg="#E0463A">mode turbo pembalap!</Pill>
    </Zoom>
  );
};

/* ═══ BN19-C3: montase 3 aksi super cepat (3 gayung, seragam, roti di teras) ═══ */
const Beat: React.FC<{f: number; beat: number}> = ({f, beat}) => (
  <>
    {beat === 0 && (
      <>
        <rect {...WIDE} y={-100} height={1800} fill="#BFE6F5" />
        {Array.from({length: 12}).map((_, r) =>
          Array.from({length: 8}).map((__, c) => (
            <rect key={`${r}${c}`} x={c * 150 - 20} y={r * 150 - 40} width={140} height={140} fill={(r + c) % 2 ? '#DFF3FB' : '#CBEAF6'} stroke="#9ACBE0" strokeWidth={4} />
          )),
        )}
        <rect {...WIDE} y={GROUND - 30} height={500} fill="#8FC9DD" />
      </>
    )}
    {beat === 1 && (
      <>
        <rect {...WIDE} y={-100} height={1800} fill="#F6E0F0" />
        <rect x={80} y={300} width={920} height={1300} rx={16} fill="#E8B98A" stroke={OL} strokeWidth={10} />
        <line x1={540} y1={300} x2={540} y2={1600} stroke={OL} strokeWidth={8} />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${200 + i * 160} 520)`}>
            <path d="M -50 0 L 0 -40 L 50 0 Z" fill="none" stroke="#6B7280" strokeWidth={6} />
            <path d="M -50 0 L -60 140 L 60 140 L 50 0 Z" fill={['#fff', '#BFE6F5', '#F4D03F'][i]} stroke={OL} strokeWidth={6} opacity={0.5} />
          </g>
        ))}
        <rect {...WIDE} y={GROUND - 30} height={500} fill="#C79B63" />
      </>
    )}
    {beat === 2 && (
      <>
        <rect {...WIDE} y={-100} height={1800} fill="#FFE9B8" />
        <rect x={560} y={620} width={420} height={1000} rx={10} fill="#8A5A2E" stroke={OL} strokeWidth={10} />
        <circle cx={620} cy={1160} r={16} fill="#FFD23F" stroke={OL} strokeWidth={5} />
        <polygon points="520,620 770,420 1020,620" fill="#B84A39" stroke={OL} strokeWidth={9} strokeLinejoin="round" />
        <rect {...WIDE} y={GROUND - 30} height={500} fill="#D4B98C" />
        <rect x={140} y={GROUND - 30} width={340} height={50} rx={10} fill="#6B7280" stroke={OL} strokeWidth={7} />
      </>
    )}
  </>
);

export const C3: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const t1 = cue('pakai', 3) - 6;
  const t2 = cue('mengunyah', 3) - 6;
  const beat = f < t1 ? 0 : f < t2 ? 1 : 2;
  const tG = cue('gayung', 3);
  const tS = cue('seragam', 3);
  const tR = cue('roti', 3);
  const flashes = [t1, t2].map((t) => (f >= t && f < t + 5 ? 1 - (f - t) / 5 : 0));
  return (
    <Zoom z={1.02}>
      <Svg>
        <Beat f={f} beat={beat} />
      </Svg>
      <BonengRigCharacter x={BX} y={BY} frame={f} globalFrame={g0 + f} arms="cheerful" eyes="happy_arc" brows="cheerful" talking={false} mouthOverride="mbp" isWalking={beat !== 1} cadence={4} outfit={f >= tS - 4 ? 'uniform' : undefined} />
      <Svg>
        {beat === 0 &&
          [0, 1, 2].map((i) => {
            const t = tG - 8 + i * 12;
            const k = Math.max(0, f - t);
            return (
              <g key={i} opacity={f >= t ? Math.max(0, 1 - k / 34) : 0}>
                {Array.from({length: 9}).map((_, j) => (
                  <circle key={j} cx={540 + Math.cos(j * 0.7 + i) * (60 + k * 6)} cy={1050 + Math.sin(j * 0.7 + i) * (40 + k * 5) - k * 2} r={14 - k * 0.2} fill="#58A6FF" stroke={OL} strokeWidth={3} />
                ))}
              </g>
            );
          })}
        {beat === 0 && (
          <g transform={`translate(780 ${PY + 40}) rotate(${-30 + 22 * Math.sin(f * 0.5)})`}>
            <path d="M -70 -50 L 70 -50 L 52 60 Q 0 84 -52 60 Z" fill="#4A8BD6" stroke={OL} strokeWidth={9} strokeLinejoin="round" />
            <rect x={60} y={-22} width={150} height={26} rx={12} fill="#4A8BD6" stroke={OL} strokeWidth={8} />
            <ellipse cx={0} cy={-50} rx={70} ry={16} fill="#BFE6F5" stroke={OL} strokeWidth={7} />
          </g>
        )}
        {beat === 1 && (
          <g transform={`translate(540 ${PY + 40}) scale(${pop(f, tS - 6)})`}>
            <path d="M -110 -60 L -60 -100 L 60 -100 L 110 -60 L 80 -20 L 60 -40 L 60 90 L -60 90 L -60 -40 L -80 -20 Z" fill="#fff" stroke={OL} strokeWidth={9} strokeLinejoin="round" />
            <path d="M -60 90 L -90 160 L 90 160 L 60 90 Z" fill="#D0212A" stroke={OL} strokeWidth={9} strokeLinejoin="round" />
          </g>
        )}
        {beat === 2 && (
          <g transform={`translate(${620 + 12 * Math.sin(f * 1.1)} 1150) rotate(${-14 + 8 * Math.sin(f * 1.1)})`}>
            <path d="M -60 40 L -60 -30 Q -60 -70 -20 -70 Q 0 -90 20 -70 Q 60 -70 60 -30 L 60 40 Z" fill="#E8B96A" stroke={OL} strokeWidth={8} strokeLinejoin="round" />
            <path d="M 60 -30 Q 40 -20 56 0 Q 36 10 60 30" fill="#FFE9B8" stroke={OL} strokeWidth={6} />
          </g>
        )}
        {flashes.map((o, i) => (
          <rect key={i} {...WIDE} y={-100} height={2200} fill="#fff" opacity={o} />
        ))}
      </Svg>
      <Pill y={175} scale={beat === 0 ? pop(f, tG - 8) : 0} bg="#4A8BD6">3 gayung secepat kilat</Pill>
      <Pill y={175} scale={beat === 1 ? pop(f, tS - 6) : 0} bg="#D0212A">seragam sambil lompat</Pill>
      <Pill y={175} scale={beat === 2 ? pop(f, tR) : 0} bg="#C98F55">roti di depan pintu</Pill>
    </Zoom>
  );
};

/* ═══ BN19-C4: sampai gerbang sekolah, rem mendadak, ngos-ngosan ═══ */
export const C4: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const tA = cue('depan', 4);
  const run = f < tA;
  const sc = f < tA ? f * 12 * (1 - 0.7 * prog(f, tA - 30, tA)) : 0;
  const pant = prog(f, tA, tA + 14);
  return (
    <Zoom z={1.03} dx={run ? 4 * Math.sin(f * 1.3) : 0}>
      <Svg>
        <Gate f={f} locked={false} />
        {run &&
          [0, 1, 2, 3].map((i) => (
            <rect key={i} x={mod(i * 300 - sc * 1.4, 1700) - 300} y={1080 + i * 120} width={320} height={8} rx={4} fill="#fff" opacity={0.6} />
          ))}
      </Svg>
      <BonengRigCharacter x={BX} y={BY} frame={f} globalFrame={g0 + f} arms="thinking" eyes={run ? 'open' : 'closed'} brows="neutral" talking={false} mouthOverride="o" isWalking={run} cadence={4} pant={pant} />
      <Svg>
        <Dust x={BX} y={GROUND - 40} f={f} t0={tA} />
        {f > tA + 10 &&
          [0, 1, 2].map((i) => {
            const k = mod(f * 2 + i * 14, 42);
            return <path key={i} d="M 0 -22 Q 14 2 0 14 Q -14 2 0 -22 Z" transform={`translate(${BX + (i - 1) * 80} ${1000 + k * 1.4})`} fill="#8FD0FF" stroke={OL} strokeWidth={4} opacity={1 - k / 42} />;
          })}
      </Svg>
      <Pill y={175} scale={pop(f, cue('napas', 4))} bg="#4A8BD6">napas ngos-ngosan</Pill>
    </Zoom>
  );
};

/* ═══ BN19-C5: gerbang digembok, kalender MINGGU, Boneng melongo ═══ */
export const C5: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const tD = cue('digembok', 5);
  const tM = cue('Minggu', 5);
  const lock = pop(f, tD - 6);
  return (
    <Zoom z={1} dx={lerp(f, 0, 50, 50, 0)}>
      <Svg>
        <Gate f={f} locked={f >= tD - 6} swing={8 * Math.sin(f * 0.25) * lock} lockX={310} />
        <g transform={`translate(190 ${PY + 130})`}>
          <rect x={-100} y={-40} width={200} height={310} fill="#8A5A2E" stroke={OL} strokeWidth={8} />
          <rect x={-150} y={-190} width={300} height={190} rx={10} fill="#C98F55" stroke={OL} strokeWidth={9} />
          <rect x={-128} y={-170} width={256} height={150} fill="#fff" stroke={OL} strokeWidth={6} />
          {[-130, -108, -86, -64].map((y) => (<line key={y} x1={-108} y1={y + 20} x2={108} y2={y + 20} stroke="#C9D4E0" strokeWidth={5} />))}
        </g>
        <g transform={`translate(780 ${PY + 60}) rotate(5) scale(${pop(f, tM - 8)})`}>
          <rect x={-130} y={-150} width={260} height={290} rx={14} fill="#fff" stroke={OL} strokeWidth={9} />
          <rect x={-130} y={-150} width={260} height={64} rx={14} fill="#E0463A" stroke={OL} strokeWidth={9} />
          <text y={-100} textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={40} fill="#fff">MINGGU</text>
          <text y={60} textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={150} fill="#E0463A" stroke={OL} strokeWidth={10} paintOrder="stroke">7</text>
        </g>
      </Svg>
      <BonengRigCharacter x={BX + 150} y={BY} frame={f} globalFrame={g0 + f} arms="surprised" eyes="surprised" brows="raised" talking={false} mouthOverride="e" flush={0.25} />
      <Pill y={175} scale={pop(f, tM)} bg="#E0463A">hari ini hari Minggu!</Pill>
    </Zoom>
  );
};

/* ═══ BN19-C6: stopwatch, pose V, kedip ceria, CTA rekor ═══ */
export const C6: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const spin = f * 0.5;
  return (
    <Zoom z={1}>
      <Svg>
        <Gate f={f} locked lockX={310} />
        {Array.from({length: 6}).map((_, i) => (
          <polygon key={i} points="0,-22 7,-7 22,0 7,7 0,22 -7,7 -22,0 -7,-7" transform={`translate(${BX + 150 + Math.cos(i * 1.05 + f * 0.1) * 360} ${1050 + Math.sin(i * 1.05 + f * 0.1) * 260}) scale(${pop(f, 6 + i * 3)})`} fill="#FFE27A" stroke={OL} strokeWidth={3} />
        ))}
      </Svg>
      <BonengRigCharacter x={BX + 150} y={BY} frame={f} globalFrame={g0 + f} arms="peace" eyes="wink" brows="cheerful" talking={false} mouthOverride="smile" isSwaying />
      <Svg>
        <g transform={`translate(542 1440) scale(${pop(f, 4)})`}>
          <rect x={-14} y={-92} width={28} height={22} rx={6} fill="#9AA3B2" stroke={OL} strokeWidth={6} />
          <circle r={62} fill="#fff" stroke={OL} strokeWidth={9} />
          <circle r={50} fill="none" stroke="#C9D4E0" strokeWidth={5} />
          <line x1={0} y1={0} x2={Math.sin(spin) * 40} y2={-Math.cos(spin) * 40} stroke="#E0463A" strokeWidth={7} strokeLinecap="round" />
          <circle r={7} fill={OL} />
        </g>
        <Punch y={PROP_TOP + 90} s={pop(f, 10)} lines={['REKOR BERAPA', 'MENIT?']} color="#FFD23F" size={92} />
      </Svg>
    </Zoom>
  );
};
