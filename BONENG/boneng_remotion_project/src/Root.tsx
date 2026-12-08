import React from 'react';
import {Composition} from 'remotion';
import {BonengIntroComposition} from './BonengIntro';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="BonengIntro"
        component={BonengIntroComposition}
        durationInFrames={210}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
