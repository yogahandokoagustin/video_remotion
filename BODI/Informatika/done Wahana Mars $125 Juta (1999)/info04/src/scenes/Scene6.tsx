import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {sadPose, talkPose} from '../poses';
import {Defs, Tag, Vignette, hash, mouthAt, W, H, FPS, IMPACT} from '../common';
import {S6} from '../timing';
import {speaking} from '../captions';
import {lerp, prog} from '../utils';

const T0 = 44.68;
const MONO = "'Courier New',monospace";
const SX = 150, SY = 330, SW = 780, SH = 640; // layar CRT

/** INFO04-C6 — Hard cut climax: close-up sinyal terputus, 'LOSS OF SIGNAL' -> hard cut */
export const Scene6: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const losF = S6.los * FPS;
  const los = t >= S6.los;
  const z = lerp(f, 0, 315, 1.0, 1.12);
  const shrink = 1 - prog(t, S6.los - 0.7, S6.los + 0.4); // gelombang mengecil lalu hilang
  const pile = prog(t, 0.3, 4.6); // angka tanpa satuan menumpuk
  const sad = t >= S6.sad;
  const NUM = ['100', '4.45', '2.3', '45', '8', '300', '12.6', '71', '9', '0.5'];

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <rect width={W} height={H} fill="#030409" />
      <g transform={`translate(540 650) scale(${z}) translate(-540 -650)`}>
        <rect x={SX - 50} y={SY - 50} width={SW + 100} height={SH + 150} rx={50} fill="#cdc5ad" stroke="#7d765f" strokeWidth={10} />
        <rect x={SX} y={SY} width={SW} height={SH} rx={34} fill="#02060a" />
        <clipPath id="crt6"><rect x={SX} y={SY} width={SW} height={SH} rx={34} /></clipPath>
        <g clipPath="url(#crt6)">
          {/* horizon Mars gelap */}
          <circle cx={SX + SW / 2} cy={SY + SH + 700} r={1000} fill="#2a0e07" />
          <circle cx={SX + SW / 2} cy={SY + SH + 700} r={1000} fill="none" stroke="#7a2a14" strokeWidth={6} />
          {/* antena + cincin gelombang radio memudar */}
          <circle cx={SX + 140} cy={SY + 420} r={10} fill="#fff3b0" />
          {[0, 1, 2, 3, 4].map((i) => {
            const p = ((f * 0.02 + i / 5) % 1);
            return <circle key={i} cx={SX + 140} cy={SY + 420} r={(40 + p * 520) * shrink} fill="none" stroke="#39ff6a" strokeWidth={5} opacity={(1 - p) * shrink} />;
          })}
          {/* angka tanpa satuan menumpuk */}
          {NUM.map((n, k) => {
            const lvl = Math.floor(pile * 10);
            if (k > lvl) return null;
            const col = k % 5, row = Math.floor(k / 5);
            return <text key={k} x={SX + 50 + col * 150} y={SY + SH - 20 - row * 64 - (k === lvl ? 20 * (1 - ((pile * 10) % 1)) : 0)} fontFamily={MONO} fontWeight={700} fontSize={46} fill="#7fe3ff" opacity={0.85}>{n}</text>;
          })}
          {/* statik setelah putus */}
          {los && Array.from({length: 26}, (_, i) => <rect key={i} x={SX} y={SY + hash(i + f) * SH} width={SW} height={3 + hash(i * 3 + f) * 7} fill="#fff" opacity={0.16 * (1 - prog(t, S6.los + 0.4, S6.los + 1.4))} />)}
          {los && (
            <g opacity={Math.floor(f / 8) % 2 === 0 ? 1 : 0.35}>
              <rect x={SX + 70} y={SY + 190} width={SW - 140} height={150} rx={14} fill="#2a0806" stroke="#ff3b2f" strokeWidth={8} />
              <text x={SX + SW / 2} y={SY + 290} textAnchor="middle" fontFamily={IMPACT} fontSize={86} fill="#ff3b2f">LOSS OF SIGNAL</text>
            </g>
          )}
        </g>
        <rect x={SX} y={SY} width={SW} height={SH} rx={34} fill="url(#vig)" opacity={0.6} />
        {/* indikator sinyal */}
        <g transform={`translate(${SX + SW - 160} ${SY + 60})`}>
          {[0, 1, 2, 3].map((i) => <rect key={i} x={i * 32} y={80 - i * 20} width={22} height={14 + i * 20} fill={!los && i < 4 * shrink ? '#39ff6a' : '#1a2a2e'} />)}
        </g>
      </g>
      <Actor x={170} y={1480} s={0.82} contact>
        <Stickman pose={sad ? sadPose(f) : talkPose(f)} frame={f} mouth={sad ? 0 : mouthAt(speaking(T0 + t), f)} eye="normal" />
      </Actor>
      <Vignette warm={0} />
      <Tag x={W / 2} y={190} text="9 BULAN SENYAP" size={80} fill="#ffd34d" op={prog(t, 3.4, 3.7) * (1 - prog(t, 4.7, 5.0))} />
    </svg>
  );
};
