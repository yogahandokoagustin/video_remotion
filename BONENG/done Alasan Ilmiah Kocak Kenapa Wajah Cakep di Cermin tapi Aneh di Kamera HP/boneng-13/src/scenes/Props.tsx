import React from 'react';
import {spring} from 'remotion';
import {C, FPS, PROP_TOP, W} from '../theme';
import {MiniFace} from '../rig/layers';

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
/** pop-in dengan pegas mulai di detik `at` */
const pop = (frame: number, at: number) => {
  const f = frame - Math.round(at * FPS);
  return f < 0 ? 0 : spring({frame: f, fps: FPS, config: {damping: 9, stiffness: 170, mass: 0.7}});
};
const Box: React.FC<{x: number; y: number; w: number; h: number; s?: number; rot?: number; children: React.ReactNode}> = ({x, y, w, h, s = 1, rot = 0, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `scale(${s}) rotate(${rot}deg)`, transformOrigin: '50% 50%'}}>{children}</div>
);
const Star: React.FC<{x: number; y: number; r: number; c?: string; o?: number}> = ({x, y, r, c = '#FFC93C', o = 1}) => {
  const pts = Array.from({length: 10}).map((_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2, rr = i % 2 ? r * 0.45 : r;
    return `${x + Math.cos(a) * rr},${y + Math.sin(a) * rr}`;
  }).join(' ');
  return <polygon points={pts} fill={c} stroke={C.outline} strokeWidth={5} strokeLinejoin="round" opacity={o} />;
};

// ---- C1: split screen cermin (ahoge membalik) vs layar HP (canggung)
const MirrorFrame: React.FC<{f: number; t: number}> = ({f, t}) => {
  const s = pop(f, 0.1);
  return (
    <Box x={70} y={PROP_TOP} w={440} h={440} s={s}>
      <svg viewBox="0 0 440 440" width={440} height={440} style={{position: 'absolute', inset: 0}}>
        <path d="M30 420 L30 200 A190 190 0 0 1 410 200 L410 420 Z" fill="#DAA53E" stroke={C.outline} strokeWidth={10} strokeLinejoin="round" />
        <path d="M54 400 L54 204 A166 166 0 0 1 386 204 L386 400 Z" fill="#FFF4DC" stroke="#fff" strokeWidth={6} />
        <path d="M100 150 Q140 100 200 96" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.8} />
      </svg>
      <div style={{position: 'absolute', left: 70, top: 140, width: 300, height: 250}}>
        <MiniFace eyes="happy_arc" brows="cheerful" mouth="smile" ahogeFlip tilt={2 * Math.sin(f / 12)} />
      </div>
      {[[60, 70, 22], [380, 110, 28], [330, 40, 18]].map(([x, y, r], i) => <Star key={i} x={x} y={y} r={r + 4 * Math.sin((f + i * 9) / 7)} />)}
    </Box>
  );
};
const PhoneFrame: React.FC<{f: number; t: number; w?: number; x?: number; y?: number; awkwardAt: number; s?: number}> = ({f, t, w = 360, x = 620, y = PROP_TOP, awkwardAt, s}) => {
  const sc = s ?? pop(f, 0.25);
  const awk = t >= awkwardAt;
  const h = (w * 440) / 360;
  const k = w / 360;
  const shake = awk ? 5 * Math.sin(f * 1.7) * clamp01(1 - (t - awkwardAt) / 1.2) : 0;
  return (
    <Box x={x} y={y} w={w} h={h} s={sc} rot={shake}>
      <svg viewBox="0 0 360 440" width={w} height={h} style={{position: 'absolute', inset: 0}}>
        <rect x={20} y={0} width={320} height={440} rx={44} fill="#2B2F3A" stroke={C.outline} strokeWidth={8} />
        <rect x={34} y={16} width={292} height={408} rx={32} fill="#CFE3FF" />
        <circle cx={180} cy={30} r={6} fill="#555B6A" />
        <circle cx={180} cy={396} r={20} fill="#fff" stroke="#6D7A99" strokeWidth={6} />
      </svg>
      <div style={{position: 'absolute', left: 52 * k, top: 82 * k, width: 256 * k, height: 214 * k}}>
        <MiniFace eyes={awk ? 'half' : 'open'} brows={awk ? 'raised' : 'neutral'} mouth={awk ? 'e' : 'smile'} tilt={awk ? -7 : 0} />
      </div>
      {awk && (
        <svg viewBox="0 0 360 440" width={w} height={h} style={{position: 'absolute', inset: 0}}>
          <path d="M290 90 Q312 126 290 142 Q268 126 290 90 Z" fill="#7CC4F2" stroke={C.outline} strokeWidth={5} />
          <text x={52} y={86} fontSize={56} fontWeight={800} fill="#E4573D" stroke={C.outline} strokeWidth={3} fontFamily="sans-serif" transform={`scale(${0.8 + 0.2 * clamp01((t - awkwardAt) * 6)})`}>?!</text>
        </svg>
      )}
    </Box>
  );
};

// ---- C2: kilau (merapikan kuncir) lalu HP muncul + flash kamera
const C2Props: React.FC<{f: number; t: number}> = ({f, t}) => {
  const shock = 10.52 - 7.46;
  const flash = t >= shock && t < shock + 0.14 ? 1 - (t - shock) / 0.14 : 0;
  return (
    <>
      {t < shock ? (
        <Box x={0} y={PROP_TOP} w={W} h={400}>
          <svg viewBox={`0 0 ${W} 400`} width={W} height={400}>
            {[[200, 120, 36], [540, 70, 28], [860, 140, 40], [380, 230, 22], [720, 260, 26]].map(([x, y, r], i) => <Star key={i} x={x} y={y} r={r + 5 * Math.sin((f + i * 8) / 6)} />)}
          </svg>
        </Box>
      ) : (
        <PhoneFrame f={f} t={t} x={(W - 320) / 2} y={PROP_TOP} w={320} awkwardAt={shock} s={pop(f, 10.52)} />
      )}
      <div style={{position: 'absolute', inset: 0, background: '#fff', opacity: flash * 0.85}} />
    </>
  );
};

// ---- C3: otak mungil berkacamata
const Brain: React.FC<{f: number}> = ({f}) => {
  const s = pop(f, 14.9);
  const bob = 10 * Math.sin(f / 10);
  const bounce = f > 17.2 * FPS && f < 17.2 * FPS + 14 ? 1 + 0.12 * Math.sin(((f - 17.2 * FPS) / 14) * Math.PI) : 1;
  return (
    <Box x={640} y={PROP_TOP + 20 + bob} w={340} h={340} s={s * bounce} rot={4 * Math.sin(f / 18)}>
      <svg viewBox="0 0 340 340" width={340} height={340}>
        <path d="M60 190 Q20 150 60 112 Q60 60 120 66 Q150 28 196 54 Q250 36 270 90 Q320 110 292 168 Q316 222 258 240 Q244 292 190 276 Q150 306 110 276 Q54 280 60 190 Z" fill="#F6A5B8" stroke={C.outline} strokeWidth={9} strokeLinejoin="round" />
        <path d="M170 60 Q150 130 176 180 Q150 230 180 276 M96 120 Q130 130 140 160 M250 120 Q214 130 206 164 M92 220 Q130 214 148 236 M254 224 Q220 216 204 238" stroke="#E57C98" strokeWidth={7} fill="none" strokeLinecap="round" />
        <circle cx={130} cy={176} r={34} fill="#fff" fillOpacity={0.6} stroke={C.outline} strokeWidth={7} />
        <circle cx={214} cy={176} r={34} fill="#fff" fillOpacity={0.6} stroke={C.outline} strokeWidth={7} />
        <path d="M164 176 L180 176" stroke={C.outline} strokeWidth={7} />
        <circle cx={130} cy={178} r={9} fill="#2A1A12" /><circle cx={214} cy={178} r={9} fill="#2A1A12" />
        <path d="M150 222 Q172 244 196 222" stroke={C.outline} strokeWidth={7} fill="none" strokeLinecap="round" />
        <Star x={296} y={46} r={26 + 3 * Math.sin(f / 5)} />
      </svg>
    </Box>
  );
};

// ---- C4: diagram cermin membalik (ahoge kiri) vs kamera (ahoge kanan)
const Card: React.FC<{x: number; s: number; glow?: number; children: React.ReactNode; icon: 'mirror' | 'camera'}> = ({x, s, glow = 0, children, icon}) => (
  <Box x={x} y={PROP_TOP + 10} w={440} h={400} s={s}>
    <div style={{position: 'absolute', inset: 0, background: '#fff', border: `8px solid ${C.outline}`, borderRadius: 40, boxShadow: glow ? `0 0 ${40 * glow}px ${12 * glow}px rgba(247,181,44,${0.7 * glow})` : '0 10px 0 rgba(74,44,24,0.18)'}} />
    <div style={{position: 'absolute', left: 70, top: 70, width: 300, height: 250}}>{children}</div>
    <svg viewBox="0 0 80 80" width={84} height={84} style={{position: 'absolute', left: 18, top: 14}}>
      <circle cx={40} cy={40} r={34} fill={icon === 'mirror' ? '#F6D58C' : '#CFE3FF'} stroke={C.outline} strokeWidth={5} />
      {icon === 'mirror' ? (
        <ellipse cx={40} cy={38} rx={14} ry={19} fill="#fff" stroke={C.outline} strokeWidth={4} />
      ) : (
        <><rect x={20} y={28} width={40} height={28} rx={7} fill="#fff" stroke={C.outline} strokeWidth={4} /><circle cx={40} cy={42} r={8} fill="#6D7A99" stroke={C.outline} strokeWidth={3} /></>
      )}
    </svg>
  </Box>
);
const C4Props: React.FC<{f: number}> = ({f}) => {
  const flipT = (f - 23.0 * FPS) / 12; // 0..1 saat cermin membalik
  const flipped = flipT >= 0.5;
  const squish = flipT < 0 ? 1 : flipT > 1 ? 1 : Math.abs(Math.cos(flipT * Math.PI));
  const hi = f >= 24.25 * FPS ? Math.max(0, 1 - (f - 24.25 * FPS) / 40) : 0;
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 0, width: W, height: 0}}>
        <div style={{position: 'absolute', left: (W - 100) / 2, top: PROP_TOP + 170}}>
          <svg viewBox="0 0 100 60" width={100} height={60}>
            <path d="M12 22 L72 22 M60 8 L74 22 L60 36 M88 40 L28 40 M40 26 L26 40 L40 54" stroke={C.outline} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
      <Card x={40} s={pop(f, 21.2) * 0.92} icon="mirror">
        <div style={{width: '100%', height: '100%', transform: `scaleX(${squish})`}}>
          <MiniFace eyes="open" brows="neutral" mouth="smile" ahogeFlip={flipped} />
        </div>
      </Card>
      <Card x={W - 480} s={pop(f, 21.35) * 0.92 * (1 + 0.05 * hi)} glow={hi} icon="camera">
        <MiniFace eyes="open" brows="neutral" mouth="smile" />
      </Card>
    </>
  );
};

// ---- C5: ledakan bintang emas
const C5Props: React.FC<{f: number}> = ({f}) => {
  const t = Math.max(0, (f - 28.5 * FPS) / FPS);
  const s = pop(f, 28.6);
  return (
    <Box x={0} y={PROP_TOP - 20} w={W} h={520}>
      <svg viewBox={`0 0 ${W} 520`} width={W} height={520} style={{overflow: 'visible'}}>
        <g transform={`translate(540 260) scale(${s * 1.15}) rotate(${6 * Math.sin(f / 9)})`}><Star x={0} y={0} r={190} /><Star x={0} y={0} r={110} c="#FFE07A" /></g>
        {Array.from({length: 12}).map((_, i) => {
          const a = (i / 12) * Math.PI * 2, d = 260 + Math.min(1, t * 2) * 260;
          return <Star key={i} x={540 + Math.cos(a) * d * 0.95} y={260 + Math.sin(a) * d * 0.5} r={Math.max(0, 30 - t * 6 + (i % 3) * 6)} o={Math.max(0, 1 - t * 0.5)} />;
        })}
      </svg>
    </Box>
  );
};

// ---- C6: kilau penutup
const C6Props: React.FC<{f: number}> = ({f}) => (
  <Box x={0} y={PROP_TOP} w={W} h={400}>
    <svg viewBox={`0 0 ${W} 400`} width={W} height={400}>
      {[[160, 120, 34], [540, 60, 26], [900, 150, 38], [330, 260, 20], [760, 280, 24]].map(([x, y, r], i) => <Star key={i} x={x} y={y} r={Math.max(4, r * pop(f, 32.6 + i * 0.05) + 5 * Math.sin((f + i * 8) / 6))} />)}
    </svg>
  </Box>
);

export const ClipProps: React.FC<{clip: number; f: number; t: number}> = ({clip, f, t}) => {
  switch (clip) {
    case 0: return <><MirrorFrame f={f} t={t} /><PhoneFrame f={f} t={t / 1} awkwardAt={4.0} /></>;
    case 1: return <C2Props f={f} t={t} />;
    case 2: return <Brain f={f} />;
    case 3: return <C4Props f={f} />;
    case 4: return <C5Props f={f} />;
    default: return <C6Props f={f} />;
  }
};
