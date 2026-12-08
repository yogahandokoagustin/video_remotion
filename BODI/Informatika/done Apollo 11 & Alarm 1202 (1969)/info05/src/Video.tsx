import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Scene1} from './scenes/Scene1';
import {Scene2} from './scenes/Scene2';
import {Scene3} from './scenes/Scene3';
import {Scene4} from './scenes/Scene4';
import {Scene5} from './scenes/Scene5';
import {Scene6} from './scenes/Scene6';
import {Captions} from './CaptionOverlay';
import {FPS} from './utils';
import {EXPR, HARD_CUT, Kind, SCENE_T, T, TOTAL_FRAMES, fr} from './timing';
import {Sfx, SfxLayer, sfx} from './SfxLayer';

const SCENES = [Scene1, Scene2, Scene3, Scene4, Scene5, Scene6];
const S = SCENE_T;

/** Ekspresi -> SFX (aturan skill: setiap perubahan ekspresi/pose Bodi = SFX). */
const EXPR_SFX: Record<Kind, [string, number][]> = {
  pop: [['pop', 0.5]],
  surprised: [['shock_sting', 0.7], ['boing', 0.45]],
  think: [['think_hmm', 0.5]],
  wink: [['sparkle', 0.5]],
  happy: [['sparkle', 0.5], ['chime_up', 0.3]],
  cheer: [['chime_up', 0.5]],
  point: [['swish', 0.6], ['tick', 0.4]],
  angry: [['steam_growl', 0.65]],
};
const exprCues = (): Sfx[] => EXPR.flatMap((e) => EXPR_SFX[e.kind].map(([f, v], i) => sfx(e.t + i * 0.05, f, v, 1.0, `E ${e.label}`)));

/** Transisi: tiap awal klip (kecuali C1 yang punya SFX IN) dan SFX sesuai storyboard. */
const transCues = (): Sfx[] => [
  sfx(S[1], 'thread_pull', 0.5, 0.9, 'T C2 masuk: tarikan benang logam'), sfx(S[1], 'retro_pulse', 0.35, 1.2, 'T C2 masuk: pulsa synth retro'),
  sfx(S[2], 'radar_click', 0.6, 0.1, 'T C3 masuk: klik radar'), sfx(S[2] + 0.12, 'radar_click', 0.6, 0.1, 'T C3 masuk: klik radar'), sfx(S[2] + 0.24, 'radar_click', 0.6, 0.1, 'T C3 masuk: klik radar'),
  sfx(S[3] + 0.3, 'toggle_clack', 0.75, 0.4, 'T C4 masuk: hening 0,3 dtk lalu relay Lock!'), sfx(S[3] + 0.35, 'calm_chime', 0.5, 1.6, 'T C4 masuk: chime tenang'),
  sfx(S[4], 'paper_swipe', 0.6, 0.45, 'T C5 masuk: swipe kertas'), sfx(S[4] + 0.05, 'whoosh', 0.4, 1.2, 'T C5 masuk: whoosh'),
  sfx(S[5], 'whoosh_wipe', 0.5, 0.9, 'T C6 masuk: whoosh'), sfx(S[5] + 0.1, 'calm_chime', 0.4, 1.6, 'T C6 masuk: chime DSKY stabil'),
];

/**
 * CUE SHEET SFX. Kolom `why`: T = transisi, E = ekspresi/pose, V = perubahan visual.
 */
export const SFX: Sfx[] = [
  // ===== C1 Push-in DSKY =====
  sfx(0.0, 'master_alarm', 0.55, 0.5, 'T C1 masuk: master alarm beep'),
  sfx(0.0, 'thruster_rumble', 0.45, 6.0, 'T C1 masuk: dengung thruster roket'),
  sfx(0.05, 'whoosh', 0.55, 1.2, 'T C1 masuk: push-in cepat'),
  sfx(T.s1.fuel, 'tick', 0.5, 0.2, 'V gauge bahan bakar 25 dtk'), sfx(T.s1.fuel + 0.15, 'alert_chime', 0.45, 1.0, 'V gauge bahan bakar 25 dtk'),
  ...[0, 1, 2].map((k) => sfx(T.s1.alarm + k * 0.5, 'master_alarm', 0.7, 0.5, 'V DSKY 1202 berkedip')),
  sfx(T.s1.hand, 'thread_pull', 0.4, 0.9, 'V Tag RAJUTAN TANGAN'),
  // ===== C2..C6 transisi =====
  ...transCues(),
  // ===== C2 Core rope =====
  ...T.s2.thread.map((t) => sfx(t, 'thread_pull', 0.45, 0.9, 'V kawat menembus ring ferrite')),
  sfx(T.s2.kb, 'tick', 0.4, 0.2, 'V tag 4 KB'), sfx(T.s2.surprised + 0.1, 'tick', 0.4, 0.2, 'V tag 36.000 KATA'),
  // ===== C3 Radar & CPU =====
  ...Array.from({length: 18}, (_, k) => sfx(T.s3.radar + k * 0.32, 'radar_click', 0.4, 0.1, 'V klik radar berputar')),
  ...[0, 1, 2, 3, 4].map((k) => sfx(T.s3.flash0 + k * T.s3.flashGap, 'master_alarm', 0.75, 0.5, `V alarm 1202 kilat ke-${k + 1}`)),
  // ===== C4 Penjadwalan prioritas =====
  sfx(T.s4.lock1, 'toggle_clack', 0.8, 0.4, 'V gerbang prioritas terkunci'), sfx(T.s4.lock1 + 0.2, 'calm_chime', 0.45, 1.6, 'V tugas radar dibuang dengan rapi'),
  // ===== C5 Koki =====
  sfx(T.s5.sizzle, 'sizzle', 0.3, 5.0, 'V wajan mendesis'), sfx(T.s5.flame, 'flame_whoomp', 0.7, 0.9, 'V api di wajan menyala'),
  sfx(T.s5.swipe, 'paper_swipe', 0.65, 0.45, 'V koki menyapu slip pesanan'), sfx(T.s5.ding, 'ding', 0.55, 1.2, 'V ding positif (prioritas aman)'),
  // ===== C6 Pendaratan =====
  sfx(T.s6.proceed, 'thruster_rumble', 0.4, 6.0, 'V roket pendarat mengecil'),
  sfx(T.s6.touch, 'psst', 0.7, 0.8, 'V mesin mati: Psst!'), sfx(T.s6.touch + 0.25, 'quindar_beep', 0.6, 0.3, 'V Quindar beep'),
  // ===== Ekspresi =====
  ...exprCues(),
];

export const Video: React.FC = () => {
  const f = useCurrentFrame();
  const black = f >= fr(HARD_CUT); // hard cut: layar hitam instan
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Audio src={staticFile('narasi_5.mp3')} volume={1} />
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
