import React from 'react';
import {useCurrentFrame} from 'remotion';
import {SceneLayout} from '../SceneLayout';
import {Actor, Stickman, Pose, Eye} from '../Stickman';
import {walkPose, walkY, gaitSpeed, IDLE} from '../poses';
import {Lab, FloorGrid} from '../Env';
import {Clasts, RomanBlock, ModernCube, Tweezers, Press, LcdText, hash, clastPts} from '../Beton';
import {HoloPanel} from '../Holo';
import {Arrow} from '../Taipei';
import {handW} from '../layout';
import {FONT} from '../font';
import {GROUND_Y, lerp, lin, prog, track} from '../utils';

const crackX = (y: number, w: number, side: number) => 680 + side * (w / 2) + 8 * Math.sin(y * 0.05 + (side > 0 ? 0.4 : 0));

export const Scene5: React.FC = () => {
  const f = useCurrentFrame();
  const w = f < 215 ? 24 : lerp(f, 215, 305, 24, 0);
  const pose: Pose = {armL: -6, bendL: 8, armR: 150, bendR: 30, legL: 0, legR: 0, tilt: -3};
  const hand = handW(pose, 590);
  const crackPoly = (y0: number, y1: number) => {
    const L: string[] = [];
    const R: string[] = [];
    for (let y = y0; y <= y1; y += 10) {
      L.push(`${crackX(y, w, -1)},${y}`);
      R.push(`${crackX(y, w, 1)},${y}`);
    }
    return [...L, ...R.reverse()].join(' ');
  };
  const wy = 950 + 310 * prog(f, 125, 192);
  const dissolve = prog(f, 195, 240);
  const seal = prog(f, 220, 300);
  const wave = 950 + 310 * prog(f, 205, 300);
  const skinA = prog(f, 6, 20) * (1 - prog(f, 117, 130));
  const heal = prog(f, 30, 110);
  const cam = {
    fx: track(f, [[0, 560], [250, 680], [324, 680]]),
    fy: track(f, [[0, 1050], [250, 1130], [324, 1130]]),
    z: track(f, [[0, 1], [190, 1], [250, 1.8], [324, 1.8]]),
  };
  return (
    <SceneLayout index={4} cam={cam}>
      <Lab frame={f} />
      <Actor x={590} y={GROUND_Y} contact>
        <Stickman pose={pose} eye={f >= 290 ? 'happy' : 'normal'} mouth={f >= 290 ? 0.6 : 0.15} frame={f} />
      </Actor>
      <ellipse cx={hand.x} cy={hand.y - 46} rx={14} ry={20} fill="#c0392b" stroke="#6b1d14" strokeWidth={3} />
      <rect x={hand.x - 5} y={hand.y - 28} width={10} height={hand.y > 0 ? 82 : 0} fill="rgba(220,240,255,0.8)" stroke="#6f7884" strokeWidth={2} />
      {f >= 100 && f < 195 && [0, 1, 2].map((k) => {
        const t = ((f * 2 + k * 14) % 42) / 42;
        return <circle key={k} cx={hand.x} cy={918 + 30 * t} r={6 - 2 * t} fill="#4aa8e8" opacity={1 - t * 0.5} />;
      })}
      <rect x={240} y={1260} width={880} height={40} fill="#8a6a44" stroke="#4a3520" strokeWidth={4} />
      <rect x={240} y={1300} width={880} height={240} fill="#5d4329" stroke="#3a2a18" strokeWidth={4} />
      <rect x={300} y={950} width={760} height={310} fill="#9a9a95" stroke="#4a4843" strokeWidth={5} />
      <Clasts x={300} y={950} w={760} h={310} n={62} seed={14} rMin={5} rMax={12} />
      <polygon points={crackPoly(950, 1260)} fill="#16110d" />
      <polygon points={crackPoly(950, Math.max(951, wy))} fill="#4aa8e8" opacity={0.85} />
      <g opacity={1 - dissolve}>
        <circle cx={crackX(1100, w, -1) - 8} cy={1100} r={48 + 6 * Math.sin(f * 0.3)} fill="#fff7c2" opacity={0.3} />
        <polygon points={clastPts(crackX(1100, w, -1) - 12, 1100, 46 * (1 - dissolve), 120)} fill="#f7f4ea" stroke="#cfc9b5" strokeWidth={3} />
      </g>
      <ellipse cx={680} cy={1100} rx={60 * dissolve * (1 - seal)} ry={130 * dissolve * (1 - seal)} fill="#ffffff" opacity={0.45} />
      <polygon points={crackPoly(950, 1260)} fill="#ffffff" opacity={seal * 0.92} />
      {seal > 0 && seal < 1 && (
        <rect x={640} y={wave - 30} width={80} height={60} fill="#ffffff" opacity={0.65} />
      )}
      {seal >= 1 && <polyline points={Array.from({length: 32}).map((_, i) => `${crackX(950 + i * 10, 0, 1)},${950 + i * 10}`).join(' ')} fill="none" stroke="#ffffff" strokeWidth={5} />}
      <HoloPanel x={40} y={300} w={360} h={210} a={skinA}>
        <rect x={30} y={70} width={300} height={74} rx={34} fill="#e9b98f" stroke="#9a6a40" strokeWidth={4} />
        <line x1={80} y1={106} x2={280} y2={106} stroke="#d9322a" strokeWidth={12 * (1 - heal) + 1} strokeLinecap="round" />
        {heal > 0.9 && <circle cx={180} cy={106} r={16} fill="#ffffff" opacity={0.5} />}
      </HoloPanel>
    </SceneLayout>
  );
};
