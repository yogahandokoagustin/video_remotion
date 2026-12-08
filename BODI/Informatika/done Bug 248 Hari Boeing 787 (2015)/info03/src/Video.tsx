import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Scene1} from './scenes/Scene1';
import {Scene2} from './scenes/Scene2';
import {Scene3} from './scenes/Scene3';
import {Scene4} from './scenes/Scene4';
import {Scene5} from './scenes/Scene5';
import {Scene6} from './scenes/Scene6';
import {capAt} from './captions';
import {IMPACT} from './common';
import {FPS} from './utils';
import {C1_STAMP, C2_OFF, C3_BOOT_DONE, C3_FLIP, C5_FINAL, C5_STEPS, C5_STEP0, C5_STEP_GAP, C6_HARD_CUT, C6_PATCH, SCENE_T, TOTAL_FRAMES, c4Ticks, fr} from './timing';

const SCENES = [Scene1, Scene2, Scene3, Scene4, Scene5, Scene6];

/** Jadwal SFX per transisi/perubahan (detik global) — dibuat oleh scripts/make_sfx.py */
type Sfx = {at: number; file: string; vol: number; dur: number};
const sfx = (at: number, file: string, vol: number, dur: number): Sfx => ({at, file, vol, dur});
const S = SCENE_T;
export const SFX: Sfx[] = [
  // C1: dengung mesin jet idle + chime peringatan digital + stempel FAA
  sfx(0.0, 'jet_idle', 0.4, 8.0), sfx(0.35, 'alert_chime', 0.6, 1.0), sfx(C1_STAMP, 'door_thud', 0.6, 0.35), sfx(C1_STAMP + 0.1, 'alert_chime', 0.45, 1.0),
  // C2: dengung relay listrik -> empat debam 'power-off' berurutan
  sfx(S[1], 'synth_hum', 0.3, 9.5),
  ...[0, 1, 2, 3].map((k) => sfx(S[1] + C2_OFF + k * 0.2, 'door_thud', 0.7 - k * 0.05, 0.35)),
  // C3: toggle berat 'Clack!' -> chime reboot klasik
  sfx(S[2] + C3_FLIP, 'toggle_clack', 0.85, 0.4), sfx(S[2] + C3_BOOT_DONE, 'reboot_chime', 0.6, 1.8),
  // C4: hening 0.3 dtk -> tik elektronik makin rapat
  ...c4Ticks().map((t) => sfx(S[3] + t, 'tick', 0.3, 0.2)),
  // C5: klik gigi tiap angka -> klik terakhir -> buzzer 'Bzzzt!' + bip peringatan
  ...Array.from({length: C5_STEPS}, (_, k) => sfx(S[4] + C5_STEP0 + k * C5_STEP_GAP + 0.25, 'gear_click', 0.6, 0.15)),
  sfx(S[4] + C5_FINAL + 0.25, 'gear_click', 0.8, 0.15), sfx(S[4] + C5_FINAL + 0.5, 'error_buzzer', 0.7, 0.9), sfx(S[4] + C5_FINAL + 1.5, 'warn_beep', 0.5, 1.0),
  // C6: raungan jet lepas landas + 'Ding!' patch bersih -> hard cut hening
  sfx(S[5] + 0.3, 'jet_roar', 0.7, 4.5), sfx(S[5] + C6_PATCH, 'ding', 0.6, 1.2), sfx(S[5] + C6_PATCH + 0.1, 'chime_up', 0.4, 1.8),
];

const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const c = capAt(t);
  if (!c) return null;
  const age = (t - c.from) * FPS;
  const pop = Math.min(1, age / 4);
  const sc = 0.82 + 0.18 * Math.sin((pop * Math.PI) / 2) + 0.06 * Math.sin(pop * Math.PI);
  return (
    <div style={{position: 'absolute', left: 40, right: 40, bottom: 340, textAlign: 'center', pointerEvents: 'none'}}>
      <span
        style={{
          display: 'inline-block',
          transform: `scale(${sc})`,
          fontFamily: IMPACT,
          fontWeight: 900,
          fontSize: 104,
          lineHeight: 1.05,
          color: '#fff',
          WebkitTextStroke: '16px #000',
          paintOrder: 'stroke fill',
          textShadow: '0 8px 0 rgba(0,0,0,0.45)',
          letterSpacing: 1,
        }}
      >
        {c.text}
      </span>
    </div>
  );
};

export const Video: React.FC = () => {
  const f = useCurrentFrame();
  const black = f >= fr(C6_HARD_CUT); // hard cut: layar hitam instan
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Audio src={staticFile('narasi_3.mp3')} volume={1} />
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
      {SFX.map((s, i) => (
        <Sequence key={i} from={fr(s.at)} durationInFrames={Math.ceil(s.dur * FPS) + 2}>
          <Audio src={staticFile(`sfx/${s.file}.wav`)} volume={s.vol} />
        </Sequence>
      ))}
      {black && <AbsoluteFill style={{background: '#000'}} />}
    </AbsoluteFill>
  );
};
