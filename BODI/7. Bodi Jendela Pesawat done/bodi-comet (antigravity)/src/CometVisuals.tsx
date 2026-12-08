import React from 'react';
import {FONT} from './font';

export const hash = (a: number, b: number) => {
  const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return s - Math.floor(s);
};

/** Latar langit stratosfer ketinggian tinggi (10.000 meter) dengan awan cirrus */
export const StratosphereSky: React.FC<{frame: number; speed?: number; sunset?: boolean}> = ({
  frame,
  speed = 1,
  sunset = false,
}) => {
  return (
    <g>
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          {sunset ? (
            <>
              <stop offset="0%" stopColor="#1a2044" />
              <stop offset="45%" stopColor="#8d4a68" />
              <stop offset="75%" stopColor="#f38446" />
              <stop offset="100%" stopColor="#ffc872" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#0b1e3f" />
              <stop offset="30%" stopColor="#153e75" />
              <stop offset="70%" stopColor="#3d82cf" />
              <stop offset="100%" stopColor="#8ec4fa" />
            </>
          )}
        </linearGradient>
      </defs>
      <rect x={-2000} y={-1000} width={6000} height={4000} fill="url(#skyGrad)" />
      {/* Lapisan awan cirrus bergaris halus meluncur cepat */}
      {Array.from({length: 18}).map((_, i) => {
        const y = 300 + ((i * 123) % 1300);
        const w = 320 + hash(i, 1) * 450;
        const x = (((i * 271 - frame * (14 + (i % 4) * 6) * speed) % 3600) + 3600) % 3600 - 1200;
        const op = 0.2 + hash(i, 2) * 0.45;
        return (
          <ellipse
            key={i}
            cx={x}
            cy={y}
            rx={w}
            ry={18 + (i % 3) * 12}
            fill="#ffffff"
            opacity={op}
          />
        );
      })}
    </g>
  );
};

/** Pesawat Jet De Havilland Comet 1954 (badan perak mulus, mesin jet di pangkal sayap, jendela persegi tajam) */
export const DeHavillandComet: React.FC<{
  x: number;
  y: number;
  s?: number;
  rot?: number;
  frame?: number;
  crack?: number;
  highlightWindows?: boolean;
}> = ({x, y, s = 1, rot = 0, frame = 0, crack = 0, highlightWindows = false}) => {
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.25);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <defs>
        <linearGradient id="silverFuselage" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f5f7fa" />
          <stop offset="25%" stopColor="#d2dce6" />
          <stop offset="65%" stopColor="#b4c2ce" />
          <stop offset="100%" stopColor="#768494" />
        </linearGradient>
        <linearGradient id="wingSilver" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#cbd5e1" />
          <stop offset="50%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
      </defs>

      {/* Sayap belakang / tailfin */}
      <polygon points="-460,-130 -520,-320 -440,-320 -380,-140" fill="url(#silverFuselage)" stroke="#526070" strokeWidth={5} />
      {/* Garis biru British Overseas Airways di ekor */}
      <polygon points="-505,-280 -455,-280 -445,-250 -495,-250" fill="#173f7a" />
      {/* Stabilizer horizontal */}
      <polygon points="-480,-140 -400,-140 -420,-115 -520,-115" fill="#94a3b8" stroke="#526070" strokeWidth={4} />

      {/* Sayap utama menyatu dengan mesin turbojet di pangkal */}
      <polygon points="-120,-80 200,-80 80,60 -190,60" fill="url(#wingSilver)" stroke="#526070" strokeWidth={5} />

      {/* Mesin Jet Rolls-Royce Ghost di pangkal sayap (khas Comet) */}
      <rect x={-40} y={-72} width={150} height={44} rx={14} fill="#475569" stroke="#1e293b" strokeWidth={4} />
      <ellipse cx={110} cy={-50} rx={12} ry={20} fill="#0f172a" />
      <ellipse cx={-40} cy={-50} rx={10} ry={18} fill="#f97316" opacity={0.8 + 0.2 * pulse} />
      {/* Hawa panas / heat shimmer dari exhaust mesin */}
      {Array.from({length: 4}).map((_, i) => (
        <line
          key={i}
          x1={-45}
          y1={-58 + i * 5}
          x2={-160 - ((frame * 12 + i * 25) % 90)}
          y2={-58 + i * 5 + Math.sin(frame * 0.4 + i) * 6}
          stroke="rgba(255,200,120,0.6)"
          strokeWidth={4}
          strokeLinecap="round"
        />
      ))}

      {/* Badan Pesawat (Fuselage silinder aerodinamis) */}
      {/* Hidung membulat khas Comet */}
      <path
        d="M -480,-120 L 220,-120 Q 380,-110 440,-60 Q 450,-30 420,-10 Q 360,20 220,20 L -480,20 Q -520,-50 -480,-120 Z"
        fill="url(#silverFuselage)"
        stroke="#475569"
        strokeWidth={6}
      />

      {/* Garis biru dekoratif (cheatline) sepanjang kabin jendela */}
      <rect x={-420} y={-74} width={760} height={22} fill="#173f7a" />

      {/* Kaca kokpit */}
      <polygon points="360,-102 410,-82 400,-66 350,-74" fill="#38bdf8" stroke="#1e293b" strokeWidth={3} />
      <polygon points="320,-106 354,-102 344,-74 314,-78" fill="#38bdf8" stroke="#1e293b" strokeWidth={3} />

      {/* JENDELA KOTAK PERSEGI (Ciri fatal De Havilland Comet 1954!) */}
      {[-340, -260, -180, -100, -20, 60, 140, 220].map((wx, i) => (
        <g key={i}>
          {/* Bingkai jendela persegi 90 derajat tanpa lengkungan */}
          <rect
            x={wx}
            y={-78}
            width={34}
            height={30}
            rx={0} // KOTAK SIKU 90 DERAJAT MUTLAK!
            fill="#e0f2fe"
            stroke={highlightWindows ? '#ef4444' : '#1e293b'}
            strokeWidth={highlightWindows ? 4 : 3}
          />
          {highlightWindows && (
            <rect
              x={wx - 2}
              y={-80}
              width={38}
              height={34}
              fill="none"
              stroke="#ff2a2a"
              strokeWidth={3}
              opacity={pulse}
            />
          )}
        </g>
      ))}

      {/* Retakan fatal (Crack propagation) saat adegan pecah di langit */}
      {crack > 0 && (
        <g opacity={crack}>
          {/* Titik retak bermula dari sudut jendela persegi */}
          <path
            d="M 60,-78 L 40,-95 L 48,-115 L 20,-130"
            fill="none"
            stroke="#ff0000"
            strokeWidth={5}
            strokeLinecap="round"
          />
          <path
            d="M 94,-78 L 115,-92 L 122,-118 L 140,-136"
            fill="none"
            stroke="#ff1e1e"
            strokeWidth={5}
            strokeLinecap="round"
          />
          <circle cx={60} cy={-78} r={18 + 8 * pulse} fill="#ff2222" opacity={0.5} />
          <circle cx={94} cy={-78} r={18 + 8 * pulse} fill="#ff2222" opacity={0.5} />
          {/* Efek kilat / shockwave fraktur logam */}
          <polygon
            points="60,-78 20,-150 120,-140 160,-60 80,-40"
            fill="rgba(255,50,50,0.25)"
          />
        </g>
      )}

      {/* Kilatan cahaya matahari di atas bodi perak */}
      <line x1={-380} y1={-112} x2={260} y2={-112} stroke="#ffffff" strokeWidth={5} opacity={0.65} />
    </g>
  );
};

/** Miniatur pesawat Comet yang dipegang Bodi */
export const MiniatureComet: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({
  x,
  y,
  s = 0.22,
  rot = -12,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <polygon points="-220,-80 140,-80 40,40 -160,40" fill="#cbd5e1" stroke="#334155" strokeWidth={6} />
    <path
      d="M -300,-80 L 160,-80 Q 240,-70 280,-40 Q 240,0 160,10 L -300,10 Z"
      fill="#e2e8f0"
      stroke="#1e293b"
      strokeWidth={7}
    />
    <rect x={-260} y={-50} width={420} height={14} fill="#1d4ed8" />
    {[-160, -90, -20, 50, 120].map((wx, i) => (
      <rect key={i} x={wx} y={-52} width={26} height={20} fill="#ffffff" stroke="#111827" strokeWidth={3} />
    ))}
    <polygon points="-280,-80 -320,-190 -260,-190 -230,-80" fill="#94a3b8" stroke="#1e293b" strokeWidth={6} />
  </g>
);

/** Interior kabin mewah tahun 1950-an dengan jendela kotak besar (Scene 2) */
export const Cabin1950s: React.FC<{frame: number; zoom?: number}> = ({frame, zoom = 1}) => {
  return (
    <g transform={`scale(${zoom})`}>
      <defs>
        <linearGradient id="woodWall" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#4a2411" />
          <stop offset="50%" stopColor="#6e371a" />
          <stop offset="100%" stopColor="#4a2411" />
        </linearGradient>
        <linearGradient id="plushSeat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e526b" />
          <stop offset="100%" stopColor="#0d2b38" />
        </linearGradient>
      </defs>

      {/* Dinding kayu mewah kabin De Havilland Comet */}
      <rect x={-800} y={-500} width={2800} height={2600} fill="url(#woodWall)" />
      {/* Garis panel kayu vertikal vintage */}
      {Array.from({length: 16}).map((_, i) => (
        <line key={i} x1={-600 + i * 180} y1={-500} x2={-600 + i * 180} y2={2100} stroke="#381b0c" strokeWidth={6} />
      ))}

      {/* Lantai karpet mewah merah marun */}
      <rect x={-800} y={1300} width={2800} height={800} fill="#63171b" />
      <line x1={-800} y1={1300} x2={2000} y2={1300} stroke="#d4af37" strokeWidth={10} />

      {/* JENDELA KOTAK BESAR SEPERTI DI RUANG TAMU */}
      {/* Lubang jendela tembus ke langit */}
      <g transform="translate(460, 480)">
        {/* Pemandangan awan di luar jendela */}
        <clipPath id="windowClip">
          <rect x={-220} y={-220} width={440} height={440} rx={0} />
        </clipPath>
        <g clipPath="url(#windowClip)">
          <rect x={-220} y={-220} width={440} height={440} fill="#38bdf8" />
          {Array.from({length: 8}).map((_, i) => {
            const cx = (((i * 90 - frame * 6) % 600) + 600) % 600 - 300;
            const cy = -120 + ((i * 70) % 300);
            return <ellipse key={i} cx={cx} cy={cy} rx={90} ry={36} fill="#ffffff" opacity={0.85} />;
          })}
        </g>

        {/* Bingkai kayu tebal jendela persegi 90° */}
        <rect
          x={-240}
          y={-240}
          width={480}
          height={480}
          fill="none"
          stroke="#b8860b"
          strokeWidth={24}
        />
        <rect
          x={-220}
          y={-220}
          width={440}
          height={440}
          fill="none"
          stroke="#1e293b"
          strokeWidth={8}
        />

        {/* Tirai mewah di sisi jendela */}
        <path d="M -240,-240 Q -200,-100 -220,240 L -255,240 L -255,-240 Z" fill="#991b1b" stroke="#450a0a" strokeWidth={4} />
        <path d="M 240,-240 Q 200,-100 220,240 L 255,240 L 255,-240 Z" fill="#991b1b" stroke="#450a0a" strokeWidth={4} />

        {/* Indikator sudut 90° tajam di 4 sudut */}
        {[-210, 210].map((cx) =>
          [-210, 210].map((cy) => (
            <g key={`${cx}-${cy}`} opacity={0.9}>
              <rect
                x={cx > 0 ? cx - 36 : cx}
                y={cy > 0 ? cy - 36 : cy}
                width={36}
                height={36}
                fill="rgba(239, 68, 68, 0.35)"
                stroke="#ef4444"
                strokeWidth={4}
              />
            </g>
          )),
        )}

        {/* Label Sudut 90 Derajat */}
        <g transform="translate(0, 180)">
          <rect x={-140} y={-32} width={280} height={64} rx={14} fill="rgba(15, 23, 42, 0.9)" stroke="#f59e0b" strokeWidth={4} />
          <text
            x={0}
            y={12}
            textAnchor="middle"
            fontFamily={FONT}
            fontWeight={800}
            fontSize={32}
            fill="#fbbf24"
          >
            SUDUT SIKU 90°
          </text>
        </g>
      </g>

      {/* Kursi Penumpang Mewah Pola Vintage */}
      <g transform="translate(140, 1150)">
        {/* Sandaran kursi */}
        <rect x={-90} y={-380} width={180} height={380} rx={28} fill="url(#plushSeat)" stroke="#0f172a" strokeWidth={8} />
        <rect x={-70} y={-350} width={140} height={200} rx={16} fill="#2563eb" opacity={0.3} />
        {/* Bantalan kepala renda vintage putih */}
        <rect x={-60} y={-380} width={120} height={60} rx={10} fill="#f8fafc" stroke="#94a3b8" strokeWidth={3} />
        {/* Dudukan kursi */}
        <rect x={-110} y={-60} width={220} height={100} rx={22} fill="url(#plushSeat)" stroke="#0f172a" strokeWidth={8} />
        {/* Sandaran tangan */}
        <rect x={-130} y={-160} width={40} height={180} rx={14} fill="#b45309" stroke="#451a03" strokeWidth={5} />
        <rect x={90} y={-160} width={40} height={180} rx={14} fill="#b45309" stroke="#451a03" strokeWidth={5} />
        {/* Meja kecil armrest dengan cangkir teh */}
        <rect x={120} y={-100} width={110} height={18} rx={6} fill="#d97706" stroke="#451a03" strokeWidth={4} />
        <rect x={160} y={-136} width={34} height={36} rx={6} fill="#ffffff" stroke="#334155" strokeWidth={3} />
        <ellipse cx={177} cy={-136} rx={17} ry={6} fill="#78350f" />
      </g>

      {/* Lampu dinding tembaga kuning hangat */}
      <g transform="translate(880, 400)">
        <circle cx={0} cy={0} r={48} fill="#fef08a" opacity={0.4} />
        <circle cx={0} cy={0} r={24} fill="#fde047" stroke="#b45309" strokeWidth={4} />
        <path d="M 0,24 L 0,80 L 40,90" fill="none" stroke="#78350f" strokeWidth={6} strokeLinecap="round" />
      </g>
    </g>
  );
};

/** Studio Gambar Teknik 1950-an (Scene 3 - Konflik Cetak Biru) */
export const DraftingStudio: React.FC<{
  frame: number;
  rejected?: boolean;
  bodiDraws?: boolean;
}> = ({frame, rejected = false, bodiDraws = false}) => {
  return (
    <g>
      {/* Latar dinding studio teknik */}
      <rect x={-800} y={-500} width={2800} height={2600} fill="#27303f" />
      {/* Lantai studio */}
      <rect x={-800} y={1300} width={2800} height={800} fill="#1c222c" />
      <line x1={-800} y1={1300} x2={2000} y2={1300} stroke="#3b4657" strokeWidth={8} />

      {/* Meja gambar arsitek kayu besar */}
      <g transform="translate(540, 920)">
        {/* Kaki meja gambar */}
        <line x1={-240} y1={280} x2={-160} y2={410} stroke="#5c4033" strokeWidth={24} strokeLinecap="round" />
        <line x1={240} y1={280} x2={160} y2={410} stroke="#5c4033" strokeWidth={24} strokeLinecap="round" />

        {/* Papan gambar miring */}
        <polygon points="-420,260 420,260 400,-280 -400,-280" fill="#c49a6c" stroke="#4a301a" strokeWidth={12} />

        {/* Penggaris T-Square logam di papan */}
        <rect x={-430} y={-80} width={860} height={24} fill="#94a3b8" stroke="#334155" strokeWidth={4} />
        <rect x={-430} y={-240} width={28} height={420} fill="#64748b" stroke="#1e293b" strokeWidth={4} />

        {/* Lembar Cetak Biru (Blueprint De Havilland Comet) */}
        <rect x={-320} y={-220} width={640} height={440} fill="#1e3a8a" stroke="#60a5fa" strokeWidth={6} />
        {/* Grid cetak biru */}
        {Array.from({length: 12}).map((_, i) => (
          <line key={`v${i}`} x1={-320 + i * 53} y1={-220} x2={-320 + i * 53} y2={220} stroke="#2563eb" strokeWidth={2} opacity={0.6} />
        ))}
        {Array.from({length: 9}).map((_, j) => (
          <line key={`h${j}`} x1={-320} y1={-220 + j * 50} x2={320} y2={-220 + j * 50} stroke="#2563eb" strokeWidth={2} opacity={0.6} />
        ))}

        {/* Judul Cetak Biru */}
        <text x={-290} y={-180} fontFamily={FONT} fontWeight={800} fontSize={22} fill="#93c5fd">
          DE HAVILLAND COMET - CABIN WINDOW SPEC
        </text>

        {/* Gambar teknis jendela 90 derajat di blueprint */}
        <rect x={-140} y={-100} width={280} height={220} rx={0} fill="none" stroke="#ffffff" strokeWidth={8} />

        {/* Garis dimensi sudut 90° */}
        <line x1={-180} y1={-100} x2={-140} y2={-100} stroke="#fde047" strokeWidth={3} />
        <line x1={-140} y1={-140} x2={-140} y2={-100} stroke="#fde047" strokeWidth={3} />
        <text x={-210} y={-110} fontFamily={FONT} fontWeight={800} fontSize={24} fill="#fde047">
          90°
        </text>

        {/* Gambar lengkungan merah Bodi yang diusulkan */}
        {bodiDraws && (
          <g>
            <path
              d="M -140,-40 Q -140,-100 -80,-100"
              fill="none"
              stroke="#ef4444"
              strokeWidth={10}
              strokeDasharray="12 8"
            />
            <path
              d="M 140,-40 Q 140,-100 80,-100"
              fill="none"
              stroke="#ef4444"
              strokeWidth={10}
              strokeDasharray="12 8"
            />
            <path
              d="M -140,60 Q -140,120 -80,120"
              fill="none"
              stroke="#ef4444"
              strokeWidth={10}
              strokeDasharray="12 8"
            />
            <path
              d="M 140,60 Q 140,120 80,120"
              fill="none"
              stroke="#ef4444"
              strokeWidth={10}
              strokeDasharray="12 8"
            />
            <text x={0} y={20} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill="#f87171">
              USULAN: SUDUT BULAT
            </text>
          </g>
        )}

        {/* CAP STEMPEL MERAH: DITOLAK / REJECTED! */}
        {rejected && (
          <g transform="translate(20, -10) rotate(-16)">
            <rect
              x={-200}
              y={-50}
              width={400}
              height={100}
              rx={12}
              fill="rgba(220, 38, 38, 0.2)"
              stroke="#dc2626"
              strokeWidth={12}
            />
            <text
              x={0}
              y={18}
              textAnchor="middle"
              fontFamily={FONT}
              fontWeight={800}
              fontSize={58}
              fill="#ef4444"
              letterSpacing={4}
            >
              DITOLAK!
            </text>
          </g>
        )}
      </g>
    </g>
  );
};

/** Simulasi 3D Tekanan Kabin (Scene 4 - Badan Logam Bernapas Mengembang & Mengempis) */
export const FuselagePressureSim: React.FC<{frame: number}> = ({frame}) => {
  // Bernapas perlahan: ekspansi dan kontraksi berulang
  const breath = Math.sin(frame * 0.12);
  const r = 260 + 26 * breath;
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.35);

  return (
    <g>
      {/* Background grid teknis biru gelap */}
      <rect x={-800} y={-500} width={2800} height={2600} fill="#051326" />
      {Array.from({length: 24}).map((_, i) => (
        <line key={`v${i}`} x1={-600 + i * 100} y1={-500} x2={-600 + i * 100} y2={2100} stroke="#0e2e5c" strokeWidth={2} />
      ))}
      {Array.from({length: 22}).map((_, j) => (
        <line key={`h${j}`} x1={-800} y1={-400 + j * 100} x2={2000} y2={-400 + j * 100} stroke="#0e2e5c" strokeWidth={2} />
      ))}

      {/* Diagram Penampang Silinder Badan Pesawat (Fuselage Cross Section) */}
      <g transform="translate(540, 780)">
        {/* Lingkaran luar kabin yang bernapas */}
        <circle cx={0} cy={0} r={r + 30} fill="none" stroke="#1d4ed8" strokeWidth={6} strokeDasharray="14 10" opacity={0.6} />
        <circle cx={0} cy={0} r={r} fill="rgba(14, 116, 144, 0.18)" stroke="#38bdf8" strokeWidth={12} />

        {/* Panah ekspansi tekanan kabin dari dalam mendorong keluar */}
        {Array.from({length: 8}).map((_, i) => {
          const ang = (i * 45 * Math.PI) / 180;
          const x1 = Math.cos(ang) * (r * 0.4);
          const y1 = Math.sin(ang) * (r * 0.4);
          const x2 = Math.cos(ang) * (r * 0.85);
          const y2 = Math.sin(ang) * (r * 0.85);
          return (
            <g key={i}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#38bdf8" strokeWidth={6} strokeLinecap="round" />
              <polygon
                points={`${x2},${y2} ${x2 - 12 * Math.cos(ang) + 8 * Math.sin(ang)},${y2 - 12 * Math.sin(ang) - 8 * Math.cos(ang)} ${x2 - 12 * Math.cos(ang) - 8 * Math.sin(ang)},${y2 - 12 * Math.sin(ang) + 8 * Math.cos(ang)}`}
                fill="#38bdf8"
              />
            </g>
          );
        })}

        {/* Potongan Jendela Kotak 90 Derajat di dinding kabin */}
        <g transform="translate(180, -60)">
          <rect x={-80} y={-70} width={160} height={140} rx={0} fill="rgba(15, 23, 42, 0.9)" stroke="#ef4444" strokeWidth={8} />

          {/* 4 Titik Panah Merah Terkonsentrasi di 4 Sudut Siku 90°! */}
          {[-80, 80].map((cx) =>
            [-70, 70].map((cy) => {
              const dx = cx > 0 ? 30 : -30;
              const dy = cy > 0 ? 30 : -30;
              return (
                <g key={`${cx}-${cy}`}>
                  <circle cx={cx} cy={cy} r={16 + 8 * pulse} fill="#ff0000" opacity={0.65} />
                  <line x1={cx + dx} y1={cy + dy} x2={cx} y2={cy} stroke="#ff2222" strokeWidth={6} strokeLinecap="round" />
                  <polygon
                    points={`${cx},${cy} ${cx + (cx > 0 ? 12 : -12)},${cy + (cy > 0 ? 2 : -2)} ${cx + (cx > 0 ? 2 : -2)},${cy + (cy > 0 ? 12 : -12)}`}
                    fill="#ff2222"
                  />
                </g>
              );
            }),
          )}

          <text x={0} y={10} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={20} fill="#fca5a5">
            STRES PUNCAK
          </text>
        </g>

        {/* Indikator Altitude & Siklus Tekanan */}
        <g transform="translate(-240, -180)">
          <rect x={-110} y={-36} width={220} height={72} rx={14} fill="rgba(15, 23, 42, 0.9)" stroke="#38bdf8" strokeWidth={4} />
          <text x={0} y={-6} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={20} fill="#94a3b8">
            KETINGGIAN
          </text>
          <text x={0} y={22} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill="#38bdf8">
            35.000 KAKI
          </text>
        </g>

        <g transform="translate(-240, 180)">
          <rect x={-110} y={-36} width={220} height={72} rx={14} fill="rgba(15, 23, 42, 0.9)" stroke="#f59e0b" strokeWidth={4} />
          <text x={0} y={-6} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={20} fill="#94a3b8">
            TEKANAN KABIN
          </text>
          <text x={0} y={22} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill="#fbbf24">
            8.25 PSI
          </text>
        </g>
      </g>
    </g>
  );
};

/** Analogi Bungkus Plastik Camilan & Takikan V (Scene 5 - Part 1) */
export const SnackBagDemo: React.FC<{
  frame: number;
  tearProgress?: number;
}> = ({frame, tearProgress = 0}) => {
  const tp = Math.min(1, Math.max(0, tearProgress));
  const tearGap = tp * 120;
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.3);

  return (
    <g transform="translate(540, 720)">
      <defs>
        <linearGradient id="snackGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#dc2626" />
          <stop offset="60%" stopColor="#ef4444" />
          <stop offset="100%" stopColor="#b91c1c" />
        </linearGradient>
      </defs>

      {/* Bagian atas kemasan yang robek */}
      <g transform={`translate(${-tearGap * 0.4}, ${-tearGap * 0.7}) rotate(${-tp * 14})`}>
        <path
          d={`M -220,-240 L 220,-240 L 220,${-30 + tp * 30} L 0,0 L -220,-10 Z`}
          fill="url(#snackGrad)"
          stroke="#7f1d1d"
          strokeWidth={6}
        />
        {/* Garis gerigi segel kemasan */}
        {Array.from({length: 18}).map((_, i) => (
          <polygon
            key={i}
            points={`${-210 + i * 24},-240 ${-198 + i * 24},-220 ${-186 + i * 24},-240`}
            fill="#fef08a"
          />
        ))}
      </g>

      {/* Bagian bawah kemasan */}
      <g transform={`translate(${tearGap * 0.2}, ${tearGap * 0.4}) rotate(${tp * 8})`}>
        <path
          d={`M -220,-10 L 0,0 L 220,${-30 + tp * 30} L 220,320 L -220,320 Z`}
          fill="url(#snackGrad)"
          stroke="#7f1d1d"
          strokeWidth={6}
        />
        {/* Teks kemasan snack */}
        <text x={0} y={150} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={52} fill="#fde047">
          CRISPY
        </text>
        <text x={0} y={210} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={32} fill="#ffffff">
          POTATO CHIPS
        </text>
      </g>

      {/* Takikan V kecil di pinggir (V-Notch) saat awal robekan */}
      {tp < 0.6 && (
        <g transform="translate(-220, -10)">
          {/* Bentuk takikan V */}
          <polygon points="0,-18 24,0 0,18" fill="#ffffff" stroke="#eab308" strokeWidth={3} />
          {/* Lingkaran fokus stres di ujung takikan */}
          <circle cx={24} cy={0} r={14 + 6 * pulse} fill="#ff0000" opacity={0.7} />

          {/* Garis vektor gaya tarik yang terkumpul di satu titik */}
          <g transform="translate(60, -40)">
            <line x1={-30} y1={-20} x2={-10} y2={20} stroke="#fde047" strokeWidth={5} strokeLinecap="round" />
            <line x1={-30} y1={60} x2={-10} y2={20} stroke="#fde047" strokeWidth={5} strokeLinecap="round" />
            <polygon points="-10,20 -18,10 -6,10" fill="#fde047" />
          </g>

          {/* Callout box Takikan V */}
          <g transform="translate(90, -120)">
            <rect x={-110} y={-30} width={220} height={60} rx={12} fill="rgba(15, 23, 42, 0.92)" stroke="#eab308" strokeWidth={4} />
            <text x={0} y={8} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={22} fill="#fde047">
              TAKIKAN SUDUT 'V'
            </text>
          </g>
        </g>
      )}

      {/* Panah arah tarikan tangan */}
      {tp < 0.8 && (
        <g>
          {/* Tarikan ke atas */}
          <g transform="translate(-160, -140)">
            <line x1={0} y1={50} x2={0} y2={-30} stroke="#ffffff" strokeWidth={8} strokeLinecap="round" />
            <polygon points="0,-45 -15,-20 15,-20" fill="#ffffff" />
            <text x={26} y={-10} fontFamily={FONT} fontWeight={800} fontSize={24} fill="#ffffff">
              TARIK
            </text>
          </g>
          {/* Tarikan ke bawah */}
          <g transform="translate(-160, 100)">
            <line x1={0} y1={-50} x2={0} y2={30} stroke="#ffffff" strokeWidth={8} strokeLinecap="round" />
            <polygon points="0,45 -15,20 15,20" fill="#ffffff" />
            <text x={26} y={10} fontFamily={FONT} fontWeight={800} fontSize={24} fill="#ffffff">
              TARIK
            </text>
          </g>
        </g>
      )}
    </g>
  );
};

/** Retakan Logam Akibat Konsentrasi Tekanan di Sudut 90 Derajat (Scene 5 - Part 2) */
export const CornerCrackSim: React.FC<{
  frame: number;
  crackStage?: number;
}> = ({frame, crackStage = 1}) => {
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.4);

  return (
    <g transform="translate(540, 750)">
      {/* Pelat aluminium badan pesawat */}
      <rect x={-360} y={-360} width={720} height={720} rx={16} fill="#94a3b8" stroke="#475569" strokeWidth={8} />

      {/* Lubang jendela kotak 90 derajat (sudut kiri bawah yang disorot macro) */}
      <path
        d="M -360,-360 L 60,-360 L 60,60 L 360,60 L 360,360 L -360,360 Z"
        fill="#cbd5e1"
      />
      {/* Ruang kosong jendela di kanan atas */}
      <rect x={60} y={-360} width={300} height={420} fill="#0f172a" stroke="#334155" strokeWidth={6} />

      {/* Barisan paku keling (rivets) di sekitar sudut jendela */}
      {[-40, 0, 40].map((x) => (
        <circle key={x} cx={x} cy={-300} r={8} fill="#475569" stroke="#1e293b" strokeWidth={2} />
      ))}
      {[-40, 0, 40].map((y) => (
        <circle key={y} cx={300} cy={y} r={8} fill="#475569" stroke="#1e293b" strokeWidth={2} />
      ))}
      <circle cx={40} cy={80} r={10} fill="#334155" stroke="#1e293b" strokeWidth={3} />

      {/* SUDUT SIKU 90° TITIK FOKUS */}
      {/* Titik sudut tepat di (60, 60) */}
      <circle cx={60} cy={60} r={32 + 10 * pulse} fill="#ff0000" opacity={0.6} />
      <circle cx={60} cy={60} r={14} fill="#ff0000" />

      {/* Garis retakan logam mikro menjalar dari sudut siku ke paku keling */}
      {crackStage > 0 && (
        <g>
          <path
            d="M 60,60 L 30,90 L 15,80 L -20,120 L -60,110 L -120,180"
            fill="none"
            stroke="#1e293b"
            strokeWidth={8}
            strokeLinecap="round"
          />
          <path
            d="M 60,60 L 30,90 L 15,80 L -20,120 L -60,110 L -120,180"
            fill="none"
            stroke="#ef4444"
            strokeWidth={4}
            strokeLinecap="round"
          />
          <path
            d="M 15,80 L 10,120 L -10,150"
            fill="none"
            stroke="#ef4444"
            strokeWidth={4}
          />
        </g>
      )}

      {/* Indikator Puncak Tekanan Stres Berlipat Ganda */}
      <g transform="translate(-140, -140)">
        <rect x={-150} y={-45} width={300} height={90} rx={16} fill="rgba(220, 38, 38, 0.95)" stroke="#fef08a" strokeWidth={5} />
        <text x={0} y={-6} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={24} fill="#ffffff">
          TEKANAN MENUMPUK
        </text>
        <text x={0} y={30} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={36} fill="#fef08a">
          300% DI SUDUT!
        </text>
      </g>
    </g>
  );
};

/** Jendela Oval Membulat Pesawat Modern (Scene 6 - Hero Scene Solusi Ilmiah) */
export const ModernOvalWindow: React.FC<{
  frame: number;
  showComparison?: boolean;
}> = ({frame, showComparison = false}) => {
  return (
    <g>
      {/* Langit sore keemasan di luar jendela modern */}
      <StratosphereSky frame={frame} sunset speed={0.8} />

      {/* Dinding kabin pesawat modern putih bersih aerodinamis */}
      <rect x={-800} y={-500} width={2800} height={2600} fill="none" />

      {/* Jendela Oval Modern Besar */}
      <g transform="translate(540, 720)">
        {/* Lubang oval kaca jendela */}
        <clipPath id="ovalClip">
          <rect x={-180} y={-260} width={360} height={520} rx={160} />
        </clipPath>

        <g clipPath="url(#ovalClip)">
          {/* Kaca jendela dengan lapisan pelindung ganda */}
          <rect x={-200} y={-300} width={400} height={600} fill="rgba(255, 255, 255, 0.15)" />
          {/* Pantulan cahaya lengkung di kaca oval */}
          <path
            d="M -120,-240 Q 40,-120 120,200 L 80,240 Q 0,-60 -150,-210 Z"
            fill="rgba(255, 255, 255, 0.4)"
          />
          {/* Lubang nafas kecil di kaca bawah jendela pesawat modern (breather hole) */}
          <circle cx={0} cy={160} r={4} fill="#334155" />
        </g>

        {/* Bingkai luar oval modern putih halus tanpa sudut tajam */}
        <rect
          x={-200}
          y={-280}
          width={400}
          height={560}
          rx={180}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth={32}
        />
        <rect
          x={-180}
          y={-260}
          width={360}
          height={520}
          rx={160}
          fill="none"
          stroke="#94a3b8"
          strokeWidth={10}
        />

        {/* Aliran garis aerodinamis & distribusi stres yang merata (Hijau Aman) */}
        {Array.from({length: 6}).map((_, i) => {
          const r = 230 + i * 36;
          const rx = r * 0.9;
          const ry = r * 1.35;
          return (
            <rect
              key={i}
              x={-rx}
              y={-ry}
              width={rx * 2}
              height={ry * 2}
              rx={180 + i * 30}
              fill="none"
              stroke="#22c55e"
              strokeWidth={5}
              strokeDasharray="24 16"
              strokeDashoffset={-frame * 6 - i * 8}
              opacity={0.65}
            />
          );
        })}

        {/* Label Solusi: TEKANAN TERBAGI MERATA */}
        <g transform="translate(0, 340)">
          <rect x={-200} y={-36} width={400} height={72} rx={16} fill="rgba(15, 23, 42, 0.9)" stroke="#22c55e" strokeWidth={5} />
          <text x={0} y={12} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill="#4ade80">
            TEKANAN TERBAGI MERATA
          </text>
        </g>
      </g>

      {/* Perbandingan Kotak vs Bulat */}
      {showComparison && (
        <g transform="translate(540, 260)">
          {/* Kotak Merah */}
          <g transform="translate(-200, 0)">
            <rect x={-80} y={-80} width={160} height={160} rx={0} fill="rgba(239, 68, 68, 0.25)" stroke="#ef4444" strokeWidth={6} />
            <text x={0} y={10} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={44} fill="#ef4444">
              90° ❌
            </text>
            <text x={0} y={120} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={24} fill="#fca5a5">
              RETAK / PECAH
            </text>
          </g>

          {/* Oval Hijau */}
          <g transform="translate(200, 0)">
            <rect x={-70} y={-90} width={140} height={180} rx={70} fill="rgba(34, 197, 94, 0.25)" stroke="#22c55e" strokeWidth={6} />
            <text x={0} y={10} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={44} fill="#22c55e">
              OVAL ✔️
            </text>
            <text x={0} y={120} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={24} fill="#86efac">
              100% AMAN
            </text>
          </g>
        </g>
      )}
    </g>
  );
};
