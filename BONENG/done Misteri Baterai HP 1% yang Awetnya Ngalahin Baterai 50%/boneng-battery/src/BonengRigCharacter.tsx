import React from 'react';
import {Img, staticFile} from 'remotion';
import {captions, FPS, TOTAL_FRAMES, type Arms, type Brows, type Eyes} from './data';
import {wordToIndonesianVisemes} from './visemes';

const L = (name: string) => staticFile(`boneng-rig/${name}.png`);

/** semua aset rig dipakai di video -> daftar untuk preload */
export const RIG_FILES = [
  'body_base', 'body_walk_left', 'body_walk_right',
  'arms_idle', 'arms_wave', 'arms_peace', 'arms_point', 'arms_cheerful', 'arms_thinking',
  'head_base',
  'eyes_open', 'eyes_half', 'eyes_closed', 'eyes_happy_arc', 'eyes_surprised', 'eyes_wink',
  'brows_neutral', 'brows_raised', 'brows_cheerful',
  'mouth_smile', 'mouth_a', 'mouth_i', 'mouth_u', 'mouth_e', 'mouth_o', 'mouth_mbp',
].map(L);

const layer: React.CSSProperties = {position: 'absolute', left: 0, top: 0, width: 1024, height: 1024};

const mouthAt = (tSec: number): string => {
  const ms = tSec * 1000;
  const w = captions.find((c) => ms >= c.startMs && ms < c.endMs);
  if (!w) return 'smile';
  const seq = wordToIndonesianVisemes(w.text);
  const p = (ms - w.startMs) / Math.max(1, w.endMs - w.startMs);
  return seq[Math.min(seq.length - 1, Math.floor(p * seq.length))];
};

type Props = {
  frame: number;
  arms: Arms;
  eyes: Eyes;
  brows: Brows;
  isWalking: boolean;
  walkFrames: number; // frame berjalan yang sudah lewat (siklus langkah)
  sinceKey: number; // detik sejak keyframe ekspresi terakhir (untuk squash-stretch)
  scale: number;
};

export const BonengRigCharacter: React.FC<Props> = ({frame, arms, eyes, brows, isWalking, walkFrames, sinceKey, scale}) => {
  const t = frame / FPS;

  // napas mikro ~1,2% + kemiringan kepala ±2,2° + ayunan lengan halus
  const breath = 1 + 0.012 * Math.sin((2 * Math.PI * t) / 2.4);
  const tilt = 2.2 * Math.sin((2 * Math.PI * t) / 3.1);
  const sway = 1.4 * Math.sin((2 * Math.PI * t) / 1.9 + 1);

  // pantulan langkah
  const stepPhase = Math.floor(walkFrames / 6) % 4; // kiri, diam, kanan, diam
  const bounce = isWalking ? -9 * Math.abs(Math.sin((walkFrames / 12) * Math.PI)) : 0;
  const bodyImg = isWalking ? (['body_walk_left', 'body_base', 'body_walk_right', 'body_base'][stepPhase]) : 'body_base';

  // squash & stretch tiap pergantian ekspresi (boing)
  const k = Math.exp(-sinceKey * 9) * Math.cos(sinceKey * 38);
  const sy = 1 + 0.07 * k;
  const sx = 1 - 0.05 * k;

  // kedip deterministik: 4 frame tiap ~3,5 dtk (periode menyesuaikan durasi agar loop mulus)
  const period = TOTAL_FRAMES / 10;
  const inBlink = ((frame % period) + period) % period >= period - 4;
  const eyeName = inBlink && (eyes === 'open' || eyes === 'half') ? 'closed' : eyes;

  const mouth = mouthAt(t);
  const speaking = mouth !== 'smile';
  const headBob = speaking ? 3 * Math.sin((2 * Math.PI * t) / 0.3) : 0;
  const headLean = eyes === 'surprised' ? -1.5 : eyes === 'closed' && arms === 'wave' ? 7 : 0;

  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1024, height: 1024, transform: `scale(${scale})`, transformOrigin: '0 0'}}>
      <div style={{...layer, transform: `translateY(${bounce}px) scale(${sx}, ${sy})`, transformOrigin: '512px 990px'}}>
        {/* L1: tubuh + siklus kaki */}
        <div style={{...layer, transform: `scaleY(${breath})`, transformOrigin: '512px 990px'}}>
          <Img src={L(bodyImg)} style={layer} />
        </div>
        {/* L2: lengan (6 pose) */}
        <div style={{...layer, transform: `scaleY(${breath}) rotate(${sway * 0.5}deg)`, transformOrigin: '512px 614px'}}>
          <Img src={L(`arms_${arms}`)} style={layer} />
        </div>
        {/* L3–L6: kepala polos, mata, alis, mulut */}
        <div style={{...layer, transform: `translateY(${-(breath - 1) * 300 + headBob}px) rotate(${tilt + headLean}deg)`, transformOrigin: '512px 560px'}}>
          <Img src={L('head_base')} style={layer} />
          <Img src={L(`eyes_${eyeName}`)} style={layer} />
          <Img src={L(`brows_${brows}`)} style={layer} />
          <Img src={L(`mouth_${mouth}`)} style={layer} />
        </div>
      </div>
    </div>
  );
};
