import React from 'react';
import {AbsoluteFill} from 'remotion';
import {OL} from './Props';

export type BgKind = 'bakso' | 'dapur' | 'sains' | 'kampung';

/** Latar vektor hangat bernuansa Indonesia, tanpa karakter */
export const Background: React.FC<{kind: BgKind; f: number}> = ({kind, f}) => {
  const sky = {bakso: ['#FFD9A0', '#FFEFD2'], dapur: ['#CDEBDD', '#F4F8E8'], sains: ['#BFE0F2', '#EEF8FF'], kampung: ['#FFB98A', '#FFE6BE']}[kind];
  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs><linearGradient id={kind} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky[0]} /><stop offset="1" stopColor={sky[1]} /></linearGradient></defs>
        <rect width="1080" height="1920" fill={`url(#${kind})`} />
        {(kind === 'bakso' || kind === 'kampung') && (
          <g stroke={OL} strokeWidth="7" strokeLinejoin="round">
            {[[-40, '#E8845C'], [360, '#6FA8A0'], [760, '#E8B14C']].map(([x, c]) => (
              <g key={x} transform={`translate(${x} 880)`}><rect y="130" width="360" height="520" fill="#FFF2D8" /><path d="M-20 140 L180 0 L380 140 Z" fill={c as string} /><rect x="60" y="230" width="90" height="100" fill="#9FD0E0" /><rect x="215" y="250" width="85" height="200" fill="#A8693F" /></g>
            ))}
            <path d="M0 170 Q540 250 1080 170" fill="none" />
            {Array.from({length: 11}, (_, i) => <path key={i} d={`M${30 + i * 100} ${176 + 36 * Math.sin((Math.PI * (i + 0.5)) / 11)} l30 62 l30 -62 Z`} fill={i % 2 ? '#fff' : '#D0212A'} strokeWidth="5" />)}
          </g>
        )}
        {kind === 'dapur' && (
          <g stroke="#9CC9B6" strokeWidth="5">{Array.from({length: 12}, (_, i) => <path key={i} d={`M${i * 100} 820 V1500`} />)}{[820, 920, 1020, 1120, 1220, 1320, 1420].map((y) => <path key={y} d={`M0 ${y} H1080`} />)}</g>
        )}
        {kind === 'sains' && (
          <g fill="#fff" opacity=".7">{Array.from({length: 14}, (_, i) => <circle key={i} cx={(i * 263) % 1080} cy={((i * 397 - f * 1.5) % 1500 + 1500) % 1500} r={14 + (i % 4) * 9} />)}</g>
        )}
        <path d="M0 1490 Q540 1450 1080 1490 V1920 H0 Z" fill="#C98E5A" stroke={OL} strokeWidth="9" />
        <ellipse cx="540" cy="1640" rx="700" ry="50" fill="#B87B4A" opacity=".5" />
      </svg>
    </AbsoluteFill>
  );
};
