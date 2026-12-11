import React from 'react';
import {Img, staticFile} from 'remotion';
import {captions, FPS, TOTAL_FRAMES, type Arms, type Brows, type Eyes, type Gait} from './data';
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
  gait: Gait;
  stepPos: number; // lintasan kumulatif / STRIDE (siklus langkah menempel ke laju latar)
  sinceKey: number; // detik sejak keyframe ekspresi terakhir (untuk squash-stretch)
  scale: number;
  lean?: number; // kemiringan kepala tambahan (derajat)
  waveAmp?: number; // pengali ayunan lambaian (0 = tangan kaku)
  breathMul?: number; // pengali amplitudo napas
};

export const BonengRigCharacter: React.FC<Props> = ({frame, arms, eyes, brows, isWalking, gait, stepPos, sinceKey, scale, lean = 0, breathMul = 1, waveAmp = 1}) => {
  const t = frame / FPS;

  // napas mikro ~1,2% + kemiringan kepala ±2,2° + ayunan lengan halus
  const breath = 1 + 0.012 * breathMul * Math.sin((2 * Math.PI * t) / 2.4);
  const tilt = 2.2 * Math.sin((2 * Math.PI * t) / 3.1);
  const sway = isWalking ? 0 : 1.4 * Math.sin((2 * Math.PI * t) / 1.9 + 1);

  // siklus jalan 4 fase: kontak-kiri, lewat-kanan, kontak-kanan, lewat-kiri (lutut & siku selalu ditekuk)
  const phase = Math.floor(stepPos) % 4;
  const bounce = isWalking && gait !== 'robot' ? (phase % 2 ? -10 : 0) : isWalking ? (phase % 2 ? -4 : 0) : 0;
  const bodyImg = isWalking ? (['body_walk_left', 'body_walk_pass_right', 'body_walk_right', 'body_walk_pass_left'][phase]) : 'body_base';
  const armPrefix = gait === 'peace' ? 'arms_walk_peace_' : 'arms_walk_';
  const armImg = isWalking
    ? gait === 'robot'
      ? 'arms_walk_pass' // robot: siku tekuk kaku, tangan di saku, tidak berayun
      : `${armPrefix}${['left', 'pass', 'right', 'pass'][phase]}`
    : `arms_${arms}`;
  const robotTilt = isWalking && gait === 'robot' ? (phase % 2 ? 3 : -3) : 0;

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
        <div style={{...layer, transform: `scaleY(${breath}) rotate(${sway * 0.5 + (armImg === 'arms_wave' ? 14 * waveAmp * Math.sin(frame * 0.55) : 0)}deg)`, transformOrigin: armImg === 'arms_wave' ? '632px 590px' : '512px 560px'}}>
          <Img src={L(armImg)} style={layer} />
        </div>
        {/* L3–L6: kepala polos, mata, alis, mulut */}
        <div style={{...layer, transform: `translateY(${-(breath - 1) * 300 + headBob}px) rotate(${(isWalking && gait === 'robot' ? 0 : tilt) + headLean + robotTilt + lean}deg)`, transformOrigin: '512px 560px'}}>
          <Img src={L('head_base')} style={layer} />
          <Img src={L(`eyes_${eyeName}`)} style={layer} />
          <Img src={L(`brows_${brows}`)} style={layer} />
          <Img src={L(`mouth_${mouth}`)} style={layer} />
        </div>
      </div>
    </div>
  );
};
