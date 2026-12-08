import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Background} from './Background';
import {BonengRigCharacter} from './BonengRigCharacter';
import {Captions} from './Captions';
import {Prop} from './Prop';
import {dimAt, FPS, keys, sfx, TOTAL_FRAMES} from './data';

const FONT_FACE = `@font-face{font-family:'Poppins';font-weight:700;src:url('${staticFile('fonts/Poppins-Bold.ttf')}') format('truetype');}`;
const CHAR_SCALE = 0.66;

const keyIndexAt = (t: number) => {
  let idx = 0;
  for (let i = 0; i < keys.length; i++) if (keys[i].t <= t) idx = i;
  return idx;
};
const propStart = (idx: number) => {
  let i = idx;
  while (i > 0 && keys[i - 1].prop === keys[idx].prop && keys[i - 1].badge === keys[idx].badge) i--;
  return keys[i].t;
};

// frame berjalan yang sudah terakumulasi (untuk siklus langkah & scroll latar yang loop mulus)
const walkedFrames = (frame: number) => {
  let n = 0;
  for (let f = 0; f < frame; f++) if (keys[keyIndexAt(f / FPS)].walking) n++;
  return n;
};
const TOTAL_WALK = walkedFrames(TOTAL_FRAMES);

export const BonengVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const idx = keyIndexAt(t);
  const k = keys[idx];
  const sinceKey = t - k.t;
  const walked = walkedFrames(frame);
  const progress = TOTAL_WALK ? walked / TOTAL_WALK : 0;

  // pop pill badge tiap ganti
  const bt = t - propStart(idx);
  const badgePop = 1 + 0.16 * Math.exp(-bt * 11) * Math.cos(bt * 30);

  return (
    <AbsoluteFill style={{backgroundColor: '#FBC38A', overflow: 'hidden'}}>
      <style>{FONT_FACE}</style>

      <Background progress={progress} dim={dimAt(t)} />

      {/* floating pill badge — rata tengah, nowrap */}
      <div style={{position: 'absolute', top: 62, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <div
          style={{
            whiteSpace: 'nowrap', fontFamily: "'Poppins', Arial, sans-serif", fontWeight: 700, fontSize: 30, color: '#fff',
            background: '#E5383B', border: '5px solid #8F1D21', borderRadius: 999, padding: '8px 30px',
            boxShadow: '0 6px 0 rgba(0,0,0,0.18)', transform: `scale(${badgePop})`,
          }}
        >
          {k.badge}
        </div>
      </div>

      <Prop kind={k.prop} t={t} lt={t - propStart(idx)} />

      {/* Boneng — tengah bawah */}
      <div style={{position: 'absolute', left: (720 - 1024 * CHAR_SCALE) / 2, top: 417, width: 1024 * CHAR_SCALE, height: 1024 * CHAR_SCALE}}>
        <BonengRigCharacter
          frame={frame} arms={k.arms} eyes={k.eyes} brows={k.brows} isWalking={k.walking}
          walkFrames={walked} sinceKey={sinceKey} scale={CHAR_SCALE}
        />
      </div>

      <Captions />

      {/* audio: narasi + SFX lucu */}
      <Audio src={staticFile('narasi.mp3')} />
      {sfx.map((s, i) => (
        <Sequence key={i} from={Math.round(s.t * FPS)} durationInFrames={Math.ceil(0.9 * FPS)}>
          <Audio src={staticFile(`sfx/${s.file}.wav`)} volume={s.vol} playbackRate={s.rate ?? 1} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
