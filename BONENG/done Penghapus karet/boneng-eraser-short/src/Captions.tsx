import React, {useMemo} from 'react';
import {Sequence, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {createTikTokStyleCaptions} from '@remotion/captions';
import {captions} from './captionData';
import {CAPTION_BOTTOM_PX, CAPTION_FONT_PX, OUTLINE, W} from './constants';

const FONT = "'Baloo 2','Fredoka','Nunito','Arial Rounded MT Bold','Trebuchet MS',Arial,sans-serif";
const TAIL_MS = 280; // caption tidak menggantung saat narator jeda

type CapPage = ReturnType<typeof createTikTokStyleCaptions>['pages'][number];
const MAX_CHARS = 19; // batas lebar per halaman agar tidak meluber pada 38px di kanvas 540px

// Pecah halaman TikTok yang terlalu lebar menjadi sub-halaman (tetap memakai token asli @remotion/captions).
const splitWide = (pages: CapPage[]): CapPage[] =>
  pages.flatMap((page) => {
    const out: CapPage[] = [];
    let cur: CapPage['tokens'] = [];
    const mk = (tokens: CapPage['tokens']): CapPage => ({
      ...page,
      tokens,
      text: tokens.map((t) => t.text).join(''),
      startMs: tokens[0].fromMs,
      durationMs: tokens[tokens.length - 1].toMs - tokens[0].fromMs,
    });
    const width = (arr: CapPage['tokens']) => arr.map((t) => t.text).join('').trim().length;
    for (const tok of page.tokens) {
      if (cur.length && width([...cur, tok]) > MAX_CHARS) {
        out.push(mk(cur));
        cur = [];
      }
      cur.push(tok);
    }
    if (cur.length) out.push(mk(cur));
    return out;
  });

const Page: React.FC<{page: CapPage}> = ({page}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const nowMs = page.startMs + (frame / fps) * 1000;
  const pop = spring({frame, fps, config: {damping: 11, stiffness: 190, mass: 0.6}, durationInFrames: 12});
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        width: W,
        bottom: CAPTION_BOTTOM_PX, // 135px sesuai panduan
        textAlign: 'center',
        whiteSpace: 'pre', // wajib agar spasi di depan token terjaga
        transform: `scale(${0.82 + 0.18 * pop})`,
        transformOrigin: '50% 100%',
        fontFamily: FONT,
        fontWeight: 900,
        fontSize: CAPTION_FONT_PX, // 38px sesuai panduan
        lineHeight: 1.1,
        letterSpacing: 0.4,
      }}
    >
      {page.tokens.map((tok, i) => {
        const active = tok.fromMs <= nowMs && tok.toMs > nowMs;
        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              whiteSpace: 'pre',
              color: active ? '#FFB627' : '#FFF8EC',
              WebkitTextStroke: `7px ${OUTLINE}`,
              paintOrder: 'stroke fill',
              textShadow: '0 4px 0 rgba(58,36,18,0.45)',
              transform: active ? 'scale(1.12) translateY(-2px)' : 'scale(1)',
              transformOrigin: '50% 80%',
            }}
          >
            {(i === 0 ? tok.text.trimStart() : tok.text).toLowerCase()}
          </span>
        );
      })}
    </div>
  );
};

export const Captions: React.FC = () => {
  const {fps} = useVideoConfig();
  const pages = useMemo(() => splitWide(createTikTokStyleCaptions({captions, combineTokensWithinMilliseconds: 800}).pages), []);
  return (
    <>
      {pages.map((page, i) => {
        const next = pages[i + 1];
        const lastEnd = page.tokens[page.tokens.length - 1].toMs;
        const endMs = Math.min(next ? next.startMs : Infinity, lastEnd + TAIL_MS);
        const from = Math.round((page.startMs / 1000) * fps);
        const dur = Math.max(1, Math.round((endMs / 1000) * fps) - from);
        return (
          <Sequence key={i} from={from} durationInFrames={dur} layout="none">
            <Page page={page} />
          </Sequence>
        );
      })}
    </>
  );
};
