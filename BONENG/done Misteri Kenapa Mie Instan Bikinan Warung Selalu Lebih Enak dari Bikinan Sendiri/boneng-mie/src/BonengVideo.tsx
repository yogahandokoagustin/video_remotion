import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig, delayRender, continueRender} from 'remotion';
import {BonengRig} from './components/BonengRig';
import {KitchenBG, WarkopBG, W, H} from './components/Scenes';
import {Cook, Friend} from './components/People';
import {Pot} from './components/Scenes';
import {BowlProp, PackProp, SachetProp, TimerProp, PotProp, MagnifierProp, AromaProp, RumbleProp, BubbleProp, MagicProp} from './components/Props2';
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
const kfl = (keys: [number, number][], t: number) => {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) {
    if (t < keys[i + 1][0]) {
      const u = (t - keys[i][0]) / (keys[i + 1][0] - keys[i][0]);
      return keys[i][1] + (keys[i + 1][1] - keys[i][1]) * (0.5 - 0.5 * Math.cos(Math.PI * u));
    }
  }
  return keys[keys.length - 1][1];
};

const fontCss = `
@font-face { font-family: 'Poppins'; font-weight: 700; src: url('${staticFile('fonts/Poppins-Bold.ttf')}') format('truetype'); }
@font-face { font-family: 'Poppins'; font-weight: 800; src: url('${staticFile('fonts/Poppins-Bold.ttf')}') format('truetype'); }
`;

const PILLS: [number, number, string][] = [
  [0.15, 8.04, 'misteri mie warkop!'],
  [8.04, 13.25, 'resep sama persis'],
  [13.25, 16.93, 'masak sendiri: hambar'],
  [16.93, 21.2, 'aroma warkop!'],
  [21.2, 25.68, 'penelitian kocak!'],
  [25.68, 31.6, 'rahasia aslinya'],
  [31.6, 40, 'tim minta dikit?'],
];

/** properti melayang (top:255px): [mulai, akhir, kunci] */
const PROPS: [number, number, string][] = [
  [0, 5.0, 'bowl'], [5.0, 8.04, 'bowlSad'],
  [8.04, 9.45, 'pack'], [9.45, 11.1, 'sachet'], [11.1, 13.25, 'timer'],
  [13.25, 16.93, 'bowlSad'],
  [16.93, 18.95, 'pot'], [18.95, 19.9, 'aroma'], [19.9, 21.25, 'rumble'],
  [21.25, 23.3, 'magnifier'], [23.3, 25.0, 'magnifierPot'], [25.0, 25.68, 'magic'],
  [25.68, 29.89, 'bowl'], [29.89, 31.8, 'bubble'], [31.8, 40, 'question'],
];

const Boneng: React.FC<{f: number; opacity?: number}> = ({f, opacity = 1}) => {
  const r = rigAt(f);
  const w = worldAt(f);
  const air = clamp((r.pelvisH - 128) / 90, 0, 1);
  return (
    <g opacity={opacity}>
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
      <rect x={0} y={-50} width={1250} height={H + 100} fill="#FFB347" />
      <rect x={1250} y={-50} width={90} height={H + 100} fill="#FFFFFF" />
      <rect x={-90} y={-50} width={60} height={H + 100} fill="#E5322D" />
    </g>
  );
};

const renderProp = (key: string, t: number, t0: number) => {
  switch (key) {
    case 'bowl': return <BowlProp t={t} />;
    case 'bowlSad': return <BowlProp t={t} steam={0.25} sad />;
    case 'pack': return <PackProp t={t} />;
    case 'sachet': return <SachetProp t={t} />;
    case 'timer': return <TimerProp t={t} t0={t0 + 0.2} />;
    case 'pot': return <PotProp t={t} />;
    case 'aroma': return <AromaProp t={t} />;
    case 'rumble': return <RumbleProp t={t} pop={1} />;
    case 'magnifier': return <MagnifierProp t={t} />;
    case 'magnifierPot': return <MagnifierProp t={t} withPot />;
    case 'magic': return <MagicProp t={t} />;
    case 'bubble': return <BubbleProp t={t} pop={1} />;
    default: return <Question t={t} />;
  }
};

export const BonengVideo: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const [handle] = React.useState(() => delayRender('font'));
  React.useEffect(() => {
    document.fonts.load("700 40px Poppins").then(() => continueRender(handle)).catch(() => continueRender(handle));
  }, [handle]);

  const scene = SCENES.find((s) => t >= s.t0 && t < s.t1) ?? SCENES[SCENES.length - 1];
  const floatY = Math.sin(t * 2.6) * 9;
  const pr = PROPS.find(([a, b]) => t >= a && t < b) ?? PROPS[0];
  const propPop = pr[0] === 0 ? popAt(t, 0.12) : popAt(t, pr[0] + 0.04, 0.3);
  const pill = PILLS.find(([a, b]) => t >= a && t < b) ?? PILLS[0];
  const pillPop = popAt(t, pill[0] + 0.05, 0.3);
  const eat = kfl([[0, 0], [27.2, 0], [27.5, 1], [28.2, 1], [28.5, 0], [31.6, 0], [31.9, 1], [32.3, 1], [32.6, 0]], t);
  const slurp = eat > 0.9 ? 1 : 0;

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <style>{fontCss}</style>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', left: 0, top: 0}}>
        {(scene.id === 'dapur' || scene.id === 'meja' || scene.id === 'dapur2') && (<><KitchenBG f={f} t={t} variant={scene.variant} /><Boneng f={f} /></>)}
        {scene.id === 'warkop' && (
          <>
            <WarkopBG f={f} t={t} />
            <g transform="translate(960 960) scale(1)"><Cook t={t} look={t > 21 ? -0.5 : 0.3} /></g>
            <Pot x={790} y={900} r={1.05} t={t} />
            <Boneng f={f} />
          </>
        )}
        {scene.id === 'teras' && (
          <>
            <WarkopBG f={f} t={t} front />
            <g transform={`translate(840 ${GROUND_Y}) scale(1.5)`}><Friend t={t} slurp={slurp} eat={eat} /></g>
            <Boneng f={f} />
          </>
        )}
        <g transform={`translate(540 ${255 + 85 + floatY}) scale(${Math.max(0.001, propPop) * 0.92})`}>{renderProp(pr[2], t, pr[0])}</g>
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
