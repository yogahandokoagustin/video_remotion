import React, {useMemo} from 'react';
import {Sequence, useCurrentFrame, useVideoConfig} from 'remotion';
import {Caption, createTikTokStyleCaptions} from '@remotion/captions';
import rawCaptions from '../captions.json';

const SWITCH_CAPTIONS_EVERY_MS = 1150;

export const BonengLowercaseCaptions: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const {pages} = useMemo(() => {
    return createTikTokStyleCaptions({
      captions: rawCaptions as Caption[],
      combineTokensWithinMilliseconds: SWITCH_CAPTIONS_EVERY_MS,
    });
  }, []);

  return (
    <>
      {pages.map((page, index) => {
        const nextPage = pages[index + 1] ?? null;
        const startFrame = Math.floor((page.startMs / 1000) * fps);
        const endFrame = Math.min(
          nextPage ? Math.floor((nextPage.startMs / 1000) * fps) : Infinity,
          startFrame + Math.ceil((SWITCH_CAPTIONS_EVERY_MS / 1000) * fps) + 6
        );
        const durationInFrames = Math.max(1, endFrame - startFrame);

        return (
          <Sequence
            key={index}
            from={startFrame}
            durationInFrames={durationInFrames}
            layout="none"
          >
            <CaptionPageView page={page} />
          </Sequence>
        );
      })}
    </>
  );
};

const CaptionPageView: React.FC<{
  page: ReturnType<typeof createTikTokStyleCaptions>['pages'][number];
}> = ({page}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  // Note: inside Sequence, useCurrentFrame() is relative to Sequence start
  const absoluteTimeMs = page.startMs + (frame / fps) * 1000;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 135,
        left: 90,
        right: 90,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        pointerEvents: 'none',
        zIndex: 40,
      }}
    >
      <div
        style={{
          backgroundColor: 'rgba(74, 44, 24, 0.84)',
          border: '3px solid #4A2C18',
          borderRadius: 20,
          padding: '10px 24px',
          boxShadow: '0 6px 0 rgba(74, 44, 24, 0.45)',
          whiteSpace: 'pre',
          textAlign: 'center',
          fontSize: 38,
          fontWeight: 800,
          lineHeight: 1.25,
          letterSpacing: 0.3,
        }}
      >
        {page.tokens.map((token, idx) => {
          const isActive =
            token.fromMs <= absoluteTimeMs && token.toMs > absoluteTimeMs;
          return (
            <span
              key={idx}
              style={{
                color: isActive ? '#FFD54F' : '#FFFDF7',
                textShadow: isActive ? '0 2px 8px rgba(255, 213, 79, 0.45)' : 'none',
              }}
            >
              {token.text.toLowerCase()}
            </span>
          );
        })}
      </div>
    </div>
  );
};
