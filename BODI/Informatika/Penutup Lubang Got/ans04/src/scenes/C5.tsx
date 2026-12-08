import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {IDLE, gaitSpeed, walkPose, walkY} from '../poses';
import {CS, clamp01, ease, lin, track} from '../utils';
import {Boom, Floor, GOLD, INK, IRON_D, ORANGE, RED, Vignette, WheelCover} from '../world';
import {absSec, localFrame, talkAmount, wordAt} from '../data/clips';

const GREEN = '#35d07f';

/** ANS04-C5 - Split demo: kartu ATM miring lolos celah (atas) + Bodi menggelindingkan tutup bulat (bawah) */
export const C5: React.FC = () => {
  const f = useCurrentFrame();
  const L = (s: number) => localFrame(4, s);
  const mouth = talkAmount(absSec(4, f));
  const tTilt = L(wordAt('miringkan'));
  const tSlide = L(wordAt('ATM'));
  const tPass = L(wordAt('lolos'));
  const tRoll0 = L(wordAt('lingkaran'));
  const tRoll1 = L(wordAt('digelindingkan', 1)) + 8;
  const tDing = L(wordAt('mudah'));
  const swap = L(33.55);

  /* ---------- panel atas ---------- */
  const slotY = 520;
  const cardTilt = track(f, [[tTilt - 6, 0], [tTilt + 10, 24], [tSlide + 40, 24], [tPass, 0]]);
  const cardY = track(f, [[L(29.1), 150], [tTilt + 10, 250], [tSlide + 4, 300], [tPass, slotY + 120]]);
  const cardX = track(f, [[L(29.1), 540], [tTilt + 10, 540], [tPass, 540]]);
  const topIn = ease(clamp01((f - swap) / 14));

  /* ---------- panel bawah: Bodi + tutup bulat ---------- */
  const v = (700 - 200) / (tRoll1 - tRoll0); // px/frame
  const bx = f < tRoll0 ? 200 : lin(f, tRoll0, tRoll1, 200, 700);
  const rolling = f >= tRoll0 && f < tRoll1;
  const baseY = 1385;
  const s = 1.0;
  const sp = gaitSpeed(v * (CS / s), 0.8);
  const walk = rolling ? walkPose(f, sp, 0.8) : null;
  const wy = rolling ? walkY(f, sp, 0.8) * (s / CS) : 0;
  const R = 130;
  const wheelX = f < tRoll0 ? 430 : bx + 230;
  const wheelRot = f < tRoll0 ? 0 : ((wheelX - 430) / R) * (180 / Math.PI);
  const talkPose = {...IDLE, armR: 40 + 25 * Math.sin(f * 0.3), bendR: 40, armL: -8, bendL: 14};
  const pose = rolling && walk ? {...walk, armR: 72, bendR: 8, bendL: 20} : f >= tRoll1 ? {...IDLE, armR: 20, bendR: 30} : talkPose;
  const bulb = f >= tDing && f < tDing + 34;

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{background: '#101626'}}>
      <defs>
        <clipPath id="c5top">
          <rect x={0} y={0} width={1080} height={940} />
        </clipPath>
        <clipPath id="c5bot">
          <rect x={0} y={950} width={1080} height={970} />
        </clipPath>
        <clipPath id="c5card">
          <rect x={0} y={0} width={1080} height={slotY + 6} />
        </clipPath>
        <linearGradient id="c5cardg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3c8dff" />
          <stop offset="1" stopColor="#1b3f9a" />
        </linearGradient>
      </defs>

      {/* ============ PANEL ATAS ============ */}
      <g clipPath="url(#c5top)">
        <rect width={1080} height={940} fill="#18233f" />
        {Array.from({length: 18}).map((_, i) => (
          <line key={i} x1={i * 64} y1={0} x2={i * 64} y2={940} stroke="rgba(120,190,255,0.08)" strokeWidth={2} />
        ))}
        {/* DEMO KARTU ATM */}
        <g opacity={1 - topIn} transform={`translate(0 ${-topIn * 80})`}>
          <rect x={150} y={slotY - 70} width={780} height={150} rx={20} fill="#5b6478" stroke={INK} strokeWidth={7} />
          <rect x={170} y={slotY - 50} width={740} height={42} rx={10} fill="#d7dbe8" opacity={0.18} />
          <rect x={190} y={slotY - 20} width={700} height={42} rx={10} fill="#05070d" stroke={INK} strokeWidth={5} />
          <g clipPath="url(#c5card)">
            <g transform={`translate(${cardX} ${cardY}) rotate(${cardTilt})`}>
              <rect x={-190} y={-120} width={380} height={240} rx={26} fill="url(#c5cardg)" stroke={INK} strokeWidth={7} />
              <rect x={-190} y={-70} width={380} height={46} fill="#0b1026" opacity={0.85} />
              <rect x={-150} y={20} width={74} height={56} rx={10} fill={GOLD} stroke={INK} strokeWidth={4} />
              <rect x={-140} y={96 - 16} width={200} height={12} rx={6} fill="rgba(255,255,255,0.7)" />
              <polygon points="-190,-120 40,-120 -60,120 -190,120" fill="rgba(255,255,255,0.12)" />
            </g>
          </g>
          {f >= tPass + 2 && (
            <g transform={`translate(540 ${slotY + 170})`}>
              <circle r={62} fill={GREEN} stroke={INK} strokeWidth={8} />
              <polyline points="-30,2 -8,26 34,-24" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          )}
          <Boom text="Zip!" at={tPass - 2} x={800} y={330} size={120} color={GOLD} rot={8} />
        </g>
        {/* DEMO LINGKARAN: batang berputar tidak pernah lebih panjang dari diameter */}
        <g opacity={topIn} transform={`translate(0 ${(1 - topIn) * 80})`}>
          <circle cx={540} cy={470} r={236} fill="#05070d" stroke={INK} strokeWidth={8} />
          <circle cx={540} cy={470} r={236} fill="none" stroke="#7fd6ff" strokeWidth={6} strokeDasharray="4 14" />
          <g transform={`translate(540 470) rotate(${Math.max(0, f - swap) * 3.2})`}>
            <line x1={-236} y1={0} x2={236} y2={0} stroke={GOLD} strokeWidth={14} strokeLinecap="round" />
            <circle cx={-236} cy={0} r={15} fill={RED} stroke={INK} strokeWidth={5} />
            <circle cx={236} cy={0} r={15} fill={RED} stroke={INK} strokeWidth={5} />
          </g>
          <g transform="translate(540 790)">
            <polygon points="-210,-46 210,-46 228,0 210,46 -210,46 -228,0" fill={ORANGE} stroke={INK} strokeWidth={7} />
            <text textAnchor="middle" y={20} fontFamily="'Arial Black', Impact, sans-serif" fontSize={54} fill="#fff" stroke={INK} strokeWidth={9} paintOrder="stroke">
              DIAMETER SAMA
            </text>
          </g>
        </g>
      </g>

      {/* pembatas split */}
      <rect x={0} y={938} width={1080} height={14} fill={GOLD} />
      <rect x={0} y={952} width={1080} height={6} fill={INK} />

      {/* ============ PANEL BAWAH ============ */}
      <g clipPath="url(#c5bot)">
        <rect x={0} y={950} width={1080} height={970} fill="#ffd9a3" />
        <rect x={0} y={950} width={1080} height={120} fill="#ffb877" />
        <Floor y={1070} top="#6a7185" bottom="#2f3446" scroll={rolling ? (f - tRoll0) * 0.02 : 0} />
        <Actor x={bx} y={baseY - wy} s={s} contact>
          <Stickman pose={pose} frame={f} mouth={mouth} eye={bulb ? 'happy' : 'normal'} />
        </Actor>
        <ellipse cx={wheelX} cy={baseY + 6} rx={R * 0.95} ry={14} fill="rgba(0,0,0,0.3)" />
        <WheelCover cx={wheelX} cy={baseY - R + 2} r={R} rot={wheelRot} />
        {/* tangan Bodi di atas tutup */}
        {rolling && <circle cx={bx + 138 * s} cy={baseY - wy - 181 * s} r={9 * s + 2} fill="#e0a066" stroke={INK} strokeWidth={3} />}
        {bulb && (
          <g transform={`translate(${bx} ${baseY - 520 - Math.sin((f - tDing) * 0.5) * 6})`}>
            <circle r={44} fill={GOLD} stroke={INK} strokeWidth={7} />
            <rect x={-20} y={40} width={40} height={30} rx={6} fill={IRON_D} stroke={INK} strokeWidth={5} />
            {[-1, 0, 1].map((k) => (
              <line key={k} x1={k * 70} y1={-60 - Math.abs(k) * -10} x2={k * 96} y2={-92} stroke={GOLD} strokeWidth={8} strokeLinecap="round" />
            ))}
          </g>
        )}
        <Boom text="Ding!" at={tDing} x={Math.min(bx + 160, 900)} y={baseY - 600} size={110} color={GOLD} rot={7} />
      </g>
      <Vignette />
    </svg>
  );
};
