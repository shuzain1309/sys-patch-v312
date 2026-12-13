import React from 'react';
import {INK} from './world';
import type {PropT} from './world';

// ── DUTCH NEW YORK PACK (2026-12-04) ──────────────────────────────────────
// For "Why Did the Dutch Give Away New York?" (1624-1674, with the modern
// coda). Device: THE SWAP — the ledger_ny prop carries the story's state
// via p.t: 'open' (1674 hook: both columns open, the question posed) →
// 'breda' (1667: New Netherland struck to England, Suriname and Run held
// Dutch) → 'undone' (1673: the town Dutch again, the Breda line crossed
// back) → 'westminster' (1674: the balance struck for good, the book
// sealed). Colours: Dutch orange (#e07b2a, the geo library's own colour
// for new_netherland) and English red (#8c2f26), gold for the counting.
// Every backdrop paints a FULL-FRAME BASE first (sky/interior + its
// DUTCHNY_GROUND colour to y1080) — the Alexander black-scene lesson.
// Ground line for outdoor backdrops is y~700; actors stand at y990.
// BREDA_IN / WESTMINSTER_IN are interior treaty chambers: the long table
// is the kit 'desk' prop staged at y 892, and every document, loaf and
// sack in this pack is drawn to REST on that table line — never in air.
// NEWORANGE_IN paints the town's harbour water band at 694-790 with the
// quay below it (the kit 'harbor' convention): actors stand on the quay,
// vessels sit in the band at the measured waterline. ANIMALS: none in
// this pack and none staged in this production — no animal inspection
// arises (the kit horse ellipse blob is NOT used anywhere).

const ORANGE = '#e07b2a', ORANGE_D = '#b85c14';
const ENG_RED = '#8c2f26', ENG_RED_D = '#5f1f19';
const GOLD = '#e8c14a', GOLD_D = '#b8932e';
const WOOD = '#7a6248', WOOD_D = '#5d4630', PARCH = '#e8d5a8', PARCH_D = '#c9ae74';
const STONE = '#9aa0a4', STONE_D = '#6e7478';
const DARK = '#33302c';
const RIVER = '#2f86c4';
const CANE = '#7fae4c', CANE_D = '#5d8a34';
const LEAF = '#3f7a3a', LEAF_D = '#2e5c2c';

// ── PROPS ───────────────────────────────────────────────────────────────────
export const DutchNYProp: React.FC<{p: PropT; f: number; d?: number; seed: string}> = ({p}) => {
  if (p.k === 'ledger_ny') {
    // THE DEVICE: the West India Company's great ledger, open on its
    // lectern. Left page: the town on the Hudson. Right page: the sugar
    // coast and the nutmeg island. The states strike and re-strike the
    // balance exactly as the treaties did.
    const st = p.t ?? 'open';
    return <g>
      <ellipse cx={0} cy={5} rx={300} ry={12} fill="#000" opacity={0.16}/>
      <path d="M-190 0 L-150 -52 M190 0 L150 -52" stroke={WOOD_D} strokeWidth={13} strokeLinecap="round"/>
      {/* the open book */}
      <path d="M-268 -58 Q-134 -84 0 -58 L0 -268 Q-134 -294 -268 -268 Z" fill={PARCH} stroke={WOOD_D} strokeWidth={7}/>
      <path d="M268 -58 Q134 -84 0 -58 L0 -268 Q134 -294 268 -268 Z" fill={PARCH} stroke={WOOD_D} strokeWidth={7}/>
      <path d="M0 -58 L0 -268" stroke={PARCH_D} strokeWidth={4}/>
      {/* left page: the town — a fort, three gabled houses, a river bend */}
      <g>
        <path d="M-252 -96 Q-160 -150 -120 -236" stroke={RIVER} strokeWidth={13} fill="none" opacity={0.8}/>
        <rect x={-216} y={-176} width={52} height={38} fill={STONE} stroke={INK} strokeWidth={2.4}/>
        <path d="M-222 -176 L-190 -198 L-158 -176 Z" fill={STONE_D} stroke={INK} strokeWidth={2.2}/>
        {[-96, -58].map((hx, i) => (
          <g key={i}>
            <rect x={hx - 96} y={-150} width={34} height={30} fill="#e8ddc2" stroke={INK} strokeWidth={2}/>
            <path d={`M${hx - 99} -150 L${hx - 79} -166 L${hx - 59} -150 Z`} fill={ENG_RED} stroke={INK} strokeWidth={1.8}/>
          </g>
        ))}
        <path d="M-240 -238 h150 M-240 -224 h150 M-240 -210 h118" stroke={PARCH_D} strokeWidth={4}/>
      </g>
      {/* right page: a sugar loaf and three nutmegs */}
      <g>
        <path d="M96 -128 L122 -196 L148 -128 Z" fill="#f2ead8" stroke={INK} strokeWidth={2.4}/>
        <path d="M96 -128 h52 l-6 16 h-40 Z" fill={ORANGE} stroke={INK} strokeWidth={2}/>
        {[186, 214, 200].map((nx, i) => (
          <circle key={i} cx={nx} cy={-128 - (i === 2 ? 22 : 0)} r={11} fill="#6e5136" stroke={INK} strokeWidth={2}/>
        ))}
        <path d="M60 -238 h150 M60 -224 h150 M60 -210 h118" stroke={PARCH_D} strokeWidth={4}/>
      </g>
      {/* the striking of the balance, by state */}
      {st === 'breda' && <g>
        <path d="M-238 -120 L-52 -252" stroke={ENG_RED} strokeWidth={7} strokeLinecap="round"/>
        <path d="M52 -252 l26 26 M78 -252 l-26 26" stroke={ORANGE_D} strokeWidth={0} fill="none"/>
        <path d="M196 -262 l14 18 l30 -34" stroke={ORANGE_D} strokeWidth={8} fill="none" strokeLinecap="round"/>
      </g>}
      {st === 'undone' && <g>
        <path d="M-238 -120 L-52 -252" stroke={ENG_RED} strokeWidth={7} strokeLinecap="round" opacity={0.45}/>
        <path d="M-244 -252 L-46 -118" stroke={ORANGE} strokeWidth={7} strokeLinecap="round"/>
        <path d="M196 -262 l14 18 l30 -34" stroke={ORANGE_D} strokeWidth={8} fill="none" strokeLinecap="round"/>
      </g>}
      {st === 'westminster' && <g>
        <path d="M-238 -120 L-52 -252" stroke={ENG_RED} strokeWidth={8} strokeLinecap="round"/>
        <path d="M196 -262 l14 18 l30 -34" stroke={ORANGE_D} strokeWidth={8} fill="none" strokeLinecap="round"/>
        <circle cx={0} cy={-66} r={21} fill={GOLD} stroke={GOLD_D} strokeWidth={3}/>
        <path d="M-9 -66 h18 M0 -75 v18" stroke={GOLD_D} strokeWidth={3.4}/>
      </g>}
    </g>;
  }
  if (p.k === 'treaty_ny') {
    // A treaty sheet with its seal, drawn lying on the table it is staged
    // with (its base is the prop origin = the table line y 892).
    return <g>
      <path d="M-118 0 L-104 -64 Q0 -80 104 -64 L118 0 Q0 12 -118 0 Z" fill={PARCH} stroke={PARCH_D} strokeWidth={3}/>
      <path d="M-88 -34 h176 M-92 -22 h184 M-70 -11 h140" stroke={PARCH_D} strokeWidth={3.6}/>
      <circle cx={66} cy={-46} r={14} fill={ENG_RED} stroke={ENG_RED_D} strokeWidth={2.4}/>
      <path d="M60 -46 h12 M66 -52 v12" stroke="#f2ead8" strokeWidth={2.4}/>
    </g>;
  }
  if (p.k === 'sugar_ny') {
    // A sugar loaf in its blue paper wrapper — the form sugar travelled
    // in. Stands on the table/floor line at its origin.
    return <g>
      <ellipse cx={0} cy={3} rx={52} ry={7} fill="#000" opacity={0.15}/>
      <path d="M-40 0 L-13 -128 Q0 -140 13 -128 L40 0 Z" fill="#f2ead8" stroke={INK} strokeWidth={2.6}/>
      <path d="M-40 0 L-30 -52 h60 L40 0 Z" fill="#33506e" stroke={INK} strokeWidth={2.2}/>
      <path d="M-24 -88 h48" stroke={PARCH_D} strokeWidth={3}/>
    </g>;
  }
  if (p.k === 'nutmeg_ny') {
    // A sack of nutmegs, three spilled at its foot. Rests on the
    // table/floor line at its origin.
    return <g>
      <ellipse cx={0} cy={3} rx={62} ry={7} fill="#000" opacity={0.15}/>
      <path d="M-44 0 Q-52 -58 -22 -78 L22 -78 Q52 -58 44 0 Z" fill="#a8895a" stroke={INK} strokeWidth={2.6}/>
      <path d="M-24 -78 Q0 -64 24 -78 L18 -94 Q0 -86 -18 -94 Z" fill="#8a6d42" stroke={INK} strokeWidth={2.2}/>
      <ellipse cx={0} cy={-80} rx={20} ry={8} fill="#6e5136"/>
      {[-58, 56, 34].map((nx, i) => (
        <circle key={i} cx={nx} cy={-4} r={10} fill="#6e5136" stroke={INK} strokeWidth={2}/>
      ))}
    </g>;
  }
  return null;
};
export const DUTCHNY_PROPS = ['ledger_ny', 'treaty_ny', 'sugar_ny', 'nutmeg_ny'];
export const isDutchNYProp = (k: string) => DUTCHNY_PROPS.includes(k);

// ── BACKDROPS ───────────────────────────────────────────────────────────────
export type DutchNYBgKind = 'breda_in' | 'westminster_in' | 'suriname_in' | 'run_in' | 'neworange_in';
export const DutchNYBg: React.FC<{bg: DutchNYBgKind; f: number; cx: number; seed: string}> = (props) => (
  <g>
    <defs>
      <linearGradient id="ny-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#8ec3e8"/>
        <stop offset="100%" stopColor="#f2e6c4"/>
      </linearGradient>
    </defs>
    <rect x={-40} y={0} width={2000} height={700} fill="url(#ny-sky)"/>
    <rect x={-40} y={700} width={2000} height={380} fill={DUTCHNY_GROUND[props.bg] ?? '#c9b690'}/>
    <DutchNYArt {...props}/>
  </g>
);
const DutchNYArt: React.FC<{bg: DutchNYBgKind; f: number; cx: number; seed: string}> = ({bg: kind}) => {
  if (kind === 'breda_in') {
    // Breda Castle's chamber, 1667: stone walls, tall mullioned windows,
    // the orange and red banners of the two delegations. The treaty table
    // is the kit desk prop staged at y 892; the floor runs below it.
    return <g>
      <rect x={-40} y={0} width={2000} height={700} fill="#8a7a63"/>
      <path d="M-40 700 L1960 700 L1960 640 Q1000 612 -40 646 Z" fill="#6e5c42"/>
      {[300, 830, 1360].map((wx, i) => (
        <g key={i}>
          <rect x={wx} y={130} width={170} height={330} fill="#bcd9ea" stroke={DARK} strokeWidth={5}/>
          <path d={`M${wx + 85} 130 v330 M${wx} 295 h170`} stroke={DARK} strokeWidth={4}/>
          <path d={`M${wx - 14} 130 L${wx + 85} 66 L${wx + 184} 130 Z`} fill={STONE_D} stroke={INK} strokeWidth={3}/>
        </g>
      ))}
      <g>
        <rect x={96} y={110} width={104} height={250} fill={ORANGE} stroke={INK} strokeWidth={3}/>
        <path d="M96 196 h104 M96 282 h104" stroke="#f2ead8" strokeWidth={16}/>
      </g>
      <g>
        <rect x={1720} y={110} width={104} height={250} fill={ENG_RED} stroke={INK} strokeWidth={3}/>
        <path d="M1772 110 v250 M1720 235 h104" stroke="#f2ead8" strokeWidth={15}/>
      </g>
      {[420, 700, 1240, 1500].map((cx, i) => (
        <g key={i}>
          <rect x={cx} y={856} width={12} height={36} fill="#f2ead8" stroke={INK} strokeWidth={1.8}/>
          <ellipse cx={cx + 6} cy={844} rx={7} ry={12} fill={GOLD}/>
        </g>
      ))}
    </g>;
  }
  if (kind === 'westminster_in') {
    // A panelled chamber at Westminster, 1674: dark wood panelling, one
    // tall window on the Thames, the red banner of England. The treaty
    // table is the kit desk prop staged at y 892.
    return <g>
      <rect x={-40} y={0} width={2000} height={700} fill="#5d4630"/>
      {Array.from({length: 9}, (_, i) => (
        <rect key={i} x={-20 + i * 224} y={40} width={190} height={560} fill="none" stroke="#3f2f20" strokeWidth={6}/>
      ))}
      <g>
        <rect x={800} y={90} width={320} height={430} fill="#bcd9ea" stroke={DARK} strokeWidth={6}/>
        <path d="M960 90 v430 M800 305 h320" stroke={DARK} strokeWidth={5}/>
        <path d="M800 430 Q880 396 960 424 Q1040 398 1120 428 L1120 520 L800 520 Z" fill={RIVER} opacity={0.75}/>
      </g>
      <g>
        <rect x={120} y={110} width={104} height={250} fill={ENG_RED} stroke={INK} strokeWidth={3}/>
        <path d="M172 110 v250 M120 235 h104" stroke="#f2ead8" strokeWidth={15}/>
      </g>
      <g>
        <rect x={1696} y={110} width={104} height={250} fill={ORANGE} stroke={INK} strokeWidth={3}/>
        <path d="M1696 196 h104 M1696 282 h104" stroke="#f2ead8" strokeWidth={16}/>
      </g>
    </g>;
  }
  if (kind === 'suriname_in') {
    // A Suriname sugar plantation, told plainly: the great house on its
    // rise, the cane fields running to the river, the boiling-house chimney
    // smoking, and the quarters at the field's edge. Ground line y~700.
    return <g>
      <circle cx={1620} cy={190} r={60} fill="#f7d774" opacity={0.85}/>
      <path d="M-40 700 L1960 700 L1960 560 Q1200 500 -40 580 Z" fill={CANE}/>
      <g>
        <rect x={1180} y={428} width={300} height={130} fill="#e8ddc2" stroke={INK} strokeWidth={3}/>
        <path d="M1164 428 L1330 356 L1496 428 Z" fill={ENG_RED} stroke={INK} strokeWidth={3}/>
        <rect x={1304} y={472} width={52} height={86} fill={WOOD_D}/>
        {[1210, 1380].map((wx, i) => (
          <rect key={i} x={wx} y={452} width={44} height={52} fill="#8ec9ee" stroke={INK} strokeWidth={2.2}/>
        ))}
      </g>
      <g>
        <rect x={240} y={520} width={150} height={110} fill="#a34a38" stroke={INK} strokeWidth={2.6}/>
        <rect x={286} y={420} width={34} height={100} fill={STONE_D} stroke={INK} strokeWidth={2.4}/>
        <path d="M303 420 q-14 -34 4 -58 M303 420 q16 -28 2 -52" stroke="#cfd4d8" strokeWidth={7} fill="none" opacity={0.65}/>
        <path d="M226 520 L315 462 L404 520 Z" fill={WOOD_D} stroke={INK} strokeWidth={2.4}/>
      </g>
      {[120, 560, 700, 1560, 1700].map((qx, i) => (
        <g key={i}>
          <rect x={qx} y={618} width={86} height={48} fill="#d9c9a3" stroke={INK} strokeWidth={2}/>
          <path d={`M${qx - 6} 618 L${qx + 43} 588 L${qx + 92} 618 Z`} fill={WOOD} stroke={INK} strokeWidth={2}/>
        </g>
      ))}
      {Array.from({length: 26}, (_, i) => (
        <path key={i} d={`M${60 + i * 74} 760 q5 -44 13 -58 M${74 + i * 74} 762 q-2 -38 -11 -54`} stroke={CANE_D} strokeWidth={4.4} fill="none" opacity={0.75}/>
      ))}
    </g>;
  }
  if (kind === 'run_in') {
    // Run, in the Banda Islands: a speck of green in a blue sea — the
    // nutmeg grove on its slope, the shore below. The sea band runs
    // 560-700 behind the island's rise; the foreground is the island's
    // own shore ground, where figures stand.
    return <g>
      <rect x={-40} y={520} width={2000} height={180} fill={RIVER}/>
      <path d="M-40 700 Q500 560 960 596 Q1500 560 1960 668 L1960 700 L-40 700 Z" fill={LEAF_D}/>
      <path d="M-40 700 Q700 636 1960 690 L1960 760 Q900 716 -40 752 Z" fill="#d9c08a"/>
      {[360, 620, 900, 1180, 1460].map((tx, i) => (
        <g key={i}>
          <path d={`M${tx} 690 q4 -70 -6 -104`} stroke={WOOD_D} strokeWidth={9} fill="none"/>
          <ellipse cx={tx - 4} cy={560} rx={86} ry={52} fill={LEAF} opacity={0.92}/>
          {[0, 1, 2, 3, 4].map((j) => (
            <circle key={j} cx={tx - 52 + j * 26} cy={548 + (j % 3) * 22} r={8} fill={ORANGE} stroke={INK} strokeWidth={1.6}/>
          ))}
        </g>
      ))}
      <path d="M-40 700 q120 -14 240 0 t240 0 t240 0 t240 0 t240 0 t240 0 t240 0 t240 0" stroke="#eaf6fb" strokeWidth={5} fill="none" opacity={0.7}/>
    </g>;
  }
  if (kind === 'neworange_in') {
    // New Amsterdam / New Orange from its harbour: Fort Amsterdam and the
    // gabled town behind the wall, the water band 694-790 (the harbour
    // convention), the quay below it where actors stand. Vessels staged
    // here sit in the band at the measured waterline.
    return <g>
      <path d="M-40 700 L1960 700 L1960 470 Q1000 420 -40 486 Z" fill="#7a8a5a"/>
      <g>
        <rect x={120} y={470} width={300} height={150} fill={STONE} stroke={INK} strokeWidth={3}/>
        <path d="M104 470 L270 396 L436 470 Z" fill={STONE_D} stroke={INK} strokeWidth={3}/>
        <rect x={252} y={352} width={36} height={52} fill={STONE} stroke={INK} strokeWidth={2.4}/>
        <path d="M270 352 v-34" stroke={INK} strokeWidth={4}/>
        <path d="M270 318 h52 v30 h-52 Z" fill={ORANGE} stroke={INK} strokeWidth={1.8}/>
      </g>
      {[560, 760, 960, 1160, 1400, 1620].map((hx, i) => (
        <g key={i}>
          <rect x={hx} y={520 + (i % 2) * 22} width={120} height={100} fill={i % 2 ? '#e8ddc2' : '#d9c9a3'} stroke={INK} strokeWidth={2.4}/>
          <path d={`M${hx - 8} ${520 + (i % 2) * 22} L${hx + 22} ${488 + (i % 2) * 22} L${hx + 52} ${520 + (i % 2) * 22} L${hx + 82} ${488 + (i % 2) * 22} L${hx + 128} ${520 + (i % 2) * 22} Z`} fill={ENG_RED} stroke={INK} strokeWidth={2.2}/>
          <rect x={hx + 44} y={566 + (i % 2) * 22} width={30} height={54} fill={WOOD_D}/>
        </g>
      ))}
      <g>
        <rect x={1470} y={400} width={26} height={150} fill="#e8ddc2" stroke={INK} strokeWidth={2.2}/>
        <path d="M1458 400 L1483 344 L1508 400 Z" fill={WOOD_D} stroke={INK} strokeWidth={2.2}/>
      </g>
      <rect x={-40} y={694} width={2000} height={96} fill={RIVER}/>
      <path d="M-40 694 q120 -10 240 0 t240 0 t240 0 t240 0 t240 0 t240 0 t240 0 t240 0" stroke="#eaf6fb" strokeWidth={4} fill="none" opacity={0.65}/>
      <rect x={-40} y={790} width={2000} height={290} fill="#9a7b52"/>
      {Array.from({length: 12}, (_, i) => (
        <line key={i} x1={-20 + i * 168} y1={790} x2={-20 + i * 168} y2={1080} stroke="#7d6240" strokeWidth={5}/>
      ))}
    </g>;
  }
  return null;
};
export const isDutchNYBg = (k: string): k is DutchNYBgKind => ['breda_in', 'westminster_in', 'suriname_in', 'run_in', 'neworange_in'].includes(k);
export const DUTCHNY_GROUND: Partial<Record<DutchNYBgKind, string>> = {
  breda_in: '#54401f', westminster_in: '#4a3826', suriname_in: '#86a860', run_in: '#c9b083', neworange_in: '#9a7b52',
};
