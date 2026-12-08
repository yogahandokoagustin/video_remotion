import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {pointPose, talkPose} from '../poses';
import {Ball, Defs, Tag, Vignette, mouthAt, W, H, FPS} from '../common';
import {T} from '../timing';
import {speaking} from '../captions';
import {lerp, prog} from '../utils';

const T0 = 0;
const X0 = 150, X1 = 960; // tee -> jarak penuh

const Lane: React.FC<{y: number; label: string; dimples: boolean; f: number; g: number; land: number; reach: number; peak: number; col: string}> = ({y, label, dimples, f, g, land, reach, peak, col}) => {
  const p = Math.min(1, Math.max(0, (g - T.s1.whack) / (land - T.s1.whack)));
  const bx = X0 + (X1 - X0) * reach * p;
  const by = y + 180 - 4 * peak * p * (1 - p);
  const done = p >= 1;
  const pts = Array.from({length: 40}, (_, i) => { const u = i / 39; return `${X0 + (X1 - X0) * reach * u},${y + 180 - 4 * peak * u * (1 - u)}`; }).join(' L ');
  return (
    <g>
      <rect y={y - 400} width={W} height={580} fill="#8fd0ff" />
      <rect y={y + 180} width={W} height={60} fill="#4aa03a" />
      <rect y={y + 232} width={W} height={20} fill="#3a7a2a" />
      <path d={`M ${pts}`} fill="none" stroke={col} strokeWidth={6} strokeDasharray="16 12" opacity={0.9} />
      <rect x={X0 - 6} y={y + 168} width={12} height={22} fill="#fff" stroke="#999" strokeWidth={2} />
      <line x1={X1} y1={y + 150} x2={X1} y2={y + 240} stroke="#fff" strokeWidth={5} strokeDasharray="8 6" />
      <Ball x={g < T.s1.whack ? X0 : bx} y={g < T.s1.whack ? y + 160 : by - 18} r={22} dimples={dimples} spin={f * (done ? 0 : 14)} />
      {done && <g transform={`translate(${bx} ${y + 130})`}><polygon points="0,0 -14,-34 14,-34" fill={col} /><text x={0} y={-48} textAnchor="middle" fontFamily="Impact, sans-serif" fontSize={44} fill={col} stroke="#000" strokeWidth={7} paintOrder="stroke">{reach < 1 ? '50%' : '100%'}</text></g>}
      <text x={24} y={y - 190} fontFamily="Impact, sans-serif" fontSize={64} fill="#fff" stroke="#000" strokeWidth={12} paintOrder="stroke">{label}</text>
    </g>
  );
};

/** ANS02-C1 — Hook: split push-in bola mulus vs bola 336 dimple; Bodi menunjuk lintasan pendek */
export const Scene1: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const g = T0 + t;
  const z = f < 22 ? lerp(1 - Math.pow(1 - f / 22, 3), 0, 1, 0.72, 1.0) : 1.0;
  const pointing = g >= T.s1.point;

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <rect width={W} height={H} fill="#3a7a2a" />
      <g transform={`translate(540 960) scale(${z}) translate(-540 -960)`}>
        <Lane y={360} label="BOLA MULUS" dimples={false} f={f} g={g} land={T.s1.smoothLand} reach={0.5} peak={170} col="#ff6b5e" />
        <Lane y={960} label="336 CEKUNGAN" dimples f={f} g={g} land={T.s1.dimpleLand} reach={1} peak={280} col="#7dffa8" />
        <rect y={790} width={W} height={20} fill="#0c0c10" />
      </g>
      <Actor x={110} y={1470} s={0.85} contact>
        <Stickman pose={pointing ? pointPose(f, 70) : talkPose(f)} frame={f} mouth={mouthAt(speaking(g), f)} smirk={pointing} />
      </Actor>
      <Vignette warm={0.05} />
      <Tag x={W / 2} y={150} text="SETENGAH JARAK?" size={70} fill="#ffd34d" op={prog(g, T.s1.tag, T.s1.tag + 0.25)} />
    </svg>
  );
};
