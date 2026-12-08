import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {IDLE} from '../poses';
import {clamp01, ease, track} from '../utils';
import {Camera, Cube, Floor, INK, Vignette} from '../world';
import {Fam, Heart, GoldStars} from '../fam';
import {absSec, localFrame, talkAmount, wordAt} from '../data/clips';

/** gambar mahkota + bunga voxel (dipegang Teteh) */
const CrownPic: React.FC = () => (
  <g>
    <rect x={-112} y={-300} width={224} height={256} rx={10} fill="#ffd23f" stroke={INK} strokeWidth={7} />
    <rect x={-94} y={-282} width={188} height={220} fill="#bfe9ff" stroke={INK} strokeWidth={4} />
    <polygon points="-62,-170 -62,-232 -30,-196 0,-244 30,-196 62,-232 62,-170" fill="#ffc21a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-66} y={-170} width={132} height={22} fill="#e0a800" stroke={INK} strokeWidth={5} />
    {[-40, 0, 40].map((x, i) => (
      <Cube key={i} x={x - 9} y={-166} s={18} front={['#ff4d6d', '#46d8ff', '#35d07f'][i]} top="#ffffff55" side="#00000033" />
    ))}
    <line x1={40} y1={-132} x2={40} y2={-76} stroke="#2e9a4f" strokeWidth={7} />
    {[0, 72, 144, 216, 288].map((a) => (
      <circle key={a} cx={40 + Math.cos((a * Math.PI) / 180) * 17} cy={-132 + Math.sin((a * Math.PI) / 180) * 17} r={11} fill="#ff80ab" stroke={INK} strokeWidth={3} />
    ))}
    <circle cx={40} cy={-132} r={9} fill="#ffd23f" stroke={INK} strokeWidth={3} />
  </g>
);

/** BEAT 2 [arms_point, eyes_open, brows_raised] - kamera bergeser dari Teteh (gambar mahkota) ke Dede (kartu hati) */
export const C2: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const L = (s: number) => localFrame(1, s);
  const mouth = talkAmount(absSec(1, f));
  const tT = L(wordAt('Pertama'));
  const tPan = L(wordAt('Terima') - 0.45);
  const tD = L(wordAt('Terima'));
  const tHug = L(wordAt('pelukan'));
  const camX = track(f, [[0, 560], [tPan, 560], [tPan + 24, 1500]]);
  const pT = spring({frame: f - tT, fps, config: {damping: 8, stiffness: 170, mass: 0.7}});
  const pD = spring({frame: f - tD, fps, config: {damping: 8, stiffness: 170, mass: 0.7}});
  const sway = Math.sin(f * 0.12) * 3;
  const bodiPose = {...IDLE, armR: 84 + 5 * Math.sin(f * 0.25), bendR: 0, armL: -8, bendL: 14};
  const hug = f >= tHug;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{background: '#ffe0b3'}}>
      <defs>
        <linearGradient id="c2wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe9c9" />
          <stop offset="1" stopColor="#ffc995" />
        </linearGradient>
        <radialGradient id="c2light" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#fff6c8" stopOpacity="0.9" />
          <stop offset="1" stopColor="#fff6c8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <Camera cx={camX} cy={960} zoom={1}>
        <rect x={-400} y={0} width={2400} height={1250} fill="url(#c2wall)" />
        {/* jendela + cahaya hangat */}
        <rect x={140} y={300} width={300} height={380} fill="#9fd8ff" stroke={INK} strokeWidth={8} />
        <line x1={290} y1={300} x2={290} y2={680} stroke={INK} strokeWidth={7} />
        <line x1={140} y1={490} x2={440} y2={490} stroke={INK} strokeWidth={7} />
        <circle cx={290} cy={490} r={420} fill="url(#c2light)" />
        <rect x={1180} y={280} width={300} height={380} fill="#9fd8ff" stroke={INK} strokeWidth={8} />
        <line x1={1330} y1={280} x2={1330} y2={660} stroke={INK} strokeWidth={7} />
        <line x1={1180} y1={470} x2={1480} y2={470} stroke={INK} strokeWidth={7} />
        {/* foto bingkai & sofa voxel */}
        {[760, 900].map((x, i) => (
          <rect key={i} x={x} y={360 + i * 40} width={90} height={110} fill={['#ff80ab', '#80d8ff'][i]} stroke={INK} strokeWidth={6} />
        ))}
        <Cube x={680} y={1020} s={100} front="#e0657a" top="#f58aa0" side="#b04458" />
        <Cube x={780} y={1020} s={100} front="#e0657a" top="#f58aa0" side="#b04458" />
        <Cube x={880} y={1020} s={100} front="#e0657a" top="#f58aa0" side="#b04458" />
        <rect x={672} y={1100} width={330} height={130} fill="#c94c63" stroke={INK} strokeWidth={5} />
        {/* tanaman */}
        <rect x={1020} y={1120} width={70} height={90} fill="#c97a3a" stroke={INK} strokeWidth={5} />
        {[0, 1, 2].map((i) => <ellipse key={i} cx={1055 + (i - 1) * 26} cy={1080 - i * 14} rx={20} ry={50} fill="#3fae5a" stroke={INK} strokeWidth={4} transform={`rotate(${(i - 1) * 24} 1055 1110)`} />)}
        <Floor y={1220} top="#d9a366" bottom="#8a5a30" line="rgba(0,0,0,0.16)" />
        <rect x={-400} y={1205} width={2400} height={22} fill="#fff1d6" stroke={INK} strokeWidth={4} />
        {/* Teteh memegang gambar mahkota & bunga */}
        <g transform={`translate(0 ${(1 - pT) * 60})`} opacity={clamp01(pT * 2)}>
          <Fam kind="teteh" x={560} y={1420} s={1.22} armL={[58, 10]} armR={[58, 10]} eye="happy" mouth="open" lean={sway}>
            <g transform="translate(0 -6) scale(0.9)">
              <CrownPic />
            </g>
          </Fam>
        </g>
        {/* Dede dengan kartu hati besar */}
        <g transform={`translate(0 ${(1 - pD) * 60})`} opacity={clamp01(pD * 2)}>
          <Fam kind="dede" x={1500} y={1420} s={1.0} armL={[60, 10]} armR={[60, 10]} eye="happy" mouth="open" lean={-sway}>
            <g transform="translate(0 -92)">
              <path d="M 0 80 C -190 -20 -110 -150 0 -90 C 110 -150 190 -20 0 80 Z" fill="#ff4d6d" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
              <path d="M 0 60 C -150 -16 -92 -120 0 -76 C 92 -120 150 -16 0 60 Z" fill="#ff7a95" />
              <text textAnchor="middle" y={12} fontFamily="'Arial Black', Impact, sans-serif" fontSize={54} fill="#fff" stroke={INK} strokeWidth={9} paintOrder="stroke">IBU</text>
              <rect x={-22} y={84} width={44} height={14} fill="#ffd23f" stroke={INK} strokeWidth={4} />
            </g>
          </Fam>
        </g>
        {/* hati hangat melayang untuk "pelukan" */}
        {hug &&
          [560, 1500].flatMap((cx, k) =>
            [0, 1, 2].map((i) => {
              const u = ((f - tHug) * 0.016 + i / 3) % 1;
              return <Heart key={`${k}-${i}`} x={cx + (i - 1) * 90 + Math.sin(u * 7 + i) * 24} y={900 - u * 520} r={28 + i * 6} opacity={1 - u} />;
            }),
          )}
        <GoldStars f={f} n={14} y0={200} y1={1100} />
      </Camera>
      {/* Bodi menunjuk dari depan (di luar kamera) */}
      <Actor x={140} y={1430} s={1.0} contact>
        <Stickman pose={bodiPose} frame={f} mouth={Math.max(mouth, 0.1)} eye="wide" />
      </Actor>
      <Vignette />
    </svg>
  );
};
