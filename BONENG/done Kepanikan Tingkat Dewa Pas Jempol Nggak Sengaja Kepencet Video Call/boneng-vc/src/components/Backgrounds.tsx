import React from 'react';
import {GROUND_Y} from '../lib/motion';

export const W = 1080;
export const H = 1920;
const OL = '#4A2C18';

const House: React.FC<{x: number; y: number; w: number; h: number; wall: string; roof: string; door?: boolean}> = ({x, y, w, h, wall, roof, door}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={0} y={0} width={w} height={h} fill={wall} stroke={OL} strokeWidth={5} />
    <path d={`M-18,2 L${w / 2},${-h * 0.5} L${w + 18},2 Z`} fill={roof} stroke={OL} strokeWidth={5} strokeLinejoin="round" />
    <rect x={w * 0.14} y={h * 0.3} width={w * 0.24} height={h * 0.28} rx={5} fill="#BFE3F0" stroke={OL} strokeWidth={4} />
    <path d={`M${w * 0.26},${h * 0.3} v${h * 0.28} M${w * 0.14},${h * 0.44} h${w * 0.24}`} stroke={OL} strokeWidth={3} />
    {door && <rect x={w * 0.58} y={h * 0.4} width={w * 0.26} height={h * 0.6} rx={5} fill="#9A5B34" stroke={OL} strokeWidth={4} />}
  </g>
);

const Sky: React.FC<{id: string; a: string; b: string}> = ({id, a, b}) => (
  <>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={a} />
        <stop offset="1" stopColor={b} />
      </linearGradient>
    </defs>
    <rect width={W} height={GROUND_Y - 50} fill={`url(#${id})`} />
  </>
);

/** pita lantai + area caption */
const Floor: React.FC<{walk: string; band: string; lane?: boolean; scroll?: number; tile?: string}> = ({walk, band, lane, scroll = 0, tile}) => (
  <g>
    <rect y={GROUND_Y - 52} width={W} height={106} fill={walk} />
    <rect y={GROUND_Y - 52} width={W} height={8} fill="rgba(0,0,0,0.12)" />
    <rect y={GROUND_Y + 54} width={W} height={H - GROUND_Y - 54} fill={band} />
    <rect y={GROUND_Y + 54} width={W} height={7} fill="rgba(0,0,0,0.18)" />
    {lane &&
      Array.from({length: 8}).map((_, i) => (
        <rect key={i} x={((i * 260 - scroll * 1.0) % 2080 + 2080) % 2080 - 200} y={1810} width={150} height={12} rx={6} fill="#F6F0E2" opacity={0.85} />
      ))}
    {tile &&
      Array.from({length: 12}).map((_, i) => (
        <path key={i} d={`M${(((i * 180 - scroll) % 2160) + 2160) % 2160 - 180},${GROUND_Y + 60} L${(((i * 180 - scroll) % 2160) + 2160) % 2160 - 180 + (i % 2 ? 40 : -40)},${H}`} stroke={tile} strokeWidth={5} />
      ))}
    <ellipse cx={0} cy={0} rx={0} ry={0} />
  </g>
);

/* ===== 1. JALAN SORE (hook & penutup) ===== */
export const StreetBG: React.FC<{f: number; neighbor?: boolean}> = ({f, neighbor}) => (
  <g>
    <Sky id="sky-street" a="#F4A06C" b="#FBDDB0" />
    <circle cx={800} cy={560} r={210} fill="#FDE9B4" opacity={0.35} />
    <circle cx={800} cy={560} r={125} fill="#FDEBB8" />
    {/* awan */}
    <g fill="#FFF3DC" opacity={0.85}>
      <ellipse cx={220 + ((f * 0.25) % 40)} cy={430} rx={100} ry={30} />
      <ellipse cx={290 + ((f * 0.25) % 40)} cy={410} rx={70} ry={30} />
      <ellipse cx={960 - ((f * 0.2) % 30)} cy={700} rx={90} ry={26} />
    </g>
    <House x={-40} y={830} w={330} h={380} wall="#F2D6B5" roof="#C8553D" door />
    <House x={760} y={860} w={360} h={350} wall="#F6DFC0" roof="#B8483A" />
    {/* pohon */}
    <rect x={330} y={1030} width={30} height={190} fill="#7B4A2B" stroke={OL} strokeWidth={5} />
    <circle cx={345} cy={980} r={120} fill="#4F9B5A" stroke={OL} strokeWidth={5} />
    <circle cx={290} cy={1020} r={70} fill="#5CAE67" />
    <circle cx={410} cy={940} r={60} fill="#5CAE67" />
    {/* pagar */}
    {Array.from({length: 16}).map((_, i) => (
      <rect key={i} x={20 + i * 70} y={1170} width={22} height={90} fill="#E8CBA0" stroke={OL} strokeWidth={3.5} />
    ))}
    <rect x={0} y={1190} width={W} height={14} fill="#D9B586" stroke={OL} strokeWidth={3.5} />
    <Floor walk="#EBD1A4" band="#8C8C90" lane />
  </g>
);

/* ===== 2. TERAS (menunggu) ===== */
export const PorchBG: React.FC<{f: number; t: number}> = ({f, t}) => {
  const leafX = t > 11.6 ? 1180 - (t - 11.6) * 330 : 1300;
  return (
    <g>
      <Sky id="sky-porch" a="#9ED6EE" b="#FFF1CE" />
      {/* dinding rumah + tiang */}
      <rect x={0} y={0} width={W} height={GROUND_Y - 50} fill="#F6E7CB" />
      <rect x={0} y={0} width={W} height={110} fill="#C9895A" stroke={OL} strokeWidth={5} />
      {/* pintu & jendela */}
      <rect x={60} y={560} width={250} height={690} rx={10} fill="#A0612F" stroke={OL} strokeWidth={6} />
      <rect x={95} y={610} width={180} height={230} rx={8} fill="#C8884E" stroke={OL} strokeWidth={4} />
      <circle cx={280} cy={940} r={14} fill="#F2C94C" stroke={OL} strokeWidth={3} />
      <rect x={380} y={560} width={220} height={230} rx={8} fill="#CDEBF5" stroke={OL} strokeWidth={6} />
      <path d="M490,560 v230 M380,675 h220" stroke={OL} strokeWidth={4} />
      {/* pagar & jalan sepi di kanan */}
      <rect x={660} y={540} width={420} height={710} fill="#BFE5F2" stroke={OL} strokeWidth={6} />
      <path d="M660,1030 L1080,1000 L1080,1250 L660,1250Z" fill="#A9A9AE" />
      <path d="M660,1140 H1080" stroke="#F4EEDD" strokeWidth={7} strokeDasharray="60 50" />
      <circle cx={900} cy={780} r={54} fill="#FBE6A4" />
      <g transform="translate(760 880)"><rect x={-8} y={0} width={16} height={130} fill="#7B4A2B" /><circle cy={-10} r={70} fill="#5AAA66" stroke={OL} strokeWidth={4} /></g>
      {/* daun / kantong plastik tertiup */}
      <g transform={`translate(${leafX} ${1160 + Math.sin(t * 9) * 8}) rotate(${t * 380})`} opacity={t > 11.6 ? 1 : 0}>
        <path d="M0,-18 C20,-12 20,12 0,18 C-20,12 -20,-12 0,-18Z" fill="#8BBF5B" stroke={OL} strokeWidth={3} />
      </g>
      {Array.from({length: 4}).map((_, i) => (
        <rect key={i} x={640 + i * 130} y={500} width={30} height={760} fill="#EBD2A4" stroke={OL} strokeWidth={5} />
      ))}
      <rect x={640} y={500} width={470} height={34} fill="#C9895A" stroke={OL} strokeWidth={5} />
      {/* pot tanaman & kursi */}
      <g transform="translate(640 1180)">
        <path d="M-40,0 L40,0 L30,70 L-30,70Z" fill="#C4623A" stroke={OL} strokeWidth={5} />
        <path d="M0,0 C-50,-60 -70,-40 -60,-80 C-30,-70 -10,-50 0,0 M0,0 C50,-70 70,-50 70,-95 C30,-80 10,-50 0,0" fill="#4F9B5A" stroke={OL} strokeWidth={4} />
      </g>
      <g transform="translate(920 1170)">
        <rect x={-50} y={-70} width={100} height={12} rx={5} fill="#B9803F" stroke={OL} strokeWidth={4} />
        <rect x={-46} y={-58} width={10} height={90} fill="#B9803F" stroke={OL} strokeWidth={3} />
        <rect x={36} y={-58} width={10} height={90} fill="#B9803F" stroke={OL} strokeWidth={3} />
        <rect x={-50} y={-130} width={10} height={64} rx={4} fill="#B9803F" stroke={OL} strokeWidth={3} />
      </g>
      <Floor walk="#D9C3A0" band="#B79F7C" tile="#9C8765" />
    </g>
  );
};

/* ===== 3. KAMAR MANDI ===== */
export const BathBG: React.FC<{f: number; t: number}> = ({f, t}) => {
  const bike = t >= 17.6 ? Math.min(1, (t - 17.6) / 0.6) : 0;
  return (
    <g>
      <rect width={W} height={GROUND_Y - 50} fill="#BFE3DF" />
      {Array.from({length: 11}).map((_, i) => <path key={'v' + i} d={`M${i * 100},0 V${GROUND_Y - 50}`} stroke="#9ACBC7" strokeWidth={4} />)}
      {Array.from({length: 13}).map((_, i) => <path key={'h' + i} d={`M0,${i * 100} H${W}`} stroke="#9ACBC7" strokeWidth={4} />)}
      <rect x={0} y={0} width={W} height={150} fill="#7FB9B4" />
      <rect x={0} y={150} width={W} height={14} fill="#5E9E99" />
      {/* jendela ke luar */}
      <g transform="translate(640 340)">
        <rect width={340} height={300} rx={10} fill="#BFE5F5" stroke={OL} strokeWidth={7} />
        <clipPath id="win-clip"><rect width={340} height={300} rx={10} /></clipPath>
        <g clipPath="url(#win-clip)">
          <rect y={190} width={340} height={110} fill="#9A9AA0" />
          <rect y={180} width={340} height={14} fill="#E9D3A8" />
          <circle cx={270} cy={70} r={34} fill="#FBE6A4" />
          {/* kurir motor masuk dari kanan */}
          <g transform={`translate(${380 - bike * 250} 172)`}>
            <ellipse cx={55} cy={74} rx={96} ry={8} fill="rgba(0,0,0,0.18)" />
            <circle cx={0} cy={58} r={28} fill="#2F3640" stroke={OL} strokeWidth={4} /><circle cx={0} cy={58} r={11} fill="#B5BAC2" />
            <circle cx={110} cy={58} r={28} fill="#2F3640" stroke={OL} strokeWidth={4} /><circle cx={110} cy={58} r={11} fill="#B5BAC2" />
            <path d="M0,58 L40,18 L96,18 L110,58 M40,18 L52,58 L110,58" stroke={OL} strokeWidth={6} fill="none" strokeLinejoin="round" />
            <rect x={60} y={-34} width={50} height={46} rx={8} fill="#F28C28" stroke={OL} strokeWidth={4} />
            <circle cx={72} cy={-58} r={20} fill="#D9A27A" stroke={OL} strokeWidth={4} />
            <path d="M52,-62 Q72,-92 92,-62Z" fill="#2F3640" stroke={OL} strokeWidth={4} />
            <rect x={-18} y={-12} width={52} height={40} rx={4} fill="#C99A5B" stroke={OL} strokeWidth={4} />
          </g>
        </g>
        <rect width={340} height={300} rx={10} fill="none" stroke={OL} strokeWidth={7} />
        <path d="M170,0 V300" stroke={OL} strokeWidth={5} />
      </g>
      {/* shower */}
      <g transform="translate(250 180)">
        <path d="M0,0 V120 Q0,170 50,170" stroke="#9AA3AB" strokeWidth={18} fill="none" strokeLinecap="round" />
        <path d="M30,150 H110 L100,190 H40Z" fill="#B8C1C9" stroke={OL} strokeWidth={5} />
        {[50, 70, 90].map((x, i) => <circle key={i} cx={x} cy={200 + ((f * 3 + i * 9) % 22)} r={4} fill="#8FD4F2" />)}
      </g>
      {/* bak mandi + gayung */}
      <g transform="translate(40 1050)">
        <path d="M0,0 H260 V200 H0Z" fill="#6FB1D6" stroke={OL} strokeWidth={6} />
        <rect x={-10} y={-14} width={280} height={26} rx={10} fill="#8CC6E4" stroke={OL} strokeWidth={6} />
        <path d="M40,60 q30,-20 60,0 t60,0 t60,0" stroke="#CFEBF8" strokeWidth={6} fill="none" />
        <g transform="translate(200 -42) rotate(-24)"><circle r={26} cy={0} fill="#F28C28" stroke={OL} strokeWidth={5} /><rect x={20} y={-6} width={90} height={12} rx={6} fill="#F28C28" stroke={OL} strokeWidth={4} /></g>
      </g>
      <Floor walk="#8DBFB9" band="#5F9C97" tile="#4D8782" />
    </g>
  );
};

/* ===== 4. LORONG RUMAH (lari) ===== */
export const HallBG: React.FC<{f: number; scroll: number; doorWorld: number; t: number}> = ({f, scroll, doorWorld}) => {
  const per = 540;
  const off = -((scroll * 0.9) % per);
  const doorX = doorWorld - scroll;
  return (
    <g>
      <rect width={W} height={GROUND_Y - 50} fill="#F5DDBA" />
      <rect y={880} width={W} height={GROUND_Y - 50 - 880} fill="#E7B98C" />
      <rect y={874} width={W} height={12} fill="#B97C4E" stroke={OL} strokeWidth={3} />
      {/* elemen berulang bergulir (paralaks) */}
      {Array.from({length: 4}).map((_, i) => {
        const x = off + i * per;
        return (
          <g key={i} transform={`translate(${x} 0)`}>
            <rect x={60} y={420} width={170} height={210} rx={8} fill="#FFF5E3" stroke={OL} strokeWidth={6} />
            <rect x={85} y={445} width={120} height={160} fill={['#8CC6E4', '#F2B480', '#A8D5A2', '#E9A3B8'][i % 4]} />
            <circle cx={145} cy={520} r={30} fill="#FFF2DD" opacity={0.7} />
            <rect x={320} y={540} width={140} height={340} rx={6} fill="#D9A56E" stroke={OL} strokeWidth={5} />
            <rect x={340} y={560} width={100} height={130} fill="#C28B55" />
            <circle cx={445} cy={730} r={10} fill="#F2C94C" stroke={OL} strokeWidth={3} />
            <path d={`M20,${1190} h${per - 40}`} stroke="#C79868" strokeWidth={14} opacity={0.35} />
          </g>
        );
      })}
      {/* pintu depan (tujuan) */}
      {doorX < W + 400 && (
        <g transform={`translate(${doorX} 560)`}>
          <rect x={-30} y={-30} width={400} height={750} rx={14} fill="#7B4A2B" stroke={OL} strokeWidth={7} />
          <rect x={0} y={0} width={340} height={720} rx={8} fill="#A9693A" stroke={OL} strokeWidth={6} />
          <rect x={34} y={40} width={110} height={250} rx={8} fill="#8F5429" stroke={OL} strokeWidth={4} />
          <rect x={196} y={40} width={110} height={250} rx={8} fill="#8F5429" stroke={OL} strokeWidth={4} />
          <rect x={34} y={340} width={110} height={300} rx={8} fill="#8F5429" stroke={OL} strokeWidth={4} />
          <rect x={196} y={340} width={110} height={300} rx={8} fill="#8F5429" stroke={OL} strokeWidth={4} />
          <circle cx={36} cy={400} r={17} fill="#F2C94C" stroke={OL} strokeWidth={4} />
        </g>
      )}
      <Floor walk="#C98E58" band="#9A6A44" tile="#7E5334" scroll={scroll} />
    </g>
  );
};

/* ===== 5. DEPAN RUMAH + KURIR (plot twist) ===== */
export const DoorBG: React.FC<{f: number; t: number; open: number}> = ({f, t, open}) => (
  <g>
    <Sky id="sky-door" a="#F4A06C" b="#FBDDB0" />
    <circle cx={880} cy={520} r={190} fill="#FDE9B4" opacity={0.35} />
    <circle cx={880} cy={520} r={115} fill="#FDEBB8" />
    {/* rumah Boneng */}
    <rect x={-20} y={330} width={640} height={GROUND_Y - 50 - 330} fill="#F2D6B5" stroke={OL} strokeWidth={6} />
    <path d="M-40,340 L300,110 L650,340Z" fill="#C8553D" stroke={OL} strokeWidth={6} strokeLinejoin="round" />
    <rect x={150} y={370} width={410} height={GROUND_Y - 50 - 370} fill="#3B2A22" stroke={OL} strokeWidth={8} />
    <rect x={175} y={400} width={360} height={GROUND_Y - 50 - 400} fill="#6A4A38" />
    <rect x={175} y={400} width={360} height={GROUND_Y - 50 - 400} fill="#FFD9A0" opacity={0.28} />
    {/* rumah tetangga */}
    <g transform="translate(790 820)">
      <rect width={320} height={390} fill="#F6DFC0" stroke={OL} strokeWidth={6} />
      <path d="M-24,4 L160,-150 L344,4Z" fill="#3E7D8C" stroke={OL} strokeWidth={6} strokeLinejoin="round" />
      <rect x={30} y={90} width={90} height={110} rx={6} fill="#BFE3F0" stroke={OL} strokeWidth={5} />
      <rect x={190} y={170} width={100} height={220} rx={6} fill="#9A5B34" stroke={OL} strokeWidth={5} />
      <rect x={105} y={-8} width={110} height={56} rx={10} fill="#FFF7E6" stroke={OL} strokeWidth={5} />
      <text x={160} y={32} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={40} fill="#B8483A">No. 7</text>
    </g>
    {/* tembok + pagar */}
    <rect x={620} y={1120} width={500} height={90} fill="#E8CBA0" stroke={OL} strokeWidth={4} />
    <Floor walk="#EBD1A4" band="#8C8C90" lane />
  </g>
);
export const DoorPanel: React.FC<{open: number}> = ({open}) => {
  // engsel di kiri bingkai (x=175), terbuka -> menyempit ke kiri
  const sx = 1 - open * 0.86;
  return (
    <g transform={`translate(175 400) scale(${sx} 1)`}>
      <rect width={360} height={GROUND_Y - 50 - 400} fill="#A9693A" stroke={OL} strokeWidth={8} />
      <rect x={30} y={50} width={120} height={300} rx={8} fill="#8F5429" stroke={OL} strokeWidth={5} />
      <rect x={210} y={50} width={120} height={300} rx={8} fill="#8F5429" stroke={OL} strokeWidth={5} />
      <rect x={30} y={420} width={120} height={360} rx={8} fill="#8F5429" stroke={OL} strokeWidth={5} />
      <rect x={210} y={420} width={120} height={360} rx={8} fill="#8F5429" stroke={OL} strokeWidth={5} />
      <circle cx={320} cy={560} r={20} fill="#F2C94C" stroke={OL} strokeWidth={5} />
    </g>
  );
};
