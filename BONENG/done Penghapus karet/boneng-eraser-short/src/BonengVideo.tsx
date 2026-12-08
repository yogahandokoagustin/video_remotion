import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Background, Classmate} from './Background';
import {BodyFrame, BonengRig} from './BonengRig';
import {Captions} from './Captions';
import {CHAR_CX, FPS, GROUND_Y, H, OUTLINE, PROP_TOP_PX, RIG_SIZE, SCALE, W} from './constants';
import {FloatingProp} from './Props';
import {
  DOODLE_AT,
  SCENES,
  SHAKE_AT,
  WALK,
  armsTrack,
  browsTrack,
  crouches,
  eyesTrack,
  mouthAt,
  pick,
  pickKey,
  propTrack,
  sfxEvents,
  walkX,
} from './timeline';

const FONT = "'Baloo 2','Fredoka','Nunito','Arial Rounded MT Bold','Trebuchet MS',Arial,sans-serif";
const clamp01 = (n: number) => Math.max(0, Math.min(1, n));
const ease = (n: number) => n * n * (3 - 2 * n);
const xAt = (t: number) => interpolate(t, walkX.t, walkX.x, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const FEET_FRAC = 1015 / 1024; // posisi telapak sepatu di kanvas rig

export const BonengVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  // ----- keadaan rig -----
  const arms = pick(armsTrack, t);
  const eyesBase = pick(eyesTrack, t);
  const blinkNow = frame % 105 < 4 && frame > 3; // kedip deterministik 4 frame / 105 frame (~3,5 dtk)
  const eyes = blinkNow && eyesBase === 'eyes_open' ? 'eyes_closed' : eyesBase;
  const brows = pick(browsTrack, t);
  const mouth = mouthAt(t);

  // ----- gerak hidup -----
  const x = xAt(t);
  const vx = (xAt(t + 1 / fps) - xAt(t - 1 / fps)) * (fps / 2);
  const walking = t >= WALK.from && t <= WALK.to && Math.abs(vx) > 4;
  const body: BodyFrame = walking ? (['body_walk_left', 'body_base', 'body_walk_right', 'body_base'] as const)[Math.floor(frame / 4) % 4] : 'body_base';
  const bounce = walking ? -Math.abs(Math.sin(frame * 0.8)) * 6 : 0;
  const lean = walking ? Math.max(-5, Math.min(5, vx / 35)) : 0;
  const breath = 1 + 0.012 * Math.sin((2 * Math.PI * frame) / 90);
  const headTilt = 2.2 * Math.sin((2 * Math.PI * frame) / 120);
  const armSway = 1.2 * Math.sin((2 * Math.PI * frame) / 75 + 1);
  let crouch = 0;
  for (const c of crouches) {
    const a = ease(clamp01((t - c.from) / 0.2));
    const b = ease(clamp01((c.to - t) / 0.2));
    crouch = Math.max(crouch, Math.min(a, b));
  }
  const sy = (1 - 0.18 * crouch) * breath;
  const sx = 1 + 0.08 * crouch;

  // ----- kamera: dorong masuk saat hook, getar saat penghapus jatuh -----
  const zoom = interpolate(t, [0, 3.2, 6.5, 7.95], [1, 1.05, 1.05, 1], {extrapolateRight: 'clamp'});
  const shakeT = t - SHAKE_AT;
  const shake = shakeT >= 0 && shakeT < 0.35 ? Math.sin(shakeT * 70) * 7 * (1 - shakeT / 0.35) : 0;
  const tint = interpolate(t, [14.5, 15.5, 22.7, 23.5], [0, 0.12, 0.12, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  // ----- badge & transisi -----
  const scene = [...SCENES].reverse().find((s) => t >= s.from) ?? SCENES[0];
  const sceneFrame = frame - Math.round(scene.from * fps);
  const badgePop = scene.from === 0 ? 1 : spring({frame: sceneFrame, fps, config: {damping: 9, stiffness: 200, mass: 0.6}, durationInFrames: 14});

  // ----- prop -----
  const pk = pickKey(propTrack, t);
  const propLocal = t - pk.t + (pk.t === 0 ? 1 : 0);
  const doodle = clamp01((t - DOODLE_AT) / 1.1);

  // ----- teman sebangku (twist) -----
  const cm = ease(clamp01((t - 33.08) / 0.4)) * (1 - ease(clamp01((t - 39.15) / 0.4)));

  const top = GROUND_Y - RIG_SIZE * FEET_FRAC;

  return (
    <AbsoluteFill style={{backgroundColor: '#FFD9AD'}}>
      {/* narasi + SFX */}
      <Audio src={staticFile('narasi.mp3')} />
      {sfxEvents.map((e, i) => (
        <Sequence key={i} from={Math.max(0, Math.round(e.t * fps))} layout="none">
          <Audio src={staticFile(`sfx/${e.file}.wav`)} volume={e.vol} />
        </Sequence>
      ))}

      <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, transform: `scale(${SCALE})`, transformOrigin: '0 0', overflow: 'hidden'}}>
        {/* dunia (latar + karakter) */}
        <div style={{position: 'absolute', inset: 0, transform: `translate(${shake}px,0) scale(${zoom})`, transformOrigin: '50% 75%'}}>
          <Background shift={x} frame={frame} tint={tint} sunY={225} />
          {cm > 0 && <Classmate progress={cm} />}
          {/* bayangan kontak */}
          <div style={{position: 'absolute', left: CHAR_CX + x - 78, top: GROUND_Y + 2, width: 156, height: 22, borderRadius: '50%', background: 'rgba(74,44,24,0.28)', transform: `scale(${1 - Math.abs(bounce) / 40})`}} />
          {/* Boneng di tengah-bawah */}
          <div
            style={{
              position: 'absolute',
              left: CHAR_CX - RIG_SIZE / 2 + x,
              top: top + bounce,
              width: RIG_SIZE,
              height: RIG_SIZE,
              transform: `rotate(${lean}deg) scale(${sx}, ${sy})`,
              transformOrigin: '50% 99%',
            }}
          >
            <BonengRig body={body} arms={arms} eyes={eyes} brows={brows} mouth={mouth} headTilt={headTilt} armSway={armSway} />
          </div>
          {/* prop melayang di top: 255px */}
          <div style={{position: 'absolute', left: 415, top: PROP_TOP_PX, width: 105, height: 105}}>
            <FloatingProp kind={pk.v} local={propLocal} doodle={doodle} />
          </div>
        </div>

        {/* wipe transisi antar-adegan */}
        {SCENES.slice(1).map((s) => {
          const p = (t - (s.from - 0.2)) / 0.34;
          if (p <= 0 || p >= 1) return null;
          return (
            <div
              key={s.id}
              style={{position: 'absolute', top: -20, left: 0, width: 150, height: H + 40, background: 'linear-gradient(90deg, rgba(255,246,228,0), rgba(255,246,228,0.95), rgba(255,246,228,0))', transform: `translateX(${interpolate(p, [0, 1], [-220, W + 70])}px) skewX(-14deg)`}}
            />
          );
        })}

        {/* badge pill melayang (rata tengah, anti-meluber) */}
        <div style={{position: 'absolute', left: 0, width: W, top: 72, display: 'flex', justifyContent: 'center'}}>
          <div
            style={{
              whiteSpace: 'nowrap',
              fontFamily: FONT,
              fontWeight: 800,
              fontSize: 22,
              color: '#FFFFFF',
              background: '#D93A3A',
              border: '4px solid #A02424',
              borderRadius: 999,
              padding: '6px 22px 7px',
              boxShadow: '0 5px 0 rgba(122,22,22,0.55)',
              transform: `scale(${0.6 + 0.4 * badgePop})`,
              opacity: Math.min(1, badgePop * 2),
              textTransform: 'lowercase',
            }}
          >
            {scene.badge}
          </div>
        </div>

        {/* caption bersih: 38px, bottom 135px, lowercase, tanpa kotak */}
        <Captions />
      </div>
    </AbsoluteFill>
  );
};
