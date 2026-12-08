import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import {
  BodiStickman,
  FloatingLoveHeart,
  PartnerStickman,
} from './StickmanActors';

/**
 * ADEGAN 1 (00:00 - 00:10 | Anchor Loop Masuk):
 * Bodi berdiri di padang rumput hijau keemasan (x=620, y=795) memegang bunga liar
 * sambil menatap ke arah bukit di kanan.
 */
export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  // Pada frame 0, Bodi tepat berada di x=620, y=795 (identik dengan akhir Adegan 12!)
  const exitFade = interpolate(frame, [285, 300], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
      <g opacity={exitFade}>
      {/* Pohon Rindang di Kiri Latar */}
      <g transform="translate(220, 620)">
        <rect x={-24} y={80} width={48} height={210} fill="#6e4119" stroke="#141820" strokeWidth={5} />
        <circle cx={0} cy={40} r={105} fill="#4a8f40" stroke="#141820" strokeWidth={5} />
        <circle cx={-65} cy={70} r={75} fill="#5ca951" stroke="#141820" strokeWidth={5} />
        <circle cx={65} cy={70} r={75} fill="#5ca951" stroke="#141820" strokeWidth={5} />
      </g>

      <BodiStickman
        x={620}
        y={795}
        scale={1.35}
        facing={1}
        expression="normal"
        pose="stand_flower"
        blush={false}
        windStrength={1.0}
      />
      </g>
    </svg>
  );
};

/**
 * ADEGAN 2 (00:10 - 00:20 | Tatapan Pertama & Mata Hati):
 * Si perempuan muncul anggun di puncak bukit kanan dengan selendang berkibar;
 * Bodi menoleh terpana, kacamatanya berkilat, matanya berubah menjadi hati berdenyut.
 */
export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const fade = interpolate(frame, [0, 15, 285, 300], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const girlX = interpolate(frame, [0, 120], [1560, 1340], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const heartY = interpolate(frame, [70, 280], [640, 520], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const heartOpacity = interpolate(frame, [70, 100, 260, 290], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
      <g opacity={fade}>
      <BodiStickman
        x={540}
        y={800}
        scale={1.35}
        facing={1}
        expression={frame >= 65 ? 'heart' : 'admire'}
        pose="stand_flower"
        blush={frame >= 55}
        glassesGlint={frame >= 50 && frame <= 110}
        windStrength={1.2}
      />

      <PartnerStickman
        x={girlX}
        y={755}
        scale={1.25}
        facing={-1}
        expression={frame >= 140 ? 'happy_arc' : 'normal'}
        pose="stand_graceful"
        windStrength={1.4}
      />

      <FloatingLoveHeart cx={640} cy={heartY} size={1.15} opacity={heartOpacity} />
      <FloatingLoveHeart cx={690} cy={heartY + 35} size={0.85} opacity={heartOpacity * 0.85} />
      </g>
    </svg>
  );
};

/**
 * ADEGAN 3 (00:20 - 00:30 | Efek Slow-Motion Angin Bollywood):
 * Close-up dramatis: angin bertiup kencang penuh warna, rambut & selendang melambai lambat,
 * Bodi terpana sampai salah tingkah menggaruk belakang kepala.
 */
export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const fade = interpolate(frame, [0, 15, 285, 300], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
      <g opacity={fade}>
      {/* Garis Angin Halus Sinematik */}
      <g stroke="rgba(255, 255, 255, 0.36)" strokeWidth={3} strokeLinecap="round" fill="none">
        {[0, 1, 2, 3].map((wi) => {
          const wx = ((1920 - frame * 12 + wi * 480) % 2100) - 100;
          const wy = 320 + wi * 140;
          return <path key={wi} d={`M ${wx} ${wy} Q ${wx - 90} ${wy - 22} ${wx - 180} ${wy + 8}`} />;
        })}
      </g>

      <BodiStickman
        x={580}
        y={795}
        scale={1.58}
        facing={1}
        expression="heart"
        pose={frame >= 120 ? 'shy_scratch' : 'stand_flower'}
        blush
        glassesGlint={frame % 60 < 25}
        windStrength={1.85}
      />

      <PartnerStickman
        x={1290}
        y={785}
        scale={1.58}
        facing={-1}
        expression="happy_arc"
        pose="twirl_scarf"
        windStrength={2.1}
      />

      <FloatingLoveHeart cx={940} cy={460 - Math.sin(frame * 0.08) * 18} size={1.35} opacity={0.92} />
      </g>
    </svg>
  );
};

/**
 * ADEGAN 4 (00:30 - 00:40 | Berlari Kecil Mendekat di Jembatan Kayu):
 * Jembatan kayu di atas sungai biru berkilauan; keduanya melangkah mendekat dari dua sisi.
 */
export const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const fade = interpolate(frame, [0, 15, 285, 300], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const bodiX = interpolate(frame, [0, 260], [380, 825], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const partnerX = interpolate(frame, [0, 260], [1540, 1085], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
      <g opacity={fade}>
      {/* Sungai Berkilau di Bawah Jembatan */}
      <rect x={0} y={880} width={1920} height={200} fill="#3a9ad9" />
      <g stroke="rgba(255,255,255,0.6)" strokeWidth={5} strokeLinecap="round">
        {[0, 1, 2, 3, 4].map((ri) => {
          const rx = 180 + ri * 360 + Math.sin(frame * 0.08 + ri) * 24;
          const ry = 935 + (ri % 2) * 55;
          return <line key={ri} x1={rx} y1={ry} x2={rx + 95} y2={ry} />;
        })}
      </g>

      {/* Jembatan Kayu Lengkung */}
      <path
        d="M 160 850 Q 960 730 1760 850 L 1760 890 Q 960 770 160 890 Z"
        fill="#8d5524"
        stroke="#141820"
        strokeWidth={6}
      />
      <path
        d="M 180 765 Q 960 645 1740 765"
        fill="none"
        stroke="#6e4119"
        strokeWidth={10}
      />
      {[240, 480, 720, 960, 1200, 1440, 1680].map((px) => {
        const py = 795 - Math.sin(((px - 160) / 1600) * Math.PI) * 65;
        return (
          <line
            key={px}
            x1={px}
            y1={py - 72}
            x2={px}
            y2={py + 45}
            stroke="#6e4119"
            strokeWidth={10}
          />
        );
      })}

      {/* Kupu-kupu di Atas Jembatan */}
      {[0, 1].map((bi) => {
        const bx = 920 + bi * 110 + Math.sin(frame * 0.1 + bi) * 35;
        const by = 520 + Math.cos(frame * 0.12 + bi) * 24;
        const wing = 8 + Math.abs(Math.sin(frame * 0.35 + bi)) * 10;
        return (
          <g key={bi} transform={`translate(${bx}, ${by})`}>
            <ellipse cx={-8} cy={0} rx={wing} ry={7} fill="#ffd166" stroke="#141820" strokeWidth={2.5} />
            <ellipse cx={8} cy={0} rx={wing} ry={7} fill="#ffd166" stroke="#141820" strokeWidth={2.5} />
          </g>
        );
      })}

      <BodiStickman
        x={bodiX}
        y={672}
        scale={1.25}
        facing={1}
        expression="happy_arc"
        pose={frame < 255 ? 'walk' : 'stand_flower'}
        blush
        windStrength={1.2}
      />

      <PartnerStickman
        x={partnerX}
        y={672}
        scale={1.25}
        facing={-1}
        expression="happy_arc"
        pose={frame < 255 ? 'walk' : 'stand_graceful'}
        windStrength={1.3}
      />
      </g>
    </svg>
  );
};
