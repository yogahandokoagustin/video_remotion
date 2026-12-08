import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from 'remotion';
import {
  BonengRigCharacter,
  ArmPose,
  EyeExpr,
  BrowExpr,
} from './components/BonengRigCharacter';

interface WordTiming {
  word: string;
  startFrame: number;
  endFrame: number;
}

interface BeatConfig {
  startFrame: number;
  endFrame: number;
  badgeText: string;
  badgeBg: string;
  armPose: ArmPose;
  eyeExpr: EyeExpr;
  browExpr: BrowExpr;
  isWalking: boolean;
  cameraZoom: number;
  words: WordTiming[];
}

const BEATS: BeatConfig[] = [
  {
    startFrame: 0,
    endFrame: 48,
    badgeText: 'HALO TEMAN-TEMAN!',
    badgeBg: '#FF7043',
    armPose: 'wave',
    eyeExpr: 'happy_arc',
    browExpr: 'cheerful',
    isWalking: false,
    cameraZoom: 1.0,
    words: [
      {word: 'Halo', startFrame: 3, endFrame: 16},
      {word: 'semuanya!', startFrame: 17, endFrame: 42},
    ],
  },
  {
    startFrame: 48,
    endFrame: 105,
    badgeText: 'AKU BONENG!',
    badgeBg: '#26A69A',
    armPose: 'peace',
    eyeExpr: 'wink',
    browExpr: 'cheerful',
    isWalking: false,
    cameraZoom: 1.08,
    words: [
      {word: 'Kenalin,', startFrame: 50, endFrame: 68},
      {word: 'nama', startFrame: 69, endFrame: 80},
      {word: 'aku', startFrame: 81, endFrame: 90},
      {word: 'Boneng!', startFrame: 91, endFrame: 103},
    ],
  },
  {
    startFrame: 105,
    endFrame: 162,
    badgeText: '100% ANAK INDONESIA',
    badgeBg: '#E53935',
    armPose: 'point',
    eyeExpr: 'open',
    browExpr: 'raised',
    isWalking: true,
    cameraZoom: 1.04,
    words: [
      {word: 'Aku', startFrame: 107, endFrame: 118},
      {word: 'anak', startFrame: 119, endFrame: 130},
      {word: 'asli', startFrame: 131, endFrame: 142},
      {word: 'Indonesia!', startFrame: 143, endFrame: 160},
    ],
  },
  {
    startFrame: 162,
    endFrame: 210,
    badgeText: 'SALAM KENAL YA!',
    badgeBg: '#FFA726',
    armPose: 'cheerful',
    eyeExpr: 'happy_arc',
    browExpr: 'cheerful',
    isWalking: false,
    cameraZoom: 1.1,
    words: [
      {word: 'Salam', startFrame: 164, endFrame: 178},
      {word: 'kenal', startFrame: 179, endFrame: 192},
      {word: 'ya!', startFrame: 193, endFrame: 206},
    ],
  },
];

export const BonengIntroComposition: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const currentBeat =
    BEATS.find((b) => frame >= b.startFrame && frame < b.endFrame) ||
    BEATS[BEATS.length - 1];

  const beatLocalFrame = frame - currentBeat.startFrame;
  const popSpring = spring({
    frame: beatLocalFrame,
    fps,
    config: {damping: 12, stiffness: 180},
  });

  const activeWordObj = currentBeat.words.find(
    (w) => frame >= w.startFrame && frame <= w.endFrame
  );
  const wordProgress = activeWordObj
    ? (frame - activeWordObj.startFrame) /
      Math.max(1, activeWordObj.endFrame - activeWordObj.startFrame)
    : 0;

  // Parallax walking street ground scroll
  const roadShift = currentBeat.isWalking ? ((frame - 105) * 8) % 240 : 0;

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(180deg, #B8E4E3 0%, #E8F5E9 58%, #F4E1C1 58%, #E6C79C 100%)',
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
        overflow: 'hidden',
      }}
    >
      {/* Tactile SFX Triggers per Beat */}
      {BEATS.map((b, idx) => (
        <Sequence key={idx} from={b.startFrame} durationInFrames={15}>
          <Audio src={staticFile(idx === 2 ? 'sfx/whoosh.wav' : 'sfx/pop.wav')} volume={0.65} />
        </Sequence>
      ))}

      {/* Decorative Kampung Background Elements (2D Vector Style) */}
      <div
        style={{
          position: 'absolute',
          top: 120,
          left: 80 - roadShift * 0.2,
          width: 220,
          height: 70,
          borderRadius: 40,
          backgroundColor: 'rgba(255,255,255,0.75)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 210,
          right: 60 + roadShift * 0.2,
          width: 260,
          height: 80,
          borderRadius: 45,
          backgroundColor: 'rgba(255,255,255,0.65)',
        }}
      />

      {/* Cobblestone / Jalan Kampung Lines */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: -240,
          right: -240,
          height: 800,
          transform: `translateX(-${roadShift}px)`,
          backgroundImage:
            'repeating-linear-gradient(90deg, transparent, transparent 110px, rgba(141, 110, 99, 0.25) 110px, rgba(141, 110, 99, 0.25) 120px)',
        }}
      />

      {/* Top Floating Pill Badge (Single-Line Fit & Zero-Overflow) */}
      <div
        style={{
          position: 'absolute',
          top: 165,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          transform: `scale(${interpolate(popSpring, [0, 1], [0.7, 1])})`,
          zIndex: 20,
        }}
      >
        <div
          style={{
            backgroundColor: currentBeat.badgeBg,
            color: '#FFFFFF',
            padding: '22px 48px',
            borderRadius: 999,
            border: '6px solid #4A2C18',
            boxShadow: '0 10px 0 #4A2C18',
            fontSize: 44,
            fontWeight: 900,
            letterSpacing: 1.5,
            whiteSpace: 'nowrap',
            textAlign: 'center',
          }}
        >
          {currentBeat.badgeText}
        </div>
      </div>

      {/* Center Stage: Expressive 7-Layer Boneng Rig */}
      <div
        style={{
          position: 'absolute',
          bottom: 350,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          transform: `scale(${currentBeat.cameraZoom})`,
          transformOrigin: 'bottom center',
          transition: 'transform 0.3s ease-out',
        }}
      >
        {/* Ground Shadow */}
        <div
          style={{
            position: 'absolute',
            bottom: 14,
            width: 420,
            height: 54,
            borderRadius: '50%',
            backgroundColor: 'rgba(74, 44, 24, 0.22)',
          }}
        />
        <BonengRigCharacter
          armPose={currentBeat.armPose}
          eyeExpr={currentBeat.eyeExpr}
          browExpr={currentBeat.browExpr}
          activeWord={activeWordObj?.word || ''}
          wordProgress={wordProgress}
          isSpeaking={Boolean(activeWordObj)}
          isWalking={currentBeat.isWalking}
          scale={1.08}
        />
      </div>

      {/* Clean Word-by-Word Highlighted Subtitles (No Beat/Part Badge) */}
      <div
        style={{
          position: 'absolute',
          bottom: 180,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: 18,
          zIndex: 30,
        }}
      >
        {currentBeat.words.map((w, idx) => {
          const isCurrent = frame >= w.startFrame && frame <= w.endFrame;
          return (
            <span
              key={idx}
              style={{
                fontSize: 64,
                fontWeight: 900,
                color: isCurrent ? '#FFD54F' : '#FFFFFF',
                backgroundColor: isCurrent ? '#4A2C18' : 'rgba(74, 44, 24, 0.78)',
                padding: '10px 26px',
                borderRadius: 24,
                border: '4px solid #4A2C18',
                transform: isCurrent ? 'scale(1.12)' : 'scale(1)',
                whiteSpace: 'nowrap',
              }}
            >
              {w.word}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
