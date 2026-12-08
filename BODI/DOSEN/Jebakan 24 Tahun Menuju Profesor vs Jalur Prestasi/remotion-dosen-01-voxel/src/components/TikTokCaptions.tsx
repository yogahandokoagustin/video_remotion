import React, { useMemo } from 'react';
import { Sequence, useCurrentFrame, useVideoConfig, spring } from 'remotion';
import { createTikTokStyleCaptions } from '@remotion/captions';
import { CAPTIONS, EMPHASIS_KEYWORDS, AUDIO_OFFSET_MS } from '../data/captions';

const COMBINE_MS = 1150;

export const TikTokCaptions: React.FC = () => {
  const { fps } = useVideoConfig();

  const { pages } = useMemo(() => {
    const shifted = CAPTIONS.map((c) => ({
      ...c,
      startMs: c.startMs + AUDIO_OFFSET_MS,
      endMs: c.endMs + AUDIO_OFFSET_MS,
      timestampMs: c.timestampMs !== null ? c.timestampMs + AUDIO_OFFSET_MS : null,
    }));
    return createTikTokStyleCaptions({
      captions: shifted,
      combineTokensWithinMilliseconds: COMBINE_MS,
    });
  }, []);

  return (
    <div
      style={{
        position: 'absolute',
        left: 56,
        right: 56,
        bottom: 138,
        minHeight: 210,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
      }}
    >
      {pages.map((page, index) => {
        const nextPage = pages[index + 1] ?? null;
        const startFrame = Math.round((page.startMs / 1000) * fps);
        const endFrame = Math.round(
          ((nextPage ? nextPage.startMs : page.startMs + COMBINE_MS) / 1000) * fps
        );
        const durationInFrames = Math.max(1, endFrame - startFrame);

        return (
          <Sequence
            key={index}
            from={startFrame}
            durationInFrames={durationInFrames}
            layout="none"
          >
            <CaptionPage page={page} pageStartFrame={startFrame} />
          </Sequence>
        );
      })}
    </div>
  );
};

interface CaptionPageProps {
  page: ReturnType<typeof createTikTokStyleCaptions>['pages'][number];
  pageStartFrame: number;
}

const CaptionPage: React.FC<CaptionPageProps> = ({ page, pageStartFrame }) => {
  const localFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalFrame = pageStartFrame + localFrame;
  const currentTimeMs = (globalFrame / fps) * 1000;

  const pagePop = spring({
    frame: localFrame,
    fps,
    config: { stiffness: 260, damping: 18 },
  });

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        lineHeight: 1.24,
        transform: `scale(${0.92 + 0.08 * pagePop})`,
        whiteSpace: 'pre',
      }}
    >
      {page.tokens.map((token, idx) => {
        const isActive =
          token.fromMs <= currentTimeMs && token.toMs > currentTimeMs;
        const cleanWord = token.text.trim().toLowerCase().replace(/[^a-z0-9]/g, '');
        const isEmphasis = EMPHASIS_KEYWORDS.has(cleanWord);

        // Penekanan visual: kata kunci penting aktif menyala kuning emas / hijau zamrud & sedikit membesar
        const textColor = isActive
          ? isEmphasis
            ? '#FACC15'
            : '#4ADE80'
          : isEmphasis
          ? '#FEF08A'
          : '#FFFFFF';

        return (
          <span
            key={`${token.fromMs}-${idx}`}
            style={{
              display: 'inline-block',
              fontFamily: "'Montserrat', 'Poppins', 'Arial Black', sans-serif",
              fontWeight: 900,
              fontSize: isEmphasis ? 62 : 56,
              letterSpacing: '-0.02em',
              color: textColor,
              WebkitTextStroke: '3px #0F172A',
              paintOrder: 'stroke fill',
              textShadow: isActive
                ? '0 8px 0 #0F172A, 0 0 24px rgba(250, 204, 21, 0.55)'
                : '0 6px 0 #0F172A',
              transform: isActive
                ? `scale(${isEmphasis ? 1.12 : 1.06}) translateY(-4px)`
                : 'scale(1)',
              transition: 'transform 60ms ease-out',
            }}
          >
            {token.text}
          </span>
        );
      })}
    </div>
  );
};
