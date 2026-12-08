import React from 'react';
import {Sequence, spring, useCurrentFrame, useVideoConfig, interpolate} from 'remotion';
import {createTikTokStyleCaptions} from '@remotion/captions';
import type {Caption, TikTokPage} from '@remotion/captions';
import {CAPTIONS, FPS} from './data/clips';

/**
 * Halaman caption: createTikTokStyleCaptions() dijalankan PER KALIMAT supaya satu halaman
 * tidak pernah melompati titik (mis. "tanah. Demi"), lalu halaman 4 kata dipecah jadi 2+2
 * (gaya A8: caption 1-3 kata, tebal, bergaris tepi hitam, tanpa kotak latar).
 */
const MAX_CHARS = 17;
const buildPages = (caps: Caption[]): TikTokPage[] => {
  const groups: Caption[][] = [[]];
  caps.forEach((c) => {
    groups[groups.length - 1].push(c);
    if (/[.]$/.test(c.text.trim())) groups.push([]);
  });
  const pages: TikTokPage[] = [];
  groups
    .filter((g) => g.length)
    .forEach((g) => {
      const {pages: ps} = createTikTokStyleCaptions({captions: g, combineTokensWithinMilliseconds: 700});
      ps.forEach((p) => {
        // pecah lagi bila lebih dari 3 kata ATAU terlalu panjang untuk lebar layar 9:16
        let cur: typeof p.tokens = [];
        const flush = () => {
          if (!cur.length) return;
          pages.push({text: cur.map((x) => x.text).join(''), startMs: cur[0].fromMs, tokens: cur});
          cur = [];
        };
        p.tokens.forEach((tk) => {
          const chars = (cur.map((x) => x.text).join('') + tk.text).trim().length;
          if (cur.length && (cur.length >= 3 || chars > MAX_CHARS)) flush();
          cur.push(tk);
        });
        flush();
      });
    });
  return pages;
};

const PAGES = buildPages(CAPTIONS);
const GOLD = '#ffd23f';

const Page: React.FC<{page: TikTokPage; fromFrame: number}> = ({page, fromFrame}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const nowMs = ((fromFrame + frame) / fps) * 1000; // waktu absolut tepat di frame ini

  return (
    <div
      style={{
        position: 'absolute',
        left: 40,
        right: 40,
        top: 1440,
        height: 260,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        whiteSpace: 'pre', // wajib: spasi di depan tiap token dipertahankan
        fontFamily: "'Arial Black', Impact, 'Helvetica Neue', Arial, sans-serif",
        fontWeight: 900,
        fontSize: Math.min(124, Math.floor(980 / (Math.max(6, page.text.trim().length) * 0.7))),
        lineHeight: 1.05,
        letterSpacing: 1,
        textTransform: 'lowercase', // caption huruf kecil semua
      }}
    >
      {page.tokens.map((tok, i) => {
        const startFrame = (tok.fromMs / 1000) * fps - fromFrame;
        const active = nowMs >= tok.fromMs && nowMs < tok.toMs;
        // pop penekanan di setiap kata begitu diucapkan (spring dengan overshoot)
        const pop = spring({frame: frame - startFrame, fps, config: {damping: 9, stiffness: 220, mass: 0.6}});
        const started = nowMs >= tok.fromMs;
        const scale = started ? interpolate(pop, [0, 1], [0.72, active ? 1.1 : 1]) : 0.9;
        const lift = started ? interpolate(pop, [0, 1], [26, active ? -8 : 0]) : 0;
        const fill = active ? GOLD : '#ffffff';
        return (
          <span
            key={`${tok.fromMs}-${i}`}
            style={{
              display: 'inline-block',
              padding: '0 8px',
              transform: `translateY(${lift}px) scale(${scale})`,
              transformOrigin: '50% 80%',
              color: fill,
              opacity: started ? 1 : 0.38,
              WebkitTextStroke: '16px #0b0b10',
              paintOrder: 'stroke fill',
              textShadow: active
                ? '0 0 34px rgba(255,210,63,0.75), 0 10px 0 #0b0b10'
                : '0 10px 0 rgba(11,11,16,0.9)',
            }}
          >
            {tok.text}
          </span>
        );
      })}
    </div>
  );
};

export const Captions: React.FC = () => {
  return (
    <>
      {PAGES.map((p, i) => {
        const next = PAGES[i + 1];
        const lastEnd = p.tokens[p.tokens.length - 1].toMs;
        // halaman bertahan sampai halaman berikutnya mulai, tetapi hilang bila jeda panjang (>350 ms)
        const endMs = next ? Math.min(next.startMs, lastEnd + 350) : lastEnd + 400;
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
};
