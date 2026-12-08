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

const HOLD: Pose = {armL: 75, bendL: 25, armR: 75, bendR: 25, legL: 0, legR: 0};
const SPIKES = [165, 190, 215, 240, 265];
const gx = (t: number) => 620 + (t - 151) * 1.22;

export const Scene5: React.FC = () => {
  const f = useCurrentFrame();
  const hL = handW(HOLD, 170, 'L');
  const hR = handW(HOLD, 170, 'R');
  const mid = {x: (hL.x + hR.x) / 2, y: hL.y};
  const bendAmp = track(f, [[0, 0], [15, 0.2], [79, 1.0], [125, 1.0]]);
  const osc = f < 125 ? Math.sin(f * 0.35) * 34 * bendAmp : 0;
  const tS = f - 125;
  const pose: Pose = f < 135 ? HOLD : {armL: -6, bendL: 8, armR: lerp(f, 135, 170, 75, 110), bendR: lerp(f, 135, 170, 25, 0), legL: 0, legR: 0};
  const star = (cx: number, cy: number, R: number) => `${cx},${cy - R} ${cx + R * 0.18},${cy - R * 0.18} ${cx + R},${cy} ${cx + R * 0.18},${cy + R * 0.18} ${cx},${cy + R} ${cx - R * 0.18},${cy + R * 0.18} ${cx - R},${cy} ${cx - R * 0.18},${cy - R * 0.18}`;

  const red: string[] = [];
  if (f >= 151) {
    for (let t = 151; t <= Math.min(f, 494); t += 2) {
      const y = 1160 - SPIKES.reduce((a, s) => a + 360 * Math.max(0, 1 - Math.abs(t - s) / 12), 0);
      red.push(`${gx(t)},${Math.max(800, y)}`);
    }
  }
  const orangeEnd = 620 + 420 * prog(f, 361, 440);
  const thin = prog(f, 270, 285) * (1 - prog(f, 350, 362));
  const wireW = lerp(f, 276, 340, 16, 3);
  return (
    <SceneLayout index={4} cam={{fx: 540, fy: 960, z: 1}}>
      <defs>
        <clipPath id="clipL5">
          <rect x={-1300} y={-900} width={1840} height={3400} />
        </clipPath>
        <clipPath id="clipR5">
          <rect x={540} y={-900} width={1960} height={3400} />
        </clipPath>
      </defs>
      <g clipPath="url(#clipL5)">
        <rect x={-1300} y={-900} width={1840} height={2300} fill="#2e2118" />
        {Array.from({length: 12}).map((_, i) => (
          <rect key={i} x={-100 + i * 90} y={-900} width={6} height={2230} fill="#24190f" />
        ))}
        <rect x={-1300} y={1330} width={1840} height={300} fill="#3d2c1e" />
        <AntiqueBulb x={440} y={900} glow={prog(f, 340, 365)} frame={f} a={prog(f, 335, 350)} />
        <Actor x={170} y={GROUND_Y} contact>
          <Stickman pose={pose} eye={f >= 125 && f < 160 ? 'wide' : 'normal'} mouth={f >= 125 && f < 160 ? 0.7 : 0.15} thumb={f >= 170 ? 'R' : null} frame={f} />
        </Actor>
        {f < 125 && (
          <g>
            <polyline points={`${hL.x},${hL.y} ${mid.x},${mid.y + osc} ${hR.x},${hR.y}`} fill="none" stroke="#d9a066" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
            {f > 60 && <line x1={mid.x - 8} y1={mid.y + osc - 6} x2={mid.x + 8} y2={mid.y + osc + 6} stroke="#ff3b30" strokeWidth={3} opacity={prog(f, 60, 120)} />}
          </g>
        )}
        {f >= 125 && (
          <g stroke="#d9a066" strokeWidth={5} strokeLinecap="round" fill="none">
            <polyline points={`${hL.x},${hL.y} ${mid.x - 10 - 1.2 * tS},${mid.y + 0.04 * tS * tS}`} />
            <polyline points={`${hR.x},${hR.y} ${mid.x + 10 + 1.2 * tS},${mid.y + 0.04 * tS * tS}`} />
          </g>
        )}
        {tS >= 0 && tS < 8 && <polygon points={star(mid.x, mid.y, 80 * (1 - tS / 8))} fill="#ffffff" />}
        <text x={mid.x} y={mid.y - 110} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={72} fill="#ffffff" stroke="#c0392b" strokeWidth={8} paintOrder="stroke" opacity={prog(f, 125, 130) * (1 - prog(f, 145, 155))}>
          SNAP!
        </text>
      </g>
      <g clipPath="url(#clipR5)">
        <rect x={540} y={-900} width={1960} height={3400} fill="#0b1220" />
        {Array.from({length: 14}).map((_, i) => (
          <line key={i} x1={560 + i * 40} y1={700} x2={560 + i * 40} y2={1200} stroke="#5de6ff" strokeWidth={1.5} opacity={0.12} />
        ))}
        <line x1={620} y1={760} x2={620} y2={1180} stroke="#9fb4c9" strokeWidth={5} />
        <line x1={620} y1={1180} x2={1050} y2={1180} stroke="#9fb4c9" strokeWidth={5} />
        {f >= 151 && <line x1={620} y1={800} x2={1040} y2={800} stroke="#ff5a4d" strokeWidth={3} strokeDasharray="10 8" />}
        {f >= 361 && <line x1={620} y1={906} x2={1040} y2={906} stroke="#ffb347" strokeWidth={3} strokeDasharray="10 8" />}
        <polyline points={red.join(' ')} fill="none" stroke="#ff4d4d" strokeWidth={8} strokeLinejoin="round" />
        {f >= 361 && <line x1={620} y1={906} x2={orangeEnd} y2={906} stroke="#ff9a2a" strokeWidth={9} strokeLinecap="round" />}
        <text x={1040} y={786} textAnchor="end" fontFamily={FONT} fontWeight={800} fontSize={30} fill="#ff6a5a" opacity={prog(f, 165, 180)}>
          2500°C
        </text>
        <text x={1040} y={894} textAnchor="end" fontFamily={FONT} fontWeight={800} fontSize={30} fill="#ffb347" opacity={prog(f, 361, 380)}>
          1800°C
        </text>
        <g opacity={thin}>
          <rect x={580} y={1230} width={460} height={150} rx={14} fill="rgba(70,190,255,0.16)" stroke="#3bb6ee" strokeWidth={3} />
          <line x1={610} y1={1305} x2={1010} y2={1305} stroke="#ffb24a" strokeWidth={wireW + 8} opacity={0.3} strokeLinecap="round" />
          <line x1={610} y1={1305} x2={1010} y2={1305} stroke="#fff0c0" strokeWidth={wireW} strokeLinecap="round" />
          {Array.from({length: 8}).map((_, i) => (
            <circle key={i} cx={640 + i * 48} cy={1290 - ((f * 1.5 + i * 11) % 40)} r={4} fill="#ffd9a0" opacity={0.7} />
          ))}
        </g>
      </g>
      <rect x={537} y={-900} width={6} height={3400} fill="#ffffff" opacity={0.85} />
    </SceneLayout>
  );
};
