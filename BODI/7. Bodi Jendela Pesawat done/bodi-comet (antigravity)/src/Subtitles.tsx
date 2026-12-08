import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT} from './font';
import {CUES} from './srtData';

const syl = (w: string) => Math.max(1, (w.toLowerCase().match(/[aeiou]+/g) || []).length);

/** Subtitle global yang mengikuti narasi.srt persis (waktu mutlak). Kata aktif disorot dengan warna kuning emas. */
export const Subtitles: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const cue = CUES.find((c) => t >= c.s - 0.05 && t <= c.e + 0.12);
  if (!cue) return null;
  const words = cue.t.split(/\s+/);
  const w = words.map((x) => syl(x.replace(/[^a-zA-Z]/g, '')) + 0.5);
  const total = w.reduce((a, b) => a + b, 0);
  let acc = 0;
  const ranges = w.map((x) => {
    const s = cue.s + ((cue.e - cue.s) * acc) / total;
    acc += x;
    return [s, cue.s + ((cue.e - cue.s) * acc) / total];
  });
  const fadeIn = Math.min(1, (t - (cue.s - 0.05)) / 0.12);
  return (
    <div
      style={{
        position: 'absolute',
        left: 60,
        right: 60,
        top: 1640,
        textAlign: 'center',
        fontFamily: FONT,
        fontWeight: 800,
        fontSize: 56,
        lineHeight: 1.25,
        WebkitTextStroke: '10px #000',
        paintOrder: 'stroke fill',
        textShadow: '0 6px 0 rgba(0,0,0,0.4)',
        opacity: fadeIn,
      }}
    >
      {words.map((x, i) => {
        const active = t >= ranges[i][0] && t <= ranges[i][1];
        return (
          <span
            key={i}
            style={{
              color: active ? '#ffd23f' : '#ffffff',
              display: 'inline-block',
              marginRight: 14,
              transform: active ? 'scale(1.1)' : 'scale(1)',
              transition: 'transform 0.08s ease',
            }}
          >
            {x}
          </span>
        );
      })}
    </div>
  );
};
