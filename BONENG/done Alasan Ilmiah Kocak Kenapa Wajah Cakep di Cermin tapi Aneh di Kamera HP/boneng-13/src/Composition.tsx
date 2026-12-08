import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import type {Caption} from '@remotion/captions';
import captionsJson from './captions.json';
import {Captions} from './Captions';
import {BonengRig} from './rig/BonengRig';
import {BgBedroom, BgCompare, BgExplainer, BgSplit, BgSunny} from './scenes/Backgrounds';
import {ClipProps} from './scenes/Props';
import {CLIPS, SFX, sec} from './timeline';
import {C, FPS, PILL_TOP, TOTAL_FRAMES, W} from './theme';

const captions = captionsJson as Caption[];
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const XFADE = 6;

const Bg: React.FC<{clip: number; f: number}> = ({clip, f}) => {
  switch (clip) {
    case 0: return <BgSplit f={f} />;
    case 1: return <BgBedroom f={f} />;
    case 2: return <BgExplainer f={f} />;
    case 3: return <BgCompare f={f} />;
    case 4: return <BgSunny f={f} />;
    default: return <BgBedroom f={f} corner />;
  }
};

// floating pill badge rata tengah, anti-meluber (nowrap)
const Pill: React.FC<{text: string; t: number}> = ({text, t}) => {
  const s = clamp01(t * 6);
  const over = 1 + 0.08 * Math.sin(Math.min(1, t * 4) * Math.PI);
  return (
    <div style={{position: 'absolute', left: 0, top: PILL_TOP, width: W, display: 'flex', justifyContent: 'center', transform: `scale(${s * over})`}}>
      <div style={{whiteSpace: 'nowrap', background: C.pillRed, color: '#fff', fontFamily: 'sans-serif', fontWeight: 800, fontSize: 54, letterSpacing: 2, padding: '16px 52px', borderRadius: 999, border: '8px solid #8E1F1F', boxShadow: '0 8px 0 rgba(0,0,0,0.2)'}}>
        {text}
      </div>
    </div>
  );
};

export const BonengShort: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  const layers = CLIPS.map((c, i) => {
    const start = sec(c.start);
    const next = CLIPS[i + 1] ? sec(CLIPS[i + 1].start) : Infinity;
    const from = i === 0 ? 0 : start - XFADE;
    const visible = f >= from && f < next;
    const op = i === 0 ? 1 : clamp01((f - from) / XFADE);
    return {c, i, start, visible, op, t: (f - start) / fps};
  }).filter((l) => l.visible);

  // transisi seamless loop: kilat putih di awal & akhir
  const flashIn = f < 6 ? 1 - f / 6 : 0;
  const flashOut = f > TOTAL_FRAMES - 9 ? ((f - (TOTAL_FRAMES - 9)) / 9) * 0.9 : 0;

  return (
    <AbsoluteFill style={{backgroundColor: '#FFF1D6', overflow: 'hidden'}}>
      {layers.map((l) => <div key={`bg${l.i}`} style={{position: 'absolute', inset: 0, opacity: l.op}}><Bg clip={l.i} f={f} /></div>)}
      <BonengRig captions={captions} />
      {layers.map((l) => (
        <div key={`pr${l.i}`} style={{position: 'absolute', inset: 0, opacity: l.op}}>
          <ClipProps clip={l.i} f={f} t={Math.max(0, l.t)} />
          {l.c.pill && l.t >= 0 ? <Pill text={l.c.pill} t={l.t} /> : null}
        </div>
      ))}
      <Captions captions={captions} />
      <div style={{position: 'absolute', inset: 0, background: '#fff', opacity: Math.max(flashIn, flashOut), pointerEvents: 'none'}} />

      {/* narasi + SFX lucu di setiap transisi & ekspresi */}
      <Audio src={staticFile('narasi.mp3')} volume={1} />
      {SFX.map((s, i) => (
        <Sequence key={i} from={Math.round(s.t * FPS)} durationInFrames={FPS * 2}>
          <Audio src={staticFile(`sfx/${s.name}.wav`)} volume={s.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
