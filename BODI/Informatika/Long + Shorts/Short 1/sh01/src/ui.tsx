import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {GOLD, INK} from './world';

/** Teks On-Screen (kolom storyboard "Teks On-Screen"): banner atas yang pop saat klip dimulai */
export const Banner: React.FC<{lines: string[]; arrow?: boolean; color?: string}> = ({lines, arrow, color = '#ffffff'}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({frame: f - 4, fps, config: {damping: 11, stiffness: 190, mass: 0.7}});
  const maxc = Math.max(...lines.map((l) => l.length));
  const fs = Math.min(84, Math.floor(940 / (maxc * 0.78)));
  const bounce = arrow ? Math.sin(f * 0.35) * 10 : 0;
  return (
    <div
      style={{
        position: 'absolute', left: 30, right: 30, top: 118, textAlign: 'center',
        transform: `translateY(${(1 - p) * -90}px) scale(${0.85 + 0.15 * p})`, opacity: Math.min(1, p * 1.5),
        fontFamily: "'Arial Black', Impact, 'Helvetica Neue', Arial, sans-serif", fontWeight: 900,
        textTransform: 'uppercase', lineHeight: 1.08,
      }}
    >
      <div style={{display: 'inline-block', padding: '16px 30px 20px', borderRadius: 22, background: 'rgba(8,10,18,0.62)', borderBottom: `10px solid ${GOLD}`}}>
        {lines.map((l, i) => (
          <div key={i} style={{fontSize: fs, color: i === lines.length - 1 && lines.length > 1 ? GOLD : color, WebkitTextStroke: `${fs * 0.16}px ${INK}`, paintOrder: 'stroke fill', letterSpacing: 1}}>
            {l}
          </div>
        ))}
        {arrow && (
          <svg width={110} height={96} viewBox="0 0 110 96" style={{display: 'block', margin: '6px auto 0', transform: `translateY(${bounce}px)`}}>
            <polygon points="30,0 80,0 80,40 105,40 55,92 5,40 30,40" fill={GOLD} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
          </svg>
        )}
      </div>
    </div>
  );
};
