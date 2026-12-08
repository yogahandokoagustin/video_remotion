import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig, delayRender, continueRender} from 'remotion';
import {BonengRig} from './components/BonengRig';
import {ClassroomBG, DeskFront, W, H} from './components/Classroom';
import {NoseProp, ShhProp, PaperProp, FeatherProp, BombProp, StopwatchProp, ReliefProp, SqueakProp, ChoiceProp} from './components/Props4';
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
  [0.15, 6.2, 'nahan bersin!'],
  [6.2, 13.37, 'kelas super sepi'],
  [13.37, 16.87, 'hidung gatal!'],
  [16.87, 24.76, 'tahan napas!'],
  [24.76, 30.43, '10 detik hening'],
  [30.43, 34.6, 'lega...'],
  [34.6, 38.67, 'ciiit! menoleh!'],
  [38.67, 60, 'tahan atau hatchi?'],
];
/** properti melayang (top:255px): [mulai, akhir, kunci] */
const PROPS: [number, number, string][] = [
  [0, 6.2, 'nose'], [6.2, 9.15, 'shh'], [9.15, 13.37, 'paper'], [13.37, 16.87, 'feather'],
  [16.87, 20.7, 'pinch'], [20.7, 24.76, 'bomb'], [24.76, 30.43, 'stopwatch'], [30.43, 34.6, 'relief'],
  [34.6, 38.67, 'squeak'], [38.67, 60, 'choice'],
];

const renderProp = (key: string, t: number) => {
  switch (key) {
    case 'nose': return <NoseProp t={t} text="hatchi?" />;
    case 'pinch': return <NoseProp t={t} pinch text="tahan!" />;
    case 'shh': return <ShhProp t={t} />;
    case 'paper': return <PaperProp t={t} />;
    case 'feather': return <FeatherProp t={t} />;
    case 'bomb': return <BombProp t={t} />;
    case 'stopwatch': return <StopwatchProp t={t} t0={25.31} t1={29.97} />;
    case 'relief': return <ReliefProp t={t} />;
    case 'squeak': return <SqueakProp t={t} />;
    default: return <ChoiceProp t={t} />;
  }
};

const WipeOverlay: React.FC<{t: number}> = ({t}) => {
  const b = SCENES.slice(1).map((s) => s.t0);
  const hit = b.find((bt) => t > bt - 0.16 && t < bt + 0.16);
  if (hit === undefined) return null;
  const u = (t - (hit - 0.16)) / 0.32;
  const x = -1300 + u * 2600;
  return (
    <g transform={`translate(${x} 0) skewX(-12)`}>
      <rect x={0} y={-50} width={1250} height={H + 100} fill="#2E9E6B" />
      <rect x={1250} y={-50} width={90} height={H + 100} fill="#FFFFFF" />
      <rect x={-90} y={-50} width={60} height={H + 100} fill="#FFD84A" />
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
  const seated = t < 38.67;
  const floatY = Math.sin(t * 2.6) * 9;
  const pr = PROPS.find(([a, b]) => t >= a && t < b) ?? PROPS[0];
  const propPop = pr[0] === 0 ? popAt(t, 0.12) : popAt(t, pr[0] + 0.04, 0.3);
  const pill = PILLS.find(([a, b]) => t >= a && t < b) ?? PILLS[0];
  const pillPop = popAt(t, pill[0] + 0.05, 0.3);
  const turn = [35.6, 35.95, 36.3].map((t0) => clamp((t - t0) / 0.3, 0, 1));
  const write = (t > 9.71 && t < 12.0) ? 1 : 0;

  const r = rigAt(f);
  const w = worldAt(f);
  const air = clamp((r.pelvisH - 128) / 90, 0, 1);

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <style>{fontCss}</style>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', left: 0, top: 0}}>
        <ClassroomBG f={f} t={t} variant={scene.variant} turn={scene.id === 'menoleh' || (scene.id === 'lega' && t > 35.2) ? turn : [0, 0, 0]} />
        <ellipse cx={w.x} cy={GROUND_Y + 6} rx={150 * (1 - air * 0.4) * w.pop} ry={20 * (1 - air * 0.4)} fill="rgba(60,30,10,0.26)" />
        <g transform={`translate(${w.x} ${GROUND_Y}) scale(${SCALE * w.pop})`}>
          <BonengRig p={r} />
        </g>
        {seated && <DeskFront x={w.x} t={t} writing={write} />}
        <g transform={`translate(540 ${255 + 100 + floatY}) scale(${Math.max(0.001, propPop) * 0.92})`}>{renderProp(pr[2], t)}</g>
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
