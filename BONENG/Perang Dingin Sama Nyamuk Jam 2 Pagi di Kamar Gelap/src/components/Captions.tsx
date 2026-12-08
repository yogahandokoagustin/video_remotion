import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {CAPTIONS, CAP_PAGES, WORDS} from '../lib/timing';

/** Caption per kata (huruf kecil, kontur cokelat, kata aktif emas) — gaya contoh: "bukan JADI agen". */
export const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ms = (frame / fps) * 1000;
  let pageIdx = -1;
  CAP_PAGES.forEach((p, i) => {
    const next = CAP_PAGES[i + 1];
    const end = Math.min(next ? next.startMs : Infinity, p.endMs + 320);
    if (ms >= p.startMs - 20 && ms < end) pageIdx = i;
  });
  if (pageIdx < 0) return null;
  const page = CAP_PAGES[pageIdx];
  const txt = page.words.map((i) => CAPTIONS[i].text.trim().replace(/[:,;.]+$/g, ''));
  const chars = txt.join(' ').length;
  const size = Math.min(100, 800 / (chars * 0.62));
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 255, display: 'flex', justifyContent: 'center'}}>
      <div style={{whiteSpace: 'pre', fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: size, lineHeight: 1.1, textTransform: 'lowercase', display: 'flex', gap: size * 0.45}}>
        {page.words.map((wi, k) => {
          const c = CAPTIONS[wi];
          const active = ms >= c.startMs - 30 && ms < c.endMs + 90;
          const age = Math.max(0, ms - c.startMs);
          const pop = active ? 1 + 0.16 * Math.exp(-age / 90) * Math.cos(age / 40) : 1;
          return (
            <span
              key={wi}
              style={{
                color: active ? '#FFC62F' : '#FFFFFF',
                WebkitTextStroke: `${size * 0.16}px #4A2C18`,
                paintOrder: 'stroke fill',
                textShadow: '0 6px 0 rgba(74,44,24,0.55)',
                transform: `scale(${pop})`,
                display: 'inline-block',
              }}
            >
              {txt[k]}
            </span>
          );
        })}
      </div>
    </div>
  );
};
export const _w = WORDS;
