import React, {useMemo} from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig} from 'remotion';
import {createTikTokStyleCaptions} from '@remotion/captions';
import {CAPTIONS} from './data';
import {FONT} from './common';

type TPage = ReturnType<typeof createTikTokStyleCaptions>['pages'][number];

/**
 * Caption statis di dalam kotak pill coklat gelap di bawah karakter:
 * jarak antar kata rapat/natural, kata yang sedang diucapkan ditebalkan (bold) dengan warna kuning.
 */
const COMBINE_MS = 1100;
const TAIL_MS = 280;
const BOTTOM = 250;
const BASE = 44;

const PageView: React.FC<{page: TPage}> = ({page}) => {
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 60, right: 60, bottom: BOTTOM, display: 'flex', justifyContent: 'center'}}>
        <div
          style={{
            display: 'inline-block',
            maxWidth: 920,
            backgroundColor: '#4E3726',
            padding: '12px 28px',
            borderRadius: 20,
            boxShadow: '0 6px 14px rgba(0, 0, 0, 0.22)',
            textAlign: 'center',
            fontFamily: FONT,
            fontSize: BASE,
            lineHeight: 1.35,
            color: '#FFFFFF',
            letterSpacing: 0.2,
          }}
        >
          {page.tokens.map((tok, i) => (
            <React.Fragment key={i}>
              {i > 0 ? ' ' : ''}
              <Word text={tok.text.trim()} fromMs={tok.fromMs} toMs={tok.toMs} pageStartMs={page.startMs} />
            </React.Fragment>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Word: React.FC<{text: string; fromMs: number; toMs: number; pageStartMs: number}> = ({text, fromMs, toMs, pageStartMs}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = pageStartMs + (frame / fps) * 1000;
  const active = t >= fromMs && t < toMs;
  return (
    <span style={{display: 'inline-grid'}}>
      <span style={{gridArea: '1 / 1', fontWeight: 900, visibility: 'hidden'}}>{text}</span>
      <span
        style={{
          gridArea: '1 / 1',
          justifySelf: 'center',
          fontWeight: active ? 900 : 700,
          color: active ? '#FFD43B' : '#FFFFFF',
          transform: active ? 'scale(1.04)' : 'none',
          transformOrigin: '50% 60%',
        }}
      >
        {text}
      </span>
    </span>
  );
};

export const Captions: React.FC = () => {
  const pages = useMemo(() => createTikTokStyleCaptions({captions: CAPTIONS, combineTokensWithinMilliseconds: COMBINE_MS}).pages, []);
  return (
    <>
      {pages.map((p, i) => {
        const from = Math.round((p.startMs / 1000) * 30);
        const lastTo = p.tokens[p.tokens.length - 1].toMs;
        const nextFrom = i < pages.length - 1 ? Math.round((pages[i + 1].startMs / 1000) * 30) : Infinity;
        const end = Math.min(nextFrom, Math.round(((lastTo + TAIL_MS) / 1000) * 30));
        return (
          <Sequence key={i} from={from} durationInFrames={Math.max(1, end - from)}>
            <PageView page={p} />
          </Sequence>
        );
      })}
    </>
  );
};
