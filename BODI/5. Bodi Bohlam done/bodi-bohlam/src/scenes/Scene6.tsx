import React from 'react';
import {useCurrentFrame} from 'remotion';
import {SceneLayout} from '../SceneLayout';
import {Actor, Stickman, Pose, Eye} from '../Stickman';
import {walkPose, walkY, gaitSpeed, IDLE} from '../poses';
import {Firehouse, Showroom, FloorGrid} from '../Env';
import {AntiqueBulb, ModernBulb, Smoke, hash} from '../Lamp';
import {HoloPanel} from '../Holo';
import {Arrow} from '../Taipei';
import {handW} from '../layout';
import {FONT} from '../font';
import {GROUND_Y, lerp, lin, prog, track} from '../utils';

export const Scene6: React.FC = () => {
  const f = useCurrentFrame();
  const year = Math.round(lerp(f, 13, 236, 1901, 2026));
  const bulbs = Array.from({length: 20}).map((_, i) => {
    const c = i % 5;
    const r = Math.floor(i / 5);
    const x = 100 + c * 200;
    const y = 320 + r * 150;
    const ph = (f + i * 17) % 72;
    const state = ph < 34 ? 'on' : ph < 38 ? 'burst' : ph < 62 ? 'dead' : 'new';
    return (
      <g key={i}>
        <ModernBulb x={x} y={y} s={1.1} state={state as 'on' | 'burst' | 'dead' | 'new'} t={ph - 34} frame={f} />
        {ph >= 38 && ph < 68 && <Smoke x={x} y={y - 20} t={ph - 38} />}
      </g>
    );
  });
  return (
    <SceneLayout index={5} cam={{fx: 540, fy: 960, z: 1}}>
      <defs>
        <linearGradient id="dkG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#14100c" />
          <stop offset="1" stopColor="#2b1d12" />
        </linearGradient>
      </defs>
      <rect x={-1300} y={-900} width={4800} height={3400} fill="url(#dkG)" />
      <rect x={-1300} y={1330} width={4800} height={400} fill="#3a2a1c" />
      {bulbs}
      <AntiqueBulb x={720} y={940} s={1.15} frame={f} />
      <Actor x={320} y={GROUND_Y} contact>
        <Stickman pose={{armL: 20, bendL: 70, armR: -20, bendR: -70, legL: 0, legR: 0}} eye="happy" mouth={0.05} frame={f} />
      </Actor>
      <g opacity={prog(f, 6, 16)}>
        <rect x={340} y={130} width={400} height={170} rx={20} fill="rgba(10,20,30,0.8)" stroke="#ffb24a" strokeWidth={6} />
        <text x={540} y={262} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={130} fill="#ffd37a" stroke="#2b1d12" strokeWidth={6} paintOrder="stroke">
          {year}
        </text>
      </g>
      {f >= 248 && <rect x={-2000} y={-2000} width={6000} height={7000} fill="#000" />}
    </SceneLayout>
  );
};
