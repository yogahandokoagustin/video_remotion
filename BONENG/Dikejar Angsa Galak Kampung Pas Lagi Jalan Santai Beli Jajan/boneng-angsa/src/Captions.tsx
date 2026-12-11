import React, {useMemo} from 'react';
import {Sequence, useCurrentFrame, useVideoConfig} from 'remotion';
import {createTikTokStyleCaptions} from '@remotion/captions';
import type {TikTokPage} from '@remotion/captions';
import {CAPTIONS} from './data';
import {baloo} from './font';

/**
 * Aturan @boneng-character (Pilar 5): caption lowercase ringkas di bagian bawah, 38px,
 * `bottom: 135px` agar tidak menutupi wajah Boneng maupun prop di bagian atas (`top: 255px`).
 * Ubah CAPTION_FONT_SIZE bila ingin lebih besar.
 */
export const CAPTION_FONT_SIZE = 38;
export const CAPTION_BOTTOM = 135;
const COMBINE_MS = 1200; // halaman 2–4 kata yang "punchy" untuk Shorts vertikal
const HOLD_MS = 280; // tahan sebentar setelah kata terakhir sebelum hilang saat jeda

const OL = '#4A2C18';

const Page: React.FC<{page: TikTokPage}> = ({page}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  // Sequence mengubah frame menjadi relatif; waktu absolut = startMs + frame lokal.
  const nowMs = page.startMs + (frame / fps) * 1000;
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: CAPTION_BOTTOM,
        display: 'flex',
        justifyContent: 'center',
        padding: '0 60px',
      }}
    >
      <div
        style={{
          whiteSpace: 'pre', // wajib: spasi di depan token dipertahankan
          fontFamily: baloo,
          fontWeight: 800,
          fontSize: CAPTION_FONT_SIZE,
          lineHeight: 1.25,
          textTransform: 'lowercase',
          letterSpacing: 0.5,
          textAlign: 'center',
        }}
      >
        {page.tokens.map((tok, ti) => {
          const active = tok.fromMs <= nowMs && tok.toMs > nowMs;
          const lead = ti > 0 ? ' ' : '';
          return (
            <React.Fragment key={tok.fromMs}>
              {lead}
              <span
              style={{
                color: active ? '#FFE14D' : '#FFFFFF',
                WebkitTextStroke: `5px ${OL}`,
                paintOrder: 'stroke fill',
                textShadow: `0 4px 0 ${OL}`,
                display: 'inline-block',
                transform: active ? 'scale(1.14)' : 'scale(1)',
                transformOrigin: '50% 80%',
              }}
            >
              {tok.text.trimStart()}
              </span>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export const Captions: React.FC = () => {
  const {fps} = useVideoConfig();
  const pages = useMemo(
    () => createTikTokStyleCaptions({captions: CAPTIONS, combineTokensWithinMilliseconds: COMBINE_MS}).pages,
    [],
  );
  return (
    <>
      {pages.map((page, i) => {
        const next = pages[i + 1];
        const lastTokenEnd = page.tokens[page.tokens.length - 1].toMs;
        const endMs = Math.min(next ? next.startMs : Infinity, lastTokenEnd + HOLD_MS);
        const from = Math.round((page.startMs / 1000) * fps);
        const dur = Math.max(1, Math.round((endMs / 1000) * fps) - from);
        return (
          <Sequence key={page.startMs} from={from} durationInFrames={dur} layout="none">
            <Page page={page} />
          </Sequence>
        );
      })}
    </>
  );
};
