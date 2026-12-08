import React from 'react';
import {useCurrentFrame} from 'remotion';
import {SceneLayout} from '../SceneLayout';
import {Actor, Stickman, Pose, Eye} from '../Stickman';
import {walkPose, walkY, gaitSpeed, IDLE} from '../poses';
import {Harbor, Dock, FloorGrid} from '../Env';
import {Vasa, Crowd, Sailor, hash} from '../Vasa';
import {HoloPanel} from '../Holo';
import {Arrow} from '../Taipei';
import {handW} from '../layout';
import {FONT} from '../font';
import {GROUND_Y, lerp, lin, prog, track} from '../utils';

export const Scene6: React.FC = () => {
  const f = useCurrentFrame();
  const x = lin(f, 12, 120, 350, 760);
  const heel = track(f, [[0, 0], [80, 0], [120, 18], [160, 35], [233, 70], [304, 75]]);
  const sink = track(f, [[0, 0], [119, 0], [233, 430], [304, 520]]);
  const S = 0.8;
  const Y0 = 1150;
  const vp = (lx: number, ly: number) => {
    const r = (heel * Math.PI) / 180;
    const sx = lx * S;
    const sy = ly * S;
    return {x: x + sx * Math.cos(r) - sy * Math.sin(r), y: Y0 + sink + sx * Math.sin(r) + sy * Math.cos(r)};
  };
  const nJets = Math.floor(prog(f, 80, 200) * 10);
  const jets = Array.from({length: 10}).map((_, i) => {
    if (i >= nJets) return null;
    const p = vp(-470 + 74 * i, -130);
    if (p.y < Y0 - 10 || p.y > 1330) return null;
    return <polygon key={i} points={`${p.x - 70},${Y0} ${p.x - 20},${Y0 - 6} ${p.x},${p.y - 14} ${p.x},${p.y + 20}`} fill="#9be0ff" opacity={0.55 + 0.25 * Math.sin(f * 0.6 + i)} />;
  });
  const hpose: Pose = f < 233 ? {armL: -20, bendL: 10, armR: 20, bendR: 10, legL: 0, legR: 0} : {armL: 60, bendL: 40, armR: 150, bendR: 64, legL: 0, legR: 0};
  const hl = handW(hpose, 300, 'L');
  const cam = {fx: 600, fy: track(f, [[0, 800], [304, 1050]]), z: 0.85};
  const dist = Math.round(1300 * prog(f, 12, 110));
  return (
    <SceneLayout index={5} cam={cam}>
      <Harbor frame={f} />
      <Vasa x={x} y={Y0 + sink} s={S} heel={heel} sails={1} frame={f} />
      {jets}
      <rect x={-1300} y={Y0} width={4800} height={190} fill="rgba(31,95,132,0.62)" />
      {f >= 190 &&
        [0, 1, 2].map((k) => (
          <ellipse key={k} cx={x + 60} cy={Y0 + 20} rx={120 + k * 50} ry={18 + k * 8} fill="none" stroke="#e8f6ff" strokeWidth={5} strokeDasharray="30 20" strokeDashoffset={-f * 4} opacity={prog(f, 190, 220) * (0.8 - k * 0.2)} />
        ))}
      <Dock />
      <Crowd y={1340} x0={640} x1={1150} step={70} s={0.7} frame={f} seed={4} wave={f < 119 ? 1 : 0} />
      <g opacity={prog(f, 12, 24) * (1 - prog(f, 120, 135))}>
        <text x={540} y={260} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={120} fill="#ffffff" stroke="#12305a" strokeWidth={8} paintOrder="stroke">
          {dist} M
        </text>
      </g>
      <Actor x={300} y={GROUND_Y} contact>
        <Stickman pose={hpose} eye={f < 233 ? 'wide' : 'normal'} mouth={f < 233 ? 0.5 : 0.05} noGlasses={f >= 240} frame={f} />
      </Actor>
      {f >= 240 && (
        <g transform={`translate(${hl.x} ${hl.y})`}>
          <circle cx={-14} cy={0} r={13} fill="rgba(255,255,255,0.3)" stroke="#3a3e47" strokeWidth={4} />
          <circle cx={14} cy={0} r={13} fill="rgba(255,255,255,0.3)" stroke="#3a3e47" strokeWidth={4} />
          <line x1={-1} y1={0} x2={1} y2={0} stroke="#3a3e47" strokeWidth={4} />
        </g>
      )}
      {f >= 295 && <rect x={-2000} y={-2000} width={6000} height={7000} fill="#000" />}
    </SceneLayout>
  );
};
