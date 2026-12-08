import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Stickman} from '../Stickman';
import {Actor} from '../Stickman';
import {IDLE} from '../poses';
import {track} from '../utils';
import {Boom, Camera, DiscTop, Floor, INK, IRON_D, Skyline, Tag, Vignette, Worker, RED} from '../world';
import {absSec, localFrame, talkAmount, wordAt} from '../data/clips';

/** ANS04-C1 - Hook: Low-angle, kamera menengadah dari tangga bawah tanah ke tutup besi 100 kg */
export const C1: React.FC = () => {
  const f = useCurrentFrame();
  const L = (s: number) => localFrame(0, s);
  const mouth = talkAmount(absSec(0, f));

  const tFall = L(wordAt('jatuh'));
  const tHit = L(7.0);
  const camY = track(f, [
    [0, 2260],
    [70, 1260],
    [tFall - 4, 1260],
    [tHit, 2130],
    [L(7.9), 2150],
  ]);
  const zoom = track(f, [[0, 1.02], [70, 1.0], [L(4.2), 1.12], [tFall, 1.05], [tHit, 1.15]]);
  const rot = track(f, [[0, -4], [70, 0], [tFall, 0], [tHit, 2], [L(7.9), 0]]);

  // pelat persegi "hantu" (merah transparan) yang jatuh ke lubang
  const plateY = track(f, [[L(3.3), 560], [L(3.9), 1030], [tFall - 3, 1030], [tFall + 6, 1170], [tHit, 2330]]);
  const plateRot = track(f, [[L(3.9), 0], [tFall - 3, -9], [tFall + 6, 18], [tHit, 190]]);
  const plateVis = f >= L(3.3) && f <= tHit + 3;

  const wave = f > 35 && f < 95 ? 7 * Math.sin((f - 35) * 0.9) : 0;
  const bodiPose = {...IDLE, armR: 88 + wave, bendR: 0, armL: -8, bendL: 14, lean: 0};
  const hit = f >= tHit && f < tHit + 14;
  const shake = hit ? Math.sin(f * 3) * 8 : 0;

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{background: '#1a1018'}}>
      <defs>
        <linearGradient id="c1sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff8f5a" />
          <stop offset="1" stopColor="#ffe0a6" />
        </linearGradient>
        <linearGradient id="c1shaft" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a2f36" />
          <stop offset="1" stopColor="#0a0710" />
        </linearGradient>
        <clipPath id="c1street">
          <rect x={-1500} y={1180} width={4000} height={150} />
        </clipPath>
      </defs>
      <g transform={`translate(${shake} 0)`}>
        <Camera cx={540} cy={camY} zoom={zoom} rot={rot}>
          {/* langit + gedung */}
          <rect x={-1500} y={-600} width={4080} height={1780} fill="url(#c1sky)" />
          <polygon points="840,760 930,820 930,940 840,1000 750,940 750,820" fill="#fff3c9" opacity={0.9} />
          <Skyline y={1180} color="#c4573a" dark="#8d3a2a" seed={2} />
          <Skyline y={1180} color="#8d3a2a" dark="#5d2420" seed={5} x0={-100} />
          {/* jalan */}
          <g clipPath="url(#c1street)">
            <Floor y={1180} top="#4a4f5c" bottom="#2c2f38" />
          </g>
          {/* tanah potong + lubang */}
          <path
            d="M -1500 1330 L 2600 1330 L 2600 3200 L -1500 3200 Z M 340 1330 L 600 1330 L 600 2560 L 340 2560 Z"
            fill="#5b3a2a"
            fillRule="evenodd"
            stroke={INK}
            strokeWidth={6}
          />
          {Array.from({length: 14}).map((_, i) => (
            <polygon key={i} points={`${-300 + i * 220},1400 ${-120 + i * 220},1560 ${-380 + i * 220},1700`} fill="rgba(0,0,0,0.12)" />
          ))}
          <rect x={340} y={1330} width={260} height={1230} fill="url(#c1shaft)" />
          {/* tangga */}
          <line x1={366} y1={1340} x2={366} y2={2540} stroke="#8d8f99" strokeWidth={9} />
          <line x1={440} y1={1340} x2={440} y2={2540} stroke="#8d8f99" strokeWidth={9} />
          {Array.from({length: 16}).map((_, i) => (
            <line key={i} x1={366} y1={1400 + i * 72} x2={440} y2={1400 + i * 72} stroke="#b9bcc8" strokeWidth={9} strokeLinecap="round" />
          ))}
          {/* mulut lubang di jalan */}
          <ellipse cx={470} cy={1262} rx={150} ry={36} fill="#07050b" stroke={INK} strokeWidth={6} />
          {/* pekerja bawah tanah */}
          <Worker x={520} y={2548} s={0.95} frame={f} armL={hit ? -150 : -10} armR={hit ? 150 : 10} mouth={hit ? 1 : 0} lean={hit ? -4 : 0} />
          {/* pelat persegi jatuh */}
          {plateVis && (
            <g transform={`translate(470 ${plateY}) rotate(${plateRot})`} opacity={0.92}>
              <rect x={-125} y={-125} width={250} height={250} fill="rgba(229,56,59,0.55)" stroke={RED} strokeWidth={10} strokeDasharray="26 12" />
              <polygon points="-125,-125 125,-125 0,0" fill="rgba(255,255,255,0.22)" />
              <line x1={-125} y1={-125} x2={125} y2={125} stroke={RED} strokeWidth={6} />
            </g>
          )}
          {/* tutup bulat 100 kg */}
          <DiscTop cx={860} cy={1262} rx={180} ry={42} thick={50} />
          <Tag text="100 KG" at={L(wordAt('100'))} x={860} y={1060} w={280} />
          {/* Bodi */}
          <Actor x={170} y={1300} s={1.15} contact>
            <Stickman pose={bodiPose} frame={f} mouth={mouth} eye="normal" />
          </Actor>
          <Boom text="Tick!" at={L(1.35)} x={380} y={1010} rot={-10} size={110} />
          <Boom text="CLANG!" at={tHit} x={470} y={2230} rot={6} size={150} color="#ff5a4d" />
        </Camera>
        <Vignette />
      </g>
    </svg>
  );
};
