import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {baloo} from './font';
import {W, H, clamp01} from './utils';

const OL = '#4A2C18';

/** Pill badge mengambang (rata tengah, anti-meluber) pada top: 255px sesuai panduan @boneng-character. */
export const Badge: React.FC<{text: string; fromMs: number; toMs: number}> = ({text, fromMs, toMs}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const f0 = (fromMs / 1000) * fps;
  const f1 = (toMs / 1000) * fps;
  if (frame < f0 || frame > f1 + 8) return null;
  const pop = spring({frame: frame - f0, fps, config: {damping: 9, stiffness: 190, mass: 0.7}});
  const out = interpolate(frame, [f1, f1 + 8], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const bob = Math.sin(frame * 0.12) * 7;
  const rot = Math.sin(frame * 0.07) * 1.6;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 255, display: 'flex', justifyContent: 'center', pointerEvents: 'none'}}>
      <div
        style={{
          transform: `translateY(${bob}px) rotate(${rot}deg) scale(${pop * out})`,
          background: '#FFF6DC',
          border: `8px solid ${OL}`,
          borderRadius: 999,
          padding: '14px 44px 18px',
          boxShadow: `0 10px 0 ${OL}, 0 18px 30px rgba(0,0,0,0.25)`,
          color: OL,
          fontFamily: baloo,
          fontWeight: 800,
          fontSize: 62,
          lineHeight: 1.1,
          whiteSpace: 'nowrap',
          letterSpacing: 1,
        }}
      >
        {text}
      </div>
    </div>
  );
};

/** Tanda seru kartun di atas kepala saat kaget. */
export const Exclaim: React.FC<{x: number; y: number; fromMs: number; durMs?: number; s?: number}> = ({x, y, fromMs, durMs = 900, s = 1}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const f0 = (fromMs / 1000) * fps;
  const f1 = f0 + (durMs / 1000) * fps;
  if (frame < f0 || frame > f1) return null;
  const pop = spring({frame: frame - f0, fps, config: {damping: 6, stiffness: 260, mass: 0.5}});
  const out = interpolate(frame, [f1 - 5, f1], [1, 0], {extrapolateLeft: 'clamp'});
  return (
    <g transform={`translate(${x},${y}) scale(${pop * out * s}) rotate(${Math.sin(frame * 0.9) * 5})`}>
      <path d="M-22,-90 Q-26,-30 -8,10 L8,10 Q26,-30 22,-90 Q0,-104 -22,-90 Z" fill="#FF4B3A" stroke={OL} strokeWidth={9} strokeLinejoin="round" />
      <circle cx={0} cy={42} r={17} fill="#FF4B3A" stroke={OL} strokeWidth={9} />
    </g>
  );
};

/** Tetes keringat panik. */
export const Sweat: React.FC<{x: number; y: number; frame: number; flip?: number; s?: number}> = ({x, y, frame, flip = 1, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s * flip},${s})`}>
    {[0, 1, 2].map((i) => {
      const t = ((frame * 0.07 + i / 3) % 1);
      const dx = 70 + i * 36 + t * 40;
      const dy = -30 - Math.sin(t * Math.PI) * 70 + t * 130;
      return (
        <g key={i} transform={`translate(${dx},${dy}) rotate(${25 + i * 12})`} opacity={1 - t * 0.7}>
          <path d="M0,-24 C14,-4 18,6 0,18 C-18,6 -14,-4 0,-24 Z" fill="#8FD6FF" stroke={OL} strokeWidth={5} strokeLinejoin="round" />
        </g>
      );
    })}
  </g>
);

/** Garis kecepatan horizontal untuk adegan kejar-kejaran. */
export const SpeedLines: React.FC<{frame: number; dir?: number; opacity?: number}> = ({frame, dir = 1, opacity = 0.55}) => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', left: 0, top: 0, opacity}}>
    {Array.from({length: 16}).map((_, i) => {
      const y = 760 + ((i * 97) % 800);
      const len = 260 + ((i * 53) % 360);
      const x = (((frame * (38 + (i % 4) * 8) * dir + i * 311) % (W + 900)) + (W + 900)) % (W + 900) - 450;
      return <rect key={i} x={x} y={y} width={len} height={6 + (i % 3) * 3} rx={4} fill="#fff" opacity={0.7} />;
    })}
  </svg>
);

/** Debu saat mendarat di atas pagar. */
export const Dust: React.FC<{x: number; y: number; startFrame: number; frame: number}> = ({x, y, startFrame, frame}) => {
  const t = (frame - startFrame) / 18;
  if (t < 0 || t > 1) return null;
  return (
    <g opacity={1 - t}>
      {[-1, 1].map((d) =>
        [0, 1, 2].map((i) => (
          <circle key={`${d}-${i}`} cx={x + d * (40 + i * 34 + t * 90)} cy={y - 10 - i * 12 - t * 30} r={(18 + i * 8) * (0.6 + t)} fill="#F3EAD7" stroke={OL} strokeWidth={4} />
        )),
      )}
    </g>
  );
};

/** Teks komik "HONK!" yang muncul dekat kepala angsa. */
export const HonkText: React.FC<{x: number; y: number; fromMs: number; text?: string; flip?: number}> = ({x, y, fromMs, text = 'HONK!', flip = 1}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const f0 = (fromMs / 1000) * fps;
  const dur = 20;
  if (frame < f0 || frame > f0 + dur) return null;
  const pop = spring({frame: frame - f0, fps, config: {damping: 7, stiffness: 300, mass: 0.5}});
  const out = 1 - clamp01((frame - f0 - dur + 6) / 6);
  const jit = Math.sin((frame - f0) * 2.2) * 6;
  return (
    <g transform={`translate(${x + flip * 40},${y - 120}) rotate(${-12 * flip + jit}) scale(${pop * out})`}>
      <path d="M-120,10 L-84,-38 L-56,-14 L-20,-70 L12,-22 L56,-62 L72,-8 L124,-26 L100,24 L128,60 L70,56 L44,98 L8,58 L-34,92 L-52,48 L-112,64 Z" fill="#FFE14D" stroke={OL} strokeWidth={8} strokeLinejoin="round" />
      <text x={0} y={30} textAnchor="middle" fontFamily={baloo} fontWeight={800} fontSize={72} fill="#E23B2E" stroke={OL} strokeWidth={9} paintOrder="stroke" strokeLinejoin="round">
        {text}
      </text>
    </g>
  );
};

/** Kerupuk bulat bergigit yang melayang di dekat tangan Boneng. */
export const Kerupuk: React.FC<{x: number; y: number; frame: number; bites?: number; s?: number}> = ({x, y, frame, bites = 0, s = 1}) => (
  <g transform={`translate(${x},${y + Math.sin(frame * 0.13) * 8}) rotate(${Math.sin(frame * 0.08) * 8}) scale(${s})`}>
    <circle r={62} fill="#FFF1B8" stroke={OL} strokeWidth={8} />
    <circle r={44} fill="none" stroke="#F2D47A" strokeWidth={5} strokeDasharray="10 12" />
    {[[-20, -14], [16, -22], [8, 20], [-26, 18]].map(([cx, cy], i) => (
      <circle key={i} cx={cx} cy={cy} r={4} fill="#E3B95A" />
    ))}
    {Array.from({length: bites}).map((_, i) => (
      <circle key={i} cx={52 - i * 10} cy={-30 + i * 38} r={26 - i * 3} fill="#FFF6DC" stroke={OL} strokeWidth={6} />
    ))}
  </g>
);

/** Transisi "swipe" cepat di tiap pergantian adegan. */
export const Wipe: React.FC<{atFrame: number}> = ({atFrame}) => {
  const frame = useCurrentFrame();
  const t = (frame - (atFrame - 7)) / 14;
  if (t < 0 || t > 1) return null;
  const x = interpolate(t, [0, 1], [-W * 1.25, W * 1.25]);
  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none'}}>
      <div style={{position: 'absolute', top: -100, bottom: -100, width: W * 1.2, left: x, transform: 'skewX(-14deg)', background: '#FFE066', borderLeft: `14px solid ${OL}`, borderRight: `14px solid ${OL}`}} />
      <div style={{position: 'absolute', top: -100, bottom: -100, width: W * 0.5, left: x - W * 0.45, transform: 'skewX(-14deg)', background: '#FF8FB5', opacity: 0.9}} />
    </div>
  );
};
