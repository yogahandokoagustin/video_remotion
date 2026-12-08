import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {IDLE} from '../poses';
import {clamp01, ease, track} from '../utils';
import {Boom, Camera, GOLD, INK, RED, Vignette} from '../world';
import {absSec, localFrame, talkAmount, wordAt} from '../data/clips';

/** ANS04-C4 - Jembatan "You see...": diagram geometri, diagonal 1,41 melampaui lebar bukaan 1,0 m */
export const C4: React.FC = () => {
  const f = useCurrentFrame();
  const L = (s: number) => localFrame(3, s);
  const mouth = talkAmount(absSec(3, f));
  const tSide = L(wordAt('persegi', 3));
  const tDiag = L(wordAt('diagonal'));
  const t14 = L(wordAt('1,4'));
  const tCmp = L(wordAt('kali'));
  const tPct = L(wordAt('daripada'));

  const diagP = ease(clamp01((f - tDiag) / 16));
  const cmpP = ease(clamp01((f - tCmp) / 20));
  const sideP = clamp01((f - tSide) / 10);
  const zoom = track(f, [[0, 1.0], [t14, 1.0], [t14 + 20, 1.06], [L(28.6), 1.1]]);

  const S = 480; // sisi 1,0 m
  const x0 = 300;
  const y0 = 380;
  const DIAG = S * Math.SQRT2;
  const glint = f >= t14 ? clamp01((f - t14) / 14) : -1;
  const bs = 1.0;
  const bx = 190;
  const by = 1400;
  const lens = [
    {cx: bx - 26 * bs, cy: by - 294 * bs},
    {cx: bx + 26 * bs, cy: by - 294 * bs},
  ];
  const pose = {...IDLE, armR: f > t14 ? 100 : 20, bendR: f > t14 ? 0 : 30, armL: -8, bendL: 14};
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{background: '#06142e'}}>
      <defs>
        <linearGradient id="c4bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0c2a5c" />
          <stop offset="1" stopColor="#040b1c" />
        </linearGradient>
        <filter id="c4glow" filterUnits="userSpaceOnUse" x={-200} y={-200} width={1600} height={2400}>
          <feGaussianBlur stdDeviation="7" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <clipPath id="c4lens0">
          <rect x={lens[0].cx - 20 * bs} y={lens[0].cy - 16 * bs} width={40 * bs} height={32 * bs} rx={8} />
        </clipPath>
        <clipPath id="c4lens1">
          <rect x={lens[1].cx - 20 * bs} y={lens[1].cy - 16 * bs} width={40 * bs} height={32 * bs} rx={8} />
        </clipPath>
      </defs>
      <rect width={1080} height={1920} fill="url(#c4bg)" />
      <Camera cx={540} cy={960} zoom={zoom}>
        {Array.from({length: 28}).map((_, i) => (
          <line key={`v${i}`} x1={-60 + i * 60} y1={-100} x2={-60 + i * 60} y2={2100} stroke="rgba(120,190,255,0.12)" strokeWidth={2} />
        ))}
        {Array.from({length: 40}).map((_, i) => (
          <line key={`h${i}`} x1={-100} y1={-60 + i * 60} x2={1200} y2={-60 + i * 60} stroke="rgba(120,190,255,0.12)" strokeWidth={2} />
        ))}
        {/* persegi 1,0 m */}
        <g filter="url(#c4glow)">
          <rect x={x0} y={y0} width={S} height={S} fill="rgba(90,170,255,0.12)" stroke="#e8f4ff" strokeWidth={8} />
        </g>
        <g opacity={sideP}>
          <line x1={x0 - 50} y1={y0} x2={x0 - 50} y2={y0 + S} stroke="#7fd6ff" strokeWidth={6} />
          <line x1={x0 - 64} y1={y0} x2={x0 - 36} y2={y0} stroke="#7fd6ff" strokeWidth={6} />
          <line x1={x0 - 64} y1={y0 + S} x2={x0 - 36} y2={y0 + S} stroke="#7fd6ff" strokeWidth={6} />
          <text transform={`translate(${x0 - 78} ${y0 + S / 2}) rotate(-90)`} textAnchor="middle" fontFamily="'Arial Black', Impact, sans-serif" fontSize={54} fill="#bfeaff" stroke={INK} strokeWidth={9} paintOrder="stroke">
            1,0 m
          </text>
        </g>
        {/* diagonal merah bercahaya */}
        {diagP > 0 && (
          <g filter="url(#c4glow)">
            <line x1={x0} y1={y0} x2={x0 + S * diagP} y2={y0 + S * diagP} stroke={RED} strokeWidth={12} strokeLinecap="round" />
          </g>
        )}
        {f >= t14 && (
          <g transform={`translate(${x0 + S * 0.62} ${y0 + S * 0.38}) rotate(45)`}>
            <rect x={-130} y={-118} width={260} height={74} rx={14} fill={RED} stroke={INK} strokeWidth={6} />
            <text textAnchor="middle" y={-62} fontFamily="'Arial Black', Impact, sans-serif" fontSize={56} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke">
              1,41 m
            </text>
          </g>
        )}
        {/* perbandingan: lebar bukaan vs diagonal yang melewatinya */}
        {cmpP > 0 && (
          <g>
            <text x={x0} y={970} fontFamily="'Arial Black', Impact, sans-serif" fontSize={40} fill="#bfeaff" stroke={INK} strokeWidth={7} paintOrder="stroke">
              LEBAR BUKAAN
            </text>
            <line x1={x0} y1={1010} x2={x0 + S} y2={1010} stroke="#7fd6ff" strokeWidth={14} strokeLinecap="round" />
            <g filter="url(#c4glow)">
              <line x1={x0} y1={1075} x2={x0 + DIAG * cmpP} y2={1075} stroke={RED} strokeWidth={14} strokeLinecap="round" />
            </g>
            <line x1={x0 + S} y1={985} x2={x0 + S} y2={1100} stroke={GOLD} strokeWidth={6} strokeDasharray="12 9" />
            {f >= tPct && (
              <g transform={`translate(${x0 + S + 120} ${1150})`}>
                <polygon points="-110,-48 110,-48 128,0 110,48 -110,48 -128,0" fill={GOLD} stroke={INK} strokeWidth={7} />
                <text textAnchor="middle" y={20} fontFamily="'Arial Black', Impact, sans-serif" fontSize={56} fill={INK}>
                  +41%
                </text>
              </g>
            )}
          </g>
        )}
        <Actor x={bx} y={by} s={bs} contact>
          <Stickman pose={pose} frame={f} mouth={mouth} eye={f >= t14 ? 'wide' : 'normal'} />
        </Actor>
        {/* kilau diagonal di kacamata Bodi */}
        {glint >= 0 &&
          lens.map((l, i) => (
            <g key={i} clipPath={`url(#c4lens${i})`}>
              <polygon
                points={`${l.cx - 26 + glint * 50},${l.cy - 22} ${l.cx - 14 + glint * 50},${l.cy - 22} ${l.cx + 6 + glint * 50},${l.cy + 22} ${l.cx - 6 + glint * 50},${l.cy + 22}`}
                fill="#fff"
                opacity={0.95}
              />
              <line x1={l.cx - 16} y1={l.cy - 12} x2={l.cx + 16} y2={l.cy + 12} stroke={RED} strokeWidth={3} opacity={0.9 * (1 - glint * 0.4)} />
            </g>
          ))}
        <Boom text="Chime!" at={t14} x={330} y={1010} size={100} color="#bfeaff" rot={-8} />
      </Camera>
      <Vignette />
    </svg>
  );
};
