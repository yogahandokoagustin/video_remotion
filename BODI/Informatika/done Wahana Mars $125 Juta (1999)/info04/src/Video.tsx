import React from 'react';
import {AbsoluteFill, Audio, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Scene1} from './scenes/Scene1';
import {Scene2} from './scenes/Scene2';
import {Scene3} from './scenes/Scene3';
import {Scene4} from './scenes/Scene4';
import {Scene5} from './scenes/Scene5';
import {Scene6} from './scenes/Scene6';
import {CAPTION_PAGES, type CaptionPage} from './captions';
import {IMPACT} from './common';
import {FPS} from './utils';
import {HARD_CUT, S1, S2, S3, S4, S5, S6, SCENE_T, TOTAL_FRAMES, fr} from './timing';
import {Sfx, SfxLayer, sfx} from './SfxLayer';

const SCENES = [Scene1, Scene2, Scene3, Scene4, Scene5, Scene6];
const S = SCENE_T;
const hash = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

/**
 * CUE SHEET SFX (aturan skill: SETIAP transisi + SETIAP perubahan ekspresi/pose Bodi = 1 cue).
 * Kolom `why`: T = transisi, E = ekspresi/pose, V = perubahan visual.
 */
export const SFX: Sfx[] = [
  // ===== C1 Orbital push-in =====
  sfx(0.0, 'space_whoosh', 0.7, 2.0, 'T C1 masuk: whoosh ruang angkasa'),
  sfx(1.0, 'atmos_crackle', 0.4, 6.0, 'V gesekan atmosfer, percikan'),
  sfx(S1.popIn, 'pop', 0.5, 0.2, 'E Bodi muncul (pop-in porthole)'),
  sfx(S1.surprise, 'shock_sting', 0.7, 0.7, 'E Bodi Surprised'), sfx(S1.surprise + 0.05, 'boing', 0.5, 0.55, 'E Bodi Surprised (boing)'),
  sfx(S1.price, 'alert_chime', 0.55, 1.0, 'V angka $125 juta muncul'),
  // ===== C2 Ruang kontrol =====
  sfx(S[1], 'whoosh', 0.55, 1.2, 'T cut ke C2'),
  ...[0, 1, 2, 3, 4].map((k) => sfx(S[1] + 0.2 + k * S2.ping, 'sonar_ping', 0.5 - k * 0.04, 1.6, 'V sonar ping lintasan')),
  ...Array.from({length: 26}, (_, k) => sfx(S[1] + 0.6 + k * 0.36 + hash(k) * 0.2, `key_${k % 3}`, 0.12, 0.1, 'V obrolan keyboard')),
  sfx(S[1] + S2.point, 'swish', 0.6, 0.35, 'E Bodi Pointing'), sfx(S[1] + S2.point + 0.15, 'tick', 0.4, 0.2, 'E Pointing penegas'),
  sfx(S[1] + S2.wink, 'sparkle', 0.5, 0.9, 'E Bodi Happy/Wink'),
  // ===== C3 Telemetri =====
  sfx(S[2], 'whoosh', 0.55, 1.2, 'T zoom-in ke layar telemetri'),
  sfx(S[2] + S3.cross, 'alarm_beep3', 0.65, 1.0, 'V kurva melewati garis 80 km'), sfx(S[2] + S3.cross, 'shock_sting', 0.6, 0.7, 'E Bodi Surprised'),
  sfx(S[2] + S3.flat, 'static_burst', 0.7, 0.9, 'V sinyal flatline: statik'), sfx(S[2] + S3.flat + 0.1, 'steam_growl', 0.65, 1.3, 'E Bodi Angry (uap telinga)'),
  // ===== C4 Pipa data =====
  sfx(S[3], 'whoosh_pan', 0.5, 0.7, 'T masuk C4 (X-ray)'),
  ...Array.from({length: 11}, (_, k) => sfx(S[3] + S4.popStart + k * S4.popGap, k % 2 ? 'data_pop_b' : 'data_pop_a', 0.5, 0.2, 'V angka melewati pipa tanpa label')),
  sfx(S[3] + S4.think, 'think_hmm', 0.5, 0.9, 'E Bodi Thinking'),
  // ===== C5 GPS =====
  sfx(S[4], 'gps_chime', 0.6, 1.2, 'T masuk C5 + chime GPS'),
  sfx(S[4] + S5.wide, 'shock_sting', 0.55, 0.7, 'E Bodi baca "100 cm" (mata melebar)'), sfx(S[4] + S5.wide + 0.05, 'boing', 0.45, 0.55, 'E melebar (boing)'),
  sfx(S[4] + S5.screech, 'tire_screech', 0.65, 0.9, 'V mobil belok terlalu cepat'), sfx(S[4] + S5.thud, 'metal_thud', 0.75, 0.6, 'V benturan logam'),
  // ===== C6 Loss of signal =====
  sfx(S[5], 'whoosh_wipe', 0.5, 0.9, 'T masuk C6'),
  sfx(S[5] + S6.los - 1.3, 'sonar_ping', 0.35, 1.6, 'V gelombang radio mengecil'), sfx(S[5] + S6.los - 0.6, 'sonar_ping', 0.25, 1.6, 'V gelombang radio mengecil'),
  sfx(S[5] + S6.los, 'radio_static_desc', 0.7, 1.6, 'V sinyal radio menurun'), sfx(S[5] + S6.los + 0.9, 'flatline_tone', 0.4, 2.6, 'V nada flatline (LOSS OF SIGNAL)'),
  sfx(S[5] + S6.sad, 'sad_trombone', 0.55, 1.8, 'E Bodi sedih'),
];

const CaptionPageView: React.FC<{page: CaptionPage}> = ({page}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const currentTimeMs = page.startMs + (frame / fps) * 1000;
  const enter = spring({
    frame,
    fps,
    config: {damping: 16, stiffness: 280, mass: 0.55},
    durationInFrames: 6,
  });
  const pageScale = 0.86 + 0.14 * enter;

  return (
    <div
      style={{
        position: 'absolute',
        left: 48,
        right: 48,
        bottom: 340,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'baseline',
          columnGap: 36,
          rowGap: 10,
          transform: `scale(${pageScale})`,
        }}
      >
        {page.tokens.map((token, idx) => {
          const isActive = currentTimeMs >= token.fromMs && currentTimeMs < token.toMs;
          const wordFrame = Math.max(0, ((currentTimeMs - token.fromMs) / 1000) * fps);
          const wordSpring = isActive
            ? spring({
                frame: wordFrame,
                fps,
                config: {damping: 11, stiffness: 320, mass: 0.45},
              })
            : 0;
          const wordScale = isActive ? 1 + 0.14 * wordSpring : 1;
          const wordLift = isActive ? -6 * wordSpring : 0;

          return (
            <span
              key={`${token.fromMs}_${idx}`}
              style={{
                display: 'inline-block',
                position: 'relative',
                zIndex: isActive ? 2 : 1,
                transform: `translateY(${wordLift}px) scale(${wordScale})`,
                transformOrigin: 'center bottom',
                fontFamily: IMPACT,
                fontWeight: 900,
                fontSize: 104,
                lineHeight: 1.05,
                color: isActive ? '#ffd34d' : '#ffffff',
                WebkitTextStroke: '16px #000',
                paintOrder: 'stroke fill',
                textShadow: isActive
                  ? '0 8px 0 rgba(0,0,0,0.55), 0 0 24px rgba(255,211,77,0.45)'
                  : '0 8px 0 rgba(0,0,0,0.45)',
                letterSpacing: 1,
              }}
            >
              {token.text.trim().toUpperCase()}
            </span>
          );
        })}
      </div>
    </div>
  );
};

const Captions: React.FC = () => {
  const {fps} = useVideoConfig();
  const hardCutMs = HARD_CUT * 1000;

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {CAPTION_PAGES.map((page, index) => {
        if (page.startMs >= hardCutMs) {
          return null;
        }
        const nextPage = CAPTION_PAGES[index + 1];
        const endMs = Math.min(hardCutMs, nextPage ? nextPage.startMs : page.endMs);
        const startFrame = Math.round((page.startMs / 1000) * fps);
        const endFrame = Math.round((endMs / 1000) * fps);
        const durationInFrames = Math.max(1, endFrame - startFrame);

        return (
          <Sequence
            key={`${page.startMs}_${index}`}
            from={startFrame}
            durationInFrames={durationInFrames}
            layout="none"
          >
            <CaptionPageView page={page} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

export const Video: React.FC = () => {
  const f = useCurrentFrame();
  const black = f >= fr(HARD_CUT); // hard cut: layar hitam instan
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Audio src={staticFile('narasi_4.mp3')} volume={1} />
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
