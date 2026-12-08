import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig, delayRender, continueRender} from 'remotion';
import {BonengRigCharacter} from './BonengRig';
import {BedroomBG, Blanket, BunchedBlanket, W, H} from './components/Bedroom';
import {Mosquito} from './components/Mosquito';
import {NgiungProp, EarProp, BulbProp, ZzzProp, ConcertProp, RacketProp, EmptyProp, SwitchProp, AgainProp, ChoiceProp} from './components/Props6';
import {Pill} from './components/Props';
import {Captions} from './components/Captions';
import {
  at, num, ARMS, EYES, BROWS, TALKING, DY, ROT, SHAKE, SQUASH, FLIP, PAN_X, PAN_Y, BLANKET_TOP, BLANKET_ON, RACKET_HAND, RACKET_ON,
  lightOn, LIGHT_EVENTS, mosquitoAt, WIPES,
} from './lib/story';
import {SFX_CUES, SFX_DURATION} from './lib/sfx';

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const easeOutBack = (x: number) => {
  const u = clamp(x, 0, 1), c1 = 1.70158, c3 = c1 + 1;
  return 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2);
};
const popAt = (t: number, t0: number, dur = 0.32) => (t < t0 ? 0 : easeOutBack((t - t0) / dur));

const fontCss = `
@font-face { font-family: 'Poppins'; font-weight: 700; src: url('${staticFile('fonts/Poppins-Bold.ttf')}') format('truetype'); }
@font-face { font-family: 'Poppins'; font-weight: 800; src: url('${staticFile('fonts/Poppins-Bold.ttf')}') format('truetype'); }
`;

const PILLS: [number, number, string][] = [
  [0.15, 3.8, 'jam 2 pagi...'],
  [3.8, 5.45, 'ngiiing di kuping!'],
  [5.45, 9.4, 'lampu nyala: hilang!'],
  [9.4, 11.97, 'baru mau merem'],
  [11.97, 18.0, 'konser solo di telinga'],
  [18.0, 24.4, 'mode ksatria raket'],
  [24.4, 32.3, 'nyamuknya ghaib?'],
  [32.3, 34.4, 'lampu dimatikan lagi'],
  [34.4, 37.5, 'balik dalam 1 detik!'],
  [37.5, 60, 'tim tepuk / tim selimut?'],
];
const PROPS: [number, number, string][] = [
  [0, 3.8, 'ngiung'], [3.8, 5.45, 'ear'], [5.45, 9.4, 'bulb'], [9.4, 11.97, 'zzz'], [11.97, 18.0, 'concert'], [18.0, 24.4, 'racket'],
  [24.4, 32.3, 'empty'], [32.3, 34.4, 'switch'], [34.4, 37.5, 'again'], [37.5, 60, 'choice'],
];
const renderProp = (k: string, t: number) => {
  switch (k) {
    case 'ngiung': return <NgiungProp t={t} />;
    case 'ear': return <EarProp t={t} />;
    case 'bulb': return <BulbProp t={t} />;
    case 'zzz': return <ZzzProp t={t} />;
    case 'concert': return <ConcertProp t={t} />;
    case 'racket': return <RacketProp t={t} />;
    case 'empty': return <EmptyProp t={t} />;
    case 'switch': return <SwitchProp t={t} />;
    case 'again': return <AgainProp t={t} />;
    default: return <ChoiceProp t={t} />;
  }
};

const WipeOverlay: React.FC<{t: number}> = ({t}) => {
  const hit = WIPES.find((bt) => t > bt - 0.16 && t < bt + 0.16);
  if (hit === undefined) return null;
  const u = (t - (hit - 0.16)) / 0.32;
  return (
    <g transform={`translate(${-1300 + u * 2600} 0) skewX(-12)`}>
      <rect x={0} y={-50} width={1250} height={H + 100} fill="#5B6CC9" />
      <rect x={1250} y={-50} width={90} height={H + 100} fill="#FFFFFF" />
      <rect x={-90} y={-50} width={60} height={H + 100} fill="#FFD84A" />
    </g>
  );
};

const Puff: React.FC<{t: number; t0: number; x: number; y: number}> = ({t, t0, x, y}) => {
  const k = t - t0;
  if (k < 0 || k > 0.6) return null;
  const u = k / 0.6;
  return (
    <g opacity={1 - u}>
      {[[-30, 0, 34], [26, -20, 40], [0, 26, 36], [-6, -34, 30], [40, 18, 28]].map(([dx, dy, r], i) => <circle key={i} cx={x + dx * (1 + u * 1.6)} cy={y + dy * (1 + u * 1.6)} r={r * (0.6 + u)} fill="#fff" stroke="#9AA3C7" strokeWidth={4} />)}
    </g>
  );
};

const Sparks: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => (
  <g transform={`translate(${x} ${y})`}>
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <path key={i} d="M0,0 l14,-22 l-10,0 l18,-30" stroke={i % 2 ? '#FFD84A' : '#7FD8FF'} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" transform={`rotate(${i * 60 + t * 200}) scale(${0.7 + 0.5 * Math.abs(Math.sin(t * 30 + i))})`} />
    ))}
  </g>
);

export const BonengVideo: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const [handle] = React.useState(() => delayRender('font'));
  React.useEffect(() => {
    document.fonts.load('700 40px Poppins').then(() => continueRender(handle)).catch(() => continueRender(handle));
  }, [handle]);

  const bright = lightOn(t);
  const floatY = Math.sin(t * 2.6) * 9;
  const pr = PROPS.find(([a, b]) => t >= a && t < b) ?? PROPS[0];
  const propPop = pr[0] === 0 ? popAt(t, 0.12) : popAt(t, pr[0] + 0.04, 0.3);
  const pill = PILLS.find(([a, b]) => t >= a && t < b) ?? PILLS[0];
  const pillPop = popAt(t, pill[0] + 0.05, 0.3);

  // ---- Boneng (rig PNG pengguna) ----
  const S = 0.9;
  const yTop = 1300 - 957 * S;
  const dy = num(DY, t);
  const arms = at(ARMS, t);
  const flipV = at(FLIP, t);
  const clapAlt = t > 37.9 && t < 39.6 && Math.floor((t - 37.9) / 0.1) % 2 === 1 ? 'idle' : null;
  const armShow = clapAlt ?? arms;
  const eyes = at(EYES, t);
  const brows = at(BROWS, t);
  const rot = ROT(t);
  const shake = SHAKE(t);
  const [sx, sy] = SQUASH(t);
  const feetY = yTop + 957 * S;

  // ---- raket (menempel di tangan, ikut rotasi lengan) ----
  const sway = 1.5 * Math.sin(f * 0.1);
  const waveRot = armShow === 'wave' ? 14 * Math.sin(f * 0.55) : 0;
  const th = ((sway + waveRot) * Math.PI) / 180;
  const O = armShow === 'wave' ? [632, 590] : [512, 560];
  const hd = RACKET_HAND[armShow];
  const px = O[0] + Math.cos(th) * (hd.x - O[0]) - Math.sin(th) * (hd.y - O[1]);
  const py = O[1] + Math.sin(th) * (hd.x - O[0]) + Math.cos(th) * (hd.y - O[1]);
  const rX = 540 + shake + (px - 512) * S * flipV;
  const rY = yTop + dy + py * S;
  let swing = 0;
  if ((t > 18.4 && t < 19.9) || (t > 20.6 && t < 21.5)) swing = 38 * Math.sin(t * 10);
  if (t > 22.64 && t < 23.9) swing = -12;
  const fall = t >= 34.0 ? clamp((t - 34.0) / 0.6, 0, 1) : 0;
  const racketShow = t >= 18.15 && t < 34.6;
  const sparks = (t > 20.0 && t < 20.6) || (t > 21.25 && t < 21.65);

  const mq = mosquitoAt(t);
  const blanketK = t < 18.5 ? clamp((t - 18.0) / 0.5, 0, 1) : t >= 34.2 && t < 34.5 ? 1 - clamp((t - 34.2) / 0.3, 0, 1) : 0;
  const blanketOn = BLANKET_ON(t) || t < 18.5;
  const blanketTop = BLANKET_TOP(t);
  const flashOn = LIGHT_EVENTS.find(([a]) => t >= a && t < a + 0.3);
  const clapFx = [37.97, 38.47, 38.97, 39.37].find((c) => t >= c && t < c + 0.22);

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <style>{fontCss}</style>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', left: 0, top: 0}}>
        <BedroomBG t={t} bright={bright} panX={num(PAN_X, t)} panY={num(PAN_Y, t)} />
        {t >= 18.5 && t < 34.2 && <BunchedBlanket bright={bright} />}
        {t >= 18.0 && t < 24.4 && (
          <g opacity={0.5}>
            {Array.from({length: 16}).map((_, i) => <path key={i} d="M540,780 L540,560" stroke="#fff" strokeWidth={10} strokeLinecap="round" transform={`rotate(${i * 22.5 + 6} 540 780) translate(0 ${-340 - 20 * Math.sin(t * 12 + i)})`} />)}
          </g>
        )}
        <Puff t={t} t0={7.9} x={290} y={550} />
        <Puff t={t} t0={31.6} x={760} y={700} />
        {/* Boneng: rig PNG asli (src/BonengRig.tsx), dibungkus transformasi gerak */}
      </svg>
      <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, transformOrigin: `540px ${feetY}px`, transform: `translateY(${dy}px) rotate(${rot}deg) scale(${sx}, ${sy})`}}>
        <BonengRigCharacter x={540} y={yTop} s={S} frame={f} globalFrame={f} arms={armShow} eyes={eyes} brows={brows} isWalking={false} flip={flipV} shake={shake} talking={TALKING} />
      </div>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', left: 0, top: 0}}>
        {racketShow && (
          <g transform={`translate(${rX} ${rY + (fall > 0 ? 420 * fall * fall : 0)}) rotate(${(hd.rot + swing + (fall > 0 ? 220 * fall : 0)) * flipV + (rot)}) scale(${0.8 * clamp((t - 18.15) / 0.12, 0.01, 1)})`} opacity={1 - fall * fall}>
            <rect x={-12} y={-6} width={24} height={118} rx={11} fill="#2A2A33" stroke="#4A2C18" strokeWidth={6} transform="translate(0 0)" />
            <g transform="translate(0 -18)">
              <rect x={-64} y={-190} width={128} height={196} rx={58} fill="#FFFFFF" stroke="#4A2C18" strokeWidth={8} />
              <path d="M-50,-150 H50 M-50,-112 H50 M-50,-74 H50 M-50,-36 H50 M-26,-176 V-6 M0,-182 V-4 M26,-176 V-6" stroke="#9FA6C0" strokeWidth={4} />
              <circle cx={0} cy={-150} r={0} fill="none" />
            </g>
            {sparks && <g transform="translate(0 -110)"><Sparks x={0} y={0} t={t} /></g>}
          </g>
        )}
        {blanketOn && (
          <g transform={t < 18.5 ? `translate(${-520 * blanketK} ${-420 * blanketK}) rotate(${-34 * blanketK} 540 1300)` : `translate(0 ${240 * blanketK})`} opacity={1 - blanketK}>
            <Blanket top={blanketTop} bright={bright} />
          </g>
        )}
        {clapFx !== undefined && (
          <g transform="translate(540 1000) scale(0.7)" opacity={1 - (t - clapFx) / 0.22}>
            {Array.from({length: 8}).map((_, i) => <path key={i} d="M0,-60 V-110" stroke="#FFD84A" strokeWidth={10} strokeLinecap="round" transform={`rotate(${i * 45})`} />)}
            <text y={-130} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={54} fill="#E5322D" stroke="#fff" strokeWidth={10} paintOrder="stroke">PLOK!</text>
          </g>
        )}
        {mq.vis && <Mosquito x={mq.x} y={mq.y} s={mq.s} rot={mq.rot} face={mq.face} t={t} />}
        <g transform={`translate(540 ${255 + 100 + floatY}) scale(${Math.max(0.001, propPop) * 0.92})`}>{renderProp(pr[2], t)}</g>
        <Pill text={pill[2]} pop={Math.max(0.001, pillPop)} />
        <WipeOverlay t={t} />
        {flashOn && (flashOn[1]
          ? <rect width={W} height={H} fill="#FFFFFF" opacity={(1 - (t - flashOn[0]) / 0.3) * 0.9} />
          : <rect width={W} height={H} fill="#05071A" opacity={(1 - (t - flashOn[0]) / 0.3) * 0.75} />)}
      </svg>
      <Captions />
      <Audio src={staticFile('narasi.mp3')} />
      {SFX_CUES.map((c, i) => (
        <Sequence key={i} from={Math.round(c.t * fps)} durationInFrames={Math.ceil((SFX_DURATION[c.file] ?? 1) * fps) + 2}>
          <Audio src={staticFile(`sfx/${c.file}.wav`)} volume={c.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
