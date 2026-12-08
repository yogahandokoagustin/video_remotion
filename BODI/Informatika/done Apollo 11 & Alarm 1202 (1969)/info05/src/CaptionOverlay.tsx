import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {CAPTION_PAGE_WINDOWS} from './captions';
import {IMPACT} from './common';

const cleanToken = (text: string) => text.trim().replace(/[,—.:]+$/, '').toUpperCase();

/**
 * Overlay caption per frasa dari @remotion/captions dengan penekanan warna & skala
 * pada setiap kata yang sedang diucapkan.
 */
export const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const currentTimeMs = (frame / fps) * 1000;

  const activeWindow = CAPTION_PAGE_WINDOWS.find(
    (w) => currentTimeMs >= w.fromMs && currentTimeMs < w.toMs,
  );
  if (!activeWindow) return null;

  const {page} = activeWindow;
  const pageAgeFrames = Math.max(0, ((currentTimeMs - page.startMs) / 1000) * fps);
  const pagePop = Math.min(1, pageAgeFrames / 3);
  const pageScale = 0.9 + 0.1 * Math.sin((pagePop * Math.PI) / 2);

  return (
    <div
      style={{
        position: 'absolute',
        left: 40,
        right: 40,
        bottom: 320,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          display: 'inline-flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'baseline',
          columnGap: 34,
          rowGap: 10,
          transform: `scale(${pageScale})`,
          fontFamily: IMPACT,
          fontWeight: 900,
          fontSize: 96,
          lineHeight: 1.08,
          letterSpacing: 1,
        }}
      >
        {page.tokens.map((token, i) => {
          const word = cleanToken(token.text);
          if (!word) return null;
          const nextToken = page.tokens[i + 1];
          const effectiveToMs =
            nextToken && nextToken.fromMs - token.toMs < 250 ? nextToken.fromMs : token.toMs;
          const isActive = currentTimeMs >= token.fromMs && currentTimeMs < effectiveToMs;

          const wordAgeFrames = Math.max(0, ((currentTimeMs - token.fromMs) / 1000) * fps);
          const wordPop = isActive
            ? spring({
                frame: wordAgeFrames,
                fps,
                config: {damping: 14, stiffness: 320, mass: 0.45},
                durationInFrames: 8,
              })
            : 0;
          const wordScale = isActive ? interpolate(wordPop, [0, 1], [1.0, 1.12]) : 1;
          const wordLift = isActive ? interpolate(wordPop, [0, 1], [0, -6]) : 0;

          return (
            <span
              key={`${page.startMs}-${i}`}
              style={{
                display: 'inline-block',
                position: 'relative',
                zIndex: isActive ? 2 : 1,
                transform: `translateY(${wordLift}px) scale(${wordScale})`,
                transformOrigin: 'center bottom',
                color: isActive ? '#ffd34d' : '#ffffff',
                WebkitTextStroke: '16px #000',
                paintOrder: 'stroke fill',
                textShadow: isActive
                  ? '0 8px 0 rgba(0,0,0,0.5), 0 0 28px rgba(255,211,77,0.45)'
                  : '0 8px 0 rgba(0,0,0,0.45)',
              }}
            >
              {word}
            </span>
          );
        })}
      </div>
    </div>
  );
};
