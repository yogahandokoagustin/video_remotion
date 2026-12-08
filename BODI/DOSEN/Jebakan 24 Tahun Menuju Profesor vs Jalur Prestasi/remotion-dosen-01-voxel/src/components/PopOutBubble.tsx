import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { fitTextSize } from '../utils/visemes';

interface PopOutBubbleProps {
  text: string;
  color: 'yellow' | 'blue' | 'white' | 'green' | 'gold';
  tiltDeg: number;
  appearFrame: number;
}

const PILL_STYLES = {
  yellow: { bg: '#FACC15', fg: '#0F172A', border: '#CA8A04' },
  blue:   { bg: '#2563EB', fg: '#FFFFFF', border: '#1D4ED8' },
  white:  { bg: '#FFFFFF', fg: '#0F172A', border: '#CBD5E1' },
  green:  { bg: '#22C55E', fg: '#052E16', border: '#15803D' },
  gold:   { bg: '#F59E0B', fg: '#0F172A', border: '#B45309' },
};

export const PopOutBubble: React.FC<PopOutBubbleProps> = ({
  text,
  color,
  tiltDeg,
  appearFrame,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < appearFrame) return null;

  const pop = spring({
    frame: frame - appearFrame,
    fps,
    config: { stiffness: 220, damping: 13 },
  });

  const st = PILL_STYLES[color];
  const fontSize = fitTextSize(text, 740, 44, 24, 0.62);

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        maxWidth: 860,
        padding: '16px 38px',
        borderRadius: 999,
        backgroundColor: st.bg,
        border: `5px solid ${st.border}`,
        boxShadow: '0 14px 0 rgba(15, 23, 42, 0.35), 0 22px 34px rgba(0, 0, 0, 0.35)',
        transform: `scale(${pop}) rotate(${tiltDeg}deg)`,
      }}
    >
      <span
        style={{
          fontFamily: "'Montserrat', 'Poppins', 'Arial Black', sans-serif",
          fontWeight: 900,
          fontSize,
          lineHeight: 1.1,
          letterSpacing: '-0.02em',
          color: st.fg,
          textAlign: 'center',
          whiteSpace: 'nowrap',
        }}
      >
        {text}
      </span>
    </div>
  );
};
