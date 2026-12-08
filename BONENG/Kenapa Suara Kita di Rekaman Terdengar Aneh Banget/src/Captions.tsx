import React, {useMemo} from 'react';
import {Sequence, useCurrentFrame, useVideoConfig} from 'remotion';
import {createTikTokStyleCaptions} from '@remotion/captions';
import {captions, CAPTION_BOTTOM, CAPTION_FONT} from './data';

const FONT = "'Poppins', 'Arial Rounded MT Bold', Arial, sans-serif";
const MAX_W = 640;

const Page: React.FC<{page: ReturnType<typeof createTikTokStyleCaptions>['pages'][number]}> = ({page}) => {
  const frame = useCurrentFrame(); // relatif terhadap <Sequence>
  const {fps} = useVideoConfig();
  const nowMs = page.startMs + (frame / fps) * 1000;
  const chars = page.tokens.reduce((n, tk) => n + tk.text.length, 0);
  const size = Math.min(CAPTION_FONT, (MAX_W / (chars * 0.62))); // pengaman anti-meluber
  return (
    <div
      style={{
        position: 'absolute', left: 0, right: 0, bottom: CAPTION_BOTTOM, display: 'flex', justifyContent: 'center',
        fontFamily: FONT, fontWeight: 700, fontSize: size, whiteSpace: 'pre', lineHeight: 1.1,
      }}
    >
      <div style={{whiteSpace: 'pre'}}>
        {page.tokens.map((tk) => {
          const active = tk.fromMs <= nowMs && tk.toMs > nowMs;
          const age = Math.max(0, (nowMs - tk.fromMs) / 1000);
          const pop = active ? 1 + 0.14 * Math.exp(-age * 14) : 1;
          return (
            <span
              key={tk.fromMs}
              style={{
                display: 'inline-block',
                color: active ? '#FFC82C' : '#FFFFFF',
                WebkitTextStroke: `${size * 0.2}px #2A1810`,
                paintOrder: 'stroke fill',
                textShadow: '0 4px 0 rgba(0,0,0,0.35)',
                transform: `scale(${pop})`,
                transformOrigin: '50% 70%',
                whiteSpace: 'pre',
              }}
            >
              {tk.text.toLowerCase()}
            </span>
          );
        })}
      </div>
    </div>
  );
};

export const Captions: React.FC = () => {
  const {fps} = useVideoConfig();
  const {pages} = useMemo(() => createTikTokStyleCaptions({captions, combineTokensWithinMilliseconds: 800}), []);
  return (
    <>
      {pages.map((page, i) => {
        const next = pages[i + 1];
        const lastEnd = page.tokens[page.tokens.length - 1].toMs;
        const endMs = Math.min(next ? next.startMs : Infinity, lastEnd + 450); // hilang saat jeda panjang
        const from = Math.round((page.startMs / 1000) * fps);
        const dur = Math.max(1, Math.round(((endMs - page.startMs) / 1000) * fps));
        return (
          <Sequence key={page.startMs} from={from} durationInFrames={dur}>
            <Page page={page} />
          </Sequence>
        );
      })}
    </>
  );
};
