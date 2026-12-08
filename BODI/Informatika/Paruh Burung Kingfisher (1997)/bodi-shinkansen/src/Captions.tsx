import React, {useMemo} from 'react';
import {AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {createTikTokStyleCaptions} from '@remotion/captions';
import {CAPTIONS} from './data';
import {FONT} from './common';

type TPage = ReturnType<typeof createTikTokStyleCaptions>['pages'][number];

const COMBINE_MS = 650; // 2-3 kata per halaman (gaya A8: caption 1-3 kata)
const TAIL_MS = 220;
const CAP_TOP = 1490;

const PageView: React.FC<{page: TPage}> = ({page}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = page.startMs + (frame / fps) * 1000; // waktu absolut (ms) pada audio
  const enter = spring({frame, fps, config: {damping: 12, stiffness: 240, mass: 0.6}});
  const len = page.text.trim().length;
  const size = len <= 10 ? 106 : len <= 16 ? 94 : len <= 24 ? 82 : 70;

  return (
    <AbsoluteFill>
      <div
        style={{
          position: 'absolute', left: 48, right: 48, top: CAP_TOP, height: 300,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transform: `scale(${0.88 + 0.12 * enter})`,
        }}
      >
        <div
          style={{
            display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'baseline', gap: '10px 42px',
            textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: size, lineHeight: 1.08, textTransform: 'uppercase', letterSpacing: 1,
          }}
        >
          {page.tokens.map((tok, i) => {
            const since = ((t - tok.fromMs) / 1000) * fps;
            const pop = since >= 0 ? spring({frame: since, fps, config: {damping: 7, stiffness: 260, mass: 0.45}}) : 0;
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
                  transform: `translateY(${-14 * k}px) scale(${1 + 0.18 * k}) rotate(${(i % 2 ? 1 : -1) * 3.5 * k}deg)`,
                  WebkitTextStroke: '14px #000',
                  paintOrder: 'stroke fill',
                  textShadow: active ? '0 8px 0 #000, 0 0 30px rgba(255,210,63,0.85)' : '0 8px 0 #000, 0 14px 22px rgba(0,0,0,0.5)',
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
  const pages = useMemo(() => {
    const chunks: (typeof CAPTIONS)[] = [];
    let cur: typeof CAPTIONS = [];
    for (let i = 0; i < CAPTIONS.length; i++) {
      const c = CAPTIONS[i];
      cur.push(c);
      const gap = i < CAPTIONS.length - 1 ? CAPTIONS[i + 1].startMs - c.endMs : 0;
      if (/[.!?]$/.test(c.text) || gap >= 350) {
        chunks.push(cur);
        cur = [];
      }
    }
    if (cur.length) chunks.push(cur);

    return chunks.flatMap((chunk) =>
      createTikTokStyleCaptions({
        captions: chunk.map((c, idx) => (idx === 0 ? {...c, text: c.text.trimStart()} : c)),
        combineTokensWithinMilliseconds: COMBINE_MS,
      }).pages,
    );
  }, []);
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
