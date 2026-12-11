import React from 'react';
import {Sequence, useCurrentFrame, useVideoConfig} from 'remotion';
import {createTikTokStyleCaptions} from '@remotion/captions';
import {CAPTIONS} from './data';
import {CAPTION_BOTTOM, CAPTION_FONT_PX, FONT, msToFrame} from './utils';

const {pages} = createTikTokStyleCaptions({captions: CAPTIONS, combineTokensWithinMilliseconds: 1200});

type Page = (typeof pages)[number];

const CaptionPage: React.FC<{page: Page}> = ({page}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const nowMs = page.startMs + (frame / fps) * 1000;
  return (
    <div
      style={{
        position: 'absolute', left: 0, right: 0, bottom: CAPTION_BOTTOM, padding: '0 54px',
        display: 'flex', justifyContent: 'center', textAlign: 'center',
      }}
    >
      <div
        style={{
          whiteSpace: 'pre', fontFamily: FONT, fontWeight: 900, fontSize: CAPTION_FONT_PX, lineHeight: 1.25,
          textTransform: 'lowercase', color: '#FFFFFF', letterSpacing: 0.5,
          WebkitTextStroke: '9px #4A2C18', paintOrder: 'stroke fill',
          textShadow: '0 5px 0 rgba(74,44,24,0.55)',
        }}
      >
        {page.tokens.map((t) => {
          const active = t.fromMs <= nowMs && t.toMs > nowMs;
          return (
            <span key={t.fromMs} style={{color: active ? '#FFD84A' : '#FFFFFF', display: 'inline-block', transform: active ? 'scale(1.12)' : 'scale(1)'}}>
              {t.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};

export const Captions: React.FC = () => (
  <>
    {pages.map((page, i) => {
      const next = pages[i + 1];
      const lastEnd = page.tokens[page.tokens.length - 1].toMs;
      const endMs = Math.min(next ? next.startMs : Infinity, lastEnd + 350);
      const from = msToFrame(page.startMs);
      const dur = Math.max(1, msToFrame(endMs) - from);
      return (
        <Sequence key={page.startMs} from={from} durationInFrames={dur} layout="none">
          <CaptionPage page={page} />
        </Sequence>
      );
    })}
  </>
);
