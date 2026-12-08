import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Actor, Stickman} from '../Stickman';
import {talkPose} from '../poses';
import {Defs, Tag, Vignette, mouthAt, W, H, FPS} from '../common';
import {speaking} from '../captions';
import {lerp, prog} from '../utils';

const T0 = 47.1;
const MONO = "'Courier New','Lucida Console',monospace";
const DIRS = ['toystory2/', '  woody/', '  buzz/', '  rex/', '  sets/', '  shaders/'];

/** INFO02-C6 — Hard cut climax: Tracking shot jok belakang mobil Volvo -> Hard Cut */
export const Scene6: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const glide = lerp(f, 0, 297, -34, 34);
  const zoom = lerp(f, 0, 297, 1.0, 1.06);
  const scroll = (f * 7) % 360;
  const bootF = 90;
  const lines = Math.max(0, Math.min(DIRS.length, Math.floor((f - (bootF + 20)) / 14)));
  const done = prog(t, 5.6, 5.9);
  const bob = Math.sin(f * 0.15) * 2;

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8fd0ff" /><stop offset="100%" stopColor="#e9f6ff" /></linearGradient>
        <pattern id="plaid" width="60" height="60" patternUnits="userSpaceOnUse"><rect width="60" height="60" fill="#b5483a" /><rect width="60" height="14" y="8" fill="#e9d9b0" opacity="0.7" /><rect width="14" height="60" x="8" fill="#e9d9b0" opacity="0.7" /><rect width="60" height="6" y="34" fill="#2b2a2a" opacity="0.6" /></pattern>
      </defs>
      <rect width={W} height={H} fill="#cbbf9f" />
      <g transform={`translate(540 900) scale(${zoom}) translate(${glide - 540} -900)`}>
        {/* jendela belakang: pemandangan lewat */}
        <rect x={-100} y={150} width={1280} height={640} fill="url(#sky)" />
        <path d="M-100 560 Q 200 440 480 540 T 1180 520 L1180 790 L-100 790 Z" fill="#7bb26a" />
        <rect x={-100} y={700} width={1280} height={90} fill="#4a4d55" />
        {Array.from({length: 8}, (_, i) => <rect key={i} x={((i * 180 - scroll * 2.5) % 1440 + 1440) % 1440 - 200} y={742} width={90} height={8} fill="#f1e7a8" />)}
        {Array.from({length: 6}, (_, i) => {
          const x = ((i * 260 - scroll * 1.6) % 1560 + 1560) % 1560 - 240;
          return <g key={i}><rect x={x + 30} y={470 + (i % 2) * 30} width={18} height={140} fill="#6b4a2a" /><circle cx={x + 39} cy={450 + (i % 2) * 30} r={70} fill="#3f8a46" /></g>;
        })}
        {/* rangka jendela & plafon */}
        <rect x={-100} y={0} width={1280} height={150} fill="#d9cfb0" />
        <rect x={-100} y={780} width={1280} height={30} fill="#3a3a40" />
        <rect x={-100} y={150} width={90} height={650} fill="#3a3a40" /><rect x={1090} y={150} width={90} height={650} fill="#3a3a40" />
        {/* sandaran jok belakang */}
        <rect x={-100} y={800} width={1280} height={650} fill="#b89a6a" />
        {[0, 1, 2, 3].map((i) => <line key={i} x1={-100} y1={880 + i * 110} x2={1180} y2={880 + i * 110} stroke="#8f7648" strokeWidth={5} opacity={0.5} />)}
        {/* Bodi duduk di jok */}
        <Actor x={190} y={1560 + bob} s={0.92} contact={false}>
          <Stickman pose={talkPose(f)} frame={f} mouth={mouthAt(speaking(T0 + t), f)} />
        </Actor>
        {/* workstation SGI terbungkus selimut */}
        <g transform={`translate(0 ${bob})`}>
          <rect x={380} y={820} width={420} height={500} rx={22} fill="#3d6b78" stroke="#1a3038" strokeWidth={8} />
          <rect x={410} y={850} width={360} height={230} rx={12} fill="#031a0a" stroke="#1a3038" strokeWidth={6} />
          {f >= bootF && DIRS.slice(0, lines).map((d, i) => (
            <text key={i} x={430} y={890 + i * 30} fontFamily={MONO} fontSize={24} fill="#39ff6a">{`${done > 0 || i < lines ? '✔ ' : ''}${d}`}</text>
          ))}
          {f >= bootF && lines === 0 && <text x={430} y={895} fontFamily={MONO} fontSize={24} fill="#39ff6a">booting…█</text>}
          {done > 0 && <text x={590} y={1060} textAnchor="middle" fontFamily="Impact, sans-serif" fontSize={40} fill="#7dffa8" opacity={done}>UTUH 100%</text>}
          <rect x={410} y={1110} width={360} height={30} fill="#2c4f5a" /><circle cx={740} cy={1125} r={9} fill={f >= bootF ? '#46f08a' : '#555'} />
          {/* selimut kotak-kotak */}
          <path d="M360 1020 L820 1020 L840 1330 L340 1330 Z" fill="url(#plaid)" stroke="#5a2018" strokeWidth={5} />
          <path d="M360 1020 Q 590 960 820 1020" fill="none" stroke="#5a2018" strokeWidth={6} />
        </g>
        {/* sabuk pengaman diagonal + pangkuan */}
        <polygon points="270,820 330,820 830,1300 770,1330" fill="#1c1c22" stroke="#000" strokeWidth={4} />
        <rect x={330} y={1285} width={500} height={34} fill="#1c1c22" stroke="#000" strokeWidth={4} />
        <rect x={760} y={1270} width={60} height={70} rx={8} fill="#c9ced6" stroke="#222" strokeWidth={5} />
        <rect x={776} y={1288} width={28} height={16} fill="#d94a3a" />
        {/* dudukan jok depan (menutupi kaki Bodi) */}
        <rect x={-100} y={1450} width={1280} height={600} fill="#a8895a" />
        <rect x={-100} y={1450} width={1280} height={26} fill="#8f7648" />
      </g>
      <Vignette warm={0.12} />
      <Tag x={W / 2} y={240} text="GALYN SUSMAN" size={92} fill="#ffd34d" op={prog(t, 0.6, 1.0) * (1 - prog(t, 4.5, 4.9))} />
    </svg>
  );
};
