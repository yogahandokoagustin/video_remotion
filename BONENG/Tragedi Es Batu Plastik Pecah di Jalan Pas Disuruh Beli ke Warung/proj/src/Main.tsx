import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {BonengRigCharacter} from './BonengRig';
import {PorchBg, PorchChairFront, RoadBg} from './Backgrounds';
import {BretBurst, Chicken, IceBag, IceBlock, Sweat, WetTrail} from './Props';
import {Captions} from './Captions';
import {
  BADGES, RIP_FRAME, SCENE_FRAMES, SFX, SLIDE_END_FRAME, SLIDE_START_FRAME, cameraAt, poseAt, sceneAt,
} from './timeline';
import {BONENG, FONT, OL, W, ease, easeOutCubic, msToFrame, track} from './utils';

const FLOOR_ICE_Y = 1610;

const Badge: React.FC<{ms: number}> = ({ms}) => {
  const b = BADGES.find((x) => ms >= x.fromMs && ms < x.toMs);
  if (!b) return null;
  const f = ((ms - b.fromMs) / 1000) * 30;
  const out = Math.max(0, 1 - Math.max(0, (b.toMs - ms) < 200 ? (200 - (b.toMs - ms)) / 200 : 0));
  const pop = f < 6 ? ease(f / 6) * 1.12 : 1.12 - 0.12 * ease((f - 6) / 6);
  return (
    <div style={{position: 'absolute', top: 165, left: 0, width: W, display: 'flex', justifyContent: 'center'}}>
      <div
        style={{
          whiteSpace: 'nowrap', fontFamily: FONT, fontWeight: 900, fontSize: 46, color: OL, background: '#FFF7E0',
          border: `6px solid ${OL}`, borderRadius: 999, padding: '8px 38px', boxShadow: `0 8px 0 ${OL}`,
          transform: `scale(${pop * out}) rotate(${-1.5 + Math.sin(f * 0.3)}deg)`, opacity: out,
        }}
      >
        {b.text}
      </div>
    </div>
  );
};

/** Efek transisi antar adegan: sapuan putih miring + kilatan. */
const CutSwipe: React.FC<{frame: number}> = ({frame}) => {
  const cut = SCENE_FRAMES.slice(1).find((c) => Math.abs(frame - c) <= 5);
  if (cut === undefined) return null;
  const p = (frame - (cut - 5)) / 10;
  return (
    <AbsoluteFill style={{pointerEvents: 'none', overflow: 'hidden'}}>
      <div style={{position: 'absolute', top: -200, bottom: -200, width: 520, left: -700 + p * 2500, background: 'rgba(255,255,255,0.92)', transform: 'skewX(-14deg)'}} />
    </AbsoluteFill>
  );
};

export const BonengVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ms = (frame / fps) * 1000;
  const scene = sceneAt(frame);
  const pose = poseAt(ms);
  const cam = cameraAt(frame);

  // getar saat "bret!"
  const rf = frame - RIP_FRAME;
  const shakeAmp = rf >= 0 && rf < 30 ? 22 * Math.exp(-rf / 8) : 0;
  const shx = shakeAmp * Math.sin(frame * 2.3);
  const shy = shakeAmp * 0.6 * Math.cos(frame * 2.9);
  const bonengShake = shakeAmp * 0.8 * Math.sin(frame * 3.1);

  // plastik es batu
  const ripped = frame >= RIP_FRAME;
  const stretch = track(frame, [[0, 0], [100, 0.08], [198, 0.15], [300, 0.25], [338, 0.3], [394, 1], [401, 0.95], [RIP_FRAME, 1]]);
  const tension = track(frame, [[0, 0.1], [198, 0.3], [394, 1], [588, 0.6], [RIP_FRAME, 1]]);
  const dripsOn = frame >= 75 && frame < RIP_FRAME;

  // es batu jatuh (C4) lalu meluncur (C5)
  let ice: {x: number; y: number; rot: number} | null = null;
  let trailFrom = 0;
  if (frame >= RIP_FRAME) {
    const u = (frame - RIP_FRAME) / 15;
    if (u < 1) {
      ice = {x: 540 + 110 * u, y: 612 + (FLOOR_ICE_Y - 612) * u * u, rot: 25 * u};
    } else {
      const v = frame - RIP_FRAME - 15;
      const bounce = v < 8 ? 34 * Math.sin((Math.PI * v) / 8) : 0;
      let x = 650;
      if (frame >= SLIDE_START_FRAME) {
        x = 650 + 250 * easeOutCubic((frame - SLIDE_START_FRAME) / (SLIDE_END_FRAME - SLIDE_START_FRAME));
        trailFrom = 650;
      }
      const wobble = frame >= SLIDE_START_FRAME && frame < SLIDE_END_FRAME ? 3 * Math.sin(frame * 0.8) : 0;
      ice = {x, y: FLOOR_ICE_Y - bounce + wobble, rot: 8 - (frame >= SLIDE_START_FRAME ? 6 * ease((frame - SLIDE_START_FRAME) / 40) : 0)};
    }
  }

  // ayam lewat (C3)
  const chickenX = track(frame, [[505, 1250], [585, 260]]);
  const showChicken = scene === 2 && frame >= 505;

  const sweating = (frame >= 126 && scene === 0) || scene === 1 || (ms >= 22100 && ms < 24050);

  const bg =
    scene === 0 ? <RoadBg t={frame} speed={0} variant="warung" /> :
    scene === 1 ? <RoadBg t={frame - SCENE_FRAMES[1]} speed={9} variant="street" /> :
    scene === 2 ? <RoadBg t={frame - SCENE_FRAMES[2]} speed={4} variant="low" /> :
    <PorchBg />;

  const worldT = `translate(${W / 2}px, 960px) scale(${cam.s}) rotate(${cam.rot}deg) translate(${-cam.cx + shx}px, ${-cam.cy + shy}px)`;

  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <Audio src={staticFile('narasi.mp3')} />
      {SFX.map((c, i) => (
        <Sequence key={i} from={msToFrame(c.ms)} durationInFrames={110} layout="none">
          <Audio src={staticFile(`sfx/${c.name}.wav`)} volume={c.vol ?? 0.55} />
        </Sequence>
      ))}

      <div style={{position: 'absolute', left: 0, top: 0, width: W, height: 1920, transformOrigin: '0 0', transform: worldT}}>
        {bg}

        <IceBag frame={frame} stretch={stretch} ripped={ripped} ripFrame={RIP_FRAME} drips={dripsOn} tension={tension} />

        {/* bayangan */}
        <svg width={W} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <ellipse cx={540} cy={BONENG.feetY + 6} rx={230} ry={26} fill="rgba(60,30,10,0.28)" />
        </svg>

        <BonengRigCharacter
          x={BONENG.x} y={BONENG.y} s={BONENG.s} frame={frame} globalFrame={frame}
          arms={pose.arms} eyes={pose.eyes} brows={pose.brows} isWalking={pose.walking} shake={bonengShake}
        />

        <svg width={W} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          {sweating && (
            <>
              <Sweat frame={frame} x={250} y={940} phase={0} />
              <Sweat frame={frame} x={832} y={900} mirror phase={18} />
              <Sweat frame={frame} x={286} y={1010} phase={9} />
            </>
          )}
          {trailFrom > 0 && ice && <WetTrail x0={trailFrom} x1={ice.x} y={FLOOR_ICE_Y} />}
          {ice && <IceBlock x={ice.x} y={ice.y} rot={ice.rot} scale={0.78} />}
          {showChicken && <Chicken frame={frame} x={chickenX} y={1735} />}
          <BretBurst frame={frame} ripFrame={RIP_FRAME} x={540} y={470} />
        </svg>

        {scene >= 3 && <PorchChairFront />}
      </div>

      {/* flash saat robek */}
      {rf >= 0 && rf < 4 && <AbsoluteFill style={{background: '#FFFFFF', opacity: 0.8 - rf * 0.2}} />}
      <CutSwipe frame={frame} />
      <Badge ms={ms} />
      <Captions />
    </AbsoluteFill>
  );
};
