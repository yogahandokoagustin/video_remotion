import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  spring,
} from 'remotion';
import { STORY_BEATS, VIDEO_CONFIG } from './data/storyboard';
import { CAPTIONS, EMPHASIS_KEYWORDS } from './data/captions';
import { VoxelStudioBackground } from './components/VoxelStudioBackground';
import { VoxelDiorama } from './components/VoxelDioramas';
import { BodiVoxelCharacter } from './components/BodiVoxelCharacter';
import { PopOutBubble } from './components/PopOutBubble';
import { TikTokCaptions } from './components/TikTokCaptions';

export const Dosen01Video: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentTimeMs = (frame / fps) * 1000;

  // Hard Cut Hitam di 0.33 detik terakhir tanpa CTA
  const isHardCutBlack = frame >= VIDEO_CONFIG.totalFrames - VIDEO_CONFIG.hardCutFrames;

  const activeBeat =
    STORY_BEATS.find((b) => currentTimeMs >= b.startMs && currentTimeMs < b.endMs) ??
    STORY_BEATS[STORY_BEATS.length - 1];

  const beatStartFrame = Math.round((activeBeat.startMs / 1000) * fps);
  const beatFrame = Math.max(0, frame - beatStartFrame);

  // Deteksi apakah kata aktif saat ini adalah kata penekanan untuk memantulkan Bodi
  const activeWord = CAPTIONS.find(
    (c) => currentTimeMs >= c.startMs && currentTimeMs <= c.endMs
  );
  const isEmphasisNow = activeWord
    ? EMPHASIS_KEYWORDS.has(activeWord.text.trim().toLowerCase().replace(/[^a-z0-9]/g, ''))
    : false;

  const camSpring = spring({
    frame: beatFrame,
    fps,
    config: { damping: 16, stiffness: 130 },
  });

  // Dua Mode Kamera: Diorama (Diorama Besar di Atas, Bodi di Tengah-Bawah) vs Presenter (Bodi Lebih Besar di Depan)
  const isPresenter = activeBeat.cameraMode === 'presenter';
  const dioramaScale = isPresenter ? 0.78 : 1.0;
  const dioramaTop = isPresenter ? 110 : 190;
  const bodiScale = isPresenter ? 1.18 : 0.94;
  const bodiBottom = isPresenter ? 360 : 345;

  return (
    <AbsoluteFill style={{ backgroundColor: '#000000' }}>
      {/* Audio Narasi Utama 1:1 */}
      <Audio src={staticFile('narasi.mp3')} volume={1.0} />

      {/* BGM Ringan Voxel (Tidak Mengganggu Narator) */}
      <Audio src={staticFile('sfx/bgm_campus_voxel.wav')} volume={0.14} />

      {/* SFX Taktil 1:1 pada Setiap Transisi Beat & Kemunculan Pop-Out Bubble */}
      {STORY_BEATS.map((beat) => {
        const enterFrame = Math.round((beat.startMs / 1000) * fps);
        const bubbleFrame = Math.round(((beat.startMs + beat.bubbleAppearOffsetMs) / 1000) * fps);
        return (
          <React.Fragment key={beat.id}>
            <Sequence from={enterFrame} durationInFrames={30}>
              <Audio src={staticFile(`sfx/${beat.sfxOnEnter}`)} volume={0.38} />
            </Sequence>
            {beat.sfxOnBubble && (
              <Sequence from={bubbleFrame} durationInFrames={30}>
                <Audio src={staticFile(`sfx/${beat.sfxOnBubble}`)} volume={0.34} />
              </Sequence>
            )}
          </React.Fragment>
        );
      })}

      {/* Lapisan Visual Utama (Terpotong Hard Cut Hitam di Akhir) */}
      {!isHardCutBlack && (
        <AbsoluteFill>
          {/* Latar Studio 3D Voxel Dinamis */}
          <VoxelStudioBackground theme={activeBeat.studioTheme} />

          {/* Area Diorama 3D Voxel (Terpisah Rapi dari Subtitle & Karakter) */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: dioramaTop,
              display: 'flex',
              justifyContent: 'center',
              transform: `scale(${dioramaScale * (0.94 + 0.06 * camSpring)})`,
            }}
          >
            <VoxelDiorama beatId={activeBeat.id} beatFrame={beatFrame} />
          </div>

          {/* Pop-Out Bubble Callout Mengambang (Terpisah dari Objek, Zero-Overflow) */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 760,
              display: 'flex',
              justifyContent: 'center',
              zIndex: 15,
            }}
          >
            <PopOutBubble
              key={activeBeat.id}
              text={activeBeat.bubbleText}
              color={activeBeat.bubbleColor}
              tiltDeg={activeBeat.bubbleTiltDeg}
              appearFrame={
                beatStartFrame + Math.round((activeBeat.bubbleAppearOffsetMs / 1000) * fps)
              }
            />
          </div>

          {/* Karakter Berlapis Kanonik 7-Layer Chibi-Voxel Bodi */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: bodiBottom,
              display: 'flex',
              justifyContent: 'center',
              zIndex: 20,
            }}
          >
            <BodiVoxelCharacter
              armPose={activeBeat.bodiArm}
              eyeExpr={activeBeat.bodiEye}
              browExpr={activeBeat.bodiBrow}
              isJumping={Boolean(activeBeat.bodiJump)}
              emphasisPulse={isEmphasisNow ? 1 : 0}
              scale={bodiScale}
            />
          </div>

          {/* Subtitle Bersih Per Kata (@remotion/captions) Tanpa Pita Nomor Beat */}
          <TikTokCaptions />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
