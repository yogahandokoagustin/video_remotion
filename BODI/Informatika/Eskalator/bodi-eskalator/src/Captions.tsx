import React, {useMemo} from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig} from 'remotion';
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
  const len = page.text.trim().length;
  const size = len <= 12 ? 120 : len <= 20 ? 104 : len <= 28 ? 90 : 78;

  return (
    <AbsoluteFill>
      <div
        style={{
          position: 'absolute', left: 36, right: 36, top: CAP_TOP, height: 300,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}
      >
        <div style={{whiteSpace: 'pre-wrap', textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: size, lineHeight: 1.08, letterSpacing: 1, wordSpacing: 12}}>
          {page.tokens.map((tok, i) => {
            const active = t >= tok.fromMs && t < tok.toMs;
            const after = t >= tok.toMs;
            const color = active ? '#ffd23f' : after ? '#ffffff' : 'rgba(255,255,255,0.62)';
            return (
              <React.Fragment key={i}>
                {i > 0 ? ' ' : ''}
                <span
                  style={{
                    display: 'inline-block',
                    color,
                    transform: active ? 'scale(1.16)' : 'scale(1)',
                    transformOrigin: 'center center',
                    WebkitTextStroke: '16px #000',
                    paintOrder: 'stroke fill',
                    textShadow: active ? '0 8px 0 #000, 0 0 30px rgba(255,210,63,0.85)' : '0 8px 0 #000, 0 14px 22px rgba(0,0,0,0.5)',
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

const buildPages = (): TPage[] => {
  const chunks: (typeof CAPTIONS)[] = [];
  let cur: typeof CAPTIONS = [];
  for (let i = 0; i < CAPTIONS.length; i++) {
    const cap = CAPTIONS[i];
    cur.push(cap);
    const next = CAPTIONS[i + 1];
    const endsSentence = /[.!?—]$/.test(cap.text.trim());
    const longPause = next && next.startMs - cap.endMs > 300;
    if (!next || endsSentence || longPause) {
      chunks.push(cur);
      cur = [];
    }
  }
  return chunks.flatMap((chunk) => {
    const normalized = chunk.map((c, idx) => (idx === 0 ? {...c, text: c.text.trimStart()} : c));
    return createTikTokStyleCaptions({captions: normalized, combineTokensWithinMilliseconds: COMBINE_MS}).pages;
  });
};

export const Captions: React.FC = () => {
  const {fps} = useVideoConfig();
  const pages = useMemo(() => buildPages(), []);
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
