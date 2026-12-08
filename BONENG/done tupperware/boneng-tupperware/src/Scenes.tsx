import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BonengRigCharacter, ArmPose, EyeKind, BrowKind} from './BonengRig';
import {Lid, Pill, Svg, mod, pop} from './common';
import {cue} from './data';
import {lerp, prog, track} from './utils';

type P = {g0: number};
const WIDE = {x: -300, width: 1700};
const BX = 540;
const BY = 340;

const Sweat: React.FC<{x: number; y: number; f: number; on: boolean}> = ({x, y, f, on}) =>
  on ? (
    <>
      {[0, 1, 2].map((i) => {
        const k = mod(f * 2 + i * 14, 42);
        return <path key={i} d="M 0 -22 Q 14 2 0 14 Q -14 2 0 -22 Z" transform={`translate(${x + (i - 1) * 64} ${y + k * 1.4})`} fill="#8FD0FF" stroke="#4A2C18" strokeWidth={4} opacity={1 - k / 42} />;
      })}
    </>
  ) : null;

/* ═══ 1 HOOK: dompet serem vs tutup tupperware keramat Ibu ═══ */
export const C1: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const tD = cue('dompet', 1);
  const tB = cue('benda', 1);
  const tN = cue('berani', 1);
  const sur = f >= tN - 2;
  const eyes: EyeKind = sur ? 'surprised' : 'open';
  const brows: BrowKind = sur ? 'raised' : 'neutral';
  const flagY = (x: number) => 330 + 40 * Math.sin(x / 170);
  return (
    <>
      <Svg>
        <defs>
          <linearGradient id="k1sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFB878" />
            <stop offset="1" stopColor="#FFE9C7" />
          </linearGradient>
        </defs>
        <rect {...WIDE} y={-100} height={1500} fill="url(#k1sky)" />
        <circle cx={190} cy={620} r={130} fill="#FFE3A3" opacity={0.85} />
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(${60 + i * 330} 1290)`}>
            <rect x={0} y={-250 - (i % 2) * 40} width={260} height={250 + (i % 2) * 40} fill={['#F2D7A6', '#EBC4A0', '#F6E3B8', '#E8CFA4'][i]} stroke="#4A2C18" strokeWidth={7} />
            <polygon points={`-24,${-250 - (i % 2) * 40} 130,${-380 - (i % 2) * 40} 284,${-250 - (i % 2) * 40}`} fill="#B84A39" stroke="#4A2C18" strokeWidth={7} strokeLinejoin="round" />
            <rect x={40} y={-170} width={70} height={90} fill="#BFE6F5" stroke="#4A2C18" strokeWidth={6} />
            <rect x={150} y={-130} width={70} height={130} rx={8} fill="#8A5A2E" stroke="#4A2C18" strokeWidth={6} />
          </g>
        ))}
        {[160, 880].map((x, i) => (
          <g key={x} transform={`translate(${x} 1290)`}>
            <path d={`M 0 0 Q ${i ? 30 : -30} -300 0 -560`} stroke="#6B4A2A" strokeWidth={22} fill="none" strokeLinecap="round" />
            {[-130, -70, 0, 70, 130].map((a) => (
              <path key={a} d={`M 0 -560 Q ${a} ${-620 - Math.abs(a) * 0.2} ${a * 1.7} ${-540 + Math.abs(a) * 0.5}`} stroke="#3F8A4A" strokeWidth={20} fill="none" strokeLinecap="round" />
            ))}
          </g>
        ))}
        <path d="M -20 330 Q 270 370 540 330 T 1100 330" stroke="#4A2C18" strokeWidth={4} fill="none" />
        {Array.from({length: 14}).map((_, i) => (
          <polygon key={i} points={`${i * 80},${flagY(i * 80)} ${i * 80 + 40},${flagY(i * 80 + 40)} ${i * 80 + 20},${flagY(i * 80) + 56}`} fill={i % 2 ? '#fff' : '#D0212A'} stroke="#4A2C18" strokeWidth={3} />
        ))}
        <rect {...WIDE} y={1290} height={700} fill="#D4B98C" />
        <rect {...WIDE} y={1380} height={540} fill="#A39784" />
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} x={i * 260 - 20} y={1630} width={140} height={14} rx={7} fill="#F7F3E8" />
        ))}
      </Svg>
      <BonengRigCharacter x={BX} y={BY} frame={f} globalFrame={g0 + f} arms="thinking" eyes={eyes} brows={brows} />
      <Svg>
        <g transform={`translate(215 560) scale(${pop(f, tD)})`}>
          <path d="M -150 -150 Q -170 -230 -90 -230 Q -60 -290 20 -250 Q 110 -280 130 -200 Q 190 -170 130 -120 Q 20 -90 -150 -150 Z" fill="#6C6F7D" stroke="#4A2C18" strokeWidth={7} />
          <polyline points="-10,-130 24,-96 -4,-90 30,-50" stroke="#FFD23F" strokeWidth={9} fill="none" strokeLinejoin="round" />
          <rect x={-100} y={-40} width={200} height={130} rx={20} fill="#8A5A2E" stroke="#4A2C18" strokeWidth={8} />
          <path d="M -100 -10 h200" stroke="#4A2C18" strokeWidth={6} />
          <circle cx={62} cy={26} r={18} fill="#DAA53E" stroke="#4A2C18" strokeWidth={5} />
        </g>
        <Lid x={850} y={620} s={pop(f, tB) * 0.95} glow={pop(f, tB)} f={f} />
        {[0, 1, 2, 3].map((i) => (
          <polygon key={i} points="0,-20 6,-6 20,0 6,6 0,20 -6,6 -20,0 -6,-6" transform={`translate(${850 + Math.cos(i * 1.6 + f * 0.05) * 170} ${620 + Math.sin(i * 1.6 + f * 0.05) * 150}) scale(${pop(f, tB + i * 4) * (0.7 + 0.3 * Math.sin(f * 0.2 + i))})`} fill="#FFE27A" stroke="#4A2C18" strokeWidth={3} />
        ))}
        <Sweat x={540} y={470} f={f} on={sur} />
      </Svg>
      <Pill y={230} scale={pop(f, tB)} bg="#E0463A">benda keramat Ibu</Pill>
      <Pill y={345} scale={pop(f, tD)} bg="#6C6F7D">dompet = serem</Pill>
    </>
  );
};

/* ═══ 2 KOTAK BEKAL: tutup raib, Boneng panik ═══ */
export const C2: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const tS = cue('sadar', 2);
  const tR = cue('raib', 2);
  const sur = f >= tS - 4;
  const shake = f > tR && f < tR + 24 ? 7 * Math.sin(f * 1.8) : 0;
  const ghost = prog(f, tR, tR + 40);
  return (
    <>
      <Svg>
        <rect {...WIDE} y={-100} height={1500} fill="#F6E7B8" />
        <rect {...WIDE} y={1000} height={400} fill="#8FBF9F" />
        <rect x={150} y={250} width={780} height={400} fill="#3F6B52" stroke="#8A5A2E" strokeWidth={22} />
        <text x={250} y={400} fontFamily="Arial Black, Arial" fontSize={70} fill="#F7F3E8" opacity={0.85}>1 + 1 = 2</text>
        <path d="M 250 500 q 60 -60 120 0 t 120 0 t 120 0" stroke="#F7F3E8" strokeWidth={8} fill="none" opacity={0.7} />
        <rect x={420} y={90} width={240} height={110} rx={18} fill="#BFE6F5" stroke="#4A2C18" strokeWidth={8} />
        <rect {...WIDE} y={1290} height={700} fill="#C79B63" />
        {[0, 1, 2, 3].map((i) => (
          <line key={i} x1={-300} y1={1330 + i * 140} x2={1400} y2={1330 + i * 140} stroke="#A67B45" strokeWidth={4} />
        ))}
        {sur &&
          Array.from({length: 14}).map((_, i) => {
            const a = (i / 14) * Math.PI * 2;
            const r0 = 250 + 10 * Math.sin(f * 0.5 + i);
            return <line key={i} x1={540 + Math.cos(a) * r0} y1={690 + Math.sin(a) * r0} x2={540 + Math.cos(a) * (r0 + 70)} y2={690 + Math.sin(a) * (r0 + 70)} stroke="#E0463A" strokeWidth={9} strokeLinecap="round" opacity={0.9} />;
          })}
      </Svg>
      <BonengRigCharacter x={BX} y={BY} frame={f} globalFrame={g0 + f} arms="wave" eyes={sur ? 'surprised' : 'open'} brows={sur ? 'raised' : 'neutral'} shake={shake} />
      <Svg>
        <rect {...WIDE} y={1130} height={90} fill="#B07A43" stroke="#4A2C18" strokeWidth={8} />
        <rect {...WIDE} y={1220} height={300} fill="#8A5A2E" stroke="#4A2C18" strokeWidth={8} />
        <g transform="translate(770 1124)">
          <path d="M -140 -100 L 140 -100 L 124 0 L -124 0 Z" fill="#4A8BD6" stroke="#4A2C18" strokeWidth={8} strokeLinejoin="round" />
          <ellipse cx={0} cy={-100} rx={140} ry={26} fill="#2F6AA6" stroke="#4A2C18" strokeWidth={8} />
          <ellipse cx={0} cy={-104} rx={104} ry={16} fill="#fff" />
        </g>
        <Lid x={770 + 40 * ghost} y={1020 - 420 * ghost} s={0.8 - 0.2 * ghost} ghost f={f} />
        <g opacity={pop(f, tR)} transform={`translate(770 760) scale(${pop(f, tR)})`}>
          <text textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={190} fill="#E0463A" stroke="#4A2C18" strokeWidth={14} paintOrder="stroke" y={Math.sin(f * 0.3) * 8}>?</text>
        </g>
      </Svg>
      <Pill y={230} scale={pop(f, cue('tinggal', 2))} bg="#4A8BD6">tinggal badannya doang!</Pill>
    </>
  );
};

/* ═══ 3 DETEKTIF: kolong meja, tong sampah, penghapus karet ═══ */
export const C3: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const t1 = cue('kolong', 3);
  const t2 = cue('memeriksa', 3);
  const t3 = cue('menginterogasi', 3);
  const at = (ti: number, tn: number | null) => {
    const i = prog(f, ti - 12, ti + 6);
    const o = tn === null ? 0 : prog(f, tn - 12, tn + 6);
    return {x: 800 + (1 - i) * 560 - o * 640, vis: i > 0.01 && o < 0.99};
  };
  const o1 = at(t1, t2);
  const o2 = at(t2, t3);
  const o3 = at(t3, null);
  const zoomLens = 1 + 0.06 * Math.sin(f * 0.2);
  return (
    <>
      <Svg>
        <rect {...WIDE} y={-100} height={1500} fill="#F6E7B8" />
        <rect {...WIDE} y={1000} height={400} fill="#8FBF9F" />
        <rect x={120} y={230} width={520} height={320} fill="#3F6B52" stroke="#8A5A2E" strokeWidth={18} />
        <text x={190} y={380} fontFamily="Arial Black, Arial" fontSize={56} fill="#F7F3E8" opacity={0.85}>tutup?</text>
        <rect {...WIDE} y={1290} height={700} fill="#C79B63" />
        {[0, 1, 2, 3].map((i) => (
          <line key={i} x1={-300} y1={1330 + i * 140} x2={1400} y2={1330 + i * 140} stroke="#A67B45" strokeWidth={4} />
        ))}
      </Svg>
      <BonengRigCharacter x={420} y={BY} frame={f} globalFrame={g0 + f} arms="point" eyes={f > cue('pelakunya', 3) - 6 ? 'wink' : 'open'} brows="raised" />
      <Svg>
        <g transform="translate(420 495)">
          <ellipse cx={0} cy={0} rx={170} ry={42} fill="#8A5A2E" stroke="#4A2C18" strokeWidth={8} />
          <path d="M -120 -10 Q 0 -150 120 -10 Z" fill="#A67B45" stroke="#4A2C18" strokeWidth={8} strokeLinejoin="round" />
          <rect x={-14} y={-112} width={28} height={30} rx={8} fill="#8A5A2E" stroke="#4A2C18" strokeWidth={6} />
        </g>
        <g transform={`translate(${420 + 348} 902) scale(${zoomLens})`}>
          <line x1={26} y1={26} x2={100} y2={100} stroke="#4A2C18" strokeWidth={26} strokeLinecap="round" />
          <circle r={74} fill="rgba(190,235,255,0.55)" stroke="#DAA53E" strokeWidth={14} />
          <path d="M -44 -20 Q -20 -50 14 -48" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" />
        </g>
        {o1.vis && (
          <g transform={`translate(${o1.x} 1130)`}>
            <rect x={-250} y={-160} width={500} height={44} rx={10} fill="#B07A43" stroke="#4A2C18" strokeWidth={8} />
            <rect x={-230} y={-116} width={36} height={160} fill="#8A5A2E" stroke="#4A2C18" strokeWidth={7} />
            <rect x={194} y={-116} width={36} height={160} fill="#8A5A2E" stroke="#4A2C18" strokeWidth={7} />
            <rect x={-194} y={-112} width={388} height={110} fill="#2A1C12" opacity={0.85} />
            {[0, 1, 2].map((i) => (
              <ellipse key={i} cx={-100 + i * 110} cy={-30 + (i % 2) * 14} rx={34} ry={18} fill="#8A8478" stroke="#4A2C18" strokeWidth={4} />
            ))}
            <path d="M 90 -50 h70 v26 h-70 z" fill="#fff" stroke="#4A2C18" strokeWidth={5} />
            <path d="M 98 -50 v26 M 112 -50 v26 M 126 -50 v26" stroke="#E0463A" strokeWidth={4} />
          </g>
        )}
        {o2.vis && (
          <g transform={`translate(${o2.x} 1130)`}>
            <path d="M -110 -220 L 110 -220 L 90 0 L -90 0 Z" fill="#7F8896" stroke="#4A2C18" strokeWidth={8} strokeLinejoin="round" />
            <rect x={-130} y={-262} width={260} height={46} rx={14} fill="#9AA3B2" stroke="#4A2C18" strokeWidth={8} />
            <path d="M -40 -270 q 20 -50 60 -10 q 40 -30 20 20" fill="#fff" stroke="#4A2C18" strokeWidth={5} />
            <path d="M 70 -230 q 40 -10 50 30 q -40 6 -50 -30 z" fill="#F4D03F" stroke="#4A2C18" strokeWidth={5} />
            {[0, 1].map((i) => (
              <circle key={i} cx={Math.cos(f * 0.2 + i * 3) * 90} cy={-300 + Math.sin(f * 0.27 + i) * 30} r={9} fill="#2A1C12" />
            ))}
          </g>
        )}
        {o3.vis && (
          <g transform={`translate(${o3.x} 1130)`}>
            <polygon points="-40,-480 40,-480 170,-120 -170,-120" fill="#FFF3B0" opacity={0.4} />
            <rect x={-110} y={-190} width={220} height={190} rx={34} fill="#F277A8" stroke="#4A2C18" strokeWidth={9} />
            <rect x={-110} y={-190} width={220} height={60} rx={30} fill="#fff" stroke="#4A2C18" strokeWidth={8} />
            <circle cx={-40} cy={-96} r={16} fill="#2D1A10" /><circle cx={40} cy={-96} r={16} fill="#2D1A10" />
            <circle cx={-34} cy={-102} r={5} fill="#fff" /><circle cx={46} cy={-102} r={5} fill="#fff" />
            <path d="M -30 -50 Q 0 -70 30 -50" stroke="#4A2C18" strokeWidth={8} fill="none" strokeLinecap="round" />
            <path d="M 80 -150 Q 92 -126 80 -116 Q 68 -126 80 -150 Z" fill="#8FD0FF" stroke="#4A2C18" strokeWidth={4} transform={`translate(0 ${mod(f * 2, 36)})`} />
          </g>
        )}
      </Svg>
      <Pill y={230} scale={pop(f, cue('detektif', 3))} bg="#8A5A2E">detektif boneng</Pill>
      <Pill y={345} scale={o1.vis && f < t2 ? pop(f, t1) : 0} bg="#4A8BD6">kolong meja</Pill>
      <Pill y={345} scale={o2.vis && f >= t2 && f < t3 ? pop(f, t2) : 0} bg="#6C6F7D">tong sampah</Pill>
      <Pill y={345} scale={o3.vis ? pop(f, t3) : 0} bg="#F277A8">saksi: penghapus karet</Pill>
    </>
  );
};

/* ═══ 4 PULANG: keringat dingin, latihan pidato maaf ═══ */
export const C4: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const tP = cue('pintu', 4);
  const arrive = tP + 8;
  const sc = f * 4;
  const houseX = lerp(f, 0, arrive, 1900, 760);
  const walking = f < arrive;
  const drama = f >= cue('dramatis', 4) - 4;
  return (
    <>
      <Svg>
        <defs>
          <linearGradient id="k4sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FF9B6A" />
            <stop offset="1" stopColor="#FFD9A0" />
          </linearGradient>
        </defs>
        <rect {...WIDE} y={-100} height={1500} fill="url(#k4sky)" />
        <circle cx={850} cy={560} r={150} fill="#FFE3A3" opacity={0.9} />
        {Array.from({length: 6}).map((_, i) => (
          <g key={i} transform={`translate(${mod(i * 300 - sc * 0.35, 1900) - 300} 1290)`}>
            <rect x={0} y={-160 - (i % 3) * 30} width={210} height={160 + (i % 3) * 30} fill={['#E8CFA4', '#EBC4A0', '#F2D7A6'][i % 3]} stroke="#4A2C18" strokeWidth={6} opacity={0.85} />
            <polygon points={`-18,${-160 - (i % 3) * 30} 105,${-260 - (i % 3) * 30} 228,${-160 - (i % 3) * 30}`} fill="#B84A39" stroke="#4A2C18" strokeWidth={6} opacity={0.85} />
          </g>
        ))}
        {Array.from({length: 5}).map((_, i) => (
          <g key={i} transform={`translate(${mod(i * 420 - sc * 0.7, 2100) - 400} 1290)`}>
            <path d="M 0 0 Q 20 -200 0 -400" stroke="#6B4A2A" strokeWidth={18} fill="none" strokeLinecap="round" />
            <circle cx={0} cy={-420} r={110} fill="#3F8A4A" stroke="#4A2C18" strokeWidth={7} />
          </g>
        ))}
        <rect {...WIDE} y={1290} height={700} fill="#D4B98C" />
        <rect {...WIDE} y={1370} height={550} fill="#A39784" />
        {Array.from({length: 9}).map((_, i) => (
          <rect key={i} x={mod(i * 260 - sc, 2400) - 300} y={1620} width={140} height={14} rx={7} fill="#F7F3E8" />
        ))}
        <g transform={`translate(${houseX} 1290)`}>
          <rect x={-190} y={-330} width={380} height={330} fill="#F6E3B8" stroke="#4A2C18" strokeWidth={8} />
          <polygon points="-230,-330 0,-500 230,-330" fill="#B84A39" stroke="#4A2C18" strokeWidth={8} strokeLinejoin="round" />
          <rect x={-60} y={-230} width={120} height={230} rx={12} fill="#8A5A2E" stroke="#4A2C18" strokeWidth={8} />
          <circle cx={36} cy={-110} r={8} fill="#DAA53E" />
          <rect x={-170} y={-280} width={80} height={80} fill="#BFE6F5" stroke="#4A2C18" strokeWidth={6} />
        </g>
      </Svg>
      <BonengRigCharacter x={BX - 90} y={BY} frame={f} globalFrame={g0 + f} arms="thinking" eyes={drama ? 'surprised' : 'half'} brows={drama ? 'raised' : 'neutral'} isWalking={walking} />
      <Svg>
        <Sweat x={450} y={470} f={f} on={f >= cue('keringat', 4) - 4} />
        <g opacity={pop(f, cue('pidato', 4))} transform={`translate(240 620) scale(${pop(f, cue('pidato', 4))})`}>
          <path d="M -150 -60 Q -150 -110 -100 -110 L 110 -110 Q 160 -110 160 -60 L 160 40 Q 160 90 110 90 L -50 90 L -110 150 L -90 90 L -100 90 Q -150 90 -150 40 Z" fill="#fff" stroke="#4A2C18" strokeWidth={8} strokeLinejoin="round" />
          <text x={5} y={22} textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={44} fill="#4A2C18">maaf, Bu…</text>
        </g>
      </Svg>
      <Pill y={230} scale={pop(f, cue('pidato', 4))} bg="#E0463A">pidato maaf dramatis</Pill>
    </>
  );
};

/* ═══ 5 TWIST: tutup dipakai Ibu buat tatakan cobek, lalu loop ke hook ═══ */
export const C5: React.FC<P> = ({g0}) => {
  const f = useCurrentFrame();
  const tT = cue('tutupnya', 5);
  const tI = cue('Ibu', 5);
  const tC = cue('cobek', 5);
  const tP = cue('Pernah', 5);
  const tN = cue('nggak', 5);
  const arms: ArmPose = f < tC ? 'point' : f < tP ? 'cheerful' : 'peace';
  const eyes: EyeKind = f < tC ? 'surprised' : f < tP ? 'happy_arc' : 'wink';
  const brows: BrowKind = f < tC ? 'raised' : 'cheerful';
  const loop = pop(f, tN + 6);
  return (
    <>
      <Svg>
        <rect {...WIDE} y={-100} height={1500} fill="#FBEBC8" />
        <rect {...WIDE} y={-100} height={120} fill="#B84A39" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <path key={i} d={`M ${i * 170 - 40} 20 q 85 90 170 0`} fill="none" stroke="#DAA53E" strokeWidth={8} />
        ))}
        <rect x={560} y={380} width={420} height={18} fill="#8A5A2E" stroke="#4A2C18" strokeWidth={5} />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={590 + i * 120} y={310} width={80} height={70} rx={12} fill={['#E0463A', '#4A8BD6', '#F4D03F'][i]} stroke="#4A2C18" strokeWidth={5} />
        ))}
        <rect {...WIDE} y={1290} height={700} fill="#C79B63" />
        <g transform="translate(850 1270)">
          <rect x={-90} y={-420} width={180} height={420} rx={40} fill="#E88CA8" stroke="#4A2C18" strokeWidth={8} />
          <circle cx={0} cy={-500} r={74} fill="#E0AC84" stroke="#4A2C18" strokeWidth={8} />
          <circle cx={0} cy={-596} r={40} fill="#4E3426" stroke="#4A2C18" strokeWidth={7} />
          <path d="M -72 -520 Q 0 -620 72 -520 Q 40 -560 0 -562 Q -40 -560 -72 -520 Z" fill="#4E3426" stroke="#4A2C18" strokeWidth={7} />
          <circle cx={-26} cy={-498} r={8} fill="#2D1A10" /><circle cx={26} cy={-498} r={8} fill="#2D1A10" />
          <path d="M -26 -462 Q 0 -440 26 -462" stroke="#4A2C18" strokeWidth={7} fill="none" strokeLinecap="round" />
          <ellipse cx={-48} cy={-470} rx={16} ry={10} fill="#F0877A" opacity={0.7} /><ellipse cx={48} cy={-470} rx={16} ry={10} fill="#F0877A" opacity={0.7} />
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={-40 + i * 40} cy={-300 + (i % 2) * 40} r={14} fill="#fff" opacity={0.7} />
          ))}
        </g>
      </Svg>
      <BonengRigCharacter x={380} y={BY} frame={f} globalFrame={g0 + f} arms={arms} eyes={eyes} brows={brows} />
      <Svg>
        <rect {...WIDE} y={1190} height={80} fill="#B07A43" stroke="#4A2C18" strokeWidth={8} />
        <rect {...WIDE} y={1270} height={300} fill="#8A5A2E" stroke="#4A2C18" strokeWidth={8} />
        <Lid x={800} y={1180} s={0.78} />
        <g transform={`translate(800 ${1150 - 4 * Math.sin(f * 0.3) * pop(f, tC)})`}>
          <path d="M -110 -80 Q -112 20 0 30 Q 112 20 110 -80 Z" fill="#6C6F7D" stroke="#4A2C18" strokeWidth={9} strokeLinejoin="round" />
          <ellipse cx={0} cy={-80} rx={110} ry={26} fill="#4A4F5C" stroke="#4A2C18" strokeWidth={8} />
          <ellipse cx={0} cy={-84} rx={84} ry={16} fill="#D0212A" />
          <line x1={20} y1={-92} x2={100} y2={-176} stroke="#8A8478" strokeWidth={26} strokeLinecap="round" />
        </g>
        <g opacity={pop(f, tT)} transform={`translate(800 1010) scale(${pop(f, tT)})`}>
          <polygon points="0,40 -26,0 26,0" fill="#FFD23F" stroke="#4A2C18" strokeWidth={6} />
          <text y={-14} textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={44} fill="#E0463A" stroke="#4A2C18" strokeWidth={8} paintOrder="stroke">tutupnya!</text>
        </g>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <polygon key={i} points="0,-22 7,-7 22,0 7,7 0,22 -7,7 -22,0 -7,-7" transform={`translate(${380 + Math.cos(i * 1.05 + f * 0.04) * 300} ${760 + Math.sin(i * 1.05 + f * 0.04) * 280}) scale(${pop(f, tC + i * 3) * (0.7 + 0.3 * Math.sin(f * 0.2 + i))})`} fill="#FFE27A" stroke="#4A2C18" strokeWidth={3} />
        ))}
        <g opacity={loop}>
          <rect x={-300} y={-300} width={1700} height={2400} fill="#FFE9C7" opacity={0.0} />
        </g>
        <Lid x={850} y={620} s={loop * 0.95} glow={loop} f={f} />
      </Svg>
      <Pill y={230} scale={pop(f, tI)} bg="#E88CA8">dipakai Ibu buat tatakan cobek!</Pill>
      <Pill y={345} scale={pop(f, tP)} bg="#4A8BD6">pernah ngalamin juga?</Pill>
      <Pill y={460} scale={loop} bg="#E0463A">benda keramat Ibu</Pill>
    </>
  );
};
