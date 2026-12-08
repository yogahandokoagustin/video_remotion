import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import {
  BodiStickman,
  FloatingLoveHeart,
  FloatingMusicNote,
  PartnerStickman,
} from './StickmanActors';

/**
 * ADEGAN 5 (00:40 - 00:50 | Berduaan Berjoged Ria & Bernyanyi Happy di Tepian Danau):
 * Bodi dan pasangannya berduaan akrab di tepi danau, berjoged ria memantul bersama
 * sambil bernyanyi gembira diiringi not musik dan hati melayang.
 */
export const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  const fade = interpolate(frame, [0, 15, 285, 300], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const noteY1 = 560 - ((frame * 2.4) % 160);
  const noteY2 = 580 - (((frame + 80) * 2.4) % 160);

  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
      <g opacity={fade}>
      <ellipse cx={960} cy={875} rx={680} ry={68} fill="#4aa3df" opacity={0.85} />
      <ellipse cx={960} cy={872} rx={420} ry={22} fill="rgba(255, 240, 180, 0.45)" />

      {/* Berduaan dekat (x=830 & x=1090), berjoged & bernyanyi riang */}
      <BodiStickman
        x={830}
        y={780}
        scale={1.4}
        facing={1}
        expression="happy_arc"
        pose="joget_happy"
        singing
        blush
        glassesGlint={frame % 60 < 20}
        windStrength={1.35}
      />

      <PartnerStickman
        x={1090}
        y={780}
        scale={1.4}
        facing={-1}
        expression="happy_arc"
        pose="joget_happy"
        singing
        windStrength={1.45}
      />

      <FloatingLoveHeart
        cx={960}
        cy={515 - Math.abs(Math.sin(frame * 0.1)) * 35}
        size={1.25}
        opacity={0.95}
      />
      <FloatingMusicNote cx={720} cy={noteY1} color="#ffd166" scale={1.1} />
      <FloatingMusicNote cx={1200} cy={noteY2} color="#ff6b8b" scale={1.0} />
      </g>
    </svg>
  );
};

/**
 * ADEGAN 6 (00:50 - 01:00 | Jalan Berdampingan Sambil Bernyanyi di Bawah Pohon Berbunga):
 */
export const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  const fade = interpolate(frame, [0, 15, 285, 300], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const treeShift = -(frame * 4.2) % 640;

  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
      <g opacity={fade}>
      {[0, 1, 2, 3, 4].map((ti) => {
        const tx = ti * 640 + treeShift;
        return (
          <g key={`sakura-${ti}`} transform={`translate(${tx}, 520)`}>
            <rect x={-26} y={90} width={52} height={310} fill="#6e4119" stroke="#141820" strokeWidth={5} />
            <circle cx={0} cy={30} r={130} fill="#ff8fab" stroke="#141820" strokeWidth={5} />
            <circle cx={-85} cy={70} r={90} fill="#ffb3c6" stroke="#141820" strokeWidth={5} />
            <circle cx={85} cy={70} r={90} fill="#ff758f" stroke="#141820" strokeWidth={5} />
          </g>
        );
      })}

      <rect x={0} y={900} width={1920} height={180} fill="#d4a373" opacity={0.85} />

      <BodiStickman
        x={855}
        y={795}
        scale={1.36}
        facing={1}
        expression="happy_arc"
        pose="walk"
        singing
        blush
        windStrength={1.2}
      />

      <PartnerStickman
        x={1045}
        y={795}
        scale={1.36}
        facing={1}
        expression="happy_arc"
        pose="walk"
        singing
        windStrength={1.3}
      />

      <FloatingLoveHeart cx={950} cy={555 - Math.sin(frame * 0.1) * 14} size={1.1} opacity={0.92} />
      <FloatingMusicNote cx={765} cy={540 - Math.cos(frame * 0.12) * 18} color="#ffd166" scale={0.95} />
      <FloatingMusicNote cx={1145} cy={520 - Math.sin(frame * 0.12) * 18} color="#ff8fab" scale={0.95} />
      </g>
    </svg>
  );
};

/**
 * ADEGAN 7 (01:00 - 01:10 | Berbagi Payung di Tengah Gerimis Cahaya Senja):
 */
export const Scene7: React.FC = () => {
  const frame = useCurrentFrame();
  const fade = interpolate(frame, [0, 15, 285, 300], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const umbrellaSway = Math.sin(frame * 0.08) * 3;

  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
      <g opacity={fade}>
      <BodiStickman
        x={865}
        y={800}
        scale={1.38}
        facing={1}
        expression="admire"
        pose="hold_umbrella"
        singing
        blush
        glassesGlint={frame % 90 < 30}
        windStrength={1.1}
      />

      <PartnerStickman
        x={1035}
        y={800}
        scale={1.35}
        facing={-1}
        expression="happy_arc"
        pose="stand_graceful"
        singing
        windStrength={1.1}
      />

      <g transform={`translate(955, 595) rotate(${umbrellaSway})`}>
        <line x1={-12} y1={-40} x2={-12} y2={140} stroke="#141820" strokeWidth={8} strokeLinecap="round" />
        <path
          d="M -185 0 C -140 -125 140 -125 185 0 Z"
          fill="#e63946"
          stroke="#141820"
          strokeWidth={6}
        />
        <path
          d="M -75 0 C -50 -115 50 -115 75 0 Z"
          fill="#ffd166"
          stroke="#141820"
          strokeWidth={4}
        />
      </g>
      </g>
    </svg>
  );
};

/**
 * ADEGAN 8 (01:10 - 01:20 | Duduk Berduaan di Bangku Puncak Bukit):
 */
export const Scene8: React.FC = () => {
  const frame = useCurrentFrame();
  const fade = interpolate(frame, [0, 15, 285, 300], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const giveFlowerPhase = frame >= 95;

  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
      <g opacity={fade}>
      <g transform="translate(960, 810)">
        <rect x={-210} y={-58} width={420} height={24} rx={6} fill="#8d5524" stroke="#141820" strokeWidth={5} />
        <rect x={-220} y={0} width={440} height={22} rx={6} fill="#a06430" stroke="#141820" strokeWidth={5} />
        <rect x={-180} y={22} width={22} height={88} fill="#6e4119" stroke="#141820" strokeWidth={5} />
        <rect x={158} y={22} width={22} height={88} fill="#6e4119" stroke="#141820" strokeWidth={5} />
      </g>

      <BodiStickman
        x={870}
        y={750}
        scale={1.32}
        facing={1}
        expression={giveFlowerPhase ? 'heart' : 'admire'}
        pose={giveFlowerPhase ? 'give_flower' : 'sit'}
        singing={giveFlowerPhase}
        blush
        windStrength={0.9}
      />

      <PartnerStickman
        x={1050}
        y={750}
        scale={1.32}
        facing={-1}
        expression="happy_arc"
        pose={giveFlowerPhase ? 'receive_flower' : 'sit'}
        singing={giveFlowerPhase}
        windStrength={0.9}
      />

      {giveFlowerPhase && (
        <FloatingLoveHeart cx={960} cy={530 - Math.sin((frame - 95) * 0.08) * 16} size={1.25} opacity={0.95} />
      )}
      </g>
    </svg>
  );
};
