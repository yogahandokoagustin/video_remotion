import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import type {Caption} from '@remotion/captions';
import {RIG_LEFT, RIG_SIZE, RIG_TOP} from '../theme';
import {CLIPS, sec} from '../timeline';
import {visemeAt} from '../visemes';
import {ArmsLayer, BodyLayer, BrowsLayer, EyesLayer, HeadLayer, MouthLayer, type ArmsPose} from './layers';

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

// semua beat berurutan (rata) untuk mencari konfigurasi aktif
const BEATS = CLIPS.flatMap((c) => c.beats);

export const BonengRig: React.FC<{captions: Caption[]}> = ({captions}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  let bi = 0;
  BEATS.forEach((b, i) => {
    if (frame >= sec(b.at)) bi = i;
  });
  const beat = BEATS[bi];
  const prev = BEATS[Math.max(0, bi - 1)];
  const beatStart = sec(beat.at);
  const since = frame - beatStart;

  // pop/boing di setiap pergantian ekspresi
  const s = spring({frame: since, fps, config: {damping: 7, stiffness: 190, mass: 0.6}});
  const pop = bi === 0 && since < 0 ? 0 : 1 - s;
  const sy = 1 + 0.075 * pop;
  const sx = 1 - 0.045 * pop;

  // gerak hidup: napas, miring kepala, ayun lengan
  const breath = 1 + 0.012 * Math.sin((2 * Math.PI * frame) / 72);
  const tilt = 2.2 * Math.sin((2 * Math.PI * frame) / 90);
  const sway = 1.2 * Math.sin((2 * Math.PI * frame) / 84 + 1);

  // kedip deterministik: 4 frame setiap 105 frame (hanya mata bulat)
  const blinking = frame % 105 >= 101;
  const eyes = beat.eyes === 'open' && blinking ? 'closed' : beat.eyes;

  const mouth = visemeAt(captions, (frame / fps) * 1000);
  const fade = clamp01(since / 5);
  const fx = 512, fy = 1005;

  return (
    <div style={{position: 'absolute', left: RIG_LEFT, top: RIG_TOP, width: RIG_SIZE, height: RIG_SIZE}}>
      <svg viewBox="0 0 1024 1024" width={RIG_SIZE} height={RIG_SIZE} style={{overflow: 'visible'}}>
        <ellipse cx={512} cy={1006} rx={230} ry={24} fill="rgba(60,30,10,0.22)" />
        <g transform={`translate(${fx} ${fy}) scale(${sx * 1} ${sy * breath}) translate(${-fx} ${-fy})`}>
          <BodyLayer />
          <g transform={`rotate(${sway} 512 676)`}>
            {fade < 1 && prev.arms !== beat.arms ? (
              <g opacity={1 - fade}><ArmsLayer pose={prev.arms as ArmsPose} /></g>
            ) : null}
            <g opacity={prev.arms !== beat.arms ? fade : 1}><ArmsLayer pose={beat.arms} /></g>
          </g>
          <g transform={`rotate(${tilt} 512 640)`}>
            <HeadLayer />
            <EyesLayer kind={eyes} />
            <BrowsLayer kind={beat.brows} />
            <MouthLayer v={mouth} />
          </g>
        </g>
      </svg>
    </div>
  );
};
