import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig, delayRender, continueRender} from 'remotion';
import {BonengRig, LIMB} from './components/BonengRig';
import {BedroomBG, Cat, W, H} from './components/Bedroom';
import {PhoneProp, PhoneMode, HeartProp, SpeedProp, HangupProp, PillowProp, MeowProp, ThumbProp, PhoneHeld} from './components/Props3';
import {Question, Pill} from './components/Props';
import {Captions} from './components/Captions';
import {rigAt, worldAt, SCALE, GROUND_Y, SCENES} from './lib/motion';
import {SFX_CUES, SFX_DURATION} from './lib/sfx';

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const easeOutBack = (x: number) => {
  const u = clamp(x, 0, 1), c1 = 1.70158, c3 = c1 + 1;
  return 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2);
};
const popAt = (t: number, t0: number, dur = 0.32) => (t < t0 ? 0 : easeOutBack((t - t0) / dur));
const rad = (d: number) => (d * Math.PI) / 180;
const vec = (deg: number, len: number): [number, number] => [Math.sin(rad(deg)) * len, Math.cos(rad(deg)) * len];

const fontCss = `
@font-face { font-family: 'Poppins'; font-weight: 700; src: url('${staticFile('fonts/Poppins-Bold.ttf')}') format('truetype'); }
@font-face { font-family: 'Poppins'; font-weight: 800; src: url('${staticFile('fonts/Poppins-Bold.ttf')}') format('truetype'); }
`;

const PILLS: [number, number, string][] = [
  [0.15, 7.76, 'jantung copot!'],
  [7.76, 15.17, 'jempol kepeleset'],
  [15.17, 21.28, 'muka bengong'],
  [21.28, 27.07, 'kecepatan cahaya!'],
  [27.07, 31.8, 'alasan darurat'],
  [31.8, 40, 'tragedi jempol'],
];
/** properti melayang (top:255px): [mulai, akhir, kunci] */
const PROPS: [number, number, string][] = [
  [0, 2.4, 'cam'], [2.4, 5.49, 'heart'], [5.49, 7.76, 'call'],
  [7.76, 12.0, 'chat'], [12.0, 15.17, 'slip'], [15.17, 21.28, 'front'],
  [21.28, 23.4, 'speed'], [23.4, 25.16, 'hangup'], [25.16, 27.07, 'pillow'],
  [27.07, 29.77, 'question'], [29.77, 31.8, 'meow'], [31.8, 40, 'thumb'],
];

/** posisi telapak tangan dekat di koordinat layar (FK dari parameter rig) */
function handPos(f: number): [number, number] {
  const r = rigAt(f), w = worldAt(f);
  const sh: [number, number] = [30, -92];
  const e = vec(r.armN[0], LIMB.UPPER);
  const wr = vec(r.armN[1], LIMB.FORE);
  const lx = sh[0] + e[0] + wr[0];
  const ly = (sh[1] + e[1] + wr[1]) * r.breathe;
  const c = Math.cos(rad(r.lean)), s = Math.sin(rad(r.lean));
  let X = r.px + lx * c - ly * s;
  let Y = -r.pelvisH + lx * s + ly * c;
  X *= r.squash[0];
  Y *= r.squash[1];
  return [w.x + SCALE * w.pop * X, GROUND_Y + SCALE * w.pop * Y];
}

const Boneng: React.FC<{f: number}> = ({f}) => {
  const r = rigAt(f);
  const w = worldAt(f);
  const air = clamp((r.pelvisH - 128) / 90, 0, 1);
  return (
    <g>
      <ellipse cx={w.x} cy={GROUND_Y + 6} rx={150 * (1 - air * 0.4) * w.pop} ry={20 * (1 - air * 0.4)} fill="rgba(60,30,10,0.26)" />
      <g transform={`translate(${w.x} ${GROUND_Y}) scale(${SCALE * w.pop})`}>
        <BonengRig p={r} />
      </g>
    </g>
  );
};

const WipeOverlay: React.FC<{t: number}> = ({t}) => {
  const b = SCENES.slice(1).map((s) => s.t0);
  const hit = b.find((bt) => t > bt - 0.16 && t < bt + 0.16);
  if (hit === undefined) return null;
  const u = (t - (hit - 0.16)) / 0.32;
  const x = -1300 + u * 2600;
  return (
    <g transform={`translate(${x} 0) skewX(-12)`}>
      <rect x={0} y={-50} width={1250} height={H + 100} fill="#7C5CFF" />
      <rect x={1250} y={-50} width={90} height={H + 100} fill="#FFFFFF" />
      <rect x={-90} y={-50} width={60} height={H + 100} fill="#2E9E6B" />
    </g>
  );
};

const renderProp = (key: string, t: number, t0: number) => {
  const phone = (mode: PhoneMode, tt0: number) => <g transform="scale(0.78)"><PhoneProp t={t} mode={mode} t0={tt0} /></g>;
  switch (key) {
    case 'cam': return phone('cam', t0);
    case 'call': return phone('call', t0);
    case 'chat': return phone('chat', t0);
    case 'slip': return phone('slip', t0);
    case 'front': return phone('front', t0);
    case 'heart': return <HeartProp t={t} />;
    case 'speed': return <SpeedProp t={t} />;
    case 'hangup': return <HangupProp t={t} t0={t0} />;
    case 'pillow': return <PillowProp t={t} t0={t0} />;
    case 'meow': return <MeowProp t={t} />;
    case 'thumb': return <ThumbProp t={t} />;
    default: return <Question t={t} />;
  }
};

export const BonengVideo: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const [handle] = React.useState(() => delayRender('font'));
  React.useEffect(() => {
    document.fonts.load('700 40px Poppins').then(() => continueRender(handle)).catch(() => continueRender(handle));
  }, [handle]);

  const scene = SCENES.find((s) => t >= s.t0 && t < s.t1) ?? SCENES[SCENES.length - 1];
  const floatY = Math.sin(t * 2.6) * 9;
  const pr = PROPS.find(([a, b]) => t >= a && t < b) ?? PROPS[0];
  const propPop = pr[0] === 0 ? popAt(t, 0.12) : popAt(t, pr[0] + 0.04, 0.3);
  const pill = PILLS.find(([a, b]) => t >= a && t < b) ?? PILLS[0];
  const pillPop = popAt(t, pill[0] + 0.05, 0.3);

  // HP di tangan Boneng, lalu dilempar ke tumpukan bantal
  const T_THROW = 25.22, T_LAND = 25.68;
  let phoneEl: React.ReactNode = null;
  if (t < T_THROW) {
    const [hx, hy] = handPos(f);
    phoneEl = <PhoneHeld x={hx + 10} y={hy + 24} rot={-8 + Math.sin(t * 9) * (t > 15.17 && t < 21 ? 2 : 0)} glow={scene.id === 'front' ? 1 : 0.5} />;
  } else if (t < T_LAND) {
    const u = (t - T_THROW) / (T_LAND - T_THROW);
    const [sx, sy] = handPos(Math.round(T_THROW * fps));
    const ex = 830, ey = 1010;
    const x = sx + (ex - sx) * u;
    const y = sy + (ey - sy) * u - Math.sin(Math.PI * u) * 320;
    phoneEl = <PhoneHeld x={x} y={y} rot={u * 760} glow={0.4} />;
  }
  const catPop = popAt(t, 29.65, 0.35);
  const pillowPop = t > T_LAND && t < T_LAND + 0.6 ? Math.sin((t - T_LAND) * 30) * (1 - (t - T_LAND) / 0.6) : 0;

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <style>{fontCss}</style>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', left: 0, top: 0}}>
        <BedroomBG f={f} t={t} variant={scene.variant} pillowPop={pillowPop} />
        {(scene.id === 'alasan' || scene.id === 'close') && catPop > 0 && (
          <g transform="translate(800 1010) scale(0.9)"><Cat t={t} pop={Math.max(0.001, catPop)} /></g>
        )}
        <Boneng f={f} />
        {phoneEl}
        <g transform={`translate(540 ${255 + 100 + floatY}) scale(${Math.max(0.001, propPop) * 0.92})`}>{renderProp(pr[2], t, pr[0])}</g>
        <Pill text={pill[2]} pop={Math.max(0.001, pillPop)} />
        <WipeOverlay t={t} />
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
