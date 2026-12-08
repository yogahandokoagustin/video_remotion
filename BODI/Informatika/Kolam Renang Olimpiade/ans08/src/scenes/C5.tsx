import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {IDLE} from '../poses';
import {clamp01, ease} from '../utils';
import {Cube, GOLD, INK, Tag, Vignette} from '../world';
import {Ring, Swimmer} from '../pool';
import {absSec, localFrame, talkAmount, wordAt} from '../data/clips';

const RED = '#ff3b4a';
const CYAN = '#5ff0ff';

/** ANS08-C5 - Split-screen pantulan gelombang: dangkal (merah memantul) vs 3 m (cyan teredam habis) */
export const C5: React.FC = () => {
  const f = useCurrentFrame();
  const L = (s: number) => localFrame(4, s);
  const mouth = talkAmount(absSec(4, f));
  const tBola = L(wordAt('bola'));
  const tDeepStart = L(38.88);
  const tTeredam = L(wordAt('teredam'));
  const topActive = f < tDeepStart - 6;
  const SY = 290;
  const FL1 = 770; // lantai 1,5 m
  const PERIOD = 78;
  // panel atas: gelombang turun, memantul naik, menghantam perenang
  const topWaves = [0, 1, 2].map((k) => ({u: ((f - k * 26) % PERIOD) / PERIOD, ok: f - k * 26 >= 0}));
  const jolt = topWaves.some((w) => w.ok && w.u > 0.93) ? -16 : 0;
  // panel bawah: gelombang turun dan memudar
  const BS = 1090; // perenang bawah
  const FL2 = 1790;
  const deepWaves = [0, 1, 2].map((k) => ({u: ((f - k * 40) % 120) / 120, ok: f - k * 40 >= 0}));
  const ball = f >= tBola ? Math.abs(Math.sin((f - tBola) * 0.16)) * 120 : 0;
  const bulb = f >= tTeredam && f < tTeredam + 40;
  const point = {...IDLE, armR: 84 + 5 * Math.sin(f * 0.3), bendR: 0, armL: -8, bendL: 14};
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{background: '#06295a'}}>
      <defs>
        <linearGradient id="c5a" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4fc3e8" />
          <stop offset="1" stopColor="#15609e" />
        </linearGradient>
        <linearGradient id="c5b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3aa6e0" />
          <stop offset="1" stopColor="#052a5c" />
        </linearGradient>
        <clipPath id="c5top"><rect x={0} y={0} width={1080} height={936} /></clipPath>
        <clipPath id="c5bot"><rect x={0} y={956} width={1080} height={964} /></clipPath>
      </defs>
      {/* ===== panel atas: kolam dangkal 1,5 m ===== */}
      <g clipPath="url(#c5top)">
        <rect width={1080} height={936} fill="url(#c5a)" />
        {Array.from({length: 14}).map((_, c) => <Cube key={c} x={-10 + c * 84} y={FL1} s={64} front={c % 2 ? '#6b7da0' : '#7d8fb0'} top="#a9bad6" side="#4c5c7c" stroke="#0a1730" />)}
        <rect x={0} y={FL1 + 64} width={1080} height={200} fill="#0a1730" />
        {topWaves.map((w, i) => {
          if (!w.ok) return null;
          const down = w.u < 0.5;
          const p = down ? w.u / 0.5 : (w.u - 0.5) / 0.5;
          const y = down ? SY + 40 + (FL1 - SY - 40) * p : FL1 - (FL1 - SY - 40) * p;
          const bounce = !down;
          return <Ring key={i} cx={560} cy={y} rx={70 + (down ? p : 1 - p * 0.2) * 200} ry={16 + p * 30} color={RED} w={12} o={bounce ? 0.95 : 0.8} />;
        })}
        {topWaves.some((w) => w.ok && Math.abs(w.u - 0.5) < 0.03) && <ellipse cx={560} cy={FL1} rx={170} ry={22} fill="none" stroke="#fff" strokeWidth={12} />}
        <Swimmer x={500} y={SY + jolt} s={1.3} f={f} speed={7} />
        {jolt !== 0 && [0, 1, 2, 3].map((i) => <line key={i} x1={560 + (i - 1.5) * 60} y1={SY + 50} x2={560 + (i - 1.5) * 90} y2={SY + 100} stroke={RED} strokeWidth={9} strokeLinecap="round" />)}
        <Tag text="1,5 M" at={0} x={910} y={FL1 - 90} w={240} color="#ff7a1a" />
        {/* bola bekel memantul */}
        {f >= tBola && (
          <g transform={`translate(160 ${FL1 - 40 - ball})`}>
            <circle r={36} fill={GOLD} stroke={INK} strokeWidth={6} />
            <ellipse cx={-10} cy={-12} rx={9} ry={6} fill="#fff" opacity={0.7} />
            <g transform="translate(70 30)" stroke={INK} strokeWidth={5} strokeLinecap="round">
              {[0, 60, 120].map((a) => <line key={a} x1={0} y1={0} x2={Math.cos((a * Math.PI) / 180) * 22} y2={Math.sin((a * Math.PI) / 180) * 22} />)}
              {[0, 60, 120].map((a) => <line key={`n${a}`} x1={0} y1={0} x2={-Math.cos((a * Math.PI) / 180) * 22} y2={-Math.sin((a * Math.PI) / 180) * 22} />)}
            </g>
          </g>
        )}
        {!topActive && <rect width={1080} height={936} fill="#000" opacity={0.42} />}
      </g>
      {/* ===== pembatas ===== */}
      <rect x={0} y={934} width={1080} height={14} fill={GOLD} />
      <rect x={0} y={948} width={1080} height={8} fill={INK} />
      {/* ===== panel bawah: kolam 3 m ===== */}
      <g clipPath="url(#c5bot)">
        <rect x={0} y={956} width={1080} height={964} fill="url(#c5b)" />
        {Array.from({length: 14}).map((_, c) => <Cube key={c} x={-10 + c * 84} y={FL2} s={64} front={c % 2 ? '#5a6a8a' : '#6b7da0'} top="#9aaccc" side="#3c4a68" stroke="#0a1730" />)}
        {deepWaves.map((w, i) => {
          if (!w.ok) return null;
          const y = BS + 40 + (FL2 - BS - 40) * w.u;
          const o = Math.max(0, 1 - w.u * 1.5);
          return <Ring key={i} cx={560} cy={y} rx={70 + w.u * 260} ry={16 + w.u * 40} color={CYAN} w={Math.max(2, 12 * (1 - w.u))} o={o * 0.9} />;
        })}
        <Swimmer x={500} y={BS} s={1.3} f={f} speed={7} />
        <Tag text="3 M" at={0} x={910} y={FL2 - 90} w={200} color="#e63946" />
        {topActive && <rect x={0} y={956} width={1080} height={964} fill="#000" opacity={0.42} />}
        {/* Bodi menunjuk gelombang yang habis */}
        <Actor x={130} y={1440} s={0.85} contact>
          <Stickman pose={point} frame={f} mouth={Math.max(mouth, 0.08)} eye={bulb ? 'happy' : 'normal'} />
        </Actor>
        {bulb && (
          <g transform={`translate(130 ${1440 - 380 - Math.sin((f - tTeredam) * 0.5) * 6})`}>
            <circle r={40} fill={GOLD} stroke={INK} strokeWidth={7} />
            <rect x={-18} y={36} width={36} height={26} rx={6} fill="#6b7385" stroke={INK} strokeWidth={5} />
            {[-1, 0, 1].map((k) => <line key={k} x1={k * 64} y1={-52 + Math.abs(k) * 10} x2={k * 90} y2={-84 + Math.abs(k) * 14} stroke={GOLD} strokeWidth={8} strokeLinecap="round" />)}
          </g>
        )}
      </g>
      <Vignette />
    </svg>
  );
};
