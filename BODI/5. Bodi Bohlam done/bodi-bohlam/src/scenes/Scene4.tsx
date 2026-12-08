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

export const Scene4: React.FC = () => {
  const f = useCurrentFrame();
  const sg = Math.sin(f * 0.157);
  const angle = Math.max(-1, Math.min(1, sg * 3)) * 28;
  const ph = (f * 0.157) % Math.PI;
  const spark = Math.max(0, 1 - ph / 0.35);
  const flip = Math.floor((f * 0.157) / Math.PI);
  const cam = {fx: 700 + 40 * Math.sin(f * 0.03), fy: 900, z: 1.35, r: 3 * Math.sin(f * 0.02)};
  const pulse = prog(f, 129, 140);
  const crack = prog(f, 150, 250);
  const jag = (seed: number) => {
    const pts: string[] = [];
    let x = 700;
    let y = 985;
    const ang = hash(seed, 1) * Math.PI + Math.PI;
    for (let i = 0; i < 7; i++) {
      x += Math.cos(ang + (hash(seed, i + 5) - 0.5) * 1.6) * 34;
      y += Math.sin(ang + (hash(seed, i + 9) - 0.5) * 1.6) * 34;
      pts.push(`${x},${y}`);
    }
    return `700,985 ${pts.join(' ')}`;
  };
  const star = (cx: number, cy: number, R: number) => `${cx},${cy - R} ${cx + R * 0.18},${cy - R * 0.18} ${cx + R},${cy} ${cx + R * 0.18},${cy + R * 0.18} ${cx},${cy + R} ${cx - R * 0.18},${cy + R * 0.18} ${cx - R},${cy} ${cx - R * 0.18},${cy - R * 0.18}`;
  return (
    <SceneLayout index={3} cam={cam}>
      <rect x={-1300} y={-900} width={4800} height={3400} fill="#0b0d14" />
      <rect x={560} y={640} width={280} height={480} rx={18} fill="#e9e4d6" stroke="#8a8372" strokeWidth={6} />
      {[670, 1090].map((y) => (
        <circle key={y} cx={700} cy={y - 10} r={12} fill="#b9b2a0" stroke="#6f6a5c" strokeWidth={3} />
      ))}
      <circle cx={700} cy={880} r={56} fill="#2a2d3a" stroke="#1a1c26" strokeWidth={5} />
      <g transform={`translate(700 880) rotate(${angle})`}>
        <rect x={-10} y={-190} width={20} height={190} rx={8} fill="#d2a82f" stroke="#7a5e10" strokeWidth={4} />
        <circle cx={0} cy={-196} r={22} fill="#e0b83a" stroke="#7a5e10" strokeWidth={4} />
      </g>
      <rect x={668} y={960} width={64} height={40} rx={6} fill="#b87333" stroke="#5a3a1a" strokeWidth={3} />
      <g opacity={spark}>
        <circle cx={700} cy={985} r={90 * spark + 20} fill="rgba(110,120,255,0.35)" />
        {[0, 1, 2, 3, 4].map((i) => (
          <polyline key={i} points={jag(flip * 7 + i)} fill="none" stroke="#9a8cff" strokeWidth={5} strokeLinejoin="round" />
        ))}
        {[0, 1, 2].map((i) => (
          <polyline key={`w${i}`} points={jag(flip * 11 + i + 40)} fill="none" stroke="#ffffff" strokeWidth={2.5} />
        ))}
      </g>
      <Actor x={240} y={GROUND_Y} contact>
        <Stickman pose={{armL: -6, bendL: 8, armR: 150, bendR: 64 + 6 * Math.sin(f * 0.8), legL: 0, legR: 0}} eye="normal" mouth={0.05} frame={f} />
      </Actor>
      {spark > 0.05 && <polygon points={star(201, 889, 54 * spark)} fill="#ffffff" />}
      <HoloPanel x={40} y={260} w={320} h={220}>
        <line x1={30} y1={110} x2={290} y2={110} stroke="#ffb24a" strokeWidth={22} opacity={0.3} strokeLinecap="round" />
        <line x1={30} y1={110} x2={290} y2={110} stroke="#fff0c0" strokeWidth={8} strokeLinecap="round" />
        {pulse > 0 && <circle cx={160} cy={110} r={20 + 70 * spark} fill="none" stroke="#ff3b30" strokeWidth={8} opacity={pulse * spark} />}
        <polyline points="150,100 162,114 154,128 168,140" fill="none" stroke="#ff3b30" strokeWidth={6 * crack} strokeLinecap="round" opacity={crack} />
        {crack > 0.9 && <rect x={152} y={104} width={14} height={14} fill="#0b0d14" />}
      </HoloPanel>
    </SceneLayout>
  );
};
