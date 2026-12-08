import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig, delayRender, continueRender} from 'remotion';
import {BonengRig} from './components/BonengRig';
import {KitchenBG, Ibu, ShockRings, W, H} from './components/Kitchen';
import {TinySpoonProp, KlangProp, SsstProp, OopsProp, EchoProp, NoisyProp, ColdProp, KrikProp, CountProp, SwitchProp, SlipperProp, HeartProp} from './components/Props5';
import {Pill} from './components/Props';
import {Captions} from './components/Captions';
import {rigAt, worldAt, SCALE, GROUND_Y, SCENES} from './lib/motion';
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
  [0.15, 4.1, 'siang: ting mungil'],
  [4.1, 8.75, 'tengah malam: klang!'],
  [8.75, 12.45, 'ngendap ke dapur'],
  [12.45, 14.75, 'oops, kesenggol!'],
  [14.75, 20.3, 'gemanya sekampung!'],
  [20.3, 26.3, 'ini alasan sainsnya'],
  [26.3, 30.76, 'boneng jadi patung'],
  [30.76, 32.11, 'tiga detik lagi...'],
  [32.11, 35.6, 'lampu menyala!'],
  [35.6, 60, 'benda apa jantungan?'],
];
const PROPS: [number, number, string][] = [
  [0, 4.1, 'tiny'], [4.1, 8.75, 'klang'], [8.75, 12.45, 'ssst'], [12.45, 14.75, 'oops'], [14.75, 20.3, 'echo'],
  [20.3, 21.7, 'noisy'], [21.7, 26.3, 'cold'], [26.3, 30.76, 'krik'], [30.76, 32.11, 'count'], [32.11, 34.0, 'switch'],
  [34.0, 35.6, 'slipper'], [35.6, 60, 'heart'],
];
const renderProp = (k: string, t: number) => {
  switch (k) {
    case 'tiny': return <TinySpoonProp t={t} />;
    case 'klang': return <KlangProp t={t} />;
    case 'ssst': return <SsstProp t={t} />;
    case 'oops': return <OopsProp t={t} />;
    case 'echo': return <EchoProp t={t} />;
    case 'noisy': return <NoisyProp t={t} />;
    case 'cold': return <ColdProp t={t} />;
    case 'krik': return <KrikProp t={t} />;
    case 'count': return <CountProp t={t} />;
    case 'switch': return <SwitchProp t={t} />;
    case 'slipper': return <SlipperProp t={t} />;
    default: return <HeartProp t={t} />;
  }
};

const IMPACTS: [number, number][] = [[4.95, 16], [5.9, 7], [6.7, 7], [7.5, 7], [14.75, 18], [35.0, 9]];
const shake = (t: number): [number, number] => {
  let x = 0, y = 0;
  for (const [ti, a] of IMPACTS) {
    const k = t - ti;
    if (k >= 0 && k < 0.8) {
      const d = Math.exp(-k * 7) * a;
      x += d * Math.sin(k * 70);
      y += d * 0.7 * Math.cos(k * 83);
    }
  }
  return [x, y];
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
      <rect x={-90} y={-50} width={60} height={H + 100} fill="#2F7DB5" />
    </g>
  );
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
  const [shx, shy] = shake(t);
  const ibuK = clamp((t - 32.6) / 0.5, 0, 1);
  const flash = t >= 32.11 && t < 32.5 ? 1 - (t - 32.11) / 0.39 : 0;
  const r = rigAt(f);
  const w = worldAt(f);
  const air = clamp((r.pelvisH - 128) / 90, 0, 1);

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <style>{fontCss}</style>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', left: 0, top: 0}}>
        <g transform={`translate(${shx} ${shy})`}>
          <KitchenBG t={t} mode={scene.mode} />
          <ShockRings t={t} t0={4.95} cx={650} cy={1280} />
          <ShockRings t={t} t0={5.9} cx={540} cy={1000} col="#FFD84A" />
          <ShockRings t={t} t0={6.7} cx={540} cy={1000} col="#FFD84A" />
          <ShockRings t={t} t0={7.5} cx={540} cy={1000} col="#FFD84A" />
          <ShockRings t={t} t0={14.75} cx={650} cy={1280} />
          <ShockRings t={t} t0={2.55} cx={650} cy={1280} col="#9AD8F5" />
          {scene.id === 'ibu' && <Ibu x={-200 + 390 * ibuK} y={GROUND_Y - 30} s={1.0} t={t} />}
          <ellipse cx={w.x} cy={GROUND_Y + 6} rx={150 * (1 - air * 0.4) * w.pop} ry={20 * (1 - air * 0.4)} fill="rgba(60,30,10,0.26)" />
          <g transform={`translate(${w.x} ${GROUND_Y}) scale(${SCALE * w.pop})`}>
            <BonengRig p={r} />
          </g>
        </g>
        <g transform={`translate(540 ${255 + 100 + floatY}) scale(${Math.max(0.001, propPop) * 0.92})`}>{renderProp(pr[2], t)}</g>
        <Pill text={pill[2]} pop={Math.max(0.001, pillPop)} />
        <WipeOverlay t={t} />
        {flash > 0 && <rect width={W} height={H} fill="#FFFFFF" opacity={flash * 0.9} />}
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
