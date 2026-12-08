import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {foldPose, talkPose} from '../poses';
import {Defs, Tag, Vignette, hash, mouthAt, W, H, FPS} from '../common';
import {T} from '../timing';
import {speaking} from '../captions';
import {lerp, prog} from '../utils';

const T0 = 44.7;
const CY = 620; // posisi akhir ujung depan mobil
const CX = 470;

/** ANS06-C6 — Hard cut climax: tampak atas sedan berhenti di samping satu garis 3 m; mandor melongo -> hard cut */
export const Scene6: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const g = T0 + t;
  const arrive = prog(g, T0, T.c6.brake + 0.15);
  const y = lerp(1 - Math.pow(1 - arrive, 2.2), 0, 1, 2000, CY);
  const stopped = g >= T.c6.brake + 0.15;
  const fold = g >= T.c6.fold;
  const jaw = g >= T.c6.jaw;
  const jk = jaw ? Math.max(0, Math.sin(Math.min(1, (g - T.c6.jaw) / 0.4) * Math.PI)) : 0;
  const shake = jaw ? 5 * Math.sin(f * 2.2) * Math.exp(-(g - T.c6.jaw) / 1.2) : 0;
  const brakeLight = g >= T.c6.brake - 0.1;

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <rect width={W} height={H} fill="#5a8a4a" />
      <rect x={140} y={0} width={800} height={1400} fill="#3a3d46" />
      <rect x={140} y={0} width={16} height={1400} fill="#fff" opacity={0.8} /><rect x={924} y={0} width={16} height={1400} fill="#fff" opacity={0.8} />
      {/* satu garis putih putus-putus 3 m (315 px) */}
      {[-1, 1].map((k) => <rect key={k} x={650} y={700 + k * 465} width={20} height={315} fill="#fff" opacity={k === 1 ? 0.5 : 0.5} />)}
      <rect x={650} y={700} width={20} height={315} fill="#fff" style={{filter: 'drop-shadow(0 0 10px #fff)'}} />
      {/* jejak rem */}
      {y < 1900 && [CX - 66, CX + 66].map((x) => <rect key={x} x={x - 6} y={Math.max(CY + 40, y + 440)} width={12} height={Math.max(0, 1500 - Math.max(CY + 40, y + 440)) * (stopped ? 1 : 0)} fill="#1a1c22" opacity={0.7} />)}
      {/* sedan tampak atas 4,5 m */}
      <g transform={`translate(${CX} ${y})`}>
        {[[-96, 90], [96, 90], [-96, 380], [96, 380]].map(([wx, wy], i) => <rect key={i} x={wx - 12} y={wy - 36} width={26} height={72} rx={8} fill="#111" />)}
        <rect x={-92} y={0} width={184} height={472} rx={46} fill="#c0392b" stroke="#5a1d10" strokeWidth={6} />
        <rect x={-72} y={90} width={144} height={80} rx={20} fill="#8fc3e8" stroke="#2a4a66" strokeWidth={4} />
        <rect x={-72} y={170} width={144} height={150} rx={14} fill="#a82e22" />
        <rect x={-72} y={320} width={144} height={60} rx={18} fill="#8fc3e8" stroke="#2a4a66" strokeWidth={4} />
        <rect x={-120} y={150} width={30} height={30} rx={8} fill="#c0392b" /><rect x={90} y={150} width={30} height={30} rx={8} fill="#c0392b" />
        {brakeLight && <g><rect x={-76} y={450} width={46} height={14} rx={5} fill="#ff2a1a" /><rect x={30} y={450} width={46} height={14} rx={5} fill="#ff2a1a" /></g>}
        <rect x={-70} y={10} width={44} height={14} rx={5} fill="#fff6c0" /><rect x={26} y={10} width={44} height={14} rx={5} fill="#fff6c0" />
      </g>
      {/* braket perbandingan panjang */}
      {stopped && (
        <g opacity={prog(g, T.c6.jaw - 0.3, T.c6.jaw + 0.3)}>
          <line x1={760} y1={700} x2={760} y2={1015} stroke="#ffe14d" strokeWidth={8} /><line x1={745} y1={700} x2={775} y2={700} stroke="#ffe14d" strokeWidth={8} /><line x1={745} y1={1015} x2={775} y2={1015} stroke="#ffe14d" strokeWidth={8} />
          <text x={800} y={870} fontFamily="Montserrat, Arial Black, sans-serif" fontWeight={900} fontSize={50} fill="#ffe14d" stroke="#000" strokeWidth={8} paintOrder="stroke">3 m</text>
          <line x1={380} y1={620} x2={380} y2={1092} stroke="#fff" strokeWidth={6} strokeDasharray="14 10" />
        </g>
      )}
      <rect y={1400} width={W} height={H - 1400} fill="#6a9a5a" />
      <rect y={1400} width={W} height={12} fill="#9a9a90" />
      {/* Bodi + mandor */}
      <Actor x={300} y={1760} s={1.05} contact>
        <Stickman pose={fold ? foldPose(f) : talkPose(f)} frame={f} mouth={fold ? 0 : mouthAt(speaking(g), f)} eye={fold ? 'happy' : 'normal'} smirk={fold} />
      </Actor>
      <Actor x={780 + shake} y={1760} s={1.2 + 0.08 * jk} flip={-1} contact>
        <Stickman role="passenger" outfit="hardhat" pose={{armL: 20, bendL: 10, armR: -20, bendR: 10, legL: 0, legR: 0, kneeL: 0, kneeR: 0, tilt: 0}} frame={f} mouth={jaw ? 1 : 0.2} eye={jaw ? 'wide' : 'normal'} />
      </Actor>
      <Vignette warm={0} />
      <Tag x={W / 2} y={230} text="3 meter ≈ panjang mobil!" size={80} fill="#ffe14d" op={prog(g, T.c6.jaw, T.c6.jaw + 0.25)} font="'Montserrat','Arial Black',sans-serif" />
    </svg>
  );
};
