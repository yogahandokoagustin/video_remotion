import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {surprisePose, talkPose} from '../poses';
import {Defs, Steam, Tag, Vignette, hash, mouthAt, W, H, FPS, IMPACT} from '../common';
import {T} from '../timing';
import {speaking} from '../captions';
import {prog} from '../utils';

const T0 = 23.98;
const MONO = "'Courier New',monospace";

/** INFO05-C3 — Krisis banjir data radar: split shot radar (atas) & CPU overload (bawah) */
export const Scene3: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const g = T0 + t;
  const spin = (g - T.s3.radar) * 3;
  const radarOn = g >= T.s3.radar;
  const surprised = g >= T.s3.surprised && g < T.s3.angry;
  const angry = g >= T.s3.angry;
  const arrived = Math.max(0, Math.floor((g - (T.s3.radar + 0.8)) / 0.5)); // paket di CPU
  const slots = 8;
  const flashIdx = Math.floor((g - T.s3.flash0) / T.s3.flashGap);
  const flashOn = g >= T.s3.flash0 && flashIdx < 5 && ((g - T.s3.flash0) % T.s3.flashGap) < 0.26;
  const cpu = Math.min(100, Math.round(arrived * 12));
  const dishW = Math.abs(Math.cos(spin)) * 150 + 20;

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      {/* ===== atas: radar rendezvous berputar ===== */}
      <rect width={W} height={960} fill="#0c1220" />
      {Array.from({length: 40}, (_, i) => <circle key={i} cx={hash(i) * W} cy={hash(i + 3) * 700} r={1.5 + hash(i + 1) * 2} fill="#fff" opacity={0.5} />)}
      <rect x={420} y={560} width={240} height={26} fill="#6b6f78" /><rect x={520} y={330} width={40} height={240} fill="#8a8f99" />
      <g transform={`translate(540 330)`}>
        <ellipse cx={0} cy={0} rx={dishW} ry={140} fill="#c9ced6" stroke="#222" strokeWidth={8} transform={`rotate(-18)`} />
        <ellipse cx={0} cy={0} rx={dishW * 0.5} ry={70} fill="#8a8f99" transform={`rotate(-18)`} />
        <circle cx={0} cy={0} r={16} fill="#ff3b2f" />
      </g>
      <text x={540} y={640} textAnchor="middle" fontFamily={IMPACT} fontSize={54} fill="#ff6b5e" opacity={radarOn ? 1 : 0.3}>RADAR: LUPA DIMATIKAN</text>
      {/* paket data merah jatuh ke CPU */}
      {radarOn && Array.from({length: 7}, (_, i) => {
        const p = (((g - T.s3.radar) * 0.55 + i / 7) % 1);
        return <rect key={i} x={460 + 30 * Math.sin(i * 2) + 90 * (i % 3) * 0.4} y={700 + p * 330} width={34} height={22} rx={4} fill="#ff3b2f" stroke="#fff" strokeWidth={2} opacity={1 - 0.2 * p} />;
      })}
      {/* ===== bawah: CPU AGC overload ===== */}
      <rect y={960} width={W} height={960} fill="#10161f" />
      <rect x={120} y={1060} width={840} height={560} rx={20} fill="#1a2230" stroke={arrived > 6 ? '#ff3b2f' : '#46d7ff'} strokeWidth={10} />
      <text x={540} y={1130} textAnchor="middle" fontFamily={IMPACT} fontSize={64} fill="#bfeaff">AGC • ANTRIAN TUGAS</text>
      {Array.from({length: slots}, (_, i) => (
        <g key={i}>
          <rect x={160 + i * 98} y={1190} width={86} height={110} rx={8} fill="#0a0f16" stroke="#2b3a4a" strokeWidth={4} />
          {i < arrived && <rect x={166 + i * 98} y={1196} width={74} height={98} rx={6} fill="#ff3b2f" opacity={0.9} />}
        </g>
      ))}
      {arrived > slots && Array.from({length: Math.min(6, arrived - slots)}, (_, i) => <rect key={i} x={170 + i * 130} y={1330 + (i % 2) * 40} width={86} height={50} rx={6} fill="#ff3b2f" opacity={0.8} transform={`rotate(${(i - 3) * 6} ${200 + i * 130} 1350)`} />)}
      <rect x={160} y={1480} width={760} height={50} fill="#0a0f16" stroke="#2b3a4a" strokeWidth={4} />
      <rect x={164} y={1484} width={752 * cpu / 100} height={42} fill={cpu > 80 ? '#ff3b2f' : '#46d7ff'} />
      <text x={540} y={1578} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={40} fill="#fff">{`CPU ${cpu}%`}</text>
      {/* lampu 1202 kilat 5x */}
      <g opacity={flashOn ? 1 : 0.0}>
        <rect x={140} y={1640} width={800} height={190} rx={20} fill="#2a0806" stroke="#ff3b2f" strokeWidth={10} />
        <text x={540} y={1775} textAnchor="middle" fontFamily={IMPACT} fontSize={150} fill="#ff3b2f">ALARM 1202</text>
      </g>
      {g >= T.s3.flash0 && flashIdx < 5 && <Tag x={W / 2} y={930} text={`${Math.min(5, flashIdx + 1)}×`} size={90} fill="#ffd34d" />}
      <rect y={946} width={W} height={28} fill="#0c0c10" />
      <Actor x={100} y={965} s={0.62} contact={false}>
        <Stickman pose={surprised || angry ? surprisePose(f) : talkPose(f)} frame={f} mouth={mouthAt(speaking(g), f)} eye={angry ? 'angry' : surprised ? 'wide' : 'normal'} />
        {angry && <Steam f={f} />}
      </Actor>
      <Vignette warm={0} />
      <Tag x={W / 2} y={190} text="MODUL EAGLE MENUKIK" size={64} op={prog(f, 4, 14) * (1 - prog(g, T.s3.surprised - 0.2, T.s3.surprised))} />
      <Tag x={W / 2} y={190} text="DATA BERLEBIH!" size={90} fill="#ff6b5e" op={prog(g, T.s3.surprised, T.s3.surprised + 0.2)} />
    </svg>
  );
};
