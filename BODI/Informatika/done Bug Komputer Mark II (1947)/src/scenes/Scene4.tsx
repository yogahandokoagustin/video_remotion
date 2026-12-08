import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Defs, Moth, Vignette, hash, W, H, FPS} from '../common';
import {S4, bounce, HIT} from '../timing';
import {lerp} from '../utils';

const PX = 450, PY = 960; // poros lengan armatur

/** INFO01-C4 — Jembatan 'You see...': Extreme Macro kontak sakelar relay (potongan 3D) */
export const Scene4: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const th = bounce(t, S4.start, S4.period, S4.open, S4.shut, S4.reb);
  const arc = th > -4.2 && t > S4.start; // celah sempit -> percikan busur
  const sinceHit = (((t - S4.start) / S4.period) % 1) - HIT; // 0 saat benturan
  const kick = sinceHit >= 0 && sinceHit < 0.12 ? 10 * (1 - sinceHit / 0.12) : 0;
  const zoom = lerp(f, 0, 270, 1.22, 1.38);
  const tip = {x: PX + 540 * Math.cos((th * Math.PI) / 180), y: PY + 18 + 540 * Math.sin((th * Math.PI) / 180)};

  return (
    <div style={{width: W, height: H, background: '#120a05', overflow: 'hidden', position: 'relative'}}>
      <div style={{position: 'absolute', inset: 0, transform: `perspective(2200px) rotateY(-22deg) rotateX(8deg) scale(${zoom}) translate(${(kick * Math.sin(f * 3)) | 0}px, ${(kick * Math.cos(f * 2.2)) | 0}px)`, transformOrigin: '62% 60%'}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <Defs />
          <defs>
            <linearGradient id="steel" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#d8dde3" />
              <stop offset="50%" stopColor="#8b939c" />
              <stop offset="100%" stopColor="#4d545c" />
            </linearGradient>
            <linearGradient id="copper" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f0a463" />
              <stop offset="100%" stopColor="#8c4a1f" />
            </linearGradient>
          </defs>
          <rect width={W} height={H} fill="#1a0f08" />
          <circle cx={760} cy={1010} r={620} fill="url(#glowAmber)" opacity={arc ? 0.55 : 0.18} />
          {/* pelat dasar (tebal 3D) */}
          <rect x={60} y={1290} width={960} height={90} fill="#2b2f35" />
          <rect x={60} y={1190} width={960} height={110} rx={10} fill="url(#steel)" stroke="#20242a" strokeWidth={6} />
          {/* kumparan elektromagnet */}
          <rect x={120} y={780} width={330} height={420} rx={30} fill="url(#copper)" stroke="#4a2410" strokeWidth={8} />
          {Array.from({length: 17}, (_, i) => <line key={i} x1={132} y1={800 + i * 23} x2={438} y2={800 + i * 23} stroke="#5f2f12" strokeWidth={6} />)}
          <rect x={380} y={850} width={120} height={310} rx={16} fill="url(#steel)" stroke="#20242a" strokeWidth={6} />
          {/* pegas */}
          <polyline points={`560,1190 580,1150 540,1110 580,1070 540,1030 570,1000`} fill="none" stroke="#c9ced6" strokeWidth={8} strokeLinejoin="round" />
          {/* kontak tetap + penghalang (sisa sayap ngengat) */}
          <rect x={860} y={1060} width={150} height={140} fill="url(#steel)" stroke="#20242a" strokeWidth={6} />
          <rect x={870} y={1040} width={130} height={26} rx={8} fill="url(#copper)" stroke="#4a2410" strokeWidth={5} />
          <g transform="rotate(-6 935 1030)">
            <Moth x={935} y={1018} s={0.44} rot={0} flap={0} />
          </g>
          {/* lengan armatur */}
          <g transform={`rotate(${th} ${PX} ${PY})`}>
            <rect x={PX - 40} y={PY - 18} width={600} height={36} rx={8} fill="url(#steel)" stroke="#20242a" strokeWidth={6} />
            <rect x={PX + 480} y={PY + 10} width={90} height={26} rx={8} fill="url(#copper)" stroke="#4a2410" strokeWidth={5} />
          </g>
          <circle cx={PX} cy={PY} r={26} fill="#2b2f35" stroke="#c9ced6" strokeWidth={6} />
          {/* busur listrik amber */}
          {arc && (
            <g>
              <circle cx={(tip.x + 930) / 2} cy={(tip.y + 1030) / 2} r={110} fill="url(#glowAmber)" opacity={0.9} />
              <polyline points={`${tip.x},${tip.y + 14} ${tip.x + 20},${tip.y + 8 + 14 * hash(f)} ${tip.x + 36},${tip.y + 2 + 16 * hash(f + 9)} ${tip.x + 52},${1034 - 8 * hash(f + 4)}`} fill="none" stroke="#fff3b0" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
              {Array.from({length: 8}, (_, i) => {
                const a = hash(i * 5 + Math.floor(f / 2)) * Math.PI * 2;
                return <line key={i} x1={tip.x + 40} y1={1030} x2={tip.x + 40 + Math.cos(a) * 60} y2={1030 + Math.sin(a) * 60} stroke="#ffd37a" strokeWidth={4} strokeLinecap="round" />;
              })}
            </g>
          )}
          {/* lampu indikator rangkaian: tetap padam */}
          <circle cx={880} cy={560} r={48} fill={arc ? '#5a2a14' : '#2a1a14'} stroke="#c9ced6" strokeWidth={8} />
        </svg>
      </div>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>
        <Defs />
        <Vignette warm={0.06} />
      </svg>
    </div>
  );
};
