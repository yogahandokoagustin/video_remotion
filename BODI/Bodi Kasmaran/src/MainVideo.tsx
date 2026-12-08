import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { BollywoodNatureStage } from './components/BollywoodNatureStage';
import {
  Scene1,
  Scene2,
  Scene3,
  Scene4,
} from './components/ScenesPart1';
import {
  Scene5,
  Scene6,
  Scene7,
  Scene8,
} from './components/ScenesPart2';
import {
  Scene9,
  Scene10,
  Scene11,
  Scene12,
} from './components/ScenesPart3';

const SCENE_FRAMES = 300; // 10 detik per adegan pada 30 fps -> 12 adegan = 3600 frame (2 menit)

/**
 * Video Remotion 16:9 (1920x1080) durasi 2 menit (3600 frame) Seamless Infinite Loop:
 * - Tanpa suara (no audio) dan tanpa caption/teks di layar.
 * - Gaya Style A2.2 (Colorful Story) bernuansa alam romantis ala film Bollywood.
 * - Latar alam global berjalan kontinyu 0..3600 frame dan kembali identik di frame 3600.
 */
export const MainVideo: React.FC = () => {
  const frame = useCurrentFrame();

  // Pengaturan atmosfer dinamis per rentang adegan (tanpa memutus loop)
  const isSlowMoWind = frame >= 600 && frame < 900; // Adegan 3
  const isRainbowRain = frame >= 1800 && frame < 2100; // Adegan 7
  const isFireflies = frame >= 2700 && frame < 3000; // Adegan 10
  const isBirds = frame >= 3000 && frame < 3300; // Adegan 11

  return (
    <AbsoluteFill>
      <BollywoodNatureStage
        totalFrames={3600}
        windIntensity={isSlowMoWind ? 1.8 : 1.0}
        showRainbowRain={isRainbowRain}
        showFireflies={isFireflies}
        showBirds={isBirds}
      >
        <Sequence from={0 * SCENE_FRAMES} durationInFrames={SCENE_FRAMES} name="Adegan 1 - Padang Rumput Awal">
          <Scene1 />
        </Sequence>
        <Sequence from={1 * SCENE_FRAMES} durationInFrames={SCENE_FRAMES} name="Adegan 2 - Tatapan Pertama">
          <Scene2 />
        </Sequence>
        <Sequence from={2 * SCENE_FRAMES} durationInFrames={SCENE_FRAMES} name="Adegan 3 - Slow-Motion Angin Bollywood">
          <Scene3 />
        </Sequence>
        <Sequence from={3 * SCENE_FRAMES} durationInFrames={SCENE_FRAMES} name="Adegan 4 - Jembatan Kayu">
          <Scene4 />
        </Sequence>
        <Sequence from={4 * SCENE_FRAMES} durationInFrames={SCENE_FRAMES} name="Adegan 5 - Tepian Danau">
          <Scene5 />
        </Sequence>
        <Sequence from={5 * SCENE_FRAMES} durationInFrames={SCENE_FRAMES} name="Adegan 6 - Jalan Pohon Berbunga">
          <Scene6 />
        </Sequence>
        <Sequence from={6 * SCENE_FRAMES} durationInFrames={SCENE_FRAMES} name="Adegan 7 - Payung Gerimis Senja">
          <Scene7 />
        </Sequence>
        <Sequence from={7 * SCENE_FRAMES} durationInFrames={SCENE_FRAMES} name="Adegan 8 - Bangku Puncak Bukit">
          <Scene8 />
        </Sequence>
        <Sequence from={8 * SCENE_FRAMES} durationInFrames={SCENE_FRAMES} name="Adegan 9 - Tarian Siluet Senja">
          <Scene9 />
        </Sequence>
        <Sequence from={9 * SCENE_FRAMES} durationInFrames={SCENE_FRAMES} name="Adegan 10 - Kunang-Kunang">
          <Scene10 />
        </Sequence>
        <Sequence from={10 * SCENE_FRAMES} durationInFrames={SCENE_FRAMES} name="Adegan 11 - Pagi Baru & Burung">
          <Scene11 />
        </Sequence>
        <Sequence from={11 * SCENE_FRAMES} durationInFrames={SCENE_FRAMES} name="Adegan 12 - Kembali ke Awal (Loop)">
          <Scene12 />
        </Sequence>
      </BollywoodNatureStage>
    </AbsoluteFill>
  );
};
