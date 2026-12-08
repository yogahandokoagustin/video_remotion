import React from 'react';
import {useCurrentFrame, useVideoConfig, spring} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {IDLE} from '../poses';
import {clamp01, ease, track} from '../utils';
import {Boom, Camera, DiscTop, GOLD, INK, IRON, IRON_D, IRON_L, RED, Vignette} from '../world';
import {absSec, localFrame, talkAmount, wordAt, wordEnd} from '../data/clips';

const GREEN = '#35d07f';

/** ANS04-C6 - Hard cut climax: uji jatuh. Tutup persegi terjun, tutup bulat Bodi terkunci aman */
export const C6: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const L = (s: number) => localFrame(5, s);
  const mouth = talkAmount(absSec(5, f));
  const tTilt = L(wordAt('persegi', 4));
  const tFall = L(wordAt('terjun'));
  const tHit = L(wordEnd('uji') - 0.1);
  const tBodi = L(wordAt('Bodi', 3)); // "tutup bulat Bodi"
  const tLock = L(wordAt('terkunci'));

  // pelat persegi: tampak atas di mulut lubang -> terguling & jatuh -> menghantam dasar
  const lidY = track(f, [[tTilt, 0], [tFall - 2, 0], [tFall + 4, 26], [tHit, 810]]);
  const lidRot = track(f, [[tTilt, 0], [tFall - 2, -22], [tFall + 6, 28], [tHit - 6, -34], [tHit, 14], [tHit + 12, 8]]);
  const lidX = track(f, [[tFall - 2, 0], [tHit, 6], [tHit + 12, 0]]);
  const falling = f >= tFall - 2;
  const hit = f >= tHit && f < tHit + 22;
  const shakeK = hit ? (1 - (f - tHit) / 22) : 0;
  const shake = Math.sin(f * 2.7) * 14 * shakeK;

  // Bodi turun lalu mendarat di tutup bulat
  const bodiY = f < tBodi ? 520 : track(f, [[tBodi, 330], [tLock, 962]]);
  const landed = f >= tLock;
  const land = landed ? spring({frame: f - tLock, fps, config: {damping: 7, stiffness: 260, mass: 0.7}}) : 0;
  const squash = landed ? Math.max(0, 1 - land) * 0.35 : 0;
  const lidSink = landed ? 16 * Math.max(0, 1 - land) : 0;
  const crossed = {...IDLE, armL: 40, bendL: 120, armR: -40, bendR: -120};
  const pose = landed ? crossed : {...IDLE, armL: -70, bendL: 10, armR: 70, bendR: 10, legL: 8, legR: -8};
  const camX = track(f, [[0, 540], [tFall - 6, 540], [tFall + 8, 330], [tHit + 14, 330], [tBodi, 640], [tLock + 10, 700]]);
  const camY = track(f, [[0, 1180], [tFall, 1180], [tHit, 1420], [tHit + 18, 1300], [tBodi, 1120]]);
  const zoom = track(f, [[0, 1.0], [tHit, 1.0], [tBodi, 1.15], [tLock + 20, 1.2]]);
  const dust = f >= tHit ? clamp01((f - tHit) / 40) : 0;

  const lockP = landed ? clamp01((f - tLock - 4) / 10) : 0;

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{background: '#10131f'}}>
      <defs>
        <linearGradient id="c6wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a3150" />
          <stop offset="1" stopColor="#141829" />
        </linearGradient>
        <linearGradient id="c6shaft" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#262b3d" />
          <stop offset="1" stopColor="#06070c" />
        </linearGradient>
      </defs>
      <g transform={`translate(${shake} ${-shake * 0.6})`}>
        <Camera cx={camX} cy={camY} zoom={zoom}>
          <rect x={-800} y={-400} width={2680} height={1500} fill="url(#c6wall)" />
          {/* garis peringatan bahaya di dinding */}
          {Array.from({length: 26}).map((_, i) => (
            <polygon key={i} points={`${-500 + i * 90},440 ${-440 + i * 90},440 ${-500 + i * 90 + 90},500 ${-500 + i * 90 + 30},500`} fill={i % 2 ? GOLD : INK} opacity={0.9} />
          ))}
          {/* lantai uji + lubang */}
          <rect x={-800} y={930} width={2680} height={110} fill="#69708a" stroke={INK} strokeWidth={6} />
          <polygon points="-800,930 1880,930 1880,990 -800,990" fill="rgba(255,255,255,0.16)" />
          <rect x={-800} y={1040} width={2680} height={2000} fill="#3a2f35" />
          {/* rongga uji */}
          <rect x={80} y={1030} width={420} height={840} fill="url(#c6shaft)" stroke={INK} strokeWidth={6} />
          <rect x={580} y={1030} width={420} height={840} fill="url(#c6shaft)" stroke={INK} strokeWidth={6} />
          <rect x={80} y={1860} width={420} height={40} fill={IRON_D} stroke={INK} strokeWidth={5} />
          <rect x={580} y={1860} width={420} height={40} fill={IRON_D} stroke={INK} strokeWidth={5} />
          {/* mulut lubang */}
          <polygon points="110,930 470,930 500,1004 80,1004" fill="#05070d" stroke={INK} strokeWidth={5} />
          <ellipse cx={790} cy={968} rx={206} ry={48} fill="#05070d" stroke={INK} strokeWidth={5} />

          {/* tutup persegi */}
          {!falling && (
            <g transform={`translate(0 ${lidY}) rotate(${lidRot} 290 960)`}>
              <polygon points="116,934 464,934 494,1000 86,1000" fill={IRON_L} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
              <polygon points="86,1000 494,1000 494,1030 86,1030" fill={IRON_D} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
              <line x1={290} y1={934} x2={290} y2={1000} stroke={INK} strokeWidth={4} opacity={0.45} />
              <line x1={101} y1={967} x2={479} y2={967} stroke={INK} strokeWidth={4} opacity={0.45} />
            </g>
          )}
          {falling && (
            <g transform={`translate(${290 + lidX} ${1010 + lidY}) rotate(${lidRot})`}>
              <rect x={-190} y={-22} width={380} height={44} fill={IRON} stroke={INK} strokeWidth={6} />
              <rect x={-190} y={-22} width={380} height={14} fill={IRON_L} />
              <line x1={-190} y1={-22} x2={190} y2={22} stroke={RED} strokeWidth={5} opacity={0.6} />
            </g>
          )}
          {/* debu + tabrakan */}
          {dust > 0 &&
            [-150, -60, 40, 130].map((dx, i) => (
              <circle key={i} cx={290 + dx} cy={1800 - dust * (90 + i * 30)} r={26 + dust * (28 + i * 6)} fill="#c9c2d6" opacity={(1 - dust) * 0.7} />
            ))}
          {hit && (
            <g transform={`translate(290 1830)`}>
              {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => (
                <line key={k} x1={0} y1={0} x2={Math.cos((k * 45 * Math.PI) / 180) * 110} y2={-Math.abs(Math.sin((k * 45 * Math.PI) / 180)) * 110} stroke={GOLD} strokeWidth={9} strokeLinecap="round" opacity={1 - (f - tHit) / 22} />
              ))}
            </g>
          )}

          {/* tutup bulat (terkunci) */}
          <g transform={`translate(0 ${lidSink})`}>
            <DiscTop cx={790} cy={955} rx={198} ry={46} thick={44} />
          </g>
          {lockP > 0 && (
            <g transform={`translate(790 ${955 + lidSink})`}>
              <ellipse rx={198 + 30 * lockP} ry={46 + 8 * lockP} fill="none" stroke={GREEN} strokeWidth={9} opacity={1 - lockP * 0.35} />
            </g>
          )}
          {f >= tBodi - 1 && <Actor x={790} y={bodiY + lidSink} s={1.1 * (1 + squash * 0.1)} contact={landed}>
            <Stickman pose={pose} frame={f} mouth={landed ? 0 : mouth} eye={landed ? 'normal' : 'happy'} />
          </Actor>}
          <Boom text="CLANG!" at={tHit} x={290} y={1560} size={160} color="#ff5a4d" rot={-7} />
          <Boom text="Thud!" at={tLock} x={440} y={860} size={150} color={GREEN} rot={6} />
        </Camera>
        <Vignette />
      </g>
    </svg>
  );
};
