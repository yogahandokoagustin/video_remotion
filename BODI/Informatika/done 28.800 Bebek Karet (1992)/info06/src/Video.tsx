import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Scene1} from './scenes/Scene1';
import {Scene2} from './scenes/Scene2';
import {Scene3} from './scenes/Scene3';
import {Scene4} from './scenes/Scene4';
import {Scene5} from './scenes/Scene5';
import {Scene6} from './scenes/Scene6';
import {pageAt} from './captions';
import {FPS} from './utils';
import {EXPR, HARD_CUT, Kind, SCENE_T, T, TOTAL_FRAMES, fr} from './timing';
import {Sfx, SfxLayer, sfx} from './SfxLayer';

const SCENES = [Scene1, Scene2, Scene3, Scene4, Scene5, Scene6];
const S = SCENE_T;

/** Ekspresi -> SFX [file, volume, offset detik]. Sesuai kolom "Pose & Ekspresi" storyboard. */
const EXPR_SFX: Record<Kind, [string, number, number][]> = {
  wide: [['shocked_gasp', 0.8, 0], ['duck_squeak', 0.7, 0.32]],
  point: [['swish', 0.5, 0.05]],
  focus: [['pen_scribble', 0.5, 0.05]],
  nod: [['hm_nod', 0.6, 0]],
  pickup: [['swish', 0.5, 0], ['duck_squeak', 0.45, 0.18]],
  raise: [['eyebrow_pop', 0.75, 0]],
  blink: [['deadpan_blink', 0.6, 0]],
  glint: [['glint_chime', 0.6, 0]],
  toss: [['swish', 0.5, 0]],
  idea: [['lightbulb_ding', 0.7, 0], ['confetti_scatter', 0.6, 0.06]],
  fold: [['swish', 0.45, 0]],
  smirk: [['smirk_click', 0.8, 0]],
};
const exprCues = (): Sfx[] => EXPR.flatMap((e) => EXPR_SFX[e.kind].map(([f, v, o]) => sfx(e.t + o, f, v, 1.6, `E ${e.label}`)));

/**
 * CUE SHEET SFX. `why`: T = transisi, E = ekspresi/pose, V = perubahan visual.
 * Transisi sesuai storyboard: C1 ocean storm whoosh; C2 wave splash pan; C3 whip-pan; C4 hening 0.3 dtk + sub-bass drop;
 * C5 swoosh wipe; C6 ping-ping-ping peta -> hard cut hening.
 */
export const SFX: Sfx[] = [
  sfx(0.0, 'ocean_storm_whoosh', 0.85, 2.2, 'T C1 masuk: whoosh badai laut'),
  sfx(0.0, 'storm_rumble', 0.35, 8.0, 'V badai bergemuruh'),
  sfx(S[1], 'wave_splash', 0.8, 1.2, 'T C2 masuk: percikan ombak (pan)'),
  sfx(S[2], 'whoosh_pan', 0.7, 0.7, 'T C3 masuk: whip-pan'), sfx(S[2] + 0.05, 'whoosh', 0.4, 1.2, 'T C3 masuk: whip-pan'),
  sfx(S[3] + T.s4.silence, 'sub_drop', 0.85, 1.6, 'T C4 masuk: hening 0,3 dtk lalu sub-bass drop'),
  sfx(S[4], 'whoosh_wipe', 0.6, 0.9, 'T C5 masuk: swoosh wipe'), sfx(S[4] + 0.05, 'swish', 0.5, 0.4, 'T C5 masuk: swoosh wipe'),
  ...[0, 1, 2].map((k) => sfx(S[5] + k * 0.15, 'map_ping', 0.7 - k * 0.08, 0.5, 'T C6 masuk: ping-ping-ping peta')),
  // visual
  sfx(T.s1.tag, 'tick', 0.45, 0.2, 'V tag 28.800'),
  sfx(T.s2.note, 'tick', 0.4, 0.2, 'V angka 28.800 tertulis di clipboard'),
  sfx(T.s3.laugh, 'laugh_haha', 0.5, 1.4, 'V pengawas tertawa'),
  ...[0, 1, 2].map((k) => sfx(T.s4.buoys + k * 0.3, 'tick', 0.3, 0.2, 'V tiga pelampung riset berkedip')),
  sfx(T.s5.arrows, 'calm_chime', 0.5, 1.6, 'V panah arus cyan muncul'),
  ...T.s6.pin.map((t, i) => sfx(t, 'map_ping', 0.6, 0.5, `V pin bebek ke-${i + 1} muncul`)),
  ...exprCues(),
];

const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const currentTimeMs = (frame / fps) * 1000;
  const page = pageAt(currentTimeMs);
  if (!page) return null;

  const pageFrame = Math.max(0, Math.round(((currentTimeMs - page.startMs) / 1000) * fps));
  const enter = spring({
    frame: pageFrame,
    fps,
    config: {damping: 18, stiffness: 260, mass: 0.5},
  });
  const pageScale = interpolate(enter, [0, 1], [0.9, 1]);

  return (
    <div
      style={{
        position: 'absolute',
        left: 50,
        right: 50,
        bottom: 330,
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'baseline',
        columnGap: 38,
        rowGap: 14,
        pointerEvents: 'none',
        scale: String(pageScale),
      }}
    >
      {page.tokens.map((token, i) => {
        const isActive = currentTimeMs >= token.fromMs && currentTimeMs < token.toMs;
        const wordAgeMs = Math.max(0, currentTimeMs - token.fromMs);
        const wordScale = isActive
          ? interpolate(wordAgeMs, [0, 70], [1.02, 1.12], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          : 1;
        const wordLift = isActive
          ? interpolate(wordAgeMs, [0, 70], [0, -6], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          : 0;

        return (
          <span
            key={`${page.startMs}-${i}`}
            style={{
              display: 'inline-block',
              position: 'relative',
              zIndex: isActive ? 2 : 1,
              fontFamily: "'Arial Black','Segoe UI',sans-serif",
              fontWeight: 900,
              fontSize: 80,
              lineHeight: 1.15,
              color: isActive ? '#FFD60A' : '#FFFFFF',
              WebkitTextStroke: '14px #000',
              paintOrder: 'stroke fill',
              textShadow: isActive
                ? '0 10px 22px rgba(255, 214, 10, 0.45), 0 8px 0 rgba(0,0,0,0.55)'
                : '0 8px 0 rgba(0,0,0,0.45)',
              scale: String(wordScale),
              translate: `0px ${wordLift}px`,
            }}
          >
            {token.text.trimStart()}
          </span>
        );
      })}
    </div>
  );
};

export const Video: React.FC = () => {
  const f = useCurrentFrame();
  const black = f >= fr(HARD_CUT); // hard cut: layar hitam instan
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Audio src={staticFile('narasi_6.mp3')} volume={1} />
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
