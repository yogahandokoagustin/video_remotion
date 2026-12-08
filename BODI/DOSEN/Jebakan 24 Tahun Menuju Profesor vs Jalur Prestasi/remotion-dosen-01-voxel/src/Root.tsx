import React from 'react';
import { Composition } from 'remotion';
import { Dosen01Video } from './Dosen01Video';
import { VIDEO_CONFIG } from './data/storyboard';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Dosen01Voxel"
        component={Dosen01Video}
        durationInFrames={VIDEO_CONFIG.totalFrames}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
    </>
  );
};
