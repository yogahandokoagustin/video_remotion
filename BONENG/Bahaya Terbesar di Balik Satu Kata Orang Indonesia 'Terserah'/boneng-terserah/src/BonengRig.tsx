import React from 'react';
import {Img, staticFile} from 'remotion';
import {CAPTIONS} from './data';
import {FPS} from './utils';

export type ArmPose = 'idle' | 'wave' | 'peace' | 'point' | 'cheerful' | 'thinking';
export type EyeKind = 'open' | 'half' | 'closed' | 'happy_arc' | 'surprised' | 'wink';
export type BrowKind = 'neutral' | 'raised' | 'cheerful';
export type Viseme = 'smile' | 'a' | 'i' | 'u' | 'e' | 'o' | 'mbp';

/** Petakan huruf kata bahasa Indonesia ke urutan viseme: a, i/y, u/w, e, o, dan bilabial m/b/p. */
export const wordToIndonesianVisemes = (word: string): Viseme[] => {
  const w = word.toLowerCase().replace(/[^a-z]/g, '');
  const out: Viseme[] = [];
  for (const ch of w) {
    let v: Viseme | null = null;
    if (ch === 'a') v = 'a';
    else if (ch === 'i' || ch === 'y') v = 'i';
    else if (ch === 'u' || ch === 'w') v = 'u';
    else if (ch === 'e') v = 'e';
    else if (ch === 'o') v = 'o';
    else if (ch === 'm' || ch === 'b' || ch === 'p') v = 'mbp';
    if (v && out[out.length - 1] !== v) out.push(v);
  }
  return out.length ? out : ['e'];
};

/** Viseme aktif pada waktu t (ms): mengikuti kata yang sedang diucapkan, kembali ke senyum saat jeda. */
export const visemeAt = (tMs: number): Viseme => {
  const c = CAPTIONS.find((k) => tMs >= k.startMs && tMs < k.endMs);
  if (!c) return 'smile';
  const seq = wordToIndonesianVisemes(c.text);
  const p = (tMs - c.startMs) / Math.max(1, c.endMs - c.startMs);
  return seq[Math.min(seq.length - 1, Math.floor(p * seq.length))];
};

const L: React.CSSProperties = {position: 'absolute', left: 0, top: 0, width: 1024, height: 1024};
const layer = (name: string) => <Img src={staticFile(`boneng-rig/${name}.png`)} style={L} />;

/**
 * Rig 6-lapisan Boneng (1024x1024, PNG transparan), ditumpuk dari belakang ke depan:
 * 1 tubuh+kaki, 2 lengan, 3 kepala polos, 4 mata, 5 alis, 6 mulut viseme.
 * (x, y) = titik tengah-atas kanvas 1024 pada layar; s = skala.
 */
export const BonengRigCharacter: React.FC<{
  x: number; y: number; s?: number; frame: number; globalFrame: number;
  arms?: ArmPose; eyes?: EyeKind; brows?: BrowKind; isWalking?: boolean; flip?: number; shake?: number; talking?: boolean; isSwaying?: boolean; lean?: number; mouthOverride?: Viseme; tremble?: number; flush?: number; yOffset?: number; headTilt?: number;
}> = ({x, y, s = 1, frame, globalFrame, arms = 'idle', eyes = 'open', brows = 'neutral', isWalking = false, flip = 1, shake = 0, talking = true, isSwaying = false, lean = 0, mouthOverride, tremble = 0, flush = 0, yOffset = 0, headTilt = 0}) => {
  const tMs = (globalFrame / FPS) * 1000;
  const blink = frame % 105 >= 100 && frame % 105 < 104 && (eyes === 'open' || eyes === 'half');
  const eye: EyeKind = blink ? 'closed' : eyes;
  const mouth: Viseme = mouthOverride ?? (talking ? visemeAt(tMs) : 'smile');
  const trem = tremble * Math.sin(frame * 2.3);
  const tremArm = tremble * 0.45 * Math.sin(frame * 2.9 + 1);
  const bodyName = isWalking ? ['body_walk_left', 'body_base', 'body_walk_right', 'body_base'][Math.floor(frame / 7) % 4] : 'body_base';
  const breath = 1 + 0.012 * Math.sin(frame * 0.08);
  const bounce = isWalking ? -12 * Math.abs(Math.sin(frame * 0.225)) : 0;
  const tilt = 2.2 * Math.sin(frame * 0.07);
  const sway = 1.5 * Math.sin(frame * 0.1);
  const swayRot = isSwaying ? 3.4 * Math.sin(frame * 0.055) + lean : lean;
  const headNod = isSwaying ? 5 * Math.sin(frame * 0.055 + 1.1) : 0;
  const waveRot = arms === 'wave' ? 14 * Math.sin(frame * 0.55) : 0;
  return (
    <div
      style={{
        position: 'absolute', left: x - 512 * s + shake + trem, top: y + yOffset, width: 1024, height: 1024,
        transform: `scale(${s * flip}, ${s}) rotate(${swayRot}deg)`, transformOrigin: '512px 960px',
      }}
    >
      <div style={{...L, transform: `translateY(${bounce}px) scaleY(${breath})`, transformOrigin: '512px 960px'}}>
        <div style={L}>{layer(bodyName)}</div>
        <div style={{...L, transform: `rotate(${sway + waveRot + tremArm}deg)`, transformOrigin: arms === 'wave' ? '632px 590px' : '512px 560px'}}>{layer(`arms_${arms}`)}</div>
        <div style={{...L, transform: `rotate(${tilt + headNod + headTilt}deg)`, transformOrigin: '512px 540px'}}>
          {layer('head_base')}
          {layer(`eyes_${eye}`)}
          {layer(`brows_${brows}`)}
          {layer(`mouth_${mouth}`)}
          {flush > 0 && (
            <svg width={1024} height={1024} viewBox="0 0 1024 1024" style={{position: 'absolute', left: 0, top: 0, opacity: flush}}>
              <ellipse cx={346} cy={430} rx={58} ry={38} fill="#E0463A" opacity={0.75} />
              <ellipse cx={678} cy={430} rx={58} ry={38} fill="#E0463A" opacity={0.75} />
              <ellipse cx={512} cy={300} rx={170} ry={70} fill="#F0877A" opacity={0.28} />
            </svg>
          )}
        </div>
      </div>
    </div>
  );
};
