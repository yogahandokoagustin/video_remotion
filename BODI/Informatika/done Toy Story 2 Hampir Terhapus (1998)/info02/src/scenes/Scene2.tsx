import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {talkPose} from '../poses';
import {Defs, Tag, Vignette, hash, mouthAt, W, H, FPS} from '../common';
import {C2_CLICK, C2_FIRST, C2_GAP, C2_N} from '../timing';
import {speaking} from '../captions';
import {lerp, prog} from '../utils';

const T0 = 11.5;
const MONO = "'Courier New','Lucida Console',monospace";
const FOLDERS = ['woody_hat', 'woody_boots', 'shelf_set', 'buzz', 'rex', 'andys_room', 'shaders', 'textures'];
const FX = 640, FY = 520; // panel pohon folder

const Folder: React.FC<{x: number; y: number; red: number; gone: number; label: string; indent?: number}> = ({x, y, red, gone, label, indent = 0}) => {
  if (gone >= 1) return null;
  const sc = 1 - gone;
  return (
    <g transform={`translate(${x + indent} ${y}) scale(${sc} ${sc})`} opacity={1 - gone}>
      <path d="M0 6 h26 l8 -10 h28 v52 h-62 z" fill={red > 0 ? '#e03b30' : '#e9b94a'} stroke="#7a5a12" strokeWidth={3} />
      <text x={74} y={34} fontFamily={MONO} fontSize={26} fill={red > 0 ? '#ff9a92' : '#d8f5e0'}>{label}</text>
    </g>
  );
};

/** INFO02-C2 — Konteks masalah: Medium Shot monitor animator 3D, folder lenyap satu per satu */
export const Scene2: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const z = lerp(f, 0, 244, 1.0, 1.1);
  const clickF = C2_CLICK * FPS;
  // kursor bergerak lalu klik
  const cx = lerp(f, 20, clickF, 300, 760), cy = lerp(f, 20, clickF, 1000, 905);
  const gone = (k: number) => prog(f, (C2_FIRST + k * C2_GAP) * FPS + 6, (C2_FIRST + k * C2_GAP) * FPS + 16);
  const red = (k: number) => (f >= (C2_FIRST + k * C2_GAP) * FPS - 4 ? (Math.floor(f / 3) % 2 === 0 ? 1 : 0.5) : 0);
  const hatGone = gone(0), bootsGone = gone(1), shelfGone = gone(2);
  const talk = speaking(T0 + t);

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <rect width={W} height={H} fill="#0d1018" />
      <g transform={`translate(540 760) scale(${z}) translate(-540 -760)`}>
        <rect y={1260} width={W} height={H - 1260} fill="#14141c" />
        {/* monitor besar */}
        <rect x={60} y={300} width={960} height={800} rx={36} fill="#cdc5ad" stroke="#7d765f" strokeWidth={10} />
        <rect x={95} y={335} width={890} height={730} rx={26} fill="#1b2230" />
        {/* bilah judul aplikasi 3D */}
        <rect x={95} y={335} width={890} height={44} rx={10} fill="#3b4a63" />
        <text x={115} y={367} fontFamily="Arial" fontWeight={700} fontSize={22} fill="#dfe8f7">alias|3D — woody_scene_v14.mdl</text>
        {/* viewport 3D (kiri) */}
        <clipPath id="vp"><rect x={110} y={395} width={500} height={650} /></clipPath>
        <rect x={110} y={395} width={500} height={650} fill="#2a3144" />
        <g clipPath="url(#vp)">
        {Array.from({length: 9}, (_, i) => <line key={i} x1={110} y1={640 + i * 50} x2={610} y2={640 + i * 50} stroke="#47506a" strokeWidth={2} />)}
        {Array.from({length: 11}, (_, i) => <line key={`v${i}`} x1={110 + i * 50} y1={640} x2={360 + (i - 5) * 150} y2={1045} stroke="#47506a" strokeWidth={2} />)}
        </g>
        {/* rak kayu */}
        <g opacity={1 - shelfGone}>
          <polygon points="150,780 330,780 330,800 150,800" fill="#a8723f" stroke="#4a2f14" strokeWidth={3} />
          <polygon points="150,800 330,800 330,960 150,960" fill="#7c4f26" stroke="#4a2f14" strokeWidth={3} />
          <line x1={150} y1={880} x2={330} y2={880} stroke="#4a2f14" strokeWidth={3} />
        </g>
        {/* topi koboi */}
        <g opacity={1 - hatGone} transform={`translate(430 700) scale(${1 - 0.3 * hatGone})`}>
          <ellipse cx={0} cy={50} rx={120} ry={22} fill="#7a4a22" stroke="#2f1a08" strokeWidth={4} />
          <path d="M-60 44 Q -58 -40 0 -44 Q 58 -40 60 44 Z" fill="#8e5a2c" stroke="#2f1a08" strokeWidth={4} />
          <rect x={-60} y={22} width={120} height={14} fill="#c0392b" />
        </g>
        {/* sepatu bot */}
        <g opacity={1 - bootsGone} transform="translate(450 960)">
          <path d="M-50 -90 h40 v60 q 60 4 70 40 v12 h-110 z" fill="#6b3a1a" stroke="#2f1a08" strokeWidth={4} />
          <rect x={-60} y={18} width={120} height={10} fill="#2f1a08" />
        </g>
        {/* panel pohon folder (kanan) */}
        <rect x={FX - 20} y={395} width={345} height={650} fill="#10151f" stroke="#3b4a63" strokeWidth={3} />
        <text x={FX} y={FY - 70} fontFamily={MONO} fontSize={24} fill="#7fe3ff">/ (root) — pixar-srv01</text>
        {FOLDERS.map((n, k) => <Folder key={n} x={FX} y={FY - 40 + k * 64} red={red(k)} gone={gone(k)} label={n} indent={k > 5 ? 22 : 0} />)}
        {/* kursor mouse */}
        <g transform={`translate(${cx} ${cy})`}>
          <path d="M0 0 L0 38 L10 29 L18 46 L26 42 L18 26 L32 26 Z" fill="#fff" stroke="#000" strokeWidth={3} />
        </g>
        <rect x={95} y={335} width={890} height={730} rx={26} fill="url(#vig)" opacity={0.5} />
        {/* Bodi di depan meja, menjelaskan */}
        <Actor x={150} y={1450} s={0.85} contact>
          <Stickman pose={talkPose(f)} frame={f} mouth={mouthAt(talk, f)} />
        </Actor>
      </g>
      <Vignette warm={0} />
      <Tag x={W / 2} y={220} text="MENGHAPUS PAKSA: rm -rf" size={58} fill="#ff7d6e" op={prog(f, 60, 72)} />
    </svg>
  );
};
