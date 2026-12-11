import React from 'react';
import {createTikTokStyleCaptions} from '@remotion/captions';
import {useCurrentFrame} from 'remotion';
import {CAPTIONS} from './data';
import {FPS} from './utils';

const {pages} = createTikTokStyleCaptions({captions: CAPTIONS, combineTokensWithinMilliseconds: 1200});
const SIZE = 38;
const BIG = 50;

/** Caption diam di tempat: tiap kata punya slot selebar versi besarnya, jadi tidak ada yang bergeser. */
export const Captions: React.FC = () => {
  const ms = (useCurrentFrame() / FPS) * 1000;
  const i = pages.findIndex((p, n) => ms >= p.startMs && ms < (pages[n + 1]?.startMs ?? Infinity));
  if (i < 0) return null;
  return (
    <div style={{position: 'absolute', left: 40, right: 40, bottom: 135, display: 'flex', justifyContent: 'center', flexWrap: 'wrap', columnGap: 4}}>
      {pages[i].tokens.map((tk) => {
        const on = ms >= tk.fromMs && ms < tk.toMs;
        const word = tk.text.trim();
        return (
          <span key={tk.fromMs} style={{position: 'relative', display: 'inline-block', height: 68}}>
            <span style={{visibility: 'hidden', fontSize: BIG, fontWeight: 900, whiteSpace: 'pre'}}>{word}</span>
            <span style={{position: 'absolute', left: '50%', bottom: 8, transform: 'translateX(-50%)', whiteSpace: 'pre', lineHeight: 1,
              fontSize: on ? BIG : SIZE, fontWeight: on ? 900 : 700, color: on ? '#FFD84A' : '#FFFFFF',
              WebkitTextStroke: '8px #3A2112', paintOrder: 'stroke fill'}}>{word}</span>
          </span>
        );
      })}
    </div>
  );
};
