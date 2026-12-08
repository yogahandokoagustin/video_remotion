import React from 'react';
import {AbsoluteFill, Audio, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Captions} from './Captions';
import {SfxTrack} from './SfxTrack';
import {BonengRigCharacter, pointHandScreen} from './boneng/BonengRig';
import type {Brows, Eyes, Pose} from './boneng/BonengRig';
import {mouthAt} from './boneng/visemes';
import {Broom, Cat, Ear, OL, Pill, Pillow, Sandal, Smoke, Spark, TV} from './art';
import {CLIP_STARTS_SEC, FPS, wordAt} from './data/clips';
import {clamp01, ease, track} from './utils';

const F = (s: number) => Math.round(s * FPS);
const T = {
  radar: wordAt('radar'), lima: wordAt('lima'), santai: wordAt('santai'), tiba: wordAt('tiba-tiba'), langsung: wordAt('langsung'),
  ninja: wordAt('ninja'), tv: wordAt('TV'), bantal: wordAt('bantal'), memegang: wordAt('memegang'), sapu: wordAt('sapu'),
  menyapu: wordAt('menyapu'), pujian: wordAt('pujian'), pintu: wordAt('pintu'), ternyata: wordAt('ternyata'),
  cuma: wordAt('cuma'), pernah: wordAt('Pernah'),
};
const [, B2, B3, B4, B5] = [0, ...CLIP_STARTS_SEC.slice(1)];
const TOP = 690;
const SIZE = 983;

/* ---------------- linimasa Boneng (satu karakter berkelanjutan, tanpa reset antar adegan) ---------------- */
const bonengX = (f: number) =>
  track(f, [
    [0, 540], [F(T.ninja + 0.35), 540], [F(T.ninja + 0.75), 300], [F(T.bantal - 0.4), 300],
    [F(T.bantal + 0.05), 790], [F(T.memegang - 0.2), 790], [F(T.memegang + 0.3), 540],
  ]);
const pose = (s: number): Pose => (s < B2 ? 'cheerful' : s < T.tiba ? 'idle' : s < T.langsung ? 'thinking' : s < T.ternyata ? 'point' : 'wave');
const eyes = (s: number): Eyes => {
  if (s < B2) return 'happy_arc';
  if (s < T.tiba) return 'half';
  if (s < T.tiba + 0.9) return 'surprised';
  if (s >= T.ninja && s < T.ninja + 1.3) return 'wink';
  if (s >= T.sapu - 0.2 && s < T.sapu + 1.0) return 'wink';
  if (s >= T.menyapu && s < T.pintu - 0.4) return 'happy_arc';
  if (s >= T.ternyata && s < T.ternyata + 1.0) return 'surprised';
  if (s >= T.pernah) return 'wink';
  return 'open';
};
const brows = (s: number): Brows => {
  if (s < B2) return 'cheerful';
  if (s < T.tiba) return 'neutral';
  if (s < T.langsung) return 'raised';
  if (s < T.pintu - 0.4) return 'cheerful';
  if (s < T.ternyata) return 'neutral';
  if (s < T.cuma) return 'raised';
  return 'cheerful';
};

/* ---------------- latar kampung/rumah Indonesia hangat ---------------- */
const Room: React.FC<{f: number}> = ({f}) => {
  const s = f / FPS;
  const door = ease(clamp01((s - T.pintu) / 0.8));
  const leaf = 250 * (1 - door * 0.86);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
      <defs>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE6BC" /><stop offset="1" stopColor="#F6C58A" /></linearGradient>
        <linearGradient id="flr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D69A66" /><stop offset="1" stopColor="#A9683F" /></linearGradient>
        <pattern id="kawung" width="120" height="120" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="#D9A560" strokeWidth="4" opacity="0.55"><circle cx="30" cy="30" r="24" /><circle cx="90" cy="30" r="24" /><circle cx="30" cy="90" r="24" /><circle cx="90" cy="90" r="24" /><circle cx="60" cy="60" r="24" /></g>
        </pattern>
      </defs>
      <rect width={1080} height={1330} fill="url(#wall)" />
      <rect width={1080} height={1330} fill="url(#kawung)" />
      <rect width={1080} height={110} fill="#B84A39" />
      <path d={`M 0 110 ${Array.from({length: 19}).map((_, i) => `l 30 -26 l 30 26`).join(' ')}`} fill="#DAA53E" stroke={OL} strokeWidth={4} />
      <rect y={104} width={1080} height={12} fill="#DAA53E" />
      {/* jendela + tirai */}
      <rect x={70} y={470} width={240} height={300} rx={10} fill="#BDEBFF" stroke={OL} strokeWidth={9} />
      <path d="M 190 470 V 770 M 70 620 H 310" stroke={OL} strokeWidth={8} />
      <path d="M 52 456 Q 90 560 74 790 L 40 790 Z M 328 456 Q 290 560 306 790 L 340 790 Z" fill="#4A8B9C" stroke={OL} strokeWidth={6} />
      {/* pintu teras */}
      <rect x={744} y={410} width={290} height={920} fill="#8A5A3A" stroke={OL} strokeWidth={9} />
      <rect x={764} y={430} width={250} height={900} fill="#9FD98A" />
      <circle cx={900} cy={560} r={46} fill="#FFE27A" stroke={OL} strokeWidth={5} opacity={door} />
      <path d="M 764 1130 q 40 -60 80 0 t 80 0 t 90 0 V 1330 H 764 Z" fill="#5FB26A" opacity={door} />
      <polygon points={`${1014 - leaf},${430} 1014,${430} 1014,1330 ${1014 - leaf},${1330}`} fill="#B7794A" stroke={OL} strokeWidth={8} />
      <rect x={1014 - leaf + 22} y={470} width={Math.max(0, leaf - 44)} height={300} fill="#BDEBFF" stroke={OL} strokeWidth={6} opacity={1 - door * 0.6} />
      <circle cx={1014 - leaf + 24} cy={900} r={12} fill="#DAA53E" stroke={OL} strokeWidth={4} />
      {/* lantai ubin */}
      <rect y={1330} width={1080} height={590} fill="url(#flr)" />
      {Array.from({length: 9}).map((_, i) => <line key={`h${i}`} x1={0} y1={1330 + Math.pow(i / 8, 1.7) * 590} x2={1080} y2={1330 + Math.pow(i / 8, 1.7) * 590} stroke="rgba(74,44,24,0.25)" strokeWidth={4} />)}
      {Array.from({length: 13}).map((_, i) => <line key={`v${i}`} x1={540 + (i - 6) * 90} y1={1330} x2={540 + (i - 6) * 230} y2={1920} stroke="rgba(74,44,24,0.2)" strokeWidth={4} />)}
      <rect y={1312} width={1080} height={26} fill="#7A4A2E" stroke={OL} strokeWidth={6} />
    </svg>
  );
};

/* ---------------- elemen depan (di atas Boneng): sofa saat santai ---------------- */
const Foreground: React.FC<{f: number}> = ({f}) => {
  const s = f / FPS;
  const inT = ease(clamp01((s - B2) / 0.25));
  const outT = ease(clamp01((s - T.langsung) / 0.3));
  const show = s >= B2 - 0.05 && s < T.langsung + 0.4;
  if (!show) return null;
  const dy = (1 - inT) * 520 + outT * 560;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
      <g transform={`translate(0 ${dy})`}>
        <path d="M -30 1450 Q -30 1420 30 1420 L 1050 1420 Q 1110 1420 1110 1450 L 1110 1760 L -30 1760 Z" fill="#C0534A" stroke={OL} strokeWidth={9} />
        <rect x={40} y={1470} width={400} height={190} rx={34} fill="#D9695E" stroke={OL} strokeWidth={8} />
        <rect x={640} y={1470} width={400} height={190} rx={34} fill="#D9695E" stroke={OL} strokeWidth={8} />
        {[110, 300, 710, 900].map((x) => <circle key={x} cx={x} cy={1566} r={9} fill="#B84A39" stroke={OL} strokeWidth={3} />)}
        <rect x={-30} y={1660} width={1140} height={110} fill="#A9423B" stroke={OL} strokeWidth={8} />
      </g>
    </svg>
  );
};

/* ---------------- prop mengambang (top: 255 px) ---------------- */
const PropZone: React.FC<{f: number}> = ({f}) => {
  const s = f / FPS;
  const {fps} = useVideoConfig();
  const bob = Math.sin(f * 0.08) * 12;
  const pop = (t: number) => (s < t ? 0 : spring({frame: f - F(t), fps, config: {damping: 10, stiffness: 170, mass: 0.7}}));
  let pill = '';
  let pillAt = 0;
  let svg: React.ReactNode = null;
  if (s < B2) {
    pill = 'radar telinga super'; pillAt = 0.3;
    const ping = ((f * 0.03) % 1);
    svg = (
      <g transform={`translate(0 ${bob})`}>
        <Ear x={470} y={520} s={0.95} />
        {[0, 1, 2].map((i) => { const u = (ping + i / 3) % 1; return <path key={i} d={`M ${560 + u * 130} ${520 - 60 - u * 40} Q ${600 + u * 150} 520 ${560 + u * 130} ${520 + 60 + u * 40}`} fill="none" stroke="#35A7D9" strokeWidth={12} strokeLinecap="round" opacity={1 - u} />; })}
        <g transform={`translate(${830 + Math.sin(f * 0.3) * 8} 560)`}><Sandal x={0} y={0} s={0.7} rot={-20} /></g>
      </g>
    );
    if (s >= T.lima) pill = 'dari 50 meter!', pillAt = T.lima;
  } else if (s < B3) {
    if (s < T.tiba) {
      pill = 'santai nonton kartun'; pillAt = B2 + 0.2;
      svg = <g transform={`translate(0 ${bob})`}><TV x={540} y={520} s={1.05} f={f} /></g>;
    } else {
      pill = 'suara sandal jepit?!'; pillAt = T.tiba;
      svg = (
        <g transform={`translate(0 ${bob})`}>
          <g transform={`translate(${470 + Math.sin(f * 0.9) * 10} 530)`}><Sandal x={0} y={0} s={1.3} rot={-25} /></g>
          {[0, 1, 2].map((i) => <path key={i} d={`M ${640 + i * 46} ${470 - i * 10} q 24 60 0 120`} stroke="#35A7D9" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.4 + 0.6 * Math.abs(Math.sin(f * 0.3 + i))} />)}
          <text x={800} y={470} fontFamily="'Arial Black',sans-serif" fontSize={54} fill="#B84A39" stroke={OL} strokeWidth={9} paintOrder="stroke" transform="rotate(-10 800 470)">srek!</text>
        </g>
      );
    }
  } else if (s < B4) {
    if (s < T.langsung) {
      pill = '0,5 detik!'; pillAt = B3 + 0.2;
      svg = (
        <g transform={`translate(540 ${520 + bob})`}>
          <circle r={130} fill="#FFF6E0" stroke={OL} strokeWidth={10} />
          <rect x={-18} y={-166} width={36} height={32} rx={8} fill="#DAA53E" stroke={OL} strokeWidth={7} />
          <line x1={0} y1={0} x2={Math.sin(f * 0.5) * 90} y2={-Math.cos(f * 0.5) * 90} stroke="#E63946" strokeWidth={12} strokeLinecap="round" />
          <circle r={14} fill={OL} />
        </g>
      );
    } else {
      pill = 'mode ninja!'; pillAt = T.langsung;
      const card = (x: number, label: string, t: number, doneAt: number, icon: React.ReactNode) => {
        const p = pop(t);
        const done = s >= doneAt;
        return (
          <g transform={`translate(${x} ${540 + bob}) scale(${p})`}>
            <rect x={-110} y={-120} width={220} height={240} rx={28} fill="#FFF6E0" stroke={OL} strokeWidth={8} />
            <g transform="translate(0 -20)">{icon}</g>
            <text y={96} textAnchor="middle" fontFamily="'Arial Black',sans-serif" fontSize={36} fill={OL}>{label}</text>
            <g transform="translate(78 -92)"><circle r={26} fill={done ? '#35D07F' : '#FFFFFF'} stroke={OL} strokeWidth={6} />{done && <polyline points="-12,2 -3,12 14,-10" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />}</g>
          </g>
        );
      };
      svg = (
        <g>
          {card(300, 'tv mati', T.langsung + 0.1, T.tv + 0.2, <TV x={0} y={0} s={0.34} on={s < T.tv} f={f} />)}
          {card(540, 'bantal rapi', T.langsung + 0.3, T.bantal + 0.6, <Pillow x={0} y={0} s={0.62} />)}
          {card(780, 'pegang sapu', T.langsung + 0.5, T.sapu + 0.3, <Broom x={0} y={-10} rot={35} s={0.2} />)}
        </g>
      );
    }
  } else if (s < B5) {
    if (s < T.pujian) {
      pill = 'wajah paling rajin'; pillAt = B4 + 0.2;
      svg = <g transform={`translate(540 ${520 + bob})`}>{[0, 1, 2, 3].map((i) => <Spark key={i} x={Math.cos(f * 0.06 + i * 1.6) * 210} y={Math.sin(f * 0.06 + i * 1.6) * 90} r={34 + (i % 2) * 14} rot={f * 3} />)}<Broom x={0} y={-30} rot={Math.sin(f * 0.35) * 14} s={0.32} /></g>;
    } else {
      pill = 'nunggu pujian...'; pillAt = T.pujian;
      svg = (
        <g transform={`translate(540 ${500 + bob})`}>
          <ellipse rx={230} ry={120} fill="#FFF6E0" stroke={OL} strokeWidth={9} />
          <circle cx={-170} cy={150} r={18} fill="#FFF6E0" stroke={OL} strokeWidth={6} /><circle cx={-130} cy={190} r={11} fill="#FFF6E0" stroke={OL} strokeWidth={5} />
          <text textAnchor="middle" y={22} fontFamily="'Arial Black',sans-serif" fontSize={70} fill="#B84A39" stroke={OL} strokeWidth={8} paintOrder="stroke">pujian?</text>
          <Spark x={170} y={-84} r={34} rot={f * 4} /><Spark x={-190} y={-70} r={26} rot={-f * 3} />
        </g>
      );
    }
  } else if (s < T.ternyata) {
    pill = 'pintu dibuka...'; pillAt = B5 + 0.2;
    svg = <g transform={`translate(0 ${bob})`}><path d="M 440 700 q 100 -160 200 0" stroke="#B84A39" strokeWidth={14} fill="none" strokeLinecap="round" strokeDasharray="4 26" /><text x={540} y={560} textAnchor="middle" fontFamily="'Arial Black',sans-serif" fontSize={110} fill="#B84A39" stroke={OL} strokeWidth={12} paintOrder="stroke">???</text></g>;
  } else if (s < T.pernah) {
    pill = 'plot twist!'; pillAt = T.ternyata;
    svg = <g transform={`translate(0 ${bob})`}><Cat x={500} y={540} s={1.0} f={f} />{[0, 1].map((i) => <Spark key={i} x={250 + i * 600} y={460 + i * 40} r={34} rot={f * 4} />)}</g>;
  } else {
    pill = 'pernah kena prank radar?'; pillAt = T.pernah;
    svg = <g transform={`translate(0 ${bob})`}><Cat x={500} y={540} s={0.9} f={f} sandal={false} />{['?', '?', '?'].map((q, i) => <text key={i} x={230 + i * 300} y={430 + (i % 2) * 90 + Math.sin(f * 0.1 + i) * 10} fontFamily="'Arial Black',sans-serif" fontSize={110} fill="#B84A39" stroke={OL} strokeWidth={12} paintOrder="stroke" textAnchor="middle">{q}</text>)}</g>;
  }
  return (
    <>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>{svg}</svg>
      <Pill key={pill} text={pill} y={255} f={f} at={F(pillAt)} />
    </>
  );
};

/* ---------------- efek adegan: asap ninja, garis kecepatan, bantal, sapu, kucing di pintu, wipe transisi ---------------- */
const Fx: React.FC<{f: number; bx: number; walking: boolean}> = ({f, bx, walking}) => {
  const s = f / FPS;
  const hand = pointHandScreen(bx, TOP, SIZE);
  const sweeping = s >= T.menyapu && s < T.pintu - 0.3;
  const dropT = s - T.ternyata;
  const broomVisible = s >= T.sapu && s < T.ternyata + 0.9;
  const broomRot = sweeping ? Math.sin(f * 0.35) * 13 : s < T.menyapu ? Math.sin(f * 0.15) * 2 : dropT > 0 ? dropT * 220 : 0;
  const broomY = dropT > 0 ? hand.y + dropT * dropT * 900 : hand.y;
  const grab = clamp01((s - T.sapu) / 0.2);
  const pillowS = track(f, [[0, 0], [F(T.langsung), 0]]);
  // posisi bantal: di sofa -> jatuh ke lantai saat Boneng bangun -> dirapikan dengan lompatan kecil
  const px = track(f, [[F(B2), 860], [F(T.langsung), 860], [F(T.langsung + 0.35), 700], [F(T.bantal + 0.2), 700], [F(T.bantal + 0.6), 880]]);
  const py = track(f, [[F(B2), 1440], [F(T.langsung), 1440], [F(T.langsung + 0.35), 1590], [F(T.bantal + 0.2), 1590], [F(T.bantal + 0.4), 1480], [F(T.bantal + 0.6), 1580]]);
  const pr = track(f, [[F(T.langsung), -12], [F(T.langsung + 0.35), 50], [F(T.bantal + 0.2), 50], [F(T.bantal + 0.6), 0]]);
  const smokeU = clamp01((s - T.langsung) / 0.6);
  const door = s >= T.ternyata - 0.1;
  const catX = track(f, [[F(T.ternyata), 1180], [F(T.ternyata + 0.8), 900]]);
  const dust = s >= T.menyapu && s < T.pintu - 0.3;
  const b = [B2, B3, B4, B5].find((x) => Math.abs(s - x) < 0.25);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
      {s >= B2 - 0.05 && s < T.pintu + 3 && <Pillow x={px} y={py} rot={pr} s={0.9} />}
      {s >= T.langsung && s < T.langsung + 0.6 && <Smoke x={540} y={1100} u={smokeU} />}
      {walking && [0, 1, 2, 3].map((i) => <line key={i} x1={bx + 220 + i * 40} y1={1000 + i * 150} x2={bx + 520 + i * 40} y2={1000 + i * 150} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.7} />)}
      {broomVisible && <Broom x={hand.x + 28 + (1 - grab) * 260 + (sweeping ? Math.sin(f * 0.35) * 40 : 0)} y={broomY - 60} rot={broomRot} s={0.82} />}
      {dust && [0, 1, 2].map((i) => { const u = ((f * 0.05 + i / 3) % 1); return <circle key={i} cx={hand.x + 60 + Math.sin(f * 0.35) * 90 - u * 80 * (i - 1)} cy={1690 - u * 60} r={16 + u * 20} fill="#F4F0E8" stroke={OL} strokeWidth={4} opacity={1 - u} />; })}
      {door && <Cat x={catX} y={1560} s={0.42} f={f} />}
      {b !== undefined && (() => {
        const u = clamp01((s - (b - 0.2)) / 0.4);
        const x = -900 + u * 2900;
        return <g transform={`translate(${x} 960) rotate(-14)`}><rect x={-300} y={-1300} width={600} height={2600} fill="#FFD23F" stroke={OL} strokeWidth={10} /><rect x={-150} y={-1300} width={90} height={2600} fill="#FFF6E0" opacity={0.7} /></g>;
      })()}
    </svg>
  );
};

export const Boneng04: React.FC = () => {
  const f = useCurrentFrame();
  const s = f / FPS;
  const bx = bonengX(f);
  const dx = bx - bonengX(f - 1);
  const walking = Math.abs(dx) > 0.5;
  const viseme = mouthAt(s, FPS);
  return (
    <AbsoluteFill style={{background: '#FFE3B5'}}>
      <Audio src={staticFile('narasi.mp3')} volume={1} />
      <SfxTrack />
      <Room f={f} />
      <BonengRigCharacter frame={f} pose={pose(s)} eyes={eyes(s)} brows={brows(s)} mouth={viseme} isWalking={walking} x={bx} top={TOP} size={SIZE} lean={Math.max(-8, Math.min(8, dx * 1.2))} />
      <Foreground f={f} />
      <Fx f={f} bx={bx} walking={walking} />
      <PropZone f={f} />
      <Captions />
    </AbsoluteFill>
  );
};
