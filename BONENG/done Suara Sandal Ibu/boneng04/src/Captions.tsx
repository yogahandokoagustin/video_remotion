import React from 'react';
import {Sequence, useCurrentFrame, useVideoConfig} from 'remotion';
import {createTikTokStyleCaptions} from '@remotion/captions';
import type {Caption, TikTokPage} from '@remotion/captions';
import {CAPTIONS, FPS} from './data/clips';

/**
 * Caption lowercase, STATIS: posisi, baris, dan lebar tiap kata tidak bergeser.
 * Jarak antar kata rapat dan natural di dalam pil cokelat gelap.
 * Kata yang sedang diucapkan mendapat penekanan BOLD dan warna KUNING.
 */
const FONT_SIZE = 42;
const MAX_CHARS = 30;
const MAX_TOKENS = 7;
const FONT = "'Arial Rounded MT Bold', 'Nunito', 'Arial', 'Helvetica Neue', sans-serif";
const PILL_BG = '#4A321F';
const ACTIVE_COLOR = '#FFD43B';
const INACTIVE_COLOR = '#FFFFFF';

const buildPages = (caps: Caption[]): TikTokPage[] => {
  const groups: Caption[][] = [[]];
  caps.forEach((c) => {
    groups[groups.length - 1].push(c);
    if (/[.!?]$/.test(c.text.trim())) groups.push([]);
  });
  const pages: TikTokPage[] = [];
  groups
    .filter((g) => g.length)
    .forEach((g) => {
      const {pages: ps} = createTikTokStyleCaptions({captions: g, combineTokensWithinMilliseconds: 4000});
      ps.forEach((p) => {
        let cur: typeof p.tokens = [];
        const flush = () => {
          if (!cur.length) return;
          pages.push({text: cur.map((x) => x.text).join(''), startMs: cur[0].fromMs, tokens: cur});
          cur = [];
        };
        p.tokens.forEach((tk) => {
          const chars = (cur.map((x) => x.text).join('') + tk.text).trim().length;
          if (cur.length && (cur.length >= MAX_TOKENS || chars > MAX_CHARS)) flush();
          cur.push(tk);
        });
        flush();
      });
    });
  return pages;
};

const PAGES = buildPages(CAPTIONS);

const wordStyle = (active: boolean): React.CSSProperties => ({
  fontFamily: FONT,
  fontSize: FONT_SIZE,
  fontWeight: active ? 900 : 600,
  lineHeight: 1.15,
  whiteSpace: 'pre',
  textTransform: 'lowercase',
  color: active ? ACTIVE_COLOR : INACTIVE_COLOR,
  letterSpacing: 0.2,
});

const Page: React.FC<{page: TikTokPage; fromFrame: number}> = ({page, fromFrame}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const nowMs = ((fromFrame + frame) / fps) * 1000;
  return (
    <div
      style={{
        position: 'absolute',
        left: 60,
        right: 60,
        bottom: 135,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-end',
      }}
    >
      <div
        style={{
          backgroundColor: PILL_BG,
          borderRadius: 22,
          padding: '14px 28px',
          boxShadow: '0 6px 18px rgba(0, 0, 0, 0.22)',
          display: 'inline-flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          columnGap: 11,
          rowGap: 6,
          maxWidth: '100%',
          textAlign: 'center',
        }}
      >
        {page.tokens.map((tok, i) => {
          const next = page.tokens[i + 1];
          // aktif dari awal kata sampai kata berikutnya mulai (atau akhir kata bila terakhir) -> tidak berkedip di jeda kecil
          const active = nowMs >= tok.fromMs && nowMs < (next ? next.fromMs : tok.toMs);
          const label = tok.text.trim();
          return (
            <span key={`${tok.fromMs}-${i}`} style={{position: 'relative', display: 'inline-block'}}>
              {/* sizer tak terlihat: memesan lebar versi bold agar tata letak tidak bergeser */}
              <span style={{...wordStyle(true), visibility: 'hidden'}}>{label}</span>
              <span
                style={{
                  ...wordStyle(active),
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  transform: `translate(-50%, -50%) scale(${active ? 1.06 : 1})`,
                }}
              >
                {label}
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
};

export const Captions: React.FC = () => (
  <>
    {PAGES.map((p, i) => {
      const next = PAGES[i + 1];
      const lastEnd = p.tokens[p.tokens.length - 1].toMs;
      const endMs = next ? Math.min(next.startMs, lastEnd + 400) : lastEnd + 500;
      const from = Math.round((p.startMs / 1000) * FPS);
      const dur = Math.max(2, Math.round((endMs / 1000) * FPS) - from);
      return (
        <Sequence key={i} from={from} durationInFrames={dur} layout="none">
          <Page page={p} fromFrame={from} />
        </Sequence>
      );
    })}
  </>
);
