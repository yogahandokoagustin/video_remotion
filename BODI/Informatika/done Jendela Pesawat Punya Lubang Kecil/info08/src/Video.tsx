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
  point: [['eyebrow_pop', 0.8, 0], ['swish', 0.4, 0]],
  raise: [['tick', 0.7, 0]],
  gasp: [['shocked_gasp', 0.85, 0], ['tape_stop', 0.7, 0.2]],
  grab: [['swish', 0.5, 0], ['door_thud', 0.5, 0.12]],
  glint: [['glint_chime', 0.6, 0]],
  point2: [['swish', 0.5, 0], ['tick', 0.4, 0.12]],
  relief: [['ding', 0.6, 0]],
  relax: [['sigh', 0.7, 0]],
};
const exprCues = (): Sfx[] => EXPR.flatMap((e) => EXPR_SFX[e.kind].map(([f, v, o]) => sfx(e.t + o, f, v, 1.6, `E ${e.label}`)));

/**
 * CUE SHEET SFX. `why`: T = transisi, E = ekspresi/pose, V = perubahan visual.
 * Transisi sesuai storyboard: C1 dengung jet + whoosh zoom; C2 interkom 'Bing!'; C3 whip-pan;
 * C4 hening 0.3 dtk + sub-bass drop; C5 desis udara 'Pssst!'; C6 chime kabin 'Ding-Dong!' -> hard cut hening.
 */
export const SFX: Sfx[] = [
  sfx(0.0, 'jet_hum', 0.4, 10.0, 'T C1 masuk: dengung mesin jet kabin'), sfx(0.0, 'whoosh', 0.6, 1.2, 'T C1 masuk: zoom whoosh'),
  sfx(S[1], 'intercom_bing', 0.7, 1.3, "T C2 masuk: interkom kabin 'Bing!'"),
  sfx(S[2], 'whoosh_pan', 0.7, 0.7, 'T C3 masuk: whip-pan'),
  sfx(S[3] + T.s4.silence, 'sub_drop', 0.85, 1.6, 'T C4 masuk: hening 0,3 dtk lalu sub-bass drop'),
  sfx(S[4], 'air_pssst', 0.6, 1.4, "T C5 masuk: desis udara lembut 'Pssst!'"),
  sfx(S[5], 'ding_dong', 0.7, 2.2, "T C6 masuk: chime kabin 'Ding-Dong!'"),
  // visual
  sfx(T.s1.tag, 'tick', 0.45, 0.2, 'V tag 11 KM'),
  sfx(T.s2.panic, 'shock_sting', 0.55, 0.7, 'V penumpang panik menunjuk jendela'),
  sfx(T.s3.tape, 'swish', 0.45, 0.4, 'V tangan petugas membawa selotip mendekat'),
  sfx(T.s3.laugh, 'laugh_haha', 0.4, 1.4, 'V penumpang terkekeh'),
  sfx(T.s4.l1, 'tick', 0.5, 0.2, 'V lapisan 1: panel luar tebal'), sfx(T.s4.l2, 'tick', 0.5, 0.2, 'V lapisan 2: panel tengah berlubang'), sfx(T.s4.l3, 'tick', 0.5, 0.2, 'V lapisan 3: panel dalam'),
  sfx(T.s5.mist, 'air_pssst', 0.35, 1.4, 'V uap air keluar lewat lubang'),
  sfx(T.s5.frost, 'sparkle', 0.4, 0.9, 'V embun di kaca hilang'),
  ...exprCues(),
];

/** Caption[] -> halaman gaya TikTok (skill remotion-captions): 950 ms per halaman untuk Shorts vertikal. */
const {pages} = createTikTokStyleCaptions({captions: CAPTIONS, combineTokensWithinMilliseconds: 950});

const Page: React.FC<{page: TikTokPage}> = ({page}) => {
  const frame = useCurrentFrame();
  const nowMs = page.startMs + (frame / FPS) * 1000 + 40; // sedikit mendahului suara (40 ms)
  const pop = Math.min(1, frame / 4);
  const chars = page.text.trim().length;
  const size = Math.min(92, Math.floor(940 / (chars * 0.5))); // skala otomatis agar tidak melewati lebar layar
  return (
    <div style={{position: 'absolute', left: 40, right: 40, bottom: 340, textAlign: 'center', pointerEvents: 'none'}}>
      <div style={{display: 'inline-block', transform: `scale(${0.9 + 0.1 * Math.sin((pop * Math.PI) / 2)})`, whiteSpace: 'pre', fontFamily: IMPACT, fontWeight: 900, fontSize: size, lineHeight: 1.1, letterSpacing: 1}}>
        {page.tokens.map((token, i) => {
          const active = token.fromMs <= nowMs && token.toMs > nowMs;
          const past = token.toMs <= nowMs;
          const k = active ? Math.min(1, (nowMs - token.fromMs) / 140) : 0;
          return (
            <span
              key={i}
              style={{
                display: 'inline-block',
                whiteSpace: 'pre',
                padding: `0 ${Math.round(size * 0.05)}px`,
                color: active ? '#ffe14d' : '#fff',
                opacity: active || past ? 1 : 0.62,
                transform: `scale(${active ? 1.08 + 0.14 * Math.sin(k * Math.PI * 0.5) : 1}) translateY(${active ? -6 * k : 0}px)`,
                WebkitTextStroke: active ? `${size * 0.19}px #000` : `${size * 0.16}px #000`,
                paintOrder: 'stroke fill',
                textShadow: active ? '0 0 26px rgba(255,225,77,0.9), 0 8px 0 rgba(0,0,0,0.45)' : '0 8px 0 rgba(0,0,0,0.45)',
              }}
            >
              {(i === 0 ? token.text.trimStart() : token.text).toUpperCase().replace(/[,—]+$/, '')}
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
      <Audio src={staticFile('narasi_8.mp3')} volume={1} />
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
