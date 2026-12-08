import React, {useMemo} from 'react';
import {Sequence, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {createTikTokStyleCaptions, type Caption} from '@remotion/captions';
import {loadFont} from '@remotion/google-fonts/Fredoka';
import {C, CAPTION_BOTTOM, CAPTION_FONT_PX, W} from './theme';

const {fontFamily} = loadFont('normal', {weights: ['600', '700'], subsets: ['latin']});

type Page = ReturnType<typeof createTikTokStyleCaptions>['pages'][number];

const CaptionPage: React.FC<{page: Page}> = ({page}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const nowMs = page.startMs + (frame / fps) * 1000;
  const pop = spring({frame, fps, config: {damping: 12, stiffness: 220, mass: 0.5}});
  return (
    <div
      style={{
        position: 'absolute', left: 0, bottom: CAPTION_BOTTOM, width: W, padding: '0 40px', boxSizing: 'border-box',
        display: 'flex', justifyContent: 'center', textAlign: 'center',
        transform: `scale(${0.82 + 0.18 * pop})`, transformOrigin: '50% 100%',
      }}
    >
      <div
        style={{
          fontFamily, fontWeight: 700, fontSize: CAPTION_FONT_PX, lineHeight: 1.12, textTransform: 'lowercase',
          whiteSpace: 'pre-wrap', color: '#fff', letterSpacing: 1,
          WebkitTextStroke: `${Math.round(CAPTION_FONT_PX * 0.14)}px ${C.outline}`, paintOrder: 'stroke fill',
          textShadow: '0 7px 0 rgba(40,20,8,0.35)',
        } as React.CSSProperties}
      >
        {page.tokens.map((tk) => {
          const active = tk.fromMs <= nowMs && tk.toMs > nowMs;
          return <span key={tk.fromMs} style={{color: active ? C.captionActive : '#fff'}}>{tk.text}</span>;
        })}
      </div>
    </div>
  );
};

export const Captions: React.FC<{captions: Caption[]}> = ({captions}) => {
  const {fps} = useVideoConfig();
  const {pages} = useMemo(() => createTikTokStyleCaptions({captions, combineTokensWithinMilliseconds: 1000}), [captions]);
  return (
    <>
      {pages.map((page, i) => {
        const next = pages[i + 1];
        const from = Math.round((page.startMs / 1000) * fps);
        const end = next ? Math.round((next.startMs / 1000) * fps) : Math.round(((page.startMs + page.durationMs) / 1000) * fps) + 6;
        return (
          <Sequence key={i} from={from} durationInFrames={Math.max(1, end - from)}>
            <CaptionPage page={page} />
          </Sequence>
        );
      })}
    </>
  );
};
