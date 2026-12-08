import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman, handOf} from '../Stickman';
import {holdUpPose, talkPose} from '../poses';
import {Defs, Duck, Tag, Vignette, hash, mouthAt, W, H, FPS} from '../common';
import {T} from '../timing';
import {speaking} from '../captions';
import {prog} from '../utils';

const T0 = 19.94;

/** ANS01-C3 — Ejekan otoritas: medium shot dermaga; pengawas tertawa, Bodi mengangkat bebek, satu alis terangkat */
export const Scene3: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const g = T0 + t;
  const pan = 1 - prog(f, 0, 10); // whip-pan masuk
  const pickup = g >= T.s3.pickup;
  const raise = g >= T.s3.raise;
  const blinking = g >= T.s3.blink && g < T.s3.blink + 0.28;
  const laughing = g >= T.s3.laugh;
  const pose = pickup ? holdUpPose(f) : talkPose(f);
  const hr = handOf(pose, 'R');
  const lt = laughing ? Math.sin(f * 0.9) : 0;
  const supPose = {armL: 75, bendL: 5, armR: -20, bendR: 10, legL: 0, legR: 0, kneeL: 0, kneeR: 0, tilt: laughing ? -8 + 3 * lt : 0};

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <defs><filter id="mb3"><feGaussianBlur stdDeviation={`${pan * 40} 0`} /></filter></defs>
      <rect width={W} height={H} fill="#c9b894" />
      <g transform={`translate(${pan * 1200} 0)`} filter={pan > 0.02 ? 'url(#mb3)' : undefined}>
        {/* dinding kantor + peta laut dunia */}
        <rect y={0} width={W} height={1180} fill="#d9c9a4" />
        <rect x={80} y={300} width={920} height={520} fill="#1f4f7a" stroke="#4a2f14" strokeWidth={16} />
        {[[220, 420, 200, 130], [330, 600, 110, 160], [560, 420, 150, 100], [600, 560, 130, 170], [780, 460, 190, 130], [840, 660, 100, 70]].map(([x, y, w, h], i) => <ellipse key={i} cx={x} cy={y} rx={w / 2} ry={h / 2} fill="#7a9a5a" />)}
        {Array.from({length: 3}, (_, i) => <circle key={i} cx={300 + i * 280} cy={520 + (i % 2) * 120} r={9} fill="#ff6b5e" />)}
        <text x={540} y={270} textAnchor="middle" fontFamily="Impact, sans-serif" fontSize={54} fill="#4a2f14">PETA LAUT DUNIA</text>
        {/* meja pelabuhan */}
        <rect y={1180} width={W} height={H - 1180} fill="#6a4a2a" />
        <rect y={1180} width={W} height={26} fill="#8a6a3a" />
        {/* pengawas (seragam & topi) menertawakan */}
        <Actor x={850} y={1450} s={1.12} contact>
          <Stickman role="engineer" pose={supPose} frame={f} mouth={laughing ? 0.4 + 0.6 * Math.abs(lt) : 0} eye={laughing ? 'happy' : 'normal'} />
        </Actor>
        {laughing && <Tag x={800} y={880} text="HA HA HA!" size={64} fill="#ffb347" rot={-6 + 6 * lt} />}
        {/* Bodi memungut bebek */}
        <Actor x={240} y={1450} s={1.15} contact>
          <Stickman pose={pose} frame={f} mouth={mouthAt(speaking(g), f)} brow={raise ? 'raise' : 'none'} blinkNow={blinking} />
          {pickup && <Duck x={hr.x + 10} y={hr.y - 40} s={0.62} rot={-10 + 6 * Math.sin(f * 0.2)} />}
        </Actor>
      </g>
      <Vignette warm={0.06} />
      <Tag x={W / 2} y={200} text="DIREMEHKAN!" size={86} fill="#ff6b5e" op={prog(g, T.s3.laugh, T.s3.laugh + 0.25)} />
    </svg>
  );
};
