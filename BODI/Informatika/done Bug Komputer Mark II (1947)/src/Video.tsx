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
import {S4, S5, SCENE_T, TOTAL_FRAMES, fr, hitTimes} from './timing';

const SCENES = [Scene1, Scene2, Scene3, Scene4, Scene5, Scene6];

/** Jadwal SFX per transisi/perubahan (detik global) — dibuat oleh scripts/make_sfx.py */
type Sfx = {at: number; file: string; vol: number; dur: number};
const sfx = (at: number, file: string, vol: number, dur: number): Sfx => ({at, file, vol, dur});
const S = SCENE_T;
export const SFX: Sfx[] = [
  // C1: whoosh + klik relay -> desis listrik pada detik 03
  sfx(0.0, 'whoosh', 0.55, 1.2), sfx(0.2, 'relay_clicks', 0.5, 2.8), sfx(3.0, 'fizzle', 0.7, 1.3), sfx(8.3, 'pop', 0.4, 0.2),
  // C2: gemeresik kertas + langkah teredam + dengung synth tegang
  sfx(S[1], 'paper_rustle', 0.5, 1.8), sfx(S[1] + 0.2, 'footsteps', 0.35, 9.0), sfx(S[1], 'synth_hum', 0.18, 9.5),
  // C3: grendel logam -> klik senter + sting suspense
  sfx(S[2] + 0.12, 'latch_clank', 0.6, 0.7), sfx(S[2] + 1.0, 'flashlight_click', 0.6, 0.15), sfx(S[2] + 6.2, 'suspense_sting', 0.5, 1.6),
  // C4: hening 0.3 dtk -> Pop! + clack-clack ritmis pada tiap benturan kontak
  sfx(S[3] + 0.3, 'pop', 0.7, 0.2),
  ...hitTimes(S4.start, S4.period, 9.0).map((h) => sfx(S[3] + h - 0.02, 'clack', 0.5, 0.35)),
  // C5: whoosh wipe -> debam pintu + buzz listrik terputus tiap benturan
  sfx(S[4], 'whoosh_wipe', 0.55, 0.9),
  ...hitTimes(S5.start, S5.period, 11.5).flatMap((h) => [sfx(S[4] + h, 'door_thud', 0.6, 0.35), sfx(S[4] + h, 'buzz_cut', 0.35, 0.35)]),
  // C6: pinset, sobekan selotip, rana kamera -> hard cut hening
  sfx(S[5] + 2.0, 'clack', 0.22, 0.35), sfx(S[5] + 2.5, 'tape_tear', 0.5, 1.0), sfx(65.62, 'shutter', 0.7, 0.3),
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
  const flash = f >= fr(65.6) && f < fr(65.6) + 2; // kilat rana kamera
  const black = f >= fr(65.8); // hard cut: layar hitam instan
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Audio src={staticFile('narasi.mp3')} volume={1} />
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
      {flash && <AbsoluteFill style={{background: '#fff', opacity: 0.85}} />}
      {black && <AbsoluteFill style={{background: '#000'}} />}
    </AbsoluteFill>
  );
};
