import React from 'react';
import {INK} from './world';
import type {PropT} from './world';

// ── MALTA PACK (2026-12-13) ──────────────────────────────────────────────
// For "Why the Ottoman Empire Failed at Malta in 20 Minutes" (1565).
// Device: THE HARBOUR — the harbour_mt schematic board carries the story's
// state via p.t: 'open' (the harbour before the siege) -> 'ring' (Ottoman
// batteries closing round it) -> 'chain' (the boom across Senglea creek)
// -> 'relief' (the Gran Soccorso sails entering) -> 'city' (Valletta
// rising on Sciberras after the siege). Colours: Malta limestone
// (#d9c49a family), harbour blue #2f6f9e, Hospitaller black/white cross,
// Ottoman campaign green #1f6f4a, relief red #b03a2e. Every backdrop
// paints a FULL-FRAME BASE first (sky + MALTA_GROUND to y1080) — the
// Alexander black-scene lesson. Water backdrops put the surface at the
// measured y 694 line; vessels sit in the water at that line.
// ANIMALS: none in this pack and none staged (kit horse blob banned).

const LIME = '#d9c49a', LIME_D = '#b39b6d', LIME_DD = '#8a744e';
const SEA = '#2f6f9e', SEA_D = '#1f4f73';
const GREEN = '#1f6f4a', GREEN_D = '#145233';
const RED = '#b03a2e', GOLD = '#e8c14a', DARK = '#2b2b30';
const WOOD = '#7a6248', WOOD_D = '#5d4630';

// eight-pointed Hospitaller cross centred at (0,0), radius r
const Cross8: React.FC<{r: number; fill: string}> = ({r, fill}) => (
  <path d={`M0 ${-r} L${r * 0.22} ${-r * 0.22} L${r} ${-r} L${r * 0.42} 0 L${r} ${r} L${r * 0.22} ${r * 0.22} L0 ${r} L${-r * 0.22} ${r * 0.22} L${-r} ${r} L${-r * 0.42} 0 L${-r} ${-r} L${-r * 0.22} ${-r * 0.22} Z`} fill={fill}/>
);

// ── PROPS ────────────────────────────────────────────────────────────────
export const MaltaProp: React.FC<{p: PropT; f: number; d?: number; seed: string}> = ({p}) => {
  if (p.k === 'harbour_mt') {
    // THE DEVICE: schematic board of the Grand Harbour resting on its
    // surface line (origin = surface). Two peninsulas (Birgu right,
    // Senglea centre), Sciberras left, fort points as small towers.
    const st = p.t ?? 'open';
    return <g>
      <ellipse cx={0} cy={6} rx={300} ry={12} fill="#000" opacity={0.16}/>
      <path d="M-300 0 L-292 -330 Q0 -356 292 -330 L300 0 Q0 16 -300 0 Z" fill="#e8d5a8" stroke={WOOD_D} strokeWidth={6}/>
      <path d="M-268 -36 Q-180 -210 -60 -196 Q-6 -188 4 -120 Q12 -60 60 -52 L268 -52 L268 -36 Z" fill={SEA} opacity={0.85}/>
      <path d="M-268 -300 Q-160 -268 -120 -196 L-268 -196 Z" fill={LIME} stroke={LIME_DD} strokeWidth={3}/>
      <path d="M96 -52 Q110 -170 176 -206 Q240 -238 268 -210 L268 -52 Z" fill={LIME} stroke={LIME_DD} strokeWidth={3}/>
      <path d="M-8 -52 Q-2 -150 44 -182 Q84 -206 96 -176 L96 -52 Z" fill={LIME_D} stroke={LIME_DD} strokeWidth={3}/>
      {[[-196, -238], [196, -196], [48, -164]].map(([fx, fy], i) => (
        <g key={i}><rect x={fx - 16} y={fy - 34} width={32} height={34} fill={LIME_D} stroke={LIME_DD} strokeWidth={2.6}/><path d={`M${fx - 20} ${fy - 34} h40 l-6 -14 h-28 Z`} fill={LIME_DD}/></g>
      ))}
      <g transform="translate(196 -246)"><Cross8 r={17} fill={DARK}/></g>
      {(st === 'ring' || st === 'chain') && <g>
        {[[-248, -150], [-120, -286], [30, -268], [238, -272]].map(([bx, by], i) => (
          <g key={i}><circle cx={bx} cy={by} r={13} fill={GREEN} stroke={GREEN_D} strokeWidth={3}/><path d={`M${bx} ${by} l20 12`} stroke={DARK} strokeWidth={6}/></g>
        ))}
        <path d="M-248 -150 Q0 -330 238 -272" stroke={GREEN} strokeWidth={4} strokeDasharray="10 9" fill="none" opacity={0.8}/>
      </g>}
      {st === 'chain' && <path d="M-2 -96 Q48 -78 98 -96" stroke="#5a5f68" strokeWidth={7} fill="none"/>}
      {st === 'relief' && <g>
        {[[-210, -120], [-140, -88]].map(([sx, sy], i) => (
          <g key={i}><path d={`M${sx - 30} ${sy} h60 l-12 16 h-38 Z`} fill={WOOD_D}/><path d={`M${sx} ${sy} v-52 M${sx} ${sy - 52} l30 34 h-30 Z`} fill="#f2ead8" stroke={WOOD_D} strokeWidth={2.4}/></g>
        ))}
      </g>}
      {st === 'city' && <g>
        {[-238, -206, -174, -142].map((cx, i) => (
          <g key={i}><rect x={cx} y={-268 - (i % 2) * 22} width={26} height={44 + (i % 2) * 22} fill={LIME} stroke={LIME_DD} strokeWidth={2.4}/><path d={`M${cx - 3} ${-268 - (i % 2) * 22} h32 l-16 -16 Z`} fill={RED}/></g>
        ))}
      </g>}
    </g>;
  }
  if (p.k === 'fort_mt') {
    // A limestone fort resting on its ground line; t picks the silhouette.
    const st = p.t ?? 'elmo';
    const w = st === 'mdina' ? 340 : 260;
    return <g>
      <ellipse cx={0} cy={5} rx={w / 2 + 30} ry={10} fill="#000" opacity={0.16}/>
      <path d={`M${-w / 2} 0 L${-w / 2 + 26} -150 L${w / 2 - 26} -150 L${w / 2} 0 Z`} fill={LIME} stroke={LIME_DD} strokeWidth={5}/>
      <path d={`M${-w / 2 + 26} -150 h${w - 52} v-26 h-34 v16 h-40 v-16 h-44 v16 h-40 v-16 h-44 v16 h-40 v-16 h-34 Z`} fill={LIME_D} stroke={LIME_DD} strokeWidth={3}/>
      <rect x={-30} y={-238} width={60} height={66} fill={LIME} stroke={LIME_DD} strokeWidth={4}/>
      <path d="M-40 -238 h80 l-40 -34 Z" fill={LIME_DD}/>
      <rect x={-9} y={-96} width={18} height={96} fill={WOOD_D}/>
      {[-w / 2 + 60, w / 2 - 78].map((wx, i) => (
        <rect key={i} x={wx} y={-118} width={18} height={30} fill={DARK}/>
      ))}
      {st !== 'mdina' && <g transform="translate(0 -128)"><Cross8 r={21} fill={DARK}/></g>}
      {st === 'mdina' && <g><rect x={92} y={-262} width={34} height={92} fill={LIME} stroke={LIME_DD} strokeWidth={3}/><path d="M86 -262 h46 l-23 -40 Z" fill={RED}/></g>}
    </g>;
  }
  if (p.k === 'banner_mt') {
    const st = p.t ?? 'knight';
    const cloth = st === 'ottoman' ? GREEN : st === 'maltese' ? '#e8e2d2' : DARK;
    return <g>
      <ellipse cx={0} cy={4} rx={70} ry={8} fill="#000" opacity={0.16}/>
      <rect x={-5} y={-330} width={10} height={330} fill={WOOD_D}/>
      <path d="M5 -330 Q120 -306 196 -322 L196 -196 Q104 -178 5 -200 Z" fill={cloth} stroke={INK} strokeWidth={3.4}/>
      {st === 'knight' && <g transform="translate(96 -262)"><Cross8 r={42} fill="#f2ead8"/></g>}
      {st === 'ottoman' && <g><circle cx={96} cy={-262} r={34} fill="none" stroke={GOLD} strokeWidth={9}/><circle cx={96} cy={-262} r={9} fill={GOLD}/></g>}
      {st === 'maltese' && <g><path d="M96 -306 v88 M52 -262 h88" stroke={RED} strokeWidth={17}/></g>}
    </g>;
  }
  if (p.k === 'boat_mt') {
    // Small harbour ferry boat; origin is the water surface it floats on.
    return <g>
      <path d="M-120 6 Q0 26 120 6 L96 44 Q0 62 -96 44 Z" fill={WOOD} stroke={WOOD_D} strokeWidth={4}/>
      <rect x={-6} y={-96} width={9} height={102} fill={WOOD_D}/>
      <path d="M3 -96 L78 -8 L3 -8 Z" fill="#f2ead8" stroke={WOOD_D} strokeWidth={2.6}/>
      <path d="M-130 52 q34 -14 68 0 q34 14 68 0 q34 -14 68 0 q30 12 56 2" stroke={SEA_D} strokeWidth={5} fill="none" opacity={0.7}/>
    </g>;
  }
  if (p.k === 'well_mt') {
    return <g>
      <ellipse cx={0} cy={5} rx={110} ry={10} fill="#000" opacity={0.16}/>
      <path d="M-92 0 L-80 -96 h160 L92 0 Z" fill={LIME} stroke={LIME_DD} strokeWidth={5}/>
      <ellipse cx={0} cy={-96} rx={80} ry={17} fill={SEA_D}/>
      <path d="M-80 -96 v-96 M80 -96 v-96 M-92 -192 h184" stroke={WOOD_D} strokeWidth={9}/>
      <path d="M0 -192 v54" stroke={WOOD_D} strokeWidth={4}/>
      <path d="M-24 -138 h48 l-8 40 h-32 Z" fill={WOOD} stroke={WOOD_D} strokeWidth={3}/>
    </g>;
  }
  if (p.k === 'grain_mt') {
    return <g>
      <ellipse cx={0} cy={5} rx={150} ry={10} fill="#000" opacity={0.16}/>
      {[[-78, 0], [0, -6], [78, 0], [-38, -72], [40, -72]].map(([sx, sy], i) => (
        <g key={i}><path d={`M${sx - 46} ${sy} Q${sx - 52} ${sy - 66} ${sx - 18} ${sy - 82} L${sx + 18} ${sy - 82} Q${sx + 52} ${sy - 66} ${sx + 46} ${sy} Q${sx} ${sy + 10} ${sx - 46} ${sy} Z`} fill={i % 2 ? '#c9ae74' : '#b39b6d'} stroke={WOOD_D} strokeWidth={3.4}/><path d={`M${sx - 20} ${sy - 78} q20 -12 40 0`} stroke={WOOD_D} strokeWidth={4} fill="none"/></g>
      ))}
    </g>;
  }
  return null;
};
export const MALTA_PROPS = ['harbour_mt', 'fort_mt', 'banner_mt', 'boat_mt', 'well_mt', 'grain_mt'];
export const isMaltaProp = (k: string) => MALTA_PROPS.includes(k);

// ── BACKDROPS ────────────────────────────────────────────────────────────
export type MaltaBgKind = 'grandharbour_mt' | 'stelmo_mt' | 'birgu_mt' | 'senglea_mt' | 'mdina_mt' | 'ottomancamp_mt' | 'divan_mt' | 'valletta_mt';
export const MaltaBg: React.FC<{bg: MaltaBgKind; f: number; cx: number; seed: string}> = (props) => (
  <g>
    <defs>
      <linearGradient id="mt-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#7fb6dd"/>
        <stop offset="100%" stopColor="#f2e2bc"/>
      </linearGradient>
    </defs>
    <rect x={-40} y={0} width={2000} height={700} fill="url(#mt-sky)"/>
    <rect x={-40} y={700} width={2000} height={380} fill={MALTA_GROUND[props.bg] ?? '#c9b690'}/>
    <MaltaArt {...props}/>
  </g>
);

const FortSil: React.FC<{x: number; y: number; w: number; h: number}> = ({x, y, w, h}) => (
  <g>
    <path d={`M${x} ${y} L${x + 30} ${y - h} L${x + w - 30} ${y - h} L${x + w} ${y} Z`} fill={LIME} stroke={LIME_DD} strokeWidth={4}/>
    <rect x={x + w / 2 - 34} y={y - h - 74} width={68} height={76} fill={LIME} stroke={LIME_DD} strokeWidth={3.4}/>
    <path d={`M${x + w / 2 - 44} ${y - h - 74} h88 l-44 -38 Z`} fill={LIME_DD}/>
    {[0.22, 0.5, 0.78].map((u, i) => (
      <rect key={i} x={x + w * u - 9} y={y - h + 42} width={18} height={30} fill={DARK}/>
    ))}
  </g>
);
const Houses: React.FC<{x: number; y: number; n: number}> = ({x, y, n}) => (
  <g>{Array.from({length: n}, (_, i) => (
    <g key={i}><rect x={x + i * 96} y={y - 92 - (i % 3) * 26} width={84} height={92 + (i % 3) * 26} fill={i % 2 ? LIME : '#e2d0a4'} stroke={LIME_DD} strokeWidth={2.6}/><rect x={x + i * 96 + 28} y={y - 62 - (i % 3) * 26} width={26} height={36} fill={SEA_D}/></g>
  ))}</g>
);

const MaltaArt: React.FC<{bg: MaltaBgKind; f: number; cx: number; seed: string}> = ({bg: kind}) => {
  if (kind === 'grandharbour_mt' || kind === 'valletta_mt') {
    // The Grand Harbour: water band surface y694, Sciberras left with
    // Fort St Elmo at its tip, Birgu/Senglea right. Actors stage on the
    // quay band below the water (ground), never on the water itself.
    return <g>
      <rect x={-40} y={694} width={2000} height={150} fill={SEA}/>
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M-40 ${730 + i * 38} q240 -20 480 0 q240 20 480 0 q240 -20 480 0 q240 20 520 0`} stroke={SEA_D} strokeWidth={5} fill="none" opacity={0.55}/>
      ))}
      <path d="M-40 694 L-40 470 Q300 400 560 470 L700 694 Z" fill={LIME_D}/>
      <FortSil x={470} y={560} w={250} h={130}/>
      {kind === 'valletta_mt' && <Houses x={60} y={520} n={4}/>}
      <path d="M1180 694 L1280 500 Q1560 440 1960 520 L1960 694 Z" fill={LIME_D}/>
      <FortSil x={1420} y={600} w={300} h={150}/>
      <Houses x={1210} y={640} n={2}/>
      <circle cx={1690} cy={130} r={58} fill={GOLD} opacity={0.9}/>
    </g>;
  }
  if (kind === 'stelmo_mt') {
    return <g>
      <rect x={-40} y={694} width={2000} height={150} fill={SEA}/>
      <path d="M-40 694 L-40 520 Q500 430 900 520 L1040 694 Z" fill={LIME_D}/>
      <FortSil x={560} y={620} w={380} h={190}/>
      <path d="M1420 694 L1500 540 Q1720 490 1960 550 L1960 694 Z" fill={LIME_DD}/>
      {[1520, 1660, 1800].map((bx, i) => (
        <g key={i}><circle cx={bx} cy={560} r={17} fill={DARK}/><path d={`M${bx} 560 l-64 26`} stroke={DARK} strokeWidth={11}/></g>
      ))}
    </g>;
  }
  if (kind === 'birgu_mt' || kind === 'senglea_mt') {
    return <g>
      <rect x={-40} y={694} width={2000} height={150} fill={SEA}/>
      <path d="M-40 694 L-40 480 Q420 400 760 480 L880 694 Z" fill={LIME_D}/>
      <FortSil x={430} y={600} w={340} h={170}/>
      <Houses x={40} y={620} n={3}/>
      <path d="M1300 694 L1380 520 Q1660 460 1960 540 L1960 694 Z" fill={LIME_DD}/>
      <FortSil x={1500} y={620} w={280} h={140}/>
      {kind === 'senglea_mt' && <path d="M880 760 Q1090 716 1300 760" stroke="#5a5f68" strokeWidth={10} fill="none"/>}
    </g>;
  }
  if (kind === 'mdina_mt') {
    return <g>
      <path d="M-40 700 L240 430 Q960 330 1680 430 L1960 700 Z" fill={LIME_D}/>
      <path d="M300 470 h1320 v-90 h-120 v34 h-150 v-34 h-170 v34 h-150 v-34 h-170 v34 h-150 v-34 h-170 v34 h-150 v-34 h-90 Z" fill={LIME} stroke={LIME_DD} strokeWidth={4}/>
      <Houses x={520} y={430} n={6}/>
      <rect x={920} y={180} width={64} height={200} fill={LIME} stroke={LIME_DD} strokeWidth={3.4}/>
      <path d="M908 180 h88 l-44 -70 Z" fill={RED}/>
      <path d="M-40 700 Q480 640 960 700 Q1440 760 1960 700 L1960 1080 L-40 1080 Z" fill="#b8a06a"/>
    </g>;
  }
  if (kind === 'ottomancamp_mt') {
    return <g>
      <path d="M-40 700 L-40 520 Q960 420 1960 520 L1960 700 Z" fill="#c2a878"/>
      {[180, 520, 880, 1240, 1580].map((tx, i) => (
        <g key={i}><path d={`M${tx} 640 L${tx + 110} 470 L${tx + 220} 640 Z`} fill={i % 2 ? '#e8e2d2' : GREEN} stroke={INK} strokeWidth={3}/><path d={`M${tx + 110} 470 v-44 M${tx + 110} 426 l52 16 l-52 16`} stroke={WOOD_D} strokeWidth={5} fill={RED}/></g>
      ))}
      {[360, 1020, 1680].map((bx, i) => (
        <g key={i}><circle cx={bx} cy={676} r={20} fill={DARK}/><path d={`M${bx} 676 l84 -34`} stroke={DARK} strokeWidth={13}/></g>
      ))}
    </g>;
  }
  if (kind === 'divan_mt') {
    return <g>
      <rect x={-40} y={0} width={2000} height={700} fill="#274b5e"/>
      {[140, 520, 900, 1280, 1640].map((ax, i) => (
        <path key={i} d={`M${ax} 700 L${ax} 300 Q${ax + 110} 130 ${ax + 220} 300 L${ax + 220} 700 Z`} fill="#35657e" stroke={GOLD} strokeWidth={4}/>
      ))}
      <path d="M760 700 h400 l-40 -90 h-320 Z" fill={RED} stroke={INK} strokeWidth={3.4}/>
      <rect x={900} y={470} width={120} height={140} fill={GOLD} stroke={INK} strokeWidth={3.4}/>
      <circle cx={960} cy={150} r={52} fill="none" stroke={GOLD} strokeWidth={8}/>
    </g>;
  }
  return null;
};
export const isMaltaBg = (k: string): k is MaltaBgKind => ['grandharbour_mt', 'stelmo_mt', 'birgu_mt', 'senglea_mt', 'mdina_mt', 'ottomancamp_mt', 'divan_mt', 'valletta_mt'].includes(k);
export const MALTA_GROUND: Partial<Record<MaltaBgKind, string>> = {
  grandharbour_mt: '#9a7b52', stelmo_mt: '#9a7b52', birgu_mt: '#9a7b52', senglea_mt: '#9a7b52',
  mdina_mt: '#b8a06a', ottomancamp_mt: '#a8895a', divan_mt: '#5d4630', valletta_mt: '#9a7b52',
};
