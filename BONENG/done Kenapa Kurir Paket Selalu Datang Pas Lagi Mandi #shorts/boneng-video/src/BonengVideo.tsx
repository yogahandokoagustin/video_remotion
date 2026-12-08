import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig, delayRender, continueRender} from 'remotion';
import {BonengRig} from './components/BonengRig';
import {Courier} from './components/Courier';
import {StreetBG, PorchBG, BathBG, HallBG, DoorBG, DoorPanel, W, H} from './components/Backgrounds';
import {Radar, Clock, Shampoo, Horn, Alarm, Parcel, Question, Pill} from './components/Props';
import {Captions} from './components/Captions';
import {rigAt, worldAt, SCALE, GROUND_Y, SCENES, HALL_DOOR_WORLD} from './lib/motion';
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
  [0.15, 7.28, 'misteri kurir cod!'],
  [7.28, 13.38, 'nungguin paket...'],
  [13.38, 20.18, 'lagi asyik sabunan'],
  [20.18, 25.96, 'panik level dewa!'],
  [25.96, 31.75, 'plot twist!'],
  [31.75, 40, 'pernah kena prank?'],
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

const SpeedLines: React.FC<{f: number; alpha: number}> = ({f, alpha}) => (
  <g opacity={alpha * 0.8}>
    {Array.from({length: 9}).map((_, i) => {
      const y = 560 + ((i * 197) % 700);
      const len = 260 + ((i * 83) % 220);
      const x = W - (((f * (34 + (i % 3) * 12)) + i * 311) % (W + 500)) + 200;
      return <rect key={i} x={x} y={y} width={len} height={9} rx={4.5} fill="#FFFFFF" opacity={0.55} />;
    })}
  </g>
);

const WipeOverlay: React.FC<{t: number}> = ({t}) => {
  const b = SCENES.slice(1).map((s) => s.t0);
  const hit = b.find((bt) => t > bt - 0.16 && t < bt + 0.16);
  if (hit === undefined) return null;
  const u = (t - (hit - 0.16)) / 0.32; // 0..1
  const x = -1300 + u * 2600;
  return (
    <g transform={`translate(${x} 0) skewX(-12)`}>
      <rect x={0} y={-50} width={1250} height={H + 100} fill="#FFB347" />
      <rect x={1250} y={-50} width={90} height={H + 100} fill="#FFFFFF" />
      <rect x={-90} y={-50} width={60} height={H + 100} fill="#E5322D" />
    </g>
  );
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
  const w = worldAt(f);
  const r = rigAt(f);
  const sceneT = t - scene.t0;
  const door = clamp((t - 26.38) / 0.5, 0, 1);

  // properti melayang (top:255px)
  const floatY = Math.sin(t * 2.6) * 9;
  let prop: React.ReactNode = null;
  const pp = popAt(t, scene.t0 + 0.12);
  if (scene.id === 'street') prop = <Radar t={t} />;
  else if (scene.id === 'porch') prop = <Clock t={t} />;
  else if (scene.id === 'bath') prop = t < 17.75 ? <Shampoo t={t} /> : <Horn t={t} pop={popAt(t, 17.95, 0.28)} />;
  else if (scene.id === 'hall') prop = <Alarm t={t} />;
  else prop = t < 31.75 ? <Parcel t={t} /> : <Question t={t} />;
  const propPop = scene.id === 'bath' && t >= 17.75 ? 1 : scene.id === 'door' && t >= 31.75 ? popAt(t, 31.75, 0.3) : pp;
  const pill = PILLS.find(([a, b]) => t >= a && t < b) ?? PILLS[0];
  const pillPop = popAt(t, pill[0] + 0.05, 0.3);

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <style>{fontCss}</style>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', left: 0, top: 0}}>
        {scene.id === 'street' && (<><StreetBG f={f} /><Boneng f={f} /></>)}
        {scene.id === 'porch' && (<><PorchBG f={f} t={t} /><Boneng f={f} /></>)}
        {scene.id === 'bath' && (<><BathBG f={f} t={t} /><Boneng f={f} /></>)}
        {scene.id === 'hall' && (
          <>
            <HallBG f={f} scroll={w.scroll} doorWorld={HALL_DOOR_WORLD} t={t} />
            <SpeedLines f={f} alpha={clamp((r.lean - 3) / 10, 0, 1)} />
            <Boneng f={f} />
          </>
        )}
        {scene.id === 'door' && (
          <>
            <DoorBG f={f} t={t} open={door} />
            {door > 0.3 && <Boneng f={f} opacity={clamp((door - 0.3) * 6, 0, 1)} />}
            <g transform={`translate(735 ${GROUND_Y}) scale(1.5)`}>
              <Courier t={t} point={clamp((t - 28.5) / 0.4, 0, 1)} />
            </g>
            <DoorPanel open={door} />
          </>
        )}
        {/* badge pill + properti melayang */}
        <g transform={`translate(540 ${255 + 85 + floatY}) scale(${Math.max(0.001, propPop) * 0.92})`}>{prop}</g>
        <Pill text={pill[2]} pop={Math.max(0.001, pillPop)} />
        <WipeOverlay t={t} />
      </svg>
      <Captions />
      {/* narasi + SFX */}
      <Audio src={staticFile('narasi.mp3')} />
      {SFX_CUES.map((c, i) => (
        <Sequence key={i} from={Math.round(c.t * fps)} durationInFrames={Math.ceil((SFX_DURATION[c.file] ?? 1) * fps) + 2}>
          <Audio src={staticFile(`sfx/${c.file}.wav`)} volume={c.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
