import React from 'react';
import {Img, staticFile} from 'remotion';

export type Pose = 'idle' | 'wave' | 'peace' | 'point' | 'cheerful' | 'thinking';
export type Eyes = 'open' | 'half' | 'closed' | 'happy_arc' | 'surprised' | 'wink';
export type Brows = 'neutral' | 'raised' | 'cheerful';
export type Mouth = 'smile' | 'a' | 'i' | 'u' | 'e' | 'o' | 'mbp';

const L = (name: string) => staticFile(`boneng-rig/${name}.png`);
const layer: React.CSSProperties = {position: 'absolute', left: 0, top: 0, width: 1024, height: 1024};

/**
 * Rig 6-layer Boneng (semua PNG 1024x1024), ditumpuk belakang -> depan:
 * 1 tubuh/kaki, 2 lengan, 3 kepala polos, 4 mata, 5 alis, 6 mulut viseme.
 * Gerak hidup: napas mikro (scaleY ~1,2%), kepala miring +-2,2 derajat, ayunan lengan halus, pantulan saat berjalan,
 * kedip deterministik 4 frame setiap 105 frame.
 */
export const BonengRigCharacter: React.FC<{
  frame: number;
  pose: Pose;
  eyes: Eyes;
  brows: Brows;
  mouth: Mouth;
  isWalking?: boolean;
  x?: number; // pusat horizontal (px layar)
  top?: number; // sisi atas kanvas rig (px layar)
  size?: number; // lebar tampil rig (px)
  lean?: number; // derajat kemiringan seluruh badan
}> = ({frame, pose, eyes, brows, mouth, isWalking = false, x = 540, top = 690, size = 983, lean = 0}) => {
  const s = size / 1024;
  const breath = 1 + 0.012 * Math.sin(frame * 0.085);
  const headTilt = 2.2 * Math.sin(frame * 0.05) + (isWalking ? 2.5 * Math.sin(frame * 0.5) : 0);
  const armSway = 1.5 * Math.sin(frame * 0.07 + 1);
  const bounce = isWalking ? -Math.abs(Math.sin(frame * 0.5)) * 12 : 0;
  const walkBody = isWalking ? (Math.floor(frame / 5) % 2 === 0 ? 'body_walk_left' : 'body_walk_right') : 'body_base';
  const blinkNow = frame % 105 >= 100 && frame % 105 <= 103;
  const eyeName = blinkNow && (eyes === 'open' || eyes === 'half') ? 'closed' : eyes;
  return (
    <div style={{position: 'absolute', left: x - size / 2, top, width: size, height: size, transform: `rotate(${lean}deg)`, transformOrigin: '50% 95%'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1024, height: 1024, transform: `translateY(${bounce / s}px) scale(${s})`, transformOrigin: '0 0'}}>
        <div style={{...layer, transform: `scaleY(${breath})`, transformOrigin: '512px 1000px'}}>
          <Img src={L(walkBody)} style={layer} />
          <div style={{...layer, transform: `rotate(${armSway}deg)`, transformOrigin: '512px 600px'}}>
            <Img src={L(`arms_${pose}`)} style={layer} />
          </div>
          <div style={{...layer, transform: `rotate(${headTilt}deg) translateY(${(breath - 1) * -200}px)`, transformOrigin: '512px 545px'}}>
            <Img src={L('head_base')} style={layer} />
            <Img src={L(`eyes_${eyeName}`)} style={layer} />
            <Img src={L(`brows_${brows}`)} style={layer} />
            <Img src={L(`mouth_${mouth}`)} style={layer} />
          </div>
        </div>
      </div>
    </div>
  );
};

/** koordinat tangan 'arms_point' dalam ruang rig -> layar (untuk gagang sapu) */
export const pointHandScreen = (x = 540, top = 690, size = 983) => {
  const s = size / 1024;
  return {x: x - size / 2 + 834 * s, y: top + 640 * s};
};
