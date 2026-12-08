import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Defs, Tag, Vignette, W, H, FPS, IMPACT} from '../common';
import {C4_PULSE} from '../timing';
import {lerp, prog} from '../utils';

const MONO = "'Courier New','Lucida Console',monospace";

/** INFO02-C4 — Jembatan 'You see...': Close-up progress bar macet di 4.0 GB, tanpa pesan error */
export const Scene4: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const dropF = C4_PULSE * FPS;
  const fill = f < 20 ? 0 : Math.min(1, prog(f, 20, 70));
  const stuck = fill >= 1;
  const dim = 0.45 * prog(f, dropF, dropF + 20);
  const pulse = stuck ? 0.5 + 0.5 * Math.sin(f * 0.22) : 0;
  const z = lerp(f, 0, 244, 1.22, 1.34);
  const gb = (fill * 4).toFixed(1);
  const BX = 130, BW = 820, BY = 880;
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs />
      <rect width={W} height={H} fill="#0a0d14" />
      <g transform={`translate(540 880) scale(${z}) translate(-540 -880)`}>
        <rect x={60} y={560} width={960} height={620} rx={18} fill="#c9cdd6" stroke="#4a4f5a" strokeWidth={6} />
        <rect x={60} y={560} width={960} height={54} rx={14} fill="#2b4a8a" />
        <text x={86} y={598} fontFamily="Arial" fontWeight={700} fontSize={28} fill="#fff">Backup — pixar-srv01 → /dev/tape0</text>
        <text x={BX} y={760} fontFamily="Arial" fontSize={36} fill="#222">Writing to tape…</text>
        <rect x={BX} y={BY} width={BW} height={90} fill="#fff" stroke="#222" strokeWidth={5} />
        <rect x={BX + 5} y={BY + 5} width={(BW - 10) * fill} height={80} fill={stuck ? '#d94a3a' : '#2e7d32'} />
        <text x={BX + BW / 2} y={BY + 62} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={44} fill="#111">{`${gb} GB / 4.0 GB`}</text>
        <text x={BX} y={1040} fontFamily="Arial" fontSize={30} fill="#555">{stuck ? 'Batas kapasitas pita: 4.0 GB' : 'Menulis…'}</text>
        {/* tempat jendela error yang TIDAK pernah muncul */}
        <rect x={BX} y={1080} width={BW} height={70} fill="none" stroke="#888" strokeWidth={3} strokeDasharray="14 10" opacity={prog(f, 110, 130)} />
        <text x={BX + BW / 2} y={1127} textAnchor="middle" fontFamily="Arial" fontSize={30} fill="#888" opacity={prog(f, 110, 130)}>(tidak ada pesan error)</text>
        {/* indikator hijau 'OK' yang menyesatkan */}
        <circle cx={900} cy={760} r={20} fill="#34d17a" opacity={0.6 + 0.4 * Math.sin(f * 0.3)} />
      </g>
      <rect width={W} height={H} fill="#000" opacity={dim} />
      <rect width={W} height={H} fill="none" stroke="#ff2a1a" strokeWidth={30} opacity={0.5 * pulse} />
      <rect width={W} height={H} fill="#ff2a1a" opacity={0.1 * pulse} />
      <Vignette warm={0} />
      <Tag x={W / 2} y={250} text={`${gb} GB`} size={200} fill={stuck ? '#ff6b5e' : '#fff'} op={prog(f, 10, 20)} />
      <g opacity={prog(t, 4.6, 5.1)}>
        <rect x={190} y={1250} width={700} height={170} rx={14} fill="#000" opacity={0.0} />
        <text x={W / 2} y={460} textAnchor="middle" fontFamily={IMPACT} fontSize={74} fill="#ffd34d" stroke="#000" strokeWidth={14} paintOrder="stroke">TES PEMULIHAN: 0×</text>
      </g>
    </svg>
  );
};
