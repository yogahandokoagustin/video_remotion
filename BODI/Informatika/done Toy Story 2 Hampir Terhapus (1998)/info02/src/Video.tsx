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
import {C2_CLICK, C2_FIRST, C2_GAP, C2_N, C3_EJECT, C3_PLUG, C4_PULSE, C5_DROP, C5_FALL, C6_HARD_CUT, ENTER_T, SCENE_T, TOTAL_FRAMES, fr, typeTimes} from './timing';

const SCENES = [Scene1, Scene2, Scene3, Scene4, Scene5, Scene6];

/** Jadwal SFX per transisi/perubahan (detik global) — dibuat oleh scripts/make_sfx.py */
type Sfx = {at: number; file: string; vol: number; dur: number};
const sfx = (at: number, file: string, vol: number, dur: number): Sfx => ({at, file, vol, dur});
const S = SCENE_T;
export const SFX: Sfx[] = [
  // C1: crash zoom + ketikan keyboard mekanik -> Enter dibanting -> alarm digital
  sfx(0.0, 'whoosh', 0.6, 1.2),
  ...typeTimes().map((t, i) => sfx(t, `key_${i % 3}`, 0.45, 0.1)),
  sfx(ENTER_T, 'enter_slam', 0.8, 0.4), sfx(ENTER_T + 0.25, 'alarm_blip', 0.5, 0.5), sfx(ENTER_T + 0.9, 'alarm_blip', 0.35, 0.5),
  // C2: klik mouse -> 'bloop-bloop' penghapusan file beruntun
  sfx(S[1] + C2_CLICK, 'mouse_click', 0.6, 0.12),
  ...Array.from({length: C2_N}, (_, k) => sfx(S[1] + C2_FIRST + k * C2_GAP, 'bloop', 0.55, 0.3)),
  // C3: whip-pan whoosh -> cabut kabel: power-down hum -> buzzer error keras
  sfx(S[2], 'whoosh_pan', 0.65, 0.7), sfx(S[2] + C3_PLUG, 'power_down', 0.6, 1.6), sfx(S[2] + C3_EJECT, 'error_buzzer', 0.65, 0.9),
  // C4: hening 0.3 dtk -> sub-bass drop + detak jam samar
  sfx(S[3] + C4_PULSE, 'sub_drop', 0.8, 1.6),
  ...Array.from({length: 7}, (_, k) => sfx(S[3] + 1.2 + k, 'tick', 0.28, 0.2)),
  // C5: slide whistle -> kelontang kayu hampa -> ding ironis
  sfx(S[4] + C5_DROP, 'slide_whistle', 0.55, 1.0), sfx(S[4] + C5_DROP + C5_FALL, 'wood_clatter', 0.5, 0.9), sfx(S[4] + C5_DROP + C5_FALL + 0.5, 'ding', 0.5, 1.2),
  // C6: klik sabuk pengaman -> hard disk berputar -> chime naik -> hard cut hening
  sfx(S[5] + 0.4, 'seatbelt_click', 0.6, 0.3), sfx(S[5] + 3.0, 'hdd_spin', 0.4, 2.4), sfx(S[5] + 5.6, 'chime_up', 0.55, 1.8),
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
      <Audio src={staticFile('narasi_1.mp3')} volume={1} />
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
