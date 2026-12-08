import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Scene1} from './scenes/Scene1';
import {Scene2} from './scenes/Scene2';
import {Scene3} from './scenes/Scene3';
import {Scene4} from './scenes/Scene4';
import {Scene5} from './scenes/Scene5';
import {Scene6} from './scenes/Scene6';
import {captionPageAt} from './captions';
import {IMPACT} from './common';
import {FPS} from './utils';
import {EXPR, HARD_CUT, Kind, SCENE_T, T, TOTAL_FRAMES, fr} from './timing';
import {Sfx, SfxLayer, sfx} from './SfxLayer';

const SCENES = [Scene1, Scene2, Scene3, Scene4, Scene5, Scene6];
const S = SCENE_T;

/** Ekspresi -> SFX [file, volume, offset detik]. Sesuai kolom "Pose & Ekspresi" storyboard. */
const EXPR_SFX: Record<Kind, [string, number, number][]> = {
  point: [['eyebrow_pop', 0.75, 0], ['swish', 0.4, 0]],
  curious: [['slide_whistle_up', 0.6, 0]],
  hold: [['swish', 0.5, 0], ['tick', 0.4, 0.12]],
  fold: [['swish', 0.45, 0]],
  roll: [['tick', 0.7, 0]],
  glint: [['glint_chime', 0.6, 0]],
  point2: [['swish', 0.5, 0], ['tick', 0.4, 0.12]],
  idea: [['lightbulb_ding', 0.7, 0], ['wind_slice', 0.6, 0.12]],
  relax: [['sparkle', 0.4, 0]],
};
const exprCues = (): Sfx[] => EXPR.flatMap((e) => EXPR_SFX[e.kind].map(([f, v, o]) => sfx(e.t + o, f, v, 1.6, `E ${e.label}`)));

/**
 * CUE SHEET SFX. `why`: T = transisi, E = ekspresi/pose, V = perubahan visual.
 * Transisi sesuai storyboard: C1 'Whack!'; C2 soft whoosh; C3 whip-pan; C4 hening 0.3 dtk + bass drop;
 * C5 riak air whoosh; C6 'Thud!' bola mulus -> 'Zing!' bola bercekungan -> hard cut hening.
 */
export const SFX: Sfx[] = [
  sfx(T.s1.whack, 'golf_whack', 0.9, 0.6, 'T C1 masuk: Whack! pukulan golf'), sfx(T.s1.whack - 0.4, 'whoosh', 0.45, 1.2, 'T C1 masuk: push-in cepat'),
  sfx(S[1], 'whoosh', 0.3, 1.2, 'T C2 masuk: whoosh lembut'),
  sfx(S[2], 'whoosh_pan', 0.7, 0.7, 'T C3 masuk: whip-pan'),
  sfx(S[3] + T.s4.silence, 'sub_drop', 0.85, 1.6, 'T C4 masuk: hening 0,3 dtk lalu bass drop'),
  sfx(S[4], 'water_ripple_whoosh', 0.6, 1.2, 'T C5 masuk: riak air whoosh'),
  sfx(S[5], 'whoosh', 0.4, 1.2, 'T C6 masuk: whoosh'),
  sfx(T.s6.thud, 'ball_thud', 0.85, 0.5, 'T C6: Thud! bola mulus jatuh di 100 yard'),
  sfx(T.s6.zing, 'zing', 0.85, 1.0, 'T C6: Zing! bola bercekungan melesat ke 200 yard'),
  // visual
  sfx(T.s1.smoothLand, 'ball_thud', 0.7, 0.5, 'V bola mulus mendarat di 50%'),
  sfx(T.s1.dimpleLand, 'ball_thud', 0.7, 0.5, 'V bola bercekungan mendarat di 100%'),
  sfx(T.s1.tag, 'tick', 0.45, 0.2, 'V tag 50%'),
  sfx(T.s2.tag, 'tick', 0.4, 0.2, 'V tag 1848'),
  sfx(T.s3.tag, 'tick', 0.4, 0.2, 'V tag 336 cekungan'),
  sfx(T.s3.laugh, 'laugh_haha', 0.55, 1.4, 'V pengrajin tertawa keras'),
  sfx(T.s3.scoff, 'scoff', 0.55, 0.5, 'V pengrajin mendengus mengejek'),
  sfx(T.s4.tag, 'alert_chime', 0.5, 1.0, 'V tag ruang hisap'),
  sfx(T.s5.shrink, 'swish', 0.5, 0.4, 'V pusaran mengecil setengah'),
  ...exprCues(),
];

const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const ms = t * 1000;
  const page = captionPageAt(t);
  if (!page) return null;
  const pageAge = ((ms - page.startMs) / 1000) * FPS;
  const pagePop = Math.min(1, Math.max(0, pageAge / 4));
  const pageScale = 0.86 + 0.14 * Math.sin((pagePop * Math.PI) / 2) + 0.05 * Math.sin(pagePop * Math.PI);

  return (
    <div style={{position: 'absolute', left: 40, right: 40, bottom: 340, display: 'flex', justifyContent: 'center', pointerEvents: 'none'}}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'baseline',
          columnGap: 26,
          rowGap: 6,
          transform: `scale(${pageScale})`,
          fontFamily: IMPACT,
          fontWeight: 900,
          fontSize: 94,
          lineHeight: 1.16,
          letterSpacing: 0.5,
        }}
      >
        {page.tokens.map((token, idx) => {
          const word = token.text.trim();
          const active = ms >= token.fromMs && ms < token.toMs;
          const wordAge = ((ms - token.fromMs) / 1000) * FPS;
          const wordPop = Math.min(1, Math.max(0, wordAge / 3));
          const wordScale = active ? 1.12 + 0.05 * Math.sin(wordPop * Math.PI) : 1;
          const wordY = active ? -6 : 0;

          return (
            <span
              key={`${page.startMs}-${idx}`}
              style={{
                display: 'inline-block',
                position: 'relative',
                zIndex: active ? 2 : 1,
                transform: `translateY(${wordY}px) scale(${wordScale})`,
                color: active ? '#ffd34d' : '#ffffff',
                WebkitTextStroke: '15px #000',
                paintOrder: 'stroke fill',
                textShadow: active
                  ? '0 10px 0 rgba(0,0,0,0.6), 0 0 20px rgba(255,211,77,0.45)'
                  : '0 8px 0 rgba(0,0,0,0.45)',
              }}
            >
              {word}
            </span>
          );
        })}
      </div>
    </div>
  );
};

export const Video: React.FC = () => {
  const f = useCurrentFrame();
  const black = f >= fr(HARD_CUT); // hard cut: layar hitam instan
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Audio src={staticFile('narasi_7.mp3')} volume={1} />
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
