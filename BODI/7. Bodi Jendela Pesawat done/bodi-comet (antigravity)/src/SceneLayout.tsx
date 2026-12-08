import React from 'react';
import {AbsoluteFill} from 'remotion';
import {SCENES} from './config';
import {W, H} from './utils';
import {Caption} from './Caption';

export type Cam = {fx: number; fy: number; z: number; r?: number};

export const SceneLayout: React.FC<{index: number; cam: Cam; children: React.ReactNode}> = ({index, cam, children}) => {
  const sc = SCENES[index];
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', left: 0, top: 0}}>
        <g transform={`translate(${W / 2} ${H / 2}) rotate(${cam.r ?? 0}) scale(${cam.z}) translate(${-cam.fx} ${-cam.fy})`}>
          {children}
        </g>
        <defs>
          <radialGradient id="vig" cx="50%" cy="50%" r="75%">
            <stop offset="60%" stopColor="#000" stopOpacity="0" />
            <stop offset="100%" stopColor="#000" stopOpacity="0.42" />
          </radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#vig)" />
      </svg>
      <Caption text={sc.caption} from={sc.captionFrom} />
    </AbsoluteFill>
  );
};
