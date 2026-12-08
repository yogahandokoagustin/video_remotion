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

export const Scene6: React.FC = () => {
  const f = useCurrentFrame();
  const g = 40 * (1 - prog(f, 30, 146));
  const leak = 1 - prog(f, 30, 146);
  const day = Math.max(1, Math.floor(14 * prog(f, 20, 146)));
  const flow = f >= 204 ? 0 : leak * 4.2;
  const cal = prog(f, 6, 18) * (1 - prog(f, 160, 175));
  const cam = {
    fx: track(f, [[0, 560], [262, 860]]),
    fy: track(f, [[0, 1050], [262, 1000]]),
    z: track(f, [[0, 1], [204, 1], [262, 1.7], [308, 1.7]]),
  };
  const leftW = 220 - g / 2;
  const rightX = 640 + g / 2;
  const drops = [0, 1, 2, 3].map((k) => {
    if (k / 4 >= leak) return null;
    const t = ((f * 1.6 + k * 9) % 36) / 36;
    return <circle key={k} cx={640 + (k - 1.5) * 6} cy={1262 + 36 * t * t} r={5 - 2 * t} fill="#4aa8e8" opacity={1 - t * 0.4} />;
  });
  return (
    <SceneLayout index={5} cam={cam}>
      <Lab frame={f} />
      <rect x={330} y={1300} width={820} height={40} fill="#8a6a44" stroke="#4a3520" strokeWidth={4} />
      <rect x={330} y={1340} width={820} height={200} fill="#5d4329" stroke="#3a2a18" strokeWidth={4} />
      <rect x={440} y={1260} width={50} height={40} fill="#6b7078" />
      <rect x={790} y={1260} width={50} height={40} fill="#6b7078" />
      <rect x={570} y={1292} width={140} height={10} fill="#9aa0a8" />
      <rect x={640 - 55} y={800} width={110} height={290} rx={10} fill="rgba(180,225,255,0.25)" stroke="#9fb4c9" strokeWidth={5} />
      <rect x={640 - 49} y={850} width={98} height={238} fill="#4aa8e8" opacity={0.7} />
      <rect x={640 - 55} y={800} width={110} height={16} fill="#6f7884" />
      <RomanBlock x={420} y={1090} w={leftW} h={170} n={Math.floor(14 * (leftW / 220))} seed={3} />
      <RomanBlock x={rightX} y={1090} w={860 - rightX} h={170} n={Math.floor(14 * ((860 - rightX) / 220))} seed={8} />
      <polygon
        points={`${640 - 5 - g / 2},1090 ${640 + 6 + g / 2},1090 ${640 + 2 + g / 2},1180 ${640 + 8 + g / 2},1260 ${640 - 8 - g / 2},1260 ${640 - 3 - g / 2},1180`}
        fill="#ffffff"
        opacity={prog(f, 90, 150)}
      />
      {f < 40 && <rect x={640 - g / 2 + 2} y={1090} width={Math.max(2, g - 4)} height={170} fill="#4aa8e8" opacity={0.6 * (1 - prog(f, 20, 40))} />}
      {drops}
      <Arrow x1={640} y1={1000} x2={640} y2={1080} color="#43d9ff" w={9} a={prog(f, 204, 220)} />
      <LcdText x={760} y={920} w={290} h={120} value={`${flow.toFixed(2)} mL/min`} label="ALIRAN AIR" />
      <Actor x={200} y={GROUND_Y} contact>
        <Stickman pose={IDLE} eye={f >= 146 ? 'happy' : 'normal'} mouth={f >= 146 ? 0.1 : 0.2} frame={f} />
      </Actor>
      <HoloPanel x={60} y={300} w={260} h={200} a={cal}>
        <circle cx={130} cy={100} r={70} fill="none" stroke="#2a3b55" strokeWidth={14} />
        <circle cx={130} cy={100} r={70} fill="none" stroke="#43d9ff" strokeWidth={14} strokeDasharray={`${prog(f, 20, 146) * 440} 440`} transform="rotate(-90 130 100)" />
        <text x={130} y={118} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={60} fill="#ffffff">
          {day}
        </text>
        <text x={130} y={186} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill="#7fd8ff">
          HARI
        </text>
      </HoloPanel>
      {f >= 299 && <rect x={-2000} y={-2000} width={6000} height={7000} fill="#000" />}
    </SceneLayout>
  );
};
