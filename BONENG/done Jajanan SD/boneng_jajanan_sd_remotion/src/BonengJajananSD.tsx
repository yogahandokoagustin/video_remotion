import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from 'remotion';
import {Caption} from '@remotion/captions';
import rawCaptions from './captions.json';
import {
  BonengRigCharacter,
  ArmPose,
  EyeExpr,
  BrowExpr,
} from './components/BonengRigCharacter';
import {BonengLowercaseCaptions} from './components/BonengLowercaseCaptions';

interface BeatScene {
  id: string;
  startMs: number;
  endMs: number;
  pillText: string;
  pillBg: string;
  skyTop: string;
  skyBottom: string;
  propAsset: string;
  sfxAsset: string;
  armPose: ArmPose;
  eyeExpr: EyeExpr;
  browExpr: BrowExpr;
  isWalking: boolean;
  isSwaying: boolean;
}

const BEATS: BeatScene[] = [
  {
    id: 'hook',
    startMs: 0,
    endMs: 7450,
    pillText: 'rahasia jajanan sd!',
    pillBg: '#FF7043',
    skyTop: '#B3E5FC',
    skyBottom: '#E1F5FE',
    propAsset: 'props/sekolah_sd.png',
    sfxAsset: 'sfx/pop_cute.wav',
    armPose: 'thinking',
    eyeExpr: 'surprised',
    browExpr: 'raised',
    isWalking: false,
    isSwaying: false,
  },
  {
    id: 'telur-gulung',
    startMs: 7450,
    endMs: 19750,
    pillText: '1. telur gulung',
    pillBg: '#FFA000',
    skyTop: '#FFF3E0',
    skyBottom: '#FFE0B2',
    propAsset: 'props/telur_gulung.png',
    sfxAsset: 'sfx/whoosh_trans.wav',
    armPose: 'point',
    eyeExpr: 'open',
    browExpr: 'cheerful',
    isWalking: false,
    isSwaying: false,
  },
  {
    id: 'cilok',
    startMs: 19750,
    endMs: 32550,
    pillText: '2. cilok (aci dicolok)',
    pillBg: '#26A69A',
    skyTop: '#E0F2F1',
    skyBottom: '#B2DFDB',
    propAsset: 'props/cilok.png',
    sfxAsset: 'sfx/boing_fun.wav',
    armPose: 'peace',
    eyeExpr: 'wink',
    browExpr: 'cheerful',
    isWalking: true,
    isSwaying: false,
  },
  {
    id: 'es-goyang',
    startMs: 32550,
    endMs: 43050,
    pillText: '3. es goyang',
    pillBg: '#EC407A',
    skyTop: '#FCE4EC',
    skyBottom: '#F8BBD0',
    propAsset: 'props/es_goyang.png',
    sfxAsset: 'sfx/whoosh_trans.wav',
    armPose: 'cheerful',
    eyeExpr: 'happy_arc',
    browExpr: 'cheerful',
    isWalking: false,
    isSwaying: true,
  },
  {
    id: 'outro',
    startMs: 43050,
    endMs: 51840,
    pillText: 'jajanan favoritmu?',
    pillBg: '#7E57C2',
    skyTop: '#EDE7F6',
    skyBottom: '#D1C4E9',
    propAsset: 'props/bintang_ceria.png',
    sfxAsset: 'sfx/sparkle_chime.wav',
    armPose: 'wave',
    eyeExpr: 'wink',
    browExpr: 'cheerful',
    isWalking: false,
    isSwaying: false,
  },
];

export const BonengJajananSDComposition: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const currentMs = (frame / fps) * 1000;

  const currentBeat =
    BEATS.find((b) => currentMs >= b.startMs && currentMs < b.endMs) ||
    BEATS[BEATS.length - 1];

  const beatStartFrame = Math.floor((currentBeat.startMs / 1000) * fps);
  const localFrame = Math.max(0, frame - beatStartFrame);

  const entranceSpring = spring({
    frame: localFrame,
    fps,
    config: {damping: 12, stiffness: 170},
  });

  // Find active spoken word for exact 1:1 lip-sync
  const captions = rawCaptions as Caption[];
  const activeCap = captions.find(
    (c) => currentMs >= c.startMs && currentMs <= c.endMs
  );
  const wordProgress = activeCap
    ? (currentMs - activeCap.startMs) / Math.max(1, activeCap.endMs - activeCap.startMs)
    : 0;

  // Dynamic pose switch mid-beat for extra expressiveness
  let dynamicArm: ArmPose = currentBeat.armPose;
  if (currentBeat.id === 'hook' && currentMs > 2400) {
    dynamicArm = 'wave';
  } else if (currentBeat.id === 'telur-gulung' && currentMs > 12500) {
    dynamicArm = 'cheerful';
  }

  // Gentle floating motion for food prop
  const propFloatY = Math.sin((frame / fps) * Math.PI * 2) * 12;
  const propRotate = Math.sin((frame / fps) * Math.PI * 1.4) * 4;
  const roadShift = currentBeat.isWalking ? (frame * 7) % 240 : 0;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${currentBeat.skyTop} 0%, ${currentBeat.skyBottom} 64%, #F4E1C1 64%, #E6C79C 100%)`,
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
        overflow: 'hidden',
      }}
    >
      {/* Main Voice-Over Audio */}
      <Audio src={staticFile('narasi.mp3')} volume={1.0} />

      {/* Transition Sound Effects at Every Beat Boundary */}
      {BEATS.map((b) => {
        const sFrame = Math.floor((b.startMs / 1000) * fps);
        return (
          <Sequence key={b.id} from={sFrame} durationInFrames={18}>
            <Audio src={staticFile(b.sfxAsset)} volume={0.55} />
          </Sequence>
        );
      })}

      {/* Cute Decorative Clouds */}
      <div
        style={{
          position: 'absolute',
          top: 95,
          left: 70 - roadShift * 0.15,
          width: 210,
          height: 64,
          borderRadius: 40,
          backgroundColor: 'rgba(255,255,255,0.78)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 165,
          right: 65 + roadShift * 0.15,
          width: 240,
          height: 72,
          borderRadius: 45,
          backgroundColor: 'rgba(255,255,255,0.68)',
        }}
      />

      {/* Kampung Street Ground Lines */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: -240,
          right: -240,
          height: 690,
          transform: `translateX(-${roadShift}px)`,
          backgroundImage:
            'repeating-linear-gradient(90deg, transparent, transparent 110px, rgba(141, 110, 99, 0.22) 110px, rgba(141, 110, 99, 0.22) 120px)',
        }}
      />

      {/* Top Floating Pill Badge (Centered, Single-Line Fit, Zero Overflow) */}
      <div
        style={{
          position: 'absolute',
          top: 135,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          transform: `scale(${interpolate(entranceSpring, [0, 1], [0.65, 1])})`,
          zIndex: 25,
        }}
      >
        <div
          style={{
            backgroundColor: currentBeat.pillBg,
            color: '#FFFFFF',
            padding: '16px 42px',
            borderRadius: 999,
            border: '5px solid #4A2C18',
            boxShadow: '0 8px 0 #4A2C18',
            fontSize: 38,
            fontWeight: 900,
            letterSpacing: 1,
            whiteSpace: 'nowrap',
            textAlign: 'center',
          }}
        >
          {currentBeat.pillText}
        </div>
      </div>

      {/* Upper-Center Visual Prop Stage (Clean 2D Vector Jajanan Illustration - Unobstructed!) */}
      <div
        style={{
          position: 'absolute',
          top: 255,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          transform: `scale(${interpolate(entranceSpring, [0, 1], [0.4, 1])}) translateY(${propFloatY}px) rotate(${propRotate}deg)`,
          zIndex: 15,
        }}
      >
        <div
          style={{
            width: 390,
            height: 390,
            borderRadius: '50%',
            backgroundColor: 'rgba(255, 255, 255, 0.72)',
            border: '5px dashed rgba(74, 44, 24, 0.35)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            boxShadow: '0 14px 30px rgba(74, 44, 24, 0.12)',
          }}
        >
          <Img
            src={staticFile(currentBeat.propAsset)}
            style={{width: 350, height: 350, objectFit: 'contain'}}
          />
        </div>
      </div>

      {/* Lower-Center Stage: Expressive 6-Layer Boneng Character */}
      <div
        style={{
          position: 'absolute',
          bottom: 248,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          zIndex: 20,
        }}
      >
        {/* Ground Shadow directly under Boneng's soles */}
        <div
          style={{
            position: 'absolute',
            bottom: -18,
            width: 340,
            height: 40,
            borderRadius: '50%',
            backgroundColor: 'rgba(74, 44, 24, 0.24)',
          }}
        />
        <BonengRigCharacter
          armPose={dynamicArm}
          eyeExpr={currentBeat.eyeExpr}
          browExpr={currentBeat.browExpr}
          activeWord={activeCap?.text.trim() || ''}
          wordProgress={wordProgress}
          isSpeaking={Boolean(activeCap)}
          isWalking={currentBeat.isWalking}
          isSwaying={currentBeat.isSwaying}
          scale={1.0}
        />
      </div>

      {/* Compact Lowercase Word-by-Word Captions (Positioned cleanly at bottom without blocking Boneng or Props) */}
      <BonengLowercaseCaptions />
    </AbsoluteFill>
  );
};
