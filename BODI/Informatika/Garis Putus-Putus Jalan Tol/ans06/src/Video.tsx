import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, interpolate} from 'remotion';
import {createTikTokStyleCaptions} from '@remotion/captions';
import type {TikTokPage} from '@remotion/captions';
import {Scene1} from './scenes/Scene1';
import {Scene2} from './scenes/Scene2';
import {Scene3} from './scenes/Scene3';
import {Scene4} from './scenes/Scene4';
import {Scene5} from './scenes/Scene5';
import {Scene6} from './scenes/Scene6';
import {CAPTIONS} from './captions';
import {IMPACT} from './common';
import {FPS} from './utils';
import {EXPR, HARD_CUT, Kind, SCENE_T, T, TOTAL_FRAMES, fr} from './timing';
import {Sfx, SfxLayer, sfx} from './SfxLayer';

const SCENES = [Scene1, Scene2, Scene3, Scene4, Scene5, Scene6];
const S = SCENE_T;

/** Ekspresi -> SFX [file, volume, offset detik]. Sesuai kolom "Pose & Ekspresi" storyboard. */
const EXPR_SFX: Record<Kind, [string, number, number][]> = {
  tapewink: [['tape_snap', 0.85, 0], ['sparkle', 0.5, 0.12]],
  squint: [['think_hmm', 0.6, 0]],
  tape: [['tape_snap', 0.7, 0]],
  blink: [['deadpan_blink', 0.7, 0], ['tick', 0.5, 0.1]],
  glint: [['glint_chime', 0.6, 0]],
  point2: [['swish', 0.5, 0], ['tick', 0.4, 0.12]],
  idea: [['lightbulb_ding', 0.75, 0]],
  fold: [['swish', 0.45, 0]],
  jaw: [['boing', 0.7, 0], ['shocked_gasp', 0.5, 0.05]],
};
const exprCues = (): Sfx[] => EXPR.flatMap((e) => EXPR_SFX[e.kind].map(([f, v, o]) => sfx(e.t + o, f, v, 1.6, `E ${e.label}`)));

/**
 * CUE SHEET SFX. `why`: T = transisi, E = ekspresi/pose, V = perubahan visual.
 * Transisi sesuai storyboard: C1 whoosh jalan tol; C2 dengung mesin mobil; C3 whip-pan; C4 hening 0.3 dtk + bass drop;
 * C5 kereta lewat 'Whoosh!'; C6 rem berdecit 'Skrrt!' -> hard cut hening.
 */
export const SFX: Sfx[] = [
  sfx(0, 'highway_whoosh', 0.8, 2.5, 'T C1 masuk: whoosh jalan tol'),
  sfx(S[1], 'car_hum', 0.45, 6.0, 'T C2 masuk: dengung mesin mobil'), sfx(S[1], 'whoosh', 0.4, 1.2, 'T C2 masuk: cut'),
  sfx(S[2], 'whoosh_pan', 0.7, 0.7, 'T C3 masuk: whip-pan'),
  sfx(S[3] + T.c4.silence, 'sub_drop', 0.85, 1.6, 'T C4 masuk: hening 0,3 dtk lalu bass drop'),
  sfx(S[4], 'train_pass', 0.8, 2.4, "T C5 masuk: kereta lewat 'Whoosh!'"),
  sfx(S[5], 'whoosh', 0.4, 1.2, 'T C6 masuk: cut'), sfx(T.c6.brake, 'brake_skrrt', 0.8, 1.0, "T C6: rem berdecit 'Skrrt!'"),
  // visual
  sfx(T.c1.pull, 'tape_snap', 0.5, 0.5, 'V meteran ditarik di samping garis'),
  ...[9.0, 10.0, 11.0].map((t) => sfx(t, 'swish', 0.35, 0.4, 'V garis putih berkelebat cepat')),
  sfx(T.c2.ruler, 'tick', 0.5, 0.2, 'V penggaris sekolah muncul sebagai pembanding'),
  sfx(T.c3.chalk, 'pen_scribble', 0.5, 1.6, 'V Bodi menandai 3 m dengan kapur'),
  sfx(T.c3.laugh, 'laugh_haha', 0.55, 1.4, 'V mandor tertawa keras'),
  sfx(T.c4.squeeze, 'swish', 0.5, 0.4, 'V panah kompresi memendekkan garis'),
  sfx(T.c5.pole2, 'swish', 0.4, 0.4, 'V tiang listrik berkelebat'),
  sfx(T.c5.blur, 'swish', 0.5, 0.4, 'V garis 30 cm mengabur'), sfx(T.c5.gone, 'sparkle', 0.4, 0.9, 'V garis 30 cm hilang, garis 3 m tetap tajam'),
  ...exprCues(),
];

/** Caption[] -> halaman gaya TikTok (skill remotion-captions): 750 ms per halaman untuk Shorts vertikal. */
const {pages} = createTikTokStyleCaptions({captions: CAPTIONS, combineTokensWithinMilliseconds: 750});

const Page: React.FC<{page: TikTokPage}> = ({page}) => {
  const frame = useCurrentFrame();
  const nowMs = page.startMs + (frame / FPS) * 1000 + 20; // sedikit mendahului suara (20 ms)
  const pop = Math.min(1, frame / 4);
  const chars = page.text.trim().length;
  const maxWord = Math.max(1, ...page.tokens.map((t) => t.text.trim().length));
  const byWord = Math.floor(840 / (maxWord * 0.72));
  const byTotal = Math.floor(1550 / Math.max(14, chars * 0.85));
  const size = Math.max(44, Math.min(82, byWord, byTotal));
  return (
    <div style={{position: 'absolute', left: 60, right: 60, bottom: 340, display: 'flex', justifyContent: 'center', pointerEvents: 'none'}}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'baseline',
          maxWidth: 960,
          columnGap: Math.round(size * 0.18),
          rowGap: 10,
          transform: `scale(${0.9 + 0.1 * Math.sin((pop * Math.PI) / 2)})`,
          fontFamily: "'Montserrat','Poppins','Arial Black','Segoe UI',sans-serif",
          fontWeight: 900,
          fontSize: size,
          lineHeight: 1.15,
          letterSpacing: 0,
        }}
      >
        {page.tokens.map((token, i) => {
          const active = token.fromMs <= nowMs && token.toMs > nowMs;
          const past = token.toMs <= nowMs;
          const k = active ? Math.min(1, (nowMs - token.fromMs) / 140) : 0;
          return (
            <span
              key={i}
              style={{
                display: 'inline-block',
                padding: `0 ${Math.round(size * 0.08)}px`,
                color: active ? '#ffe14d' : '#fff',
                opacity: active || past ? 1 : 0.62,
                transform: `scale(${active ? 1.03 + 0.08 * Math.sin(k * Math.PI * 0.5) : 1}) translateY(${active ? -6 * k : 0}px)`,
                WebkitTextStroke: active ? `${size * 0.18}px #000` : `${size * 0.15}px #000`,
                paintOrder: 'stroke fill',
                textShadow: active ? '0 0 26px rgba(255,225,77,0.9), 0 8px 0 rgba(0,0,0,0.45)' : '0 8px 0 rgba(0,0,0,0.45)',
              }}
            >
              {token.text.trim()}
            </span>
          );
        })}
      </div>
    </div>
  );
};

const Captions: React.FC = () => (
  <>
    {pages.map((page, i) => {
      const next = pages[i + 1];
      const lastEnd = page.tokens[page.tokens.length - 1].toMs;
      const endMs = Math.min(next ? next.startMs : Infinity, lastEnd + 250); // tidak tampil di jeda panjang
      const from = Math.round((page.startMs / 1000) * FPS);
      const dur = Math.max(1, Math.round((endMs / 1000) * FPS) - from);
      return (
        <Sequence key={i} from={from} durationInFrames={dur}>
          <Page page={page} />
        </Sequence>
      );
    })}
  </>
);

export const Video: React.FC = () => {
  const f = useCurrentFrame();
  const black = f >= fr(HARD_CUT); // hard cut: layar hitam instan
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Audio src={staticFile('narasi_9.mp3')} volume={1} />
      {SCENES.map((Scene, i) => {
        const from = fr(S[i]);
        const to = i === SCENES.length - 1 ? TOTAL_FRAMES : fr(S[i + 1]);
        return (
          <Sequence key={i} from={from} durationInFrames={to - from}>
            <Scene />
          </Sequence>
        );
      })}
      {!black && <Captions />}
      <SfxLayer cues={SFX} fps={FPS} />
      {black && <AbsoluteFill style={{background: '#000'}} />}
    </AbsoluteFill>
  );
};
