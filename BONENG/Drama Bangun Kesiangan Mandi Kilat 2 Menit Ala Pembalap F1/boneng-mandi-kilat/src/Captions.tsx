import React, {useMemo} from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig} from 'remotion';
import {createTikTokStyleCaptions} from '@remotion/captions';
import {CAPTIONS} from './data';
import {FONT} from './common';

type TPage = ReturnType<typeof createTikTokStyleCaptions>['pages'][number];

/**
 * Caption huruf kecil, STATIS (tidak bergerak) di bottom: 135px, mengikuti contoh terlampir:
 * kata lain putih; kata yang diucapkan menjadi emas, bold, dan lebih besar.
 * Lebar slot tiap kata dikunci pada ukuran versi diperbesar (salinan tersembunyi),
 * jadi baris tidak bergeser dan tidak ada kata yang saling menimpa.
 */
const COMBINE_MS = 900; // 2-3 kata per halaman
const TAIL_MS = 300;
const BOTTOM = 135;
const SCALE = 1.22;
const GOLD = '#F5B01E';
const sizeFor = (len: number) => (len <= 14 ? 104 : len <= 24 ? 92 : 80);

const Word: React.FC<{text: string; fromMs: number; toMs: number; pageStartMs: number}> = ({text, fromMs, toMs, pageStartMs}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = pageStartMs + (frame / fps) * 1000;
  const active = t >= fromMs && t < toMs;
  return (
    <span style={{display: 'inline-grid', margin: '0 4px'}}>
      <span style={{gridArea: '1 / 1', fontWeight: 900, fontSize: `${SCALE}em`, visibility: 'hidden'}}>{text}</span>
      <span
        style={{
          gridArea: '1 / 1', justifySelf: 'center', alignSelf: 'center', fontWeight: 900,
          color: active ? GOLD : '#fff', fontSize: active ? `${SCALE}em` : '1em',
        }}
      >
        {text}
      </span>
    </span>
  );
};

const PageView: React.FC<{page: TPage}> = ({page}) => {
  const size = sizeFor(page.text.trim().length);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 50, right: 50, bottom: BOTTOM, display: 'flex', justifyContent: 'center'}}>
        <div
          style={{
            textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: size, lineHeight: 1.12,
            WebkitTextStroke: '14px #4A2C18', paintOrder: 'stroke fill', textShadow: '0 7px 0 #4A2C18',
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
