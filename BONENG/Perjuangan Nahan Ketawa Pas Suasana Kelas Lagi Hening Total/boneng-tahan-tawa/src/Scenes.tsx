import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BonengRigCharacter, ArmPose, EyeKind, BrowKind, Viseme} from './BonengRig';
import {Pill, Svg, mod, pop, rnd} from './common';
import {cue} from './data';
import {lerp, prog} from './utils';

type P = {g0: number};
const WIDE = {x: -300, width: 1700};
const BX = 470;
const BY = 696; // kanvas rig: kaki di y=1650, kepala mulai y~750 (Boneng di tengah bawah)
const OL = '#4A2C18';
const DESK = 1400;
const PROP_TOP = 255; // prop mengambang mulai top: 255px
const PY = PROP_TOP + 190;
const DX = 900; // posisi teman sebangku

const Zoom: React.FC<{z?: number; dx?: number; dy?: number; ox?: string; children: React.ReactNode}> = ({z = 1, dx = 0, dy = 0, ox = '45% 72%', children}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `translate(${dx}px, ${dy}px) scale(${z})`, transformOrigin: ox}}>{children}</div>
);

/* ───── kelas: papan tulis hijau, meja kayu, cahaya sore ───── */
const Classroom: React.FC<{f: number; dim?: number}> = ({f, dim = 0}) => (
  <>
    <rect {...WIDE} y={-100} height={1600} fill="#FBEBC8" />
    {Array.from({length: 10}).map((_, i) => (
      <rect key={i} x={i * 130 - 20} y={-100} width={64} height={1600} fill="#E0AC84" opacity={0.12} />
    ))}
    {[0, 1].map((i) => (
      <polygon key={i} points={`${700 + i * 200},-100 ${820 + i * 200},-100 ${300 + i * 120},1500 ${100 + i * 120},1500`} fill="#FFF3B0" opacity={0.14} />
    ))}
    <rect x={120} y={200} width={840} height={400} fill="#3F6B52" stroke="#8A5A2E" strokeWidth={24} />
    <rect x={120} y={600} width={840} height={26} fill="#A8703F" stroke={OL} strokeWidth={6} />
    <path d="M 200 330 q 40 -30 80 0 M 520 460 l 90 -20 M 700 300 q 30 30 70 6" stroke="#F7F3E8" strokeWidth={6} fill="none" opacity={0.28} strokeLinecap="round" />
    <g transform="translate(1010 150)">
      <circle r={52} fill="#fff" stroke={OL} strokeWidth={7} />
      <line x1={0} y1={0} x2={Math.sin(f * 0.04) * 34} y2={-Math.cos(f * 0.04) * 34} stroke={OL} strokeWidth={6} strokeLinecap="round" />
      <line x1={0} y1={0} x2={Math.sin(f * 0.004) * 24} y2={-Math.cos(f * 0.004) * 24} stroke={OL} strokeWidth={8} strokeLinecap="round" />
    </g>
    <rect {...WIDE} y={1490} height={500} fill="#C79B63" />
    <rect {...WIDE} y={1480} height={16} fill="#8A5A2E" />
    {dim > 0 && <rect {...WIDE} y={-100} height={2200} fill="#3A2415" opacity={dim} />}
  </>
);

const Deskmate: React.FC<{mode: 'neutral' | 'shy' | 'laugh'; f: number}> = ({mode, f}) => {
  const bob = mode === 'laugh' ? 8 * Math.sin(f * 1.1) : 0;
  return (
    <g transform={`translate(${DX} ${bob})`}>
      <rect x={-72} y={1210} width={144} height={200} rx={34} fill="#4A8BD6" stroke={OL} strokeWidth={8} />
      <circle cx={0} cy={1120} r={80} fill="#C98E66" stroke={OL} strokeWidth={8} />
      <path d="M -80 1110 Q -70 1030 0 1030 Q 70 1030 80 1110 Q 40 1076 0 1080 Q -40 1076 -80 1110 Z" fill="#2A1C12" stroke={OL} strokeWidth={7} />
      {mode === 'laugh' ? (
        <>
          <path d="M -40 1112 Q -28 1096 -16 1112 M 16 1112 Q 28 1096 40 1112" stroke={OL} strokeWidth={7} fill="none" strokeLinecap="round" />
          <path d="M -30 1138 Q 0 1190 30 1138 Z" fill="#8A2E2E" stroke={OL} strokeWidth={6} strokeLinejoin="round" />
        </>
      ) : (
        <>
          <circle cx={-28} cy={1114} r={8} fill="#2D1A10" />
          <circle cx={28} cy={1114} r={8} fill="#2D1A10" />
          <path d={mode === 'shy' ? 'M -18 1150 Q 0 1140 18 1150' : 'M -16 1148 L 16 1148'} stroke={OL} strokeWidth={6} fill="none" strokeLinecap="round" />
        </>
      )}
      <ellipse cx={-52} cy={1140} rx={14} ry={9} fill="#E0463A" opacity={mode === 'shy' || mode === 'laugh' ? 0.6 : 0.15} />
      <ellipse cx={52} cy={1140} rx={14} ry={9} fill="#E0463A" opacity={mode === 'shy' || mode === 'laugh' ? 0.6 : 0.15} />
      {mode === 'shy' && <circle cx={-24} cy={1340} r={26} fill="#C98E66" stroke={OL} strokeWidth={7} />}
    </g>
  );
};

const DeskFg: React.FC = () => (
  <>
    <rect {...WIDE} y={DESK} height={92} fill="#C98F55" stroke={OL} strokeWidth={8} />
    <rect {...WIDE} y={DESK + 92} height={500} fill="#A8703F" stroke={OL} strokeWidth={8} />
    <g transform="translate(280 1452) rotate(-4)">
      <rect x={-120} y={-30} width={240} height={50} rx={8} fill="#fff" stroke={OL} strokeWidth={6} />
      <path d="M -100 -14 h200 M -100 2 h200" stroke="#C9D4E0" strokeWidth={4} />
      <line x1={70} y1={-40} x2={150} y2={10} stroke="#F4D03F" strokeWidth={14} strokeLinecap="round" />
    </g>
  </>
);

const Punch: React.FC<{x?: number; y: number; s: number; text: string; color?: string; size?: number}> = ({x = 540, y, s, text, color = '#FFD23F', size = 118}) => (
  <g transform={`translate(${x} ${y}) rotate(-4) scale(${s})`} opacity={s > 0.02 ? 1 : 0}>
    <text textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={size} fill={color} stroke={OL} strokeWidth={size * 0.17} paintOrder="stroke" strokeLinejoin="round">{text}</text>
  </g>
);

const Sweat: React.FC<{x: number; y: number; f: number; on: boolean}> = ({x, y, f, on}) =>
  on ? (
    <>
      {[0, 1, 2].map((i) => {
        const k = mod(f * 2 + i * 14, 42);
        return <path key={i} d="M 0 -22 Q 14 2 0 14 Q -14 2 0 -22 Z" transform={`translate(${x + (i - 1) * 70} ${y + k * 1.4})`} fill="#8FD0FF" stroke={OL} strokeWidth={4} opacity={1 - k / 42} />;
      })}
    </>
  ) : null;

const MOUTH_PRESS: Viseme = 'mbp';

/* ═══ BN10-C1: hening total, nahan ketawa (close-up, fast push-in) ═══ */
export const C1: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const tH = cue('hening', 1);
  const tension = prog(f, 0, 220);
  return (
    <Zoom z={lerp(f, 0, 70, 1, 1.18)}>
      <Svg>
        <Classroom f={f} />
      </Svg>
      <BonengRigCharacter x={BX} y={BY} frame={f} globalFrame={g0 + f} arms="idle" eyes="surprised" brows="raised" talking={false} mouthOverride={MOUTH_PRESS} tremble={0.4 + 1.6 * tension} flush={0.15 + 0.5 * tension} />
      <Svg>
        <Deskmate mode="neutral" f={f} />
        <DeskFg />
        <Punch y={PROP_TOP + 100} s={pop(f, tH - 4)} text="HENING TOTAL!" />
        <Sweat x={470} y={870} f={f} on={f > cue('nahan', 1)} />
      </Svg>
    </Zoom>
  );
};

/* ═══ BN10-C2: suara receh dari meja sebelah, Boneng melirik (pan ke kiri) ═══ */
export const C2: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const tS = cue('suara', 2);
  const tR = cue('receh', 2);
  const chalk = 30 * Math.sin(f * 0.18);
  return (
    <Zoom z={1.02} dx={lerp(f, 0, 200, 0, -34)}>
      <Svg>
        <Classroom f={f} />
        <g>
          <circle cx={230} cy={360} r={52} fill="#3A3F4B" stroke={OL} strokeWidth={7} />
          <rect x={150} y={410} width={160} height={220} rx={50} fill="#3A3F4B" stroke={OL} strokeWidth={7} />
          <line x1={290} y1={450} x2={380 + chalk * 0.3} y2={380 + chalk} stroke="#3A3F4B" strokeWidth={34} strokeLinecap="round" />
          <circle cx={384 + chalk * 0.3} cy={376 + chalk} r={8} fill="#fff" />
          <path d={`M 384 ${376 + chalk} l 30 -4`} stroke="#F7F3E8" strokeWidth={6} opacity={0.4} />
        </g>
      </Svg>
      <BonengRigCharacter x={BX} y={BY} frame={f} globalFrame={g0 + f} arms="thinking" eyes="open" brows="neutral" talking={false} mouthOverride="smile" headTilt={f > tS ? 5 : 0} flush={0.1} />
      <Svg>
        <Deskmate mode={f > tS - 6 ? 'shy' : 'neutral'} f={f} />
        <DeskFg />
        <g transform={`translate(${DX - 40} 900) scale(${pop(f, tS)})`} opacity={pop(f, tS) > 0.02 ? 1 : 0}>
          <rect x={-100} y={-40} width={200} height={80} rx={34} fill="#fff" stroke={OL} strokeWidth={7} />
          <polygon points="-30,38 -10,80 10,38" fill="#fff" stroke={OL} strokeWidth={7} strokeLinejoin="round" />
          <text y={14} textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={44} fill={OL}>kruk...</text>
        </g>
        <g transform={`translate(${DX - 10} 760) scale(${pop(f, tR)})`} opacity={pop(f, tR) > 0.02 ? 1 : 0}>
          <rect x={-90} y={-36} width={180} height={72} rx={30} fill="#FFE27A" stroke={OL} strokeWidth={7} />
          <text y={13} textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={40} fill={OL}>pfft...</text>
        </g>
      </Svg>
    </Zoom>
  );
};

/* ═══ BN10-C3: otak memutar ulang kejadian jadi komedi tingkat tinggi ═══ */
export const C3: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const tO = cue('otak', 3);
  const tK = cue('komedi', 3);
  const sw = prog(f, tO - 6, tO + 14);
  const pulse = 1 + 0.035 * Math.sin(f * 0.55);
  return (
    <Zoom z={pulse}>
      <Svg>
        <Classroom f={f} dim={0.06 * sw} />
        <g opacity={sw}>
          <defs>
            <radialGradient id="b3bg" cx="0.5" cy="0.42" r="0.8">
              <stop offset="0" stopColor="#FFF3B0" />
              <stop offset="0.5" stopColor="#FFB3D1" />
              <stop offset="1" stopColor="#C7A6FF" />
            </radialGradient>
          </defs>
          <rect {...WIDE} y={-100} height={1700} fill="url(#b3bg)" />
          {Array.from({length: 14}).map((_, i) => (
            <polygon key={i} points="0,0 90,-1200 150,-1200" transform={`translate(540 1000) rotate(${i * 25.7 + f * 1.2})`} fill="#fff" opacity={0.2} />
          ))}
          {Array.from({length: 12}).map((_, i) => (
            <polygon key={i} points="0,-26 8,-8 26,0 8,8 0,26 -8,8 -26,0 -8,-8" transform={`translate(${(i * 197) % 1000 + 40} ${300 + ((i * 131) % 900)}) rotate(${f * 3 + i * 40}) scale(${0.6 + 0.4 * Math.sin(f * 0.25 + i)})`} fill="#FFE27A" stroke={OL} strokeWidth={4} />
          ))}
        </g>
      </Svg>
      <BonengRigCharacter x={BX} y={BY} frame={f} globalFrame={g0 + f} arms="wave" eyes="closed" brows="raised" talking={false} mouthOverride={MOUTH_PRESS} tremble={4} flush={0.35 + 0.6 * prog(f, 0, 120)} />
      <Svg>
        <DeskFg />
        {[0, 1, 2].map((i) => {
          const k = mod(f * 3 + i * 20, 60);
          return <circle key={i} cx={470} cy={930} r={170 + k * 4} fill="none" stroke="#fff" strokeWidth={10 - k / 8} opacity={sw * (1 - k / 60)} />;
        })}
        <g transform={`translate(540 ${PY + 20}) scale(${pop(f, cue('memutar', 3))})`}>
          <ellipse rx={250} ry={150} fill="#fff" stroke={OL} strokeWidth={9} />
          <ellipse cx={0} cy={10} rx={78} ry={64} fill="#F7C9A3" stroke={OL} strokeWidth={7} />
          <path d="M -30 0 q 30 30 60 0" stroke={OL} strokeWidth={6} fill="none" strokeLinecap="round" />
          <text x={140} y={-30} fontFamily="Arial Black, Arial" fontSize={44} fill="#E0463A" stroke={OL} strokeWidth={7} paintOrder="stroke" transform={`rotate(${8 * Math.sin(f * 0.5)} 140 -30)`}>kruk!</text>
        </g>
      </Svg>
      <Pill y={175} scale={pop(f, tK)} bg="#7B52C9">versi komedi tingkat tinggi!</Pill>
    </Zoom>
  );
};

/* ═══ BN10-C4: menunduk pura-pura ngiket tali sepatu ═══ */
export const C4: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const duck = lerp(f, 0, 14, 0, 260);
  const tI = cue('ngiket', 4);
  const bow = pop(f, tI);
  return (
    <Zoom z={lerp(f, 0, 20, 1.06, 1)}>
      <Svg>
        <Classroom f={f} dim={0.22 * prog(f, 4, 16)} />
      </Svg>
      <BonengRigCharacter x={BX} y={BY} frame={f} globalFrame={g0 + f} arms="point" eyes="closed" brows="neutral" talking={false} mouthOverride="u" tremble={1.5} flush={1} yOffset={duck} />
      <Svg>
        <Deskmate mode="neutral" f={f} />
        <DeskFg />
        <g transform={`translate(540 ${PY + 60}) scale(${pop(f, cue('pura-pura', 4))})`}>
          <path d="M -170 40 Q -190 -30 -130 -50 L -40 -60 Q 0 -130 60 -90 L 150 -40 Q 200 -20 190 40 Z" fill="#4A8BD6" stroke={OL} strokeWidth={9} strokeLinejoin="round" />
          <path d="M 60 -90 L 150 -40 Q 200 -20 190 40 L 100 40 Q 100 -30 60 -90 Z" fill="#F277A8" stroke={OL} strokeWidth={8} strokeLinejoin="round" />
          <rect x={-180} y={36} width={380} height={30} rx={12} fill="#fff" stroke={OL} strokeWidth={8} />
          <path d="M -50 -52 L -10 -30 M -30 -70 L 10 -48 M -10 -88 L 30 -66" stroke="#F4D03F" strokeWidth={8} strokeLinecap="round" />
          <g transform={`translate(-6 -96) scale(${bow})`}>
            <path d="M 0 0 Q -50 -50 -70 0 Q -40 24 0 0 Z M 0 0 Q 50 -50 70 0 Q 40 24 0 0 Z" fill="#F4D03F" stroke={OL} strokeWidth={6} strokeLinejoin="round" />
            <circle r={10} fill="#F4D03F" stroke={OL} strokeWidth={5} />
          </g>
        </g>
        <Sweat x={470} y={f > 14 ? 1180 : 870} f={f} on />
      </Svg>
      <Pill y={175} scale={pop(f, cue('pura-pura', 4))} bg="#4A8BD6">pura-pura ngiket tali sepatu</Pill>
    </Zoom>
  );
};

/* ═══ BN10-C5: tatap-tatapan dengan teman sebangku, gagal total, meledak ketawa ═══ */
export const C5: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const tU = cue('nggak', 5);
  const tL = cue('tatap-tatapan', 5);
  const tB = cue('sebangku', 5);
  const up = f < tU - 14 ? 260 : lerp(f, tU - 14, tU, 260, 0);
  const laugh = f >= tB - 4;
  const arms: ArmPose = laugh ? 'cheerful' : f >= tU ? 'thinking' : 'point';
  const eyes: EyeKind = laugh ? 'happy_arc' : f >= tL - 4 ? 'surprised' : f >= tU ? 'open' : 'closed';
  const brows: BrowKind = laugh ? 'cheerful' : f >= tU ? 'raised' : 'neutral';
  const mouth: Viseme = laugh ? 'a' : f >= tU ? 'mbp' : 'u';
  const shk = laugh ? 12 * Math.sin(f * 2.1) : 0;
  return (
    <Zoom z={laugh ? 1.04 : 1} dx={shk} dy={shk * 0.5}>
      <Svg>
        <Classroom f={f} />
        {laugh && (
          <g opacity={0.9}>
            {Array.from({length: 28}).map((_, i) => (
              <polygon key={i} points="0,0 -16,-1300 16,-1300" transform={`translate(${BX} 1000) rotate(${i * 12.86})`} fill={i % 2 ? '#FFD23F' : '#FFF3B0'} opacity={0.5} />
            ))}
          </g>
        )}
      </Svg>
      <BonengRigCharacter x={BX} y={BY} frame={f} globalFrame={g0 + f} arms={arms} eyes={eyes} brows={brows} talking={false} mouthOverride={mouth} tremble={laugh ? 3.5 : 1.5} flush={1} yOffset={up} />
      <Svg>
        <Deskmate mode={laugh ? 'laugh' : 'neutral'} f={f} />
        <DeskFg />
        <Punch y={PROP_TOP + 100} s={pop(f, cue('gagal', 5))} text="GAGAL TOTAL!" color="#FF6B5F" />
        {laugh &&
          [0, 1, 2, 3].map((i) => (
            <text key={i} x={140 + i * 250} y={620 + ((i * 53) % 90)} fontFamily="Arial Black, Arial" fontSize={64} fill="#fff" stroke={OL} strokeWidth={10} paintOrder="stroke" transform={`rotate(${(i % 2 ? 10 : -10) + 6 * Math.sin(f * 0.8 + i)} ${140 + i * 250} 620)`} opacity={pop(f, tB + i * 4)}>HA!</text>
          ))}
      </Svg>
    </Zoom>
  );
};

/* ═══ BN10-C6: pose V, kedip genit, lalu kembali ke frame awal (loop) ═══ */
export const C6: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const back = f >= 52;
  return (
    <Zoom z={back ? lerp(f, 52, 78, 1, 1.12) : 1}>
      <Svg>
        <Classroom f={f} />
      </Svg>
      <BonengRigCharacter x={BX} y={BY} frame={f} globalFrame={g0 + f} arms={back ? 'idle' : 'peace'} eyes={back ? 'surprised' : 'wink'} brows={back ? 'raised' : 'cheerful'} talking={false} mouthOverride={back ? MOUTH_PRESS : 'smile'} isSwaying={!back} tremble={back ? 1.2 : 0} flush={back ? 0.4 : 0.1} />
      <Svg>
        <DeskFg />
        {!back &&
          [0, 1, 2, 3, 4].map((i) => (
            <polygon key={i} points="0,-22 7,-7 22,0 7,7 0,22 -7,7 -22,0 -7,-7" transform={`translate(${470 + Math.cos(i * 1.26 + f * 0.1) * 330} ${1040 + Math.sin(i * 1.26 + f * 0.1) * 250}) scale(${pop(f, 6 + i * 3)})`} fill="#FFE27A" stroke={OL} strokeWidth={3} />
          ))}
      </Svg>
      <Pill y={175} scale={pop(f, cue('Pernah', 6) + 2)} bg="#4A8BD6">pernah meledak ketawa?</Pill>
    </Zoom>
  );
};
