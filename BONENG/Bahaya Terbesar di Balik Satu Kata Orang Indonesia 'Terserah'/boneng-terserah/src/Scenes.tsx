import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BonengRigCharacter, Viseme} from './BonengRig';
import {Pill, Svg, mod, pop} from './common';
import {cue} from './data';
import {lerp, prog} from './utils';

type P = {g0: number};
const WIDE = {x: -300, width: 1700};
const BX = 470;
const BY = 696; // kanvas rig: kaki di y=1650, kepala mulai y~750 (Boneng di tengah bawah)
const OL = '#4A2C18';
const TABLE = 1400;
const PROP_TOP = 255; // prop mengambang mulai top: 255px
const PY = PROP_TOP + 190;
const FX = 900; // posisi teman

const Zoom: React.FC<{z?: number; dx?: number; dy?: number; ox?: string; children: React.ReactNode}> = ({z = 1, dx = 0, dy = 0, ox = '45% 72%', children}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `translate(${dx}px, ${dy}px) scale(${z})`, transformOrigin: ox}}>{children}</div>
);

type Bg = 'street' | 'bakso' | 'menu' | 'cafe' | 'yellow';
const Backdrop: React.FC<{f: number; kind: Bg}> = ({f, kind}) => {
  const sky = kind === 'street' ? ['#BFE3F7', '#EAF6FF'] : kind === 'bakso' ? ['#FFD9A0', '#FFF0D6'] : kind === 'menu' ? ['#FFB878', '#FFE3C2'] : kind === 'cafe' ? ['#CDE8D8', '#F4F1DC'] : ['#FFF08A', '#FFE27A'];
  return (
    <>
      <defs>
        <linearGradient id={`bg_${kind}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={sky[0]} />
          <stop offset="1" stopColor={sky[1]} />
        </linearGradient>
      </defs>
      <rect {...WIDE} y={-100} height={1600} fill={`url(#bg_${kind})`} />
      {kind === 'yellow' &&
        Array.from({length: 20}).map((_, i) => (
          <polygon key={i} points="0,0 -60,-1500 60,-1500" transform={`translate(540 760) rotate(${i * 18 + f * 0.6})`} fill="#fff" opacity={0.28} />
        ))}
      {(kind === 'street' || kind === 'bakso') && (
        <>
          <rect {...WIDE} y={-100} height={170} fill="#A8703F" stroke={OL} strokeWidth={8} />
          {Array.from({length: 14}).map((_, i) => (
            <path key={i} d={`M ${i * 90 - 30} 70 q 45 70 90 0`} fill={i % 2 ? '#E0463A' : '#fff'} stroke={OL} strokeWidth={6} />
          ))}
          {[160, 540, 920].map((x, i) => (
            <g key={x}>
              <line x1={x} y1={140} x2={x} y2={210} stroke={OL} strokeWidth={5} />
              <circle cx={x} cy={236 + 4 * Math.sin(f * 0.1 + i)} r={30} fill="#FFE27A" stroke={OL} strokeWidth={6} />
            </g>
          ))}
          <rect x={60} y={900} width={380} height={500} rx={14} fill="#E8B98A" stroke={OL} strokeWidth={7} />
          <rect x={60} y={900} width={380} height={80} fill={kind === 'street' ? '#E0463A' : '#4A8B9C'} stroke={OL} strokeWidth={7} />
          {[0, 1, 2].map((i) => {
            const k = mod(f * 1.4 + i * 30, 90);
            return <circle key={i} cx={150 + i * 70} cy={880 - k} r={16 + k * 0.2} fill="#fff" opacity={0.6 * (1 - k / 90)} stroke="#C9D4E0" strokeWidth={3} />;
          })}
        </>
      )}
      {kind === 'cafe' && (
        <>
          <rect {...WIDE} y={1000} height={500} fill="#E8D9B0" />
          {Array.from({length: 8}).map((_, i) => (
            <rect key={i} x={i * 160 - 20} y={1000} width={80} height={500} fill="#fff" opacity={0.3} />
          ))}
        </>
      )}
    </>
  );
};

const Friend: React.FC<{mood: 'smile' | 'no' | 'laugh'; f: number}> = ({mood, f}) => {
  const shake = mood === 'no' ? 10 * Math.sin(f * 0.8) : 0;
  const shrug = mood === 'smile' ? -14 + 4 * Math.sin(f * 0.2) : 0;
  return (
    <g transform={`translate(${FX} 0)`}>
      <rect x={-72} y={1210 + shrug} width={144} height={200} rx={34} fill="#E0463A" stroke={OL} strokeWidth={8} />
      <circle cx={-86} cy={1230 + shrug * 2} r={26} fill="#C98E66" stroke={OL} strokeWidth={7} />
      <circle cx={86} cy={1230 + shrug * 2} r={26} fill="#C98E66" stroke={OL} strokeWidth={7} />
      <g transform={`translate(${shake} 0)`}>
        <circle cx={0} cy={1120} r={80} fill="#C98E66" stroke={OL} strokeWidth={8} />
        <path d="M -80 1110 Q -70 1030 0 1030 Q 70 1030 80 1110 Q 40 1076 0 1080 Q -40 1076 -80 1110 Z" fill="#2A1C12" stroke={OL} strokeWidth={7} />
        <circle cx={-28} cy={1114} r={8} fill="#2D1A10" />
        <circle cx={28} cy={1114} r={8} fill="#2D1A10" />
        <path d={mood === 'smile' ? 'M -26 1146 Q 0 1176 26 1146' : 'M -20 1156 Q 0 1144 20 1156'} stroke={OL} strokeWidth={6} fill="none" strokeLinecap="round" />
        <ellipse cx={-52} cy={1140} rx={14} ry={9} fill="#E0463A" opacity={0.4} />
        <ellipse cx={52} cy={1140} rx={14} ry={9} fill="#E0463A" opacity={0.4} />
      </g>
    </g>
  );
};

const TableFg: React.FC = () => (
  <>
    <rect {...WIDE} y={TABLE} height={92} fill="#C98F55" stroke={OL} strokeWidth={8} />
    <rect {...WIDE} y={TABLE + 92} height={500} fill="#A8703F" stroke={OL} strokeWidth={8} />
    <g transform="translate(260 1404)">
      <path d="M -60 -90 L 60 -90 L 48 0 L -48 0 Z" fill="#BFE6F5" opacity={0.85} stroke={OL} strokeWidth={6} strokeLinejoin="round" />
      <rect x={-52} y={-52} width={104} height={48} fill="#FFB347" opacity={0.85} />
    </g>
    <g transform="translate(680 1420)">
      <ellipse cx={0} cy={0} rx={120} ry={22} fill="#fff" stroke={OL} strokeWidth={6} />
      <ellipse cx={0} cy={-8} rx={96} ry={14} fill="#F7DFA0" />
    </g>
  </>
);

const Punch: React.FC<{x?: number; y: number; s: number; text: string; color?: string; size?: number; glow?: boolean}> = ({x = 540, y, s, text, color = '#FFD23F', size = 118}) => (
  <g transform={`translate(${x} ${y}) rotate(-4) scale(${s})`} opacity={s > 0.02 ? 1 : 0}>
    <text textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={size} fill={color} stroke={OL} strokeWidth={size * 0.17} paintOrder="stroke" strokeLinejoin="round">{text}</text>
  </g>
);

const Gear: React.FC<{x: number; y: number; r: number; rot: number; color: string}> = ({x, y, r, rot, color}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    {Array.from({length: 8}).map((_, i) => (
      <rect key={i} x={-r * 0.16} y={-r * 1.18} width={r * 0.32} height={r * 0.4} fill={color} stroke={OL} strokeWidth={5} transform={`rotate(${i * 45})`} />
    ))}
    <circle r={r} fill={color} stroke={OL} strokeWidth={7} />
    <circle r={r * 0.4} fill="#fff" stroke={OL} strokeWidth={6} />
  </g>
);

/* ═══ BN14-C1: hook, kata paling berbahaya = "TERSERAH!" ═══ */
export const C1: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const tT = cue('terserah', 1);
  const danger = pop(f, 6);
  return (
    <Zoom z={lerp(f, 0, 56, 1, 1.18)}>
      <Svg>
        <Backdrop f={f} kind="street" />
        {[0, 1, 2].map((i) => {
          const k = mod(f * 2 + i * 30, 90);
          return <circle key={i} cx={470} cy={1000} r={150 + k * 6} fill="none" stroke="#E0463A" strokeWidth={14 - k / 8} opacity={danger * (1 - k / 90)} />;
        })}
      </Svg>
      <BonengRigCharacter x={BX} y={BY} frame={f} globalFrame={g0 + f} arms="point" eyes="surprised" brows="raised" talking={false} mouthOverride="o" flush={0.2} />
      <Svg>
        <Friend mood="smile" f={f} />
        <TableFg />
        <Punch y={PROP_TOP + 110} s={pop(f, tT - 6)} text="TERSERAH!" color="#FF3B30" size={150} />
        <g transform={`translate(540 ${PROP_TOP + 250}) scale(${pop(f, cue('delapan', 1))})`}>
          <text textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={56} fill="#fff" stroke={OL} strokeWidth={10} paintOrder="stroke">8 huruf</text>
        </g>
      </Svg>
    </Zoom>
  );
};

/* ═══ BN14-C2: ujian tebak pikiran, roda gigi otak + tanda tanya ═══ */
export const C2: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const tG = cue('tersembunyi', 2);
  const tQ = cue('tebak', 2);
  return (
    <Zoom z={lerp(f, 0, 200, 1, 1.07)}>
      <Svg>
        <Backdrop f={f} kind="bakso" />
      </Svg>
      <BonengRigCharacter x={BX} y={BY} frame={f} globalFrame={g0 + f} arms="thinking" eyes="open" brows="raised" talking={false} mouthOverride="e" />
      <Svg>
        <Friend mood="smile" f={f} />
        <TableFg />
        <g transform={`translate(${FX - 20} 840) scale(${pop(f, 10)})`}>
          <rect x={-130} y={-46} width={260} height={92} rx={38} fill="#fff" stroke={OL} strokeWidth={8} />
          <polygon points="-40,44 -16,92 10,44" fill="#fff" stroke={OL} strokeWidth={8} strokeLinejoin="round" />
          <text y={16} textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={46} fill={OL}>terserah~</text>
        </g>
        <g transform={`translate(0 0) scale(1)`} opacity={pop(f, tG) > 0.02 ? 1 : 0}>
          <g transform={`translate(470 ${PY + 40}) scale(${pop(f, tG)})`}>
            <Gear x={-80} y={0} r={70} rot={f * 5} color="#FFB347" />
            <Gear x={70} y={-46} r={54} rot={-f * 6.6 + 12} color="#6FD6C8" />
            <Gear x={116} y={50} r={40} rot={f * 8.8} color="#F277A8" />
          </g>
        </g>
        <g transform={`translate(760 ${PY + 10}) scale(${pop(f, tQ)})`}>
          <text textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={230} fill="#E0463A" stroke={OL} strokeWidth={22} paintOrder="stroke" y={Math.sin(f * 0.3) * 8}>?</text>
        </g>
      </Svg>
    </Zoom>
  );
};

/* ═══ BN14-C3: tiga tawaran makanan, semuanya dicoret ═══ */
const Dish: React.FC<{kind: 0 | 1 | 2}> = ({kind}) => (
  <g>
    <ellipse cx={0} cy={40} rx={86} ry={22} fill="#fff" stroke={OL} strokeWidth={6} />
    {kind === 0 && (
      <>
        <path d="M -78 20 Q -78 80 0 80 Q 78 80 78 20 Z" fill="#E8B98A" stroke={OL} strokeWidth={7} />
        {[-36, 0, 36].map((x) => (<circle key={x} cx={x} cy={14} r={26} fill="#C98E66" stroke={OL} strokeWidth={5} />))}
      </>
    )}
    {kind === 1 && (
      <>
        <path d="M -78 20 Q -78 80 0 80 Q 78 80 78 20 Z" fill="#4A8BD6" stroke={OL} strokeWidth={7} />
        <path d="M -60 18 q 20 -34 40 0 t 40 0 t 40 0" stroke="#F7DFA0" strokeWidth={12} fill="none" strokeLinecap="round" />
        <circle cx={-14} cy={4} r={16} fill="#C98E66" stroke={OL} strokeWidth={4} />
      </>
    )}
    {kind === 2 && (
      <>
        <ellipse cx={0} cy={28} rx={78} ry={30} fill="#D9822B" stroke={OL} strokeWidth={7} />
        <ellipse cx={20} cy={14} rx={30} ry={20} fill="#fff" stroke={OL} strokeWidth={5} />
        <circle cx={20} cy={14} r={11} fill="#FFD23F" />
      </>
    )}
  </g>
);

export const C3: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const items: {w: string; r: string; x: number; label: string}[] = [
    {w: 'bakso', r: 'gerah', x: 190, label: 'Bakso'},
    {w: 'mie', r: 'kemarin', x: 540, label: 'Mie Ayam'},
    {w: 'nasi', r: 'kekenyangan', x: 890, label: 'Nasi Goreng'},
  ];
  return (
    <Zoom z={1}>
      <Svg>
        <Backdrop f={f} kind="menu" />
        {Array.from({length: 10}).map((_, i) => (
          <circle key={i} cx={(i * 211) % 1080} cy={300 + ((i * 97) % 900)} r={14 + (i % 3) * 6} fill="#fff" opacity={0.3} />
        ))}
      </Svg>
      <BonengRigCharacter x={BX} y={BY} frame={f} globalFrame={g0 + f} arms="point" eyes="open" brows="neutral" talking={false} mouthOverride="a" />
      <Svg>
        <Friend mood="no" f={f} />
        <TableFg />
        {items.map((it, i) => {
          const tA = cue(it.w, 3);
          const tX = cue(it.r, 3);
          const s = pop(f, tA);
          const x = pop(f, tX);
          return (
            <g key={it.w} transform={`translate(${it.x} ${PY + 30}) scale(${s})`} opacity={s > 0.02 ? 1 : 0}>
              <circle r={142} fill="#fff" stroke={OL} strokeWidth={9} />
              <g transform="translate(0 -26) scale(1.15)"><Dish kind={i as 0 | 1 | 2} /></g>
              <text y={110} textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={38} fill={OL}>{it.label}</text>
              <g transform={`scale(${x})`} opacity={x > 0.02 ? 1 : 0}>
                <line x1={-100} y1={-100} x2={100} y2={100} stroke="#E0182D" strokeWidth={26} strokeLinecap="round" />
                <line x1={100} y1={-100} x2={-100} y2={100} stroke="#E0182D" strokeWidth={26} strokeLinecap="round" />
              </g>
            </g>
          );
        })}
      </Svg>
    </Zoom>
  );
};

/* ═══ BN14-C4: sepuluh menit mikir, pusing tujuh keliling ═══ */
export const C4: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const spiral = (cx: number, cy: number, dir: number) => {
    let d = '';
    for (let i = 0; i < 60; i++) {
      const a = i * 0.45 * dir + f * 0.5 * dir;
      const r = 3 + i * 0.85;
      d += `${i ? 'L' : 'M'} ${cx + Math.cos(a) * r} ${cy + Math.sin(a) * r} `;
    }
    return <path d={d} stroke="#4A2C18" strokeWidth={6} fill="none" strokeLinecap="round" />;
  };
  return (
    <Zoom z={1.02} dx={4 * Math.sin(f * 0.18)} dy={0}>
      <Svg>
        <Backdrop f={f} kind="cafe" />
        <g transform={`translate(540 ${PY + 20})`}>
          <circle r={170} fill="#fff" stroke={OL} strokeWidth={12} />
          {Array.from({length: 12}).map((_, i) => (
            <line key={i} x1={Math.sin((i * Math.PI) / 6) * 140} y1={-Math.cos((i * Math.PI) / 6) * 140} x2={Math.sin((i * Math.PI) / 6) * 160} y2={-Math.cos((i * Math.PI) / 6) * 160} stroke={OL} strokeWidth={8} />
          ))}
          <line x1={0} y1={0} x2={Math.sin(f * 0.9) * 130} y2={-Math.cos(f * 0.9) * 130} stroke="#E0463A" strokeWidth={10} strokeLinecap="round" />
          <line x1={0} y1={0} x2={Math.sin(f * 0.075) * 84} y2={-Math.cos(f * 0.075) * 84} stroke={OL} strokeWidth={14} strokeLinecap="round" />
          <circle r={14} fill={OL} />
        </g>
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M ${130 + i * 20} ${760 + i * 50} q 60 -40 120 0 t 120 0 t 120 0`} stroke="#8F7A5A" strokeWidth={8} fill="none" strokeLinecap="round" strokeDasharray="22 14" strokeDashoffset={f * 3 + i * 7} opacity={0.5} />
        ))}
      </Svg>
      <BonengRigCharacter x={BX} y={BY} frame={f} globalFrame={g0 + f} arms="wave" eyes="closed" brows="raised" talking={false} mouthOverride="u" isSwaying flush={0.3} />
      <Svg>
        <Friend mood="smile" f={f} />
        <TableFg />
        <g opacity={0.9}>
          {spiral(BX - 512 + 434, BY + 352, 1)}
          {spiral(BX - 512 + 590, BY + 352, -1)}
        </g>
        {[0, 1, 2, 3, 4].map((i) => (
          <polygon key={i} points="0,-18 6,-6 18,0 6,6 0,18 -6,6 -18,0 -6,-6" transform={`translate(${BX + Math.cos(f * 0.18 + i * 1.26) * 270} ${BY + 120 + Math.sin(f * 0.18 + i * 1.26) * 60})`} fill="#FFE27A" stroke={OL} strokeWidth={3} />
        ))}
      </Svg>
      <Pill y={175} scale={pop(f, cue('mikir', 4))} bg="#7B52C9">sepuluh menit mikir keras</Pill>
    </Zoom>
  );
};

/* ═══ BN14-C5: arti sebenarnya terserah = tebak sendiri ═══ */
export const C5: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const tB = cue('tebak', 5);
  const bulb = pop(f, tB - 4);
  return (
    <Zoom z={lerp(f, 0, 40, 1.14, 1)}>
      <Svg>
        <Backdrop f={f} kind="yellow" />
        <g transform={`translate(270 ${PY + 80}) rotate(-5) scale(${pop(f, cue('arti', 5))})`}>
          <rect x={-170} y={-120} width={340} height={240} rx={14} fill="#fff" stroke={OL} strokeWidth={9} />
          <rect x={-170} y={-120} width={44} height={240} rx={10} fill="#E0463A" stroke={OL} strokeWidth={7} />
          <text x={10} y={-62} textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={42} fill={OL}>terserah</text>
          {[-20, 10, 40, 70].map((y) => (<line key={y} x1={-100} y1={y} x2={140} y2={y} stroke="#C9D4E0" strokeWidth={6} />))}
        </g>
        <g transform={`translate(660 ${PY + 150}) scale(${bulb})`}>
          {Array.from({length: 10}).map((_, i) => (
            <line key={i} x1={Math.cos(i * 0.628) * 110} y1={Math.sin(i * 0.628) * 110} x2={Math.cos(i * 0.628) * 150} y2={Math.sin(i * 0.628) * 150} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.6 + 0.4 * Math.sin(f * 0.6 + i)} />
          ))}
          <circle r={90} fill="#FFF27A" stroke={OL} strokeWidth={9} />
          <path d="M -30 30 Q 0 -20 30 30 M -20 -10 q 20 -26 40 0" stroke={OL} strokeWidth={6} fill="none" strokeLinecap="round" />
          <rect x={-34} y={86} width={68} height={44} rx={10} fill="#9AA3B2" stroke={OL} strokeWidth={8} />
        </g>
      </Svg>
      <BonengRigCharacter x={BX} y={BY} frame={f} globalFrame={g0 + f} arms="cheerful" eyes="happy_arc" brows="cheerful" talking={false} mouthOverride="a" />
      <Svg>
        <TableFg />
        <Punch y={PROP_TOP + 70} s={pop(f, tB)} text="TEBAK SENDIRI!" color="#E0463A" size={104} />
      </Svg>
    </Zoom>
  );
};

/* ═══ BN14-C6: pose V, kedip nakal, lalu kembali ke frame awal (loop) ═══ */
export const C6: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const back = f >= 54;
  const danger = prog(f, 54, 76);
  return (
    <Zoom z={back ? lerp(f, 54, 77, 1, 1.1) : 1}>
      <Svg>
        <Backdrop f={f} kind="street" />
        {back &&
          [0, 1].map((i) => {
            const k = mod(f * 2 + i * 30, 60);
            return <circle key={i} cx={470} cy={1000} r={150 + k * 5} fill="none" stroke="#E0463A" strokeWidth={12 - k / 8} opacity={danger * (1 - k / 60)} />;
          })}
      </Svg>
      <BonengRigCharacter x={BX} y={BY} frame={f} globalFrame={g0 + f} arms={back ? 'point' : 'peace'} eyes={back ? 'surprised' : 'wink'} brows={back ? 'raised' : 'cheerful'} talking={false} mouthOverride={back ? ('o' as Viseme) : 'smile'} isSwaying={!back} flush={back ? 0.2 : 0.05} />
      <Svg>
        <Friend mood="smile" f={f} />
        <TableFg />
        {!back &&
          [0, 1, 2, 3, 4].map((i) => (
            <polygon key={i} points="0,-22 7,-7 22,0 7,7 0,22 -7,7 -22,0 -7,-7" transform={`translate(${470 + Math.cos(i * 1.26 + f * 0.1) * 330} ${1040 + Math.sin(i * 1.26 + f * 0.1) * 250}) scale(${pop(f, 6 + i * 3)})`} fill="#FFE27A" stroke={OL} strokeWidth={3} />
          ))}
      </Svg>
      <Pill y={175} scale={back ? 0 : pop(f, cue('tim', 6))} bg="#4A8BD6">tim terserah?</Pill>
    </Zoom>
  );
};
