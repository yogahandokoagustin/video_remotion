import React from 'react';
import {Img, staticFile} from 'remotion';
import {RIG_SIZE} from './constants';
import type {ArmsPose, BrowsPose, EyesPose} from './timeline';
import type {Viseme} from './visemes';

const L = (name: string) => staticFile(`boneng-rig/${name}.png`);
const layer: React.CSSProperties = {position: 'absolute', left: 0, top: 0, width: RIG_SIZE, height: RIG_SIZE};

export type BodyFrame = 'body_base' | 'body_walk_left' | 'body_walk_right';

/**
 * 6-Layer Rig Boneng (PNG transparan 1024x1024, ditumpuk belakang -> depan):
 * 1 tubuh+kaki, 2 lengan/tangan, 3 kepala polos, 4 mata, 5 alis, 6 mulut (viseme).
 * Lapisan 3-6 berbagi pivot leher sehingga kemiringan kepala membawa wajah.
 */
export const BonengRig: React.FC<{
  body: BodyFrame;
  arms: ArmsPose;
  eyes: EyesPose;
  brows: BrowsPose;
  mouth: Viseme;
  headTilt: number;
  armSway: number;
}> = ({body, arms, eyes, brows, mouth, headTilt, armSway}) => {
  const headStyle: React.CSSProperties = {
    ...layer,
    transform: `rotate(${headTilt}deg)`,
    transformOrigin: '50% 54.5%',
  };
  return (
    <div style={{position: 'relative', width: RIG_SIZE, height: RIG_SIZE}}>
      <Img src={L(body)} style={layer} />
      <Img src={L(arms)} style={{...layer, transform: `rotate(${armSway}deg)`, transformOrigin: '50% 49%'}} />
      <div style={headStyle}>
        <Img src={L('head_base')} style={layer} />
        <Img src={L(eyes)} style={layer} />
        <Img src={L(brows)} style={layer} />
        <Img src={L(mouth)} style={layer} />
      </div>
    </div>
  );
};
