import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {surprisePose, talkPose} from '../poses';
import {BodiInset, Defs, Steam, Tag, Vignette, hash, mouthAt, W, H, FPS, IMPACT} from '../common';
import {S3} from '../timing';
import {speaking} from '../captions';
import {lerp, prog} from '../utils';

const T0 = 22.82;
const MONO = "'Courier New',monospace";
const GX = 120, GY0 = 520, GW = 840, GH = 760; // grafik
const alt = (a: number) => GY0 + GH - (a / 250) * GH; // km -> y

/** INFO04-C3 — Bencana ketinggian 57 km: zoom-in layar telemetri menukik */
export const Scene3: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const crossF = S3.cross * FPS, flatF = S3.flat * FPS;
  const z = lerp(f, 0, 221, 1.0, 1.18);
  // kurva: 226 km (datar) -> menukik menembus 80 -> 57 -> flatline
  const draw = prog(f, 0, flatF);
  const pts: string[] = [];
  const N = 60;
  for (let i = 0; i <= N * draw; i++) {
    const u = i / N;
    const a = u < 0.35 ? 226 - 6 * u : 224 - (224 - 57) * Math.pow((u - 0.35) / 0.65, 1.6);
    pts.push(`${GX + 20 + u * (GW - 40)},${alt(a)}`);
  }
  const lastPt = pts.length ? pts[pts.length - 1].split(',').map(Number) : [GX, alt(226)];
  const crossed = t >= S3.cross, flat = t >= S3.flat;
  const bars = flat ? 0 : crossed ? Math.max(0, 4 - Math.floor((t - S3.cross) / 0.5)) : 4;
  const surprised = crossed && !flat;
  const angry = flat;
  const blink = Math.floor(f / 6) % 2 === 0;

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <rect width={W} height={H} fill="#070a10" />
      <g transform={`translate(540 880) scale(${z}) translate(-540 -880)`}>
        <rect x={GX - 40} y={GY0 - 120} width={GW + 80} height={GH + 240} rx={18} fill="#0b1219" stroke="#2b3a4a" strokeWidth={10} />
        <text x={GX} y={GY0 - 60} fontFamily={MONO} fontWeight={700} fontSize={34} fill="#7fe3ff">TELEMETRI MCO • ALTITUDE (km)</text>
        <rect x={GX} y={GY0} width={GW} height={GH} fill="#050c10" stroke="#1d3a44" strokeWidth={4} />
        {[0, 50, 100, 150, 200, 250].map((a) => <g key={a}><line x1={GX} y1={alt(a)} x2={GX + GW} y2={alt(a)} stroke="#12303a" strokeWidth={2} /><text x={GX + 8} y={alt(a) - 6} fontFamily={MONO} fontSize={22} fill="#5a8a9a">{a}</text></g>)}
        {/* garis bahaya 80 km */}
        <line x1={GX} y1={alt(80)} x2={GX + GW} y2={alt(80)} stroke="#ff3b2f" strokeWidth={6} strokeDasharray="22 12" />
        <text x={GX + GW - 8} y={alt(80) - 12} textAnchor="end" fontFamily={IMPACT} fontSize={36} fill="#ff6b5e">BATAS AMAN 80 KM</text>
        <text x={GX + 20} y={alt(226) - 14} fontFamily={MONO} fontSize={26} fill="#39ff6a">TARGET 226 KM</text>
        <polyline points={pts.join(' ')} fill="none" stroke={flat ? '#ff3b2f' : '#39ff6a'} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={lastPt[0]} cy={lastPt[1]} r={14} fill="#fff3b0" />
        {flat && <line x1={lastPt[0]} y1={lastPt[1]} x2={GX + GW} y2={lastPt[1]} stroke="#ff3b2f" strokeWidth={9} />}
        {/* bar sinyal */}
        <g transform={`translate(${GX + GW - 190} ${GY0 + 40})`}>
          {[0, 1, 2, 3].map((i) => <rect key={i} x={i * 42} y={110 - i * 28} width={30} height={20 + i * 28} fill={i < bars ? '#39ff6a' : '#1a2a2e'} />)}
          <text x={0} y={160} fontFamily={MONO} fontSize={22} fill="#7fe3ff">SIGNAL</text>
        </g>
        {flat && blink && <text x={GX + GW / 2} y={GY0 + GH + 80} textAnchor="middle" fontFamily={IMPACT} fontSize={64} fill="#ff3b2f">SIGNAL LOST</text>}
      </g>
      <BodiInset x={190} y={1220} r={140} id="ins3" bg="#10151f">
        <Actor x={190} y={1330} s={0.6} contact={false}>
          <Stickman pose={surprised || angry ? surprisePose(f) : talkPose(f)} frame={f} mouth={mouthAt(speaking(T0 + t), f)} eye={angry ? 'angry' : surprised ? 'wide' : 'normal'} />
          {angry && <Steam f={f} />}
        </Actor>
      </BodiInset>
      <Vignette warm={0} />
      <Tag x={W / 2} y={200} text="57 KM!" size={150} fill="#ff6b5e" op={prog(t, S3.flat - 0.4, S3.flat)} />
      <Tag x={W / 2} y={200} text="TERLALU RENDAH" size={78} op={prog(t, 0.4, 0.7) * (1 - prog(t, S3.flat - 0.5, S3.flat - 0.4))} />
    </svg>
  );
};
