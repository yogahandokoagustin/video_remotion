import React, {useMemo} from 'react';
import {AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {createTikTokStyleCaptions} from '@remotion/captions';
import {CAPTIONS} from './data';
import {FONT} from './common';

type TPage = ReturnType<typeof createTikTokStyleCaptions>['pages'][number];

const COMBINE_MS = 700; // 2-4 kata per halaman
const TAIL_MS = 240;
const CAP_BOTTOM = 28;

const PageView: React.FC<{page: TPage}> = ({page}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = page.startMs + (frame / fps) * 1000; // waktu absolut (ms) pada audio
  const enter = spring({frame, fps, config: {damping: 14, stiffness: 260, mass: 0.55}});
  const len = page.text.trim().length;
  const size = len <= 18 ? 42 : len <= 24 ? 38 : 34;

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div
        style={{
          position: 'absolute',
          left: 120,
          right: 120,
          bottom: CAP_BOTTOM,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${0.94 + 0.06 * enter})`,
        }}
      >
        <div
          style={{
            display: 'inline-block',
            backgroundColor: 'rgba(12, 16, 28, 0.72)',
            border: '1px solid rgba(255, 255, 255, 0.14)',
            borderRadius: 14,
            padding: '8px 24px',
            boxShadow: '0 6px 20px rgba(0, 0, 0, 0.35)',
            whiteSpace: 'nowrap',
            textAlign: 'center',
            fontFamily: FONT,
            fontWeight: 900,
            fontSize: size,
            lineHeight: 1.15,
            letterSpacing: 0.4,
          }}
        >
          {page.tokens.map((tok, i) => {
            const since = ((t - tok.fromMs) / 1000) * fps;
            const pop = since >= 0 ? spring({frame: since, fps, config: {damping: 9, stiffness: 260, mass: 0.45}}) : 0;
            const active = t >= tok.fromMs && t < tok.toMs;
            const after = t >= tok.toMs;
            const decay = after ? Math.max(0, 1 - (t - tok.toMs) / 200) : 1;
            const k = pop * decay;
            const color = active ? '#ffd23f' : after ? '#ffffff' : 'rgba(255,255,255,0.78)';
            return (
              <React.Fragment key={i}>
                {i > 0 ? ' ' : ''}
                <span
                  style={{
                    display: 'inline-block',
                    margin: '0 2px',
                    color,
                    transform: `translateY(${-4 * k}px) scale(${1 + 0.1 * k})`,
                    WebkitTextStroke: '4px #000',
                    paintOrder: 'stroke fill',
                    textShadow: active ? '0 2px 12px rgba(255,210,63,0.65)' : '0 2px 4px rgba(0,0,0,0.8)',
                  }}
                >
                  {tok.text.trim()}
                </span>
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Captions: React.FC = () => {
  const {fps} = useVideoConfig();
  const pages = useMemo(() => createTikTokStyleCaptions({captions: CAPTIONS, combineTokensWithinMilliseconds: COMBINE_MS}).pages, []);
  return (
    <>
      {pages.map((p, i) => {
        const from = Math.round((p.startMs / 1000) * fps);
        const lastTo = p.tokens[p.tokens.length - 1].toMs;
        const nextFrom = i < pages.length - 1 ? Math.round((pages[i + 1].startMs / 1000) * fps) : Infinity;
        const end = Math.min(nextFrom, Math.round(((lastTo + TAIL_MS) / 1000) * fps));
        return (
          <Sequence key={i} from={from} durationInFrames={Math.max(1, end - from)}>
            <PageView page={p} />
          </Sequence>
        );
      })}
    </>
  );
};
