import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import {SFX_LIB, SfxName} from './sfxLib';
import {FPS} from './utils';

export type Cue = {t: number; f: SfxName; v?: number; why: string};

/**
 * Jadwal efek suara (detik pada narasi.mp3). Setiap pergantian adegan (transisi) dan setiap
 * perubahan ekspresi/aksi Boneng diberi SFX lucu. Waktu dikunci ke kata yang sedang diucapkan.
 */
export const CUES: Cue[] = [
  // ── C1 · Hook (0–8,3s)
  {t: 0.05, f: 'pop_cute', v: 0.5, why: 'Boneng muncul jalan santai (arms_peace)'},
  {t: 3.9, f: 'pop_cute', v: 0.45, why: 'badge "bos terakhir kampung"'},
  {t: 6.05, f: 'tension_riser', v: 0.4, why: 'angsa mulai terlihat di ujung gang'},
  {t: 6.15, f: 'sweat_drop', v: 0.5, why: 'ekspresi Boneng: kaget (eyes_surprised)'},
  {t: 6.95, f: 'whoosh_trans', v: 0.55, why: 'Crash Zoom-In ke mata angsa'},
  {t: 7.3, f: 'dramatic_sting', v: 0.6, why: 'mata angsa melotot'},
  {t: 7.7, f: 'honk_goose', v: 0.55, why: 'angsa menjerit "angsa galak!"'},
  // ── C2 · Eskalasi (8,3–17,45s)
  {t: 8.2, f: 'whoosh_trans', v: 0.5, why: 'transisi → C2'},
  {t: 8.55, f: 'pop_cute', v: 0.4, why: 'Boneng jalan sambil makan kerupuk'},
  {t: 11.35, f: 'crunch', v: 0.7, why: 'gigit kerupuk #1'},
  {t: 11.95, f: 'crunch', v: 0.7, why: 'gigit kerupuk #2'},
  {t: 14.4, f: 'boing_fun', v: 0.5, why: 'Boneng membeku waspada saat angsa muncul'},
  {t: 14.6, f: 'dramatic_sting', v: 0.45, why: 'angsa muncul di ujung gang'},
  {t: 14.7, f: 'tension_riser', v: 0.35, why: 'ketegangan naik'},
  {t: 15.65, f: 'pop_cute', v: 0.45, why: 'badge "tatapan penuh dendam"'},
  {t: 16.05, f: 'sweat_drop', v: 0.5, why: 'keringat dingin Boneng'},
  {t: 16.6, f: 'honk_goose', v: 0.5, why: 'angsa merentangkan sayap'},
  // ── C3 · Klimaks aksi (17,45–22,85s)
  {t: 17.35, f: 'whoosh_trans', v: 0.5, why: 'transisi → C3'},
  {t: 18.3, f: 'slide_whistle', v: 0.45, why: 'ekspresi Boneng: panik (eyes_surprised)'},
  {t: 18.75, f: 'pop_cute', v: 0.45, why: 'badge "leher mode rudal"'},
  {t: 19.2, f: 'slide_whistle', v: 0.4, why: 'leher angsa mulai memanjang'},
  {t: 19.35, f: 'boing_fun', v: 0.4, why: 'leher kenyal memanjang'},
  {t: 20.25, f: 'whoosh_trans', v: 0.6, why: 'leher melesat kayak rudal'},
  {t: 20.55, f: 'honk_goose', v: 0.55, why: 'angsa menjerit mengejar'},
  {t: 21.9, f: 'sweat_drop', v: 0.5, why: 'Boneng lari ngos-ngosan'},
  {t: 22.2, f: 'honk_goose', v: 0.45, why: 'angsa makin dekat'},
  // ── C4 · Twist setup (22,85–28,25s)
  {t: 22.75, f: 'whoosh_trans', v: 0.5, why: 'transisi → C4'},
  {t: 24.3, f: 'honk_goose', v: 0.4, why: 'kejar-kejaran pontang-panting'},
  {t: 25.25, f: 'boing_fun', v: 0.6, why: 'Boneng melompat naik pagar'},
  {t: 26.45, f: 'bonk', v: 0.7, why: 'mendarat di atas pagar'},
  {t: 26.5, f: 'slide_whistle', v: 0.3, why: 'ekspresi: lega ngos-ngosan (eyes_closed)'},
  {t: 27.3, f: 'pop_cute', v: 0.45, why: 'badge "aman di atas pagar"'},
  {t: 27.45, f: 'honk_goose', v: 0.4, why: 'angsa menjerit di bawah pagar'},
  // ── C5 · Punchline & loop (28,25–36,5s)
  {t: 28.15, f: 'whoosh_trans', v: 0.5, why: 'transisi → C5'},
  {t: 28.5, f: 'pop_cute', v: 0.35, why: 'Boneng melongo (arms_thinking)'},
  {t: 31.1, f: 'pop_cute', v: 0.45, why: 'badge "cuma nge-prank doang"'},
  {t: 31.5, f: 'boing_fun', v: 0.3, why: 'angsa jalan santai pergi'},
  {t: 33.55, f: 'whoosh_trans', v: 0.5, why: 'Zoom ke Extreme Close-Up wajah Boneng'},
  {t: 34.2, f: 'ba_dum_tss', v: 0.5, why: 'punchline tak terduga'},
  {t: 34.62, f: 'sparkle_chime', v: 0.6, why: 'ekspresi: kedip mata (eyes_wink)'},
  {t: 35.95, f: 'pop_cute', v: 0.3, why: 'jembatan loop ke hook'},
];

export const SfxTrack: React.FC = () => (
  <>
    {CUES.map((c, i) => (
      <Sequence key={i} from={Math.round(c.t * FPS)} durationInFrames={Math.ceil(SFX_LIB[c.f] * FPS) + 2} layout="none">
        <Audio src={staticFile(`sfx/${c.f}.wav`)} volume={c.v ?? 0.5} />
      </Sequence>
    ))}
  </>
);
