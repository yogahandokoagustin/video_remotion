import React, {useMemo} from 'react';
import {AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {createTikTokStyleCaptions} from '@remotion/captions';
import {CAPTIONS} from './data';
import {FONT} from './common';

type TPage = ReturnType<typeof createTikTokStyleCaptions>['pages'][number];

const COMBINE_MS = 700; // 2-4 kata per halaman
const TAIL_MS = 240;
const CAP_TOP = 900;

const PageView: React.FC<{page: TPage}> = ({page}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = page.startMs + (frame / fps) * 1000; // waktu absolut (ms) pada audio
  const enter = spring({frame, fps, config: {damping: 12, stiffness: 240, mass: 0.6}});
  const len = page.text.trim().length;
  const size = len <= 16 ? 52 : len <= 26 ? 46 : 40;
  const strokeWidth = Math.round(size * 0.16);

  return (
    <AbsoluteFill>
      <div
        style={{
          position: 'absolute', left: 120, right: 120, top: CAP_TOP, height: 136,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transform: `scale(${0.92 + 0.08 * enter})`,
        }}
      >
        <div
          style={{
            display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'center',
            columnGap: Math.round(size * 0.55), rowGap: 10,
            textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: size, lineHeight: 1.15, letterSpacing: 0.5,
          }}
        >
          {page.tokens.map((tok, i) => {
            const since = ((t - tok.fromMs) / 1000) * fps;
            const pop = since >= 0 ? spring({frame: since, fps, config: {damping: 8, stiffness: 260, mass: 0.45}}) : 0;
            const active = t >= tok.fromMs && t < tok.toMs;
            const after = t >= tok.toMs;
            const decay = after ? Math.max(0, 1 - (t - tok.toMs) / 200) : 1;
            const k = pop * decay;
            const color = active ? '#ffd23f' : after ? '#ffffff' : 'rgba(255,255,255,0.62)';
            return (
              <span
                key={i}
                style={{
                  display: 'inline-block',
                  color,
                  transform: `translateY(${-6 * k}px) scale(${1 + 0.1 * k}) rotate(${(i % 2 ? 1 : -1) * 2 * k}deg)`,
                  WebkitTextStroke: `${strokeWidth}px #000`,
                  paintOrder: 'stroke fill',
                  textShadow: active ? '0 4px 0 #000, 0 0 18px rgba(255,210,63,0.75)' : '0 4px 0 #000, 0 8px 14px rgba(0,0,0,0.45)',
                }}
              >
                {tok.text.trim()}
              </span>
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
