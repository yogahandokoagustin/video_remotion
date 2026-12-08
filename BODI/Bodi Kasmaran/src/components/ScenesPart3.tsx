import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import {
  BodiStickman,
  FloatingLoveHeart,
  FloatingMusicNote,
  PartnerStickman,
} from './StickmanActors';

/**
 * ADEGAN 9 (01:20 - 01:30 | Berjoged Ria & Bernyanyi Happy di Cahaya Senja Bollywood):
 * Keduanya berduaan akrab penuh warna di cahaya senja oranye-magenta, berjoged ria berputar
 * sambil bernyanyi riang diiringi not musik & hati melayang.
 */
export const Scene9: React.FC = () => {
  const frame = useCurrentFrame();
  const fade = interpolate(frame, [0, 15, 285, 300], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const orbitOffset = Math.sin((frame * 2 * Math.PI) / 150) * 75;

  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
      <g opacity={fade}>
      <BodiStickman
        x={855 + orbitOffset}
        y={790}
        scale={1.45}
        facing={orbitOffset > 40 ? -1 : 1}
        expression="happy_arc"
        pose="joget_happy"
        singing
        blush
        glassesGlint={frame % 45 < 18}
        windStrength={1.6}
      />

      <PartnerStickman
        x={1065 - orbitOffset}
        y={790}
        scale={1.45}
        facing={orbitOffset > 40 ? 1 : -1}
        expression="happy_arc"
        pose="joget_happy"
        singing
        windStrength={1.75}
      />

      <FloatingLoveHeart cx={960} cy={505 - Math.sin(frame * 0.1) * 20} size={1.3} opacity={0.95} />
      <FloatingMusicNote cx={710} cy={530 - ((frame * 2.2) % 140)} color="#ffd166" scale={1.15} />
      <FloatingMusicNote cx={1210} cy={550 - (((frame + 60) * 2.2) % 140)} color="#ff6b8b" scale={1.1} />
      </g>
    </svg>
  );
};

/**
 * ADEGAN 10 (01:30 - 01:40 | Berduaan Menikmati Kunang-Kunang & Bernyanyi Pelan):
 */
export const Scene10: React.FC = () => {
  const frame = useCurrentFrame();
  const fade = interpolate(frame, [0, 15, 285, 300], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
      <g opacity={fade}>
      <BodiStickman
        x={860}
        y={795}
        scale={1.38}
        facing={1}
        expression="heart"
        pose="joget_happy"
        singing
        blush
        glassesGlint={frame % 75 < 25}
        windStrength={0.9}
      />

      <PartnerStickman
        x={1060}
        y={795}
        scale={1.38}
        facing={-1}
        expression="happy_arc"
        pose="joget_happy"
        singing
        windStrength={0.95}
      />

      <FloatingLoveHeart cx={960} cy={540 - Math.sin(frame * 0.08) * 18} size={1.2} opacity={0.95} />
      <FloatingMusicNote cx={750} cy={565 - Math.cos(frame * 0.1) * 16} color="#fff3b0" scale={0.95} />
      </g>
    </svg>
  );
};

/**
 * ADEGAN 11 (01:40 - 01:50 | Pagi Baru, Berjoged & Berjalan Riang Berduaan):
 */
export const Scene11: React.FC = () => {
  const frame = useCurrentFrame();
  const fade = interpolate(frame, [0, 15, 285, 300], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const walkX = interpolate(frame, [0, 300], [720, 960], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
      <g opacity={fade}>
      <BodiStickman
        x={walkX}
        y={795}
        scale={1.36}
        facing={1}
        expression="happy_arc"
        pose="walk"
        singing
        blush
        windStrength={1.0}
      />

      <PartnerStickman
        x={walkX + 185}
        y={795}
        scale={1.36}
        facing={1}
        expression="happy_arc"
        pose="walk"
        singing
        windStrength={1.1}
      />

      <FloatingMusicNote cx={walkX - 40} cy={550 - Math.sin(frame * 0.12) * 15} color="#ffd166" scale={1.0} />
      <FloatingLoveHeart cx={walkX + 95} cy={540 - Math.cos(frame * 0.1) * 12} size={1.05} opacity={0.9} />
      </g>
    </svg>
  );
};

/**
 * ADEGAN 12 (01:50 - 02:00 | Anchor Loop Keluar -> Kembali Tepat ke Adegan 1):
 * Posisi Bodi dan pohon kiri kembali tepat ke koordinat awal Adegan 1
 * (x=620, y=795, scale=1.35, facing=1, pose='stand_flower') sehingga frame 3600 === frame 0!
 */
export const Scene12: React.FC = () => {
  const frame = useCurrentFrame();
  const enterFade = interpolate(frame, [0, 15], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const bodiX = interpolate(frame, [0, 220, 300], [740, 620, 620], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const partnerX = interpolate(frame, [0, 265], [1120, 1980], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const partnerOpacity = interpolate(frame, [210, 275], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const treeOpacity = interpolate(frame, [40, 140], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
      <g opacity={enterFade}>
      <g transform="translate(220, 620)" opacity={treeOpacity}>
        <rect x={-24} y={80} width={48} height={210} fill="#6e4119" stroke="#141820" strokeWidth={5} />
        <circle cx={0} cy={40} r={105} fill="#4a8f40" stroke="#141820" strokeWidth={5} />
        <circle cx={-65} cy={70} r={75} fill="#5ca951" stroke="#141820" strokeWidth={5} />
        <circle cx={65} cy={70} r={75} fill="#5ca951" stroke="#141820" strokeWidth={5} />
      </g>

      <BodiStickman
        x={bodiX}
        y={795}
        scale={1.35}
        facing={1}
        expression={frame < 240 ? 'happy_arc' : 'normal'}
        pose={frame < 220 ? 'walk' : 'stand_flower'}
        singing={frame < 210}
        blush={frame < 240}
        windStrength={1.0}
      />

      {partnerOpacity > 0.02 && (
        <g opacity={partnerOpacity}>
          <PartnerStickman
            x={partnerX}
            y={795}
            scale={1.35}
            facing={1}
            expression="happy_arc"
            pose="walk"
            singing={frame < 210}
            windStrength={1.1}
          />
        </g>
      )}
      </g>
    </svg>
  );
};
