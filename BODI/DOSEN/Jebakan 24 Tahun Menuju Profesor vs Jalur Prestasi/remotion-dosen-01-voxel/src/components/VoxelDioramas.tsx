import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import type { StoryBeat } from '../data/storyboard';

interface IsoCubeProps {
  x: number;
  y: number;
  w: number;
  h: number;
  d?: number;
  front: string;
  top: string;
  side: string;
}

const IsoCube: React.FC<IsoCubeProps> = ({ x, y, w, h, d = 22, front, top, side }) => {
  const dx = d;
  const dy = -Math.round(d * 0.55);
  return (
    <g>
      <polygon
        points={`${x},${y} ${x + w},${y} ${x + w + dx},${y + dy} ${x + dx},${y + dy}`}
        fill={top}
      />
      <polygon
        points={`${x + w},${y} ${x + w + dx},${y + dy} ${x + w + dx},${y + h + dy} ${x + w},${y + h}`}
        fill={side}
      />
      <rect x={x} y={y} width={w} height={h} fill={front} />
    </g>
  );
};

export const VoxelDiorama: React.FC<{
  beatId: StoryBeat['id'];
  beatFrame: number;
}> = ({ beatId, beatFrame }) => {
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: beatFrame,
    fps,
    config: { damping: 14, stiffness: 140 },
  });

  const floatY = Math.sin(beatFrame * 0.09) * 8;

  return (
    <div
      style={{
        width: 820,
        height: 540,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transform: `scale(${0.82 + 0.18 * enter}) translateY(${floatY}px)`,
      }}
    >
      <svg width="820" height="540" viewBox="0 0 820 540" overflow="visible">
        {/* Platform Diorama Voxel Universal */}
        <IsoCube x={110} y={420} w={560} h={44} d={46} front="#A47148" top="#C89B6E" side="#7A5130" />

        {/* D01-C1: Kalender Meja Raksasa Voxel (Angka 1 -> 24) */}
        {beatId === 'D01-C1' && (() => {
          const calNum = Math.min(24, Math.max(1, Math.floor(interpolate(beatFrame, [0, 110], [1, 24], { extrapolateRight: 'clamp' }))));
          return (
            <g>
              {/* Dudukan Kalender Kayu */}
              <IsoCube x={245} y={135} w={290} h={285} d={34} front="#F5F0E6" top="#FFFFFF" side="#D6CEC0" />
              {/* Header Merah Kalender */}
              <IsoCube x={245} y={135} w={290} h={74} d={34} front="#DC2626" top="#EF4444" side="#991B1B" />
              {/* Ring Voxel di Atas */}
              <IsoCube x={295} y={110} w={26} h={42} d={12} front="#475569" top="#94A3B8" side="#1E293B" />
              <IsoCube x={458} y={110} w={26} h={42} d={12} front="#475569" top="#94A3B8" side="#1E293B" />
              {/* Angka Tahun Besar di Kalender (Simbol Numerik Murni) */}
              <text
                x="390"
                y="348"
                textAnchor="middle"
                fill="#B91C1C"
                fontFamily="'Montserrat', 'Arial Black', sans-serif"
                fontWeight="900"
                fontSize="148"
              >
                {calNum}
              </text>
            </g>
          );
        })()}

        {/* D01-C2: Menara Balok Map Biru SKP Tumbuh Seperti Jenga */}
        {beatId === 'D01-C2' && (() => {
          const stackCount = Math.min(9, Math.floor(beatFrame / 14) + 2);
          return (
            <g>
              {Array.from({ length: stackCount }, (_, idx) => {
                const yPos = 382 - idx * 34;
                const jitterX = (idx % 2 === 0 ? -8 : 10);
                const isAlt = idx % 2 === 0;
                return (
                  <IsoCube
                    key={idx}
                    x={275 + jitterX}
                    y={yPos}
                    w={230}
                    h={28}
                    d={28}
                    front={isAlt ? '#2563EB' : '#3B82F6'}
                    top={isAlt ? '#60A5FA' : '#93C5FD'}
                    side={isAlt ? '#1D4ED8' : '#1E40AF'}
                  />
                );
              })}
              {/* Laptop Mini di Samping Kanan */}
              <IsoCube x={540} y={375} w={92} h={44} d={18} front="#334155" top="#64748B" side="#0F172A" />
              <rect x={552} y={385} width={68} height={24} fill="#38BDF8" />
            </g>
          );
        })()}

        {/* D01-C3: Meja Riset Voxel (Buku Referensi + Labu Hijau + Roda Gigi + Laptop) */}
        {beatId === 'D01-C3' && (() => {
          const gearPulse = Math.sin(beatFrame * 0.2) * 6;
          return (
            <g>
              {/* Tumpukan Buku Referensi Warna-warni */}
              <IsoCube x={175} y={356} w={120} h={28} d={20} front="#E11D48" top="#FB7185" side="#9F1239" />
              <IsoCube x={182} y={326} w={112} h={28} d={20} front="#F59E0B" top="#FCD34D" side="#B45309" />
              <IsoCube x={188} y={296} w={104} h={28} d={20} front="#10B981" top="#34D399" side="#047857" />
              {/* Laptop Riset Tengah */}
              <IsoCube x={330} y={288} w={155} h={108} d={16} front="#1E293B" top="#475569" side="#0F172A" />
              <rect x={344} y={302} width={126} height={76} fill="#22C55E" opacity={0.85} />
              <IsoCube x={320} y={396} w={175} h={22} d={22} front="#64748B" top="#94A3B8" side="#334155" />
              {/* Labu Erlenmeyer Voxel Hijau Menyala */}
              <IsoCube x={535} y={336} w={74} h={82} d={18} front="#22C55E" top="#86EFAC" side="#15803D" />
              <IsoCube x={554} y={286} w={36} h={50} d={14} front="#CBD5E1" top="#F8FAFC" side="#94A3B8" />
              {/* Prototipe Roda Gigi Voxel Melayang */}
              <g transform={`translate(0, ${gearPulse})`}>
                <IsoCube x={542} y={195} w={62} h={62} d={16} front="#FACC15" top="#FEF08A" side="#CA8A04" />
              </g>
            </g>
          );
        })()}

        {/* D01-C4: Eskalator Voxel Biru Super Lambat */}
        {beatId === 'D01-C4' && (() => {
          const crawl = (beatFrame * 0.45) % 48;
          return (
            <g>
              {/* Balok Anak Tangga Eskalator Merayap Pelan */}
              {Array.from({ length: 7 }, (_, i) => {
                const sx = 170 + i * 56 + crawl * 0.4;
                const sy = 385 - i * 32 - crawl * 0.22;
                return (
                  <IsoCube
                    key={i}
                    x={sx}
                    y={sy}
                    w={62}
                    h={34}
                    d={24}
                    front="#3B82F6"
                    top="#93C5FD"
                    side="#1D4ED8"
                  />
                );
              })}
              {/* Ikon Jam Dinding Voxel Lambat */}
              <IsoCube x={205} y={130} w={92} h={92} d={16} front="#F8FAFC" top="#FFFFFF" side="#CBD5E1" />
              <rect x={247} y={148} width={8} height={32} fill="#0F172A" />
              <rect x={247} y={174} width={28} height={8} fill="#EF4444" />
            </g>
          );
        })()}

        {/* D01-C5: Jalur Ekspres Neon-Hijau AK Prestasi + Kristal Riset/Paten */}
        {beatId === 'D01-C5' && (() => {
          const boostShift = (beatFrame * 4.5) % 90;
          return (
            <g>
              {/* Ramp Ekspres Hijau Zamrud */}
              {Array.from({ length: 6 }, (_, i) => {
                const rx = 160 + i * 74;
                const ry = 380 - i * 38;
                return (
                  <IsoCube
                    key={i}
                    x={rx}
                    y={ry}
                    w={82}
                    h={36}
                    d={28}
                    front="#22C55E"
                    top="#86EFAC"
                    side="#15803D"
                  />
                );
              })}
              {/* 3 Kubus Kristal Prestasi (Jurnal, Buku, Paten) Melayang Cepat */}
              <g transform={`translate(${boostShift * 0.3}, ${-boostShift * 0.2})`}>
                <IsoCube x={240} y={180} w={64} h={64} d={18} front="#FACC15" top="#FEF08A" side="#CA8A04" />
                <IsoCube x={365} y={135} w={68} h={68} d={18} front="#38BDF8" top="#BAE6FD" side="#0284C7" />
                <IsoCube x={495} y={92} w={74} h={74} d={20} front="#4ADE80" top="#BBF7D0" side="#16A34A" />
              </g>
            </g>
          );
        })()}

        {/* D01-C6: Podium Emas Puncak Profesor + Balok SKP Ambruk di Bawah */}
        {beatId === 'D01-C6' && (() => {
          const tumble = Math.min(1, beatFrame / 35);
          return (
            <g>
              {/* Podium Emas & Marmer Putih di Tengah-Kanan */}
              <IsoCube x={340} y={240} w={210} h={180} d={34} front="#F59E0B" top="#FDE047" side="#B45309" />
              <IsoCube x={370} y={195} w={150} h={46} d={26} front="#F8FAFC" top="#FFFFFF" side="#CBD5E1" />
              {/* Mahkota / Bintang Emas Voxel */}
              <IsoCube x={418} y={118} w={56} h={56} d={16} front="#FACC15" top="#FEF9C3" side="#CA8A04" />

              {/* Balok Map Biru SKP Ambruk Berserakan di Kiri */}
              <g transform={`translate(${-tumble * 26}, ${tumble * 34}) rotate(${-tumble * 18}, 210, 380)`}>
                <IsoCube x={150} y={355} w={95} h={28} d={16} front="#2563EB" top="#60A5FA" side="#1D4ED8" />
              </g>
              <g transform={`translate(${tumble * 18}, ${tumble * 42}) rotate(${tumble * 24}, 250, 390)`}>
                <IsoCube x={210} y={320} w={95} h={28} d={16} front="#3B82F6" top="#93C5FD" side="#1E40AF" />
              </g>
            </g>
          );
        })()}
      </svg>
    </div>
  );
};
