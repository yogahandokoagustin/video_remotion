import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import {ArmPose, BonengRigCharacter, BrowKind, EyeKind} from './BonengRig';
import {CAPTIONS} from './data';
import {Captions} from './Captions';
import {Badge, Dust, Exclaim, HonkText, Kerupuk, SpeedLines, Sweat, Wipe} from './Fx';
import {Goose, gooseHeadWorld, GooseProps} from './Goose';
import {Village, WALL_TOP} from './Scenery';
import {CUES, SfxTrack} from './sfx';
import {clamp01, ease, FPS, H, W} from './utils';

/* ───────────────────────── helpers waktu ───────────────────────── */
const norm = (s: string) => s.trim().toLowerCase();
/** Detik awal kata ke-nth dengan teks tertentu — semua adegan dikunci ke kata pada narasi.mp3 asli. */
const find = (w: string, nth = 0) => {
  const hit = CAPTIONS.filter((c) => norm(c.text) === w)[nth];
  if (!hit) throw new Error(`Kata "${w}" #${nth} tidak ada di CAPTIONS`);
  return hit.startMs / 1000;
};
const L = (t: number, a: number, b: number, v0: number, v1: number) => v0 + (v1 - v0) * ease(clamp01((t - a) / (b - a)));
const Ln = (t: number, a: number, b: number, v0: number, v1: number) => v0 + (v1 - v0) * clamp01((t - a) / (b - a));

const A = {
  bos: find('bos'),
  muncul: find('muncul'),
  menatap: find('menatap'),
  lehernya: find('lehernya'),
  memanjang: find('memanjang'),
  rudal: find('rudal'),
  melompat: find('melompat'),
  pagarS4: find('pagar', 0),
  tembok: find('tembok'),
  angsanya: find('angsanya'),
  pernah: find('pernah'),
  apaapa: find('apa-apa'),
};

/** Batas adegan (detik) = pergantian kalimat pada audio asli (jeda antar-kalimat terukur). */
const CUT = [0, 8.3, 17.4, 22.85, 28.2];
const sceneOf = (t: number) => (t < CUT[1] ? 0 : t < CUT[2] ? 1 : t < CUT[3] ? 2 : t < CUT[4] ? 3 : 4);

/* ───────────────────────── konstanta layout ───────────────────────── */
const FEET = 1580; // tanah jalan (Boneng di tengah bawah)
const S_ROAD = 1.08;
const S_WALL = 0.95; // di atas tembok lebih jauh/kecil → kepala tidak menabrak badge top:255
const WALL_FEET = WALL_TOP - 2;
const RIG_FEET = 958; // tinggi telapak kaki pada kanvas rig 1024
const faceY = (feet: number, s: number) => feet - RIG_FEET * s + 380 * s;

/* ───────────────────────── scroll latar (tanpa kaki meluncur) ───────────────────────── */
const WALK_SPEED = 6.4; // px/frame ≈ panjang langkah rig / siklus
const RUN_SPEED = -16;
const speedAt = (t: number): number => {
  if (t < 6.2) return WALK_SPEED;
  if (t < 6.7) return L(t, 6.2, 6.7, WALK_SPEED, 0);
  if (t < CUT[1]) return 0;
  if (t < 14.1) return WALK_SPEED;
  if (t < 14.5) return L(t, 14.1, 14.5, WALK_SPEED, 0);
  if (t < 18.5) return 0;
  if (t < 19.2) return L(t, 18.5, 19.2, 0, RUN_SPEED);
  if (t < A.melompat - 0.05) return RUN_SPEED;
  if (t < A.melompat + 0.65) return L(t, A.melompat - 0.05, A.melompat + 0.65, RUN_SPEED, 0);
  return 0;
};
const TOTAL = Math.ceil((CAPTIONS[CAPTIONS.length - 1].endMs / 1000 + 0.6) * FPS);
const SCROLL: number[] = (() => {
  const out = [0];
  for (let f = 1; f < Math.max(TOTAL, 1200); f++) out.push(out[f - 1] + speedAt(f / FPS));
  return out;
})();

/* ───────────────────────── paruh angsa mengikuti cue HONK ───────────────────────── */
const HONKS = CUES.filter((c) => c.f === 'honk_goose').map((c) => c.t);
const honkAmt = (t: number) => {
  let v = 0;
  for (const h of HONKS) {
    const d = t - h;
    if (d < 0 || d > 0.73) continue;
    const a = d < 0.3 ? Math.sin((Math.PI * d) / 0.3) : d > 0.37 ? Math.sin((Math.PI * (d - 0.37)) / 0.36) : 0;
    v = Math.max(v, a);
  }
  return v;
};

/* ───────────────────────── state Boneng per adegan ───────────────────────── */
type BState = {
  x: number; feet: number; s: number; flip: number;
  arms: ArmPose; eyes: EyeKind; brows: BrowKind;
  walking: boolean; cycle: number; shake: number;
  sx: number; sy: number; airborne: number; // airborne: 0 di tanah … 1 puncak lompat (untuk bayangan)
};

const boneng = (t: number, f: number): BState => {
  const sc = sceneOf(t);
  const base: BState = {
    x: 540, feet: FEET, s: S_ROAD, flip: 1, arms: 'idle', eyes: 'open', brows: 'neutral',
    walking: false, cycle: f, shake: 0, sx: 1, sy: 1, airborne: 0,
  };
  if (sc === 0) {
    // C1 · arms_peace berjalan → eyes_surprised saat angsa muncul
    const startled = t >= 6.15;
    return {
      ...base, x: 420, arms: 'peace', walking: t < 6.3,
      eyes: startled ? 'surprised' : 'open', brows: startled ? 'raised' : 'neutral',
    };
  }
  if (sc === 1) {
    // C2 · berjalan sambil makan kerupuk → membeku waspada → tangan terangkat kaget
    const frozen = t >= 14.45;
    const wings = t >= 16.5;
    return {
      ...base, x: 420, walking: !frozen,
      arms: wings ? 'cheerful' : 'idle',
      eyes: wings ? 'surprised' : 'open',
      brows: wings || t >= 15.2 ? 'raised' : 'neutral',
    };
  }
  if (sc === 2) {
    // C3 · lari panik (arms_wave, frame dipercepat 1,8x)
    const run = t >= 18.6;
    return {
      ...base, x: 380, flip: -1, arms: run ? 'wave' : 'idle', walking: run, cycle: run ? Math.round(f * 1.8) : f,
      eyes: t >= 18.3 ? 'surprised' : 'open', brows: t >= 18.3 ? 'raised' : 'neutral',
      shake: run ? Math.sin(f * 2.4) * 5 : 0,
    };
  }
  if (sc === 3) {
    const jump0 = A.melompat;
    const land = A.pagarS4;
    if (t < jump0) {
      return {...base, x: 380, flip: -1, arms: 'wave', walking: true, cycle: Math.round(f * 1.8), eyes: 'surprised', brows: 'raised', shake: Math.sin(f * 2.4) * 5};
    }
    if (t < land) {
      const u = clamp01((t - jump0) / (land - jump0));
      const arc = 4 * 230 * u * (1 - u);
      return {
        ...base, x: L(t, jump0, land, 380, 540), feet: L(t, jump0, land, FEET, WALL_FEET) - arc,
        s: L(t, jump0, land, S_ROAD, S_WALL), flip: -1, arms: 'wave', walking: false, eyes: 'surprised', brows: 'raised',
        cycle: f, airborne: Math.sin(Math.PI * u),
      };
    }
    // mendarat: squash lalu ngos-ngosan (eyes_closed, arms_cheerful)
    const d = (t - land) * FPS;
    const squash = d < 8 ? 1 - 0.14 * Math.sin((Math.PI * d) / 8) : 1 + 0.03 * Math.sin(f * 0.85);
    return {
      ...base, x: 540, feet: WALL_FEET, s: S_WALL, arms: 'cheerful',
      eyes: t < 27.5 ? 'closed' : 'open', brows: 'raised', sy: squash, sx: 1 + (1 - squash) * 0.5,
    };
  }
  // C5 · duduk manis di pagar: arms_thinking → mata setengah (deadpan) → kedip!
  const wink = t >= A.pernah;
  return {
    ...base, x: 540, feet: WALL_FEET, s: S_WALL, arms: 'thinking',
    eyes: wink ? 'wink' : t >= A.angsanya ? 'half' : 'open',
    brows: wink ? 'cheerful' : t >= A.angsanya ? 'neutral' : 'raised',
  };
};

/* ───────────────────────── state angsa per adegan ───────────────────────── */
type GState = Omit<GooseProps, 'frame' | 'honk'> & {show: boolean};
const goose = (t: number, f: number): GState => {
  const off: GState = {show: false, x: 0, y: 0};
  const sc = sceneOf(t);
  if (sc === 0) {
    if (t < 5.4) return off;
    return {
      show: true, x: L(t, 5.4, 6.3, 1300, 860), y: 1480, s: 0.8, flip: -1, walk: t < 6.3 ? 1 : 0,
      anger: L(t, 6.0, 6.6, 0.2, 1),
    };
  }
  if (sc === 1) {
    if (t < A.muncul) return off;
    return {
      show: true, x: 900, y: 1470, s: 0.62 * L(t, A.muncul, A.muncul + 0.3, 0.05, 1), flip: -1,
      anger: L(t, A.muncul, A.muncul + 0.7, 0.4, 1), spread: L(t, 16.0, 16.7, 0, 1),
    };
  }
  if (sc === 2) {
    const neck = t < A.lehernya ? 0 : t < A.rudal - 0.05 ? L(t, A.lehernya, A.memanjang + 0.5, 0, 0.5) : L(t, A.rudal - 0.05, A.rudal + 0.2, 0.5, 0.8) + 0.05 * Math.sin(f * 0.7);
    return {
      show: true, x: 930, y: 1560, s: 1.05, flip: -1, anger: 1,
      spread: t < 17.8 ? 1 : L(t, 17.8, 18.5, 1, 0.25), walk: t >= 18.2 ? 1.6 : 0,
      neck, neckAngle: L(t, A.lehernya, A.memanjang + 0.6, 24, -4), headWobble: neck > 0.6 ? 14 * Math.sin(f * 0.8) : 0,
    };
  }
  if (sc === 3) {
    if (t < A.melompat) {
      return {show: true, x: 930, y: 1560, s: 1.05, flip: -1, anger: 1, spread: 0.25, walk: 1.6, neck: 0.8 + 0.05 * Math.sin(f * 0.7), neckAngle: -4, headWobble: 14 * Math.sin(f * 0.8)};
    }
    const a = A.melompat;
    const b = A.pagarS4 - 0.05;
    const arrived = t >= b;
    return {
      show: true, x: L(t, a, b, 930, 430), y: L(t, a, b, 1560, 1650), s: L(t, a, b, 1.05, 1.2), flip: -1, anger: 1,
      spread: L(t, a, b, 0.25, 0.7) + (arrived ? Math.sin(f * 0.5) * 0.1 : 0), walk: arrived ? 0 : 1.6,
      neck: L(t, a, b, 0.8, 0.5) + (arrived ? 0.03 * Math.sin(f * 0.3) : 0), neckAngle: L(t, a, b, -4, 78),
    };
  }
  // C5: angsa tenang lalu jalan santai pergi (nggak terjadi apa-apa)
  const calm = A.angsanya - 0.35;
  const goes = A.angsanya + 0.35;
  return {
    show: true, x: Ln(t, goes, 34.6, 430, -280), y: 1650, s: 1.2, flip: -1, anger: L(t, calm, calm + 0.4, 1, 0),
    spread: L(t, calm, calm + 0.7, 0.7, 0), neck: L(t, calm, calm + 0.7, 0.5, 0), neckAngle: L(t, calm, calm + 0.7, 78, 0),
    walk: t >= goes ? 0.9 : 0,
  };
};

/* ───────────────────────── kamera ───────────────────────── */
type Cam = {scale: number; fx: number; fy: number; rot: number; sx: number; sy: number};
const handheld = (f: number, amp: number) => ({
  sx: amp * (Math.sin(f * 1.31) + 0.6 * Math.sin(f * 2.77 + 1)),
  sy: amp * (Math.sin(f * 1.73 + 2) + 0.6 * Math.sin(f * 3.31)),
  rot: amp * 0.05 * Math.sin(f * 1.1),
});
const camera = (t: number, f: number, g: GState): Cam => {
  const sc = sceneOf(t);
  const c: Cam = {scale: 1, fx: 540, fy: 960, rot: 0, sx: 0, sy: 0};
  if (sc === 0) {
    // Medium Shot → Crash Zoom-In ke mata angsa yang melotot
    const head = gooseHeadWorld({x: 860, y: 1480, s: 0.8, flip: -1, neck: 0, neckAngle: 0});
    const eye = {x: head.x - 6, y: head.y - 8};
    const z0 = A.bos + 3.1; // ≈ "bikin siapa pun auto lari" → zoom mulai tepat sebelum kata "angsa"
    const z1 = z0 + 0.32;
    const push = 1 + 0.05 * clamp01(t / z0);
    if (t < z0) return {...c, scale: push, fy: 960 + 40 * clamp01(t / z0)};
    const u = ease(clamp01((t - z0) / (z1 - z0)));
    const hold = t > z1 ? (t - z1) * 0.35 : 0;
    const sh = t > z1 ? handheld(f, 2.2) : {sx: 0, sy: 0, rot: 0};
    return {
      scale: push + (4.6 - push) * u + hold,
      fx: 540 + (eye.x - 540) * u, fy: 1000 + (eye.y - 1000) * u, ...sh,
    };
  }
  if (sc === 1) {
    // Wide Shot → Slow Zoom-In tegang ke sayap angsa terbuka lebar
    const u = ease(clamp01((t - A.muncul) / (CUT[2] - A.muncul)));
    return {...c, scale: 1 + 0.22 * u, fx: 540 + 80 * u, fy: 960 + 150 * u};
  }
  if (sc === 2) {
    // Tracking Shot + Handheld Camera Shake
    const pulse = t > A.rudal ? Math.exp(-(t - A.rudal) * 6) : 0;
    const sh = handheld(f, t >= 18.5 ? 5 : 1.2);
    return {scale: 1.05 + 0.12 * pulse, fx: 540, fy: 1010, ...sh};
  }
  if (sc === 3) {
    // tracking + shake → Zoom-Out lebar memperlihatkan Boneng nangkring di pagar
    const land = A.pagarS4;
    const sh = handheld(f, t < land ? 4.5 : 1 + 8 * Math.exp(-(t - land) * 8));
    const k = ease(clamp01((t - (land + 0.1)) / 1.0));
    const pre = t < land ? L(t, A.melompat, land, 1180, 1060) : 1060;
    return {scale: 1.1 - 0.1 * k, fx: 540, fy: pre + (960 - pre) * k, ...sh};
  }
  // C5: pelan mendekat → Extreme Close-Up wajah Boneng melongo + kedip
  const cu0 = A.apaapa + 0.05;
  const cu1 = cu0 + 0.4;
  const slow = 1 + 0.1 * clamp01((t - CUT[4]) / (cu0 - CUT[4]));
  if (t < cu0) return {...c, scale: slow, fy: 960 + 40 * clamp01((t - CUT[4]) / (cu0 - CUT[4]))};
  const u = ease(clamp01((t - cu0) / (cu1 - cu0)));
  const fy = faceY(WALL_FEET, S_WALL);
  const creep = t > cu1 ? (t - cu1) * 0.06 : 0;
  return {scale: slow + (2.25 - slow) * u + creep, fx: 540, fy: 1000 + (fy - 1000) * u, rot: 0, sx: 0, sy: 0};
};

/* ───────────────────────── komposisi ───────────────────────── */
export const BonengDikejarAngsa: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const sc = sceneOf(t);
  const b = boneng(t, f);
  const g = goose(t, f);
  const cam0 = camera(t, f, g);
  // jaga agar bingkai tidak pernah menampilkan area di luar dunia (tanpa pita hitam)
  const cam: Cam = {
    ...cam0,
    fx: Math.min(W - 540 / cam0.scale, Math.max(540 / cam0.scale, cam0.fx)),
    fy: Math.min(H - 960 / cam0.scale, Math.max(960 / cam0.scale, cam0.fy)),
  };
  const scroll = SCROLL[Math.min(f, SCROLL.length - 1)];
  const gp = {...g, frame: f, honk: honkAmt(t)};
  const gHead = g.show ? gooseHeadWorld(g) : {x: 0, y: 0};
  const top = b.feet - RIG_FEET * b.s;
  const shadowY = sc === 3 && t >= A.melompat && t < A.pagarS4 ? L(t, A.melompat, A.pagarS4, FEET, WALL_FEET + 4) : b.feet;
  const pal = (['morning', 'sunny', 'dash', 'fence', 'pastel'] as const)[sc];
  const fence = sc >= 3;
  const gooseFront = g.show && (sc === 2 || (sc === 3 && t < A.melompat));
  const blur = sc === 2 ? 2.5 : sc === 3 && t < A.melompat ? 1.5 : 0;

  // kerupuk melayang: utuh di C1, digigit di C2, jatuh saat Boneng membeku
  const bites = t > 11.3 ? (t > 12.9 ? 3 : t > 11.9 ? 2 : 1) : 0;
  const kerupukFall = t > 14.4 ? Math.pow((t - 14.4) * FPS, 2) * 1.4 : 0;
  const showKerupuk = sc === 0 || (sc === 1 && kerupukFall < 1400);

  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      {/* narasi asli */}
      <Audio src={staticFile('narasi.mp3')} />

      {/* ── dunia + kamera ── */}
      <div style={{position: 'absolute', inset: 0, transform: `rotate(${cam.rot}deg)`, transformOrigin: '540px 960px'}}>
        <div
          style={{
            position: 'absolute', left: 0, top: 0, width: W, height: H, transformOrigin: '0 0',
            transform: `translate(${540 - cam.fx * cam.scale + cam.sx}px, ${960 - cam.fy * cam.scale + cam.sy}px) scale(${cam.scale})`,
          }}
        >
          <Village pal={pal} scroll={scroll} frame={f} fence={fence} blur={blur} />

          {/* angsa di belakang Boneng (kecuali saat leher "rudal" menyambar dari belakang → tampil di depan) */}
          <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', left: 0, top: 0}}>
            {g.show && !gooseFront && <Goose {...gp} />}
            {/* bayangan Boneng */}
            <ellipse cx={b.x} cy={shadowY + 6} rx={175 * b.s * (1 - 0.35 * b.airborne)} ry={22 * b.s} fill="#000" opacity={0.2 - 0.08 * b.airborne} />
          </svg>

          {/* Boneng — rig 6 lapisan, TIDAK diubah */}
          <div
            style={{
              position: 'absolute', left: 0, top: 0, width: W, height: H,
              transformOrigin: `${b.x}px ${b.feet}px`, transform: `scale(${b.sx}, ${b.sy})`,
            }}
          >
            <BonengRigCharacter
              x={b.x} y={top} s={b.s} frame={b.cycle} globalFrame={f}
              arms={b.arms} eyes={b.eyes} brows={b.brows} isWalking={b.walking} flip={b.flip} shake={b.shake} talking
            />
          </div>

          {gooseFront && (
            <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', left: 0, top: 0}}>
              <Goose {...gp} />
            </svg>
          )}

          {/* efek dalam dunia */}
          <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', left: 0, top: 0}}>
            {showKerupuk && (
              <g transform={`translate(0,${kerupukFall})`}>
                <Kerupuk x={175} y={1300} frame={f} bites={sc === 1 ? bites : 0} s={0.85} />
              </g>
            )}
            <Exclaim x={b.x + 200} y={top + 120} fromMs={6150} />
            <Exclaim x={b.x + 200} y={top + 120} fromMs={A.muncul * 1000 + 40} />
            <Exclaim x={b.x - 200} y={top + 120} fromMs={18300} />
            {(sc === 2 || (sc === 3 && t < A.melompat)) && <Sweat x={b.x - b.flip * 120} y={top + 250 * b.s} frame={f} flip={-b.flip} s={1.1} />}
            {sc === 3 && <Dust x={540} y={WALL_FEET + 14} startFrame={Math.round(A.pagarS4 * FPS)} frame={f} />}
            {g.show && HONKS.map((h) => <HonkText key={h} x={gHead.x} y={gHead.y} fromMs={h * 1000} flip={g.flip ?? 1} />)}
          </svg>
        </div>
      </div>

      {sc === 2 && <SpeedLines frame={f} dir={1} opacity={0.5} />}
      {sc === 3 && t < A.melompat + 0.4 && <SpeedLines frame={f} dir={1} opacity={0.35} />}

      {/* ── layar: badge top:255px · caption bottom:135px · transisi ── */}
      <Badge text="bos terakhir kampung" fromMs={A.bos * 1000} toMs={CUT[1] * 1000 - 200} />
      <Badge text="tatapan penuh dendam" fromMs={A.menatap * 1000} toMs={CUT[2] * 1000 - 150} />
      <Badge text="leher mode rudal" fromMs={A.lehernya * 1000} toMs={CUT[3] * 1000 - 100} />
      <Badge text="aman di atas pagar" fromMs={(A.tembok + 0.55) * 1000} toMs={CUT[4] * 1000 - 100} />
      <Badge text="cuma nge-prank doang" fromMs={A.angsanya * 1000} toMs={(A.apaapa + 0.1) * 1000} />
      <Captions />
      {CUT.slice(1).map((c) => (
        <Wipe key={c} atFrame={Math.round(c * FPS)} />
      ))}

      {/* ── SFX lucu pada setiap transisi & perubahan ekspresi ── */}
      <SfxTrack />
    </AbsoluteFill>
  );
};

