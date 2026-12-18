import React from 'react';
import {INK} from './world';
import type {PropT} from './world';

// ── WILLIAM PACK (2026-12-04) ─────────────────────────────────────────────
// For "Why Did a Dutch Prince Take England's Throne?" (1672-1697, with the
// modern coda). Device: THE INVITATION — the letter_wm prop carries the
// story's state via p.t: 'sealed' (written in London, June 1688, wax seal
// whole) → 'carried' (crossing the Channel, the seal still whole, the
// route drawn) → 'read' (opened at The Hague, the seal broken, the text
// showing) → 'answered' (the fleet's answer: the letter beside a drawn
// fleet) → 'conditions' (1689: the letter laid beneath the Bill of
// Rights — the invitation replaced by the conditions of the crown).
// Colours: Dutch orange (#e07b2a), English red (#8c2f26), gold for the
// crown and the counting. Every backdrop paints a FULL-FRAME BASE first
// (sky/interior + its WILLIAM_GROUND colour to y1080) — the Alexander
// black-scene lesson. Ground line for outdoor backdrops is y~700;
// actors stand at y990. Interior chambers (hague_wm / whitehall_wm /
// westminster_wm) stage the kit 'desk' prop at y 892 as the table, and
// every document and crown in this pack is drawn to REST on that table
// line — never in air. TORBAY_WM paints the bay's water band at 694-790
// (the kit 'harbor' convention) with the beach below it: vessels sit in
// the band at the measured waterline, actors stand on the beach.
// ANIMALS: none in this pack and none staged in this production — no
// animal art is used (the kit horse ellipse blob is NOT used anywhere).

const ORANGE = '#e07b2a', ORANGE_D = '#b85c14';
const ENG_RED = '#8c2f26', ENG_RED_D = '#5f1f19';
const GOLD = '#e8c14a', GOLD_D = '#b8932e';
const WOOD = '#7a6248', WOOD_D = '#5d4630', PARCH = '#e8d5a8', PARCH_D = '#c9ae74';
const STONE = '#9aa0a4', STONE_D = '#6e7478';
const DARK = '#33302c';
const RIVER = '#2f86c4';
const LEAF = '#3f7a3a', LEAF_D = '#2e5c2c';
const WAX = '#8c2f26';

// ── PROPS ───────────────────────────────────────────────────────────────────
export const WilliamProp: React.FC<{p: PropT; f: number; d?: number; seed: string}> = ({p}) => {
  if (p.k === 'letter_wm') {
    // THE DEVICE: the invitation of the Seven — a folded letter, sealed
    // with red wax, resting on whatever surface it is staged on (its
    // origin is the surface line). States track the story: sealed →
    // carried → read → answered → conditions.
    const st = p.t ?? 'sealed';
    return <g>
      <ellipse cx={0} cy={4} rx={150} ry={9} fill="#000" opacity={0.16}/>
      <path d="M-140 0 L-128 -104 Q0 -122 128 -104 L140 0 Q0 14 -140 0 Z" fill={PARCH} stroke={WOOD_D} strokeWidth={5}/>
      <path d="M-140 -104 L0 -34 L140 -104" stroke={PARCH_D} strokeWidth={4} fill="none"/>
      {(st === 'read' || st === 'answered' || st === 'conditions') && <g>
        {[-84, -62, -40].map((ly, i) => (
          <path key={i} d={`M-104 ${ly} h150 M-88 ${ly + 9} h120`} stroke={DARK} strokeWidth={3.4} opacity={0.55}/>
        ))}
      </g>}
      {(st === 'sealed' || st === 'carried') && <g>
        <circle cx={0} cy={-30} r={26} fill={WAX} stroke={ENG_RED_D} strokeWidth={3}/>
        <path d="M-12 -30 h24 M0 -42 v24" stroke={PARCH} strokeWidth={4}/>
      </g>}
      {(st === 'read' || st === 'answered' || st === 'conditions') && <g>
        <path d="M-14 -44 L16 -18 L2 -12 L-20 -30 Z" fill={WAX} stroke={ENG_RED_D} strokeWidth={2.4}/>
        <path d="M20 -46 L-8 -16 L4 -10 L26 -32 Z" fill={WAX} stroke={ENG_RED_D} strokeWidth={2.4}/>
      </g>}
      {st === 'answered' && <g>
        {[-96, -40, 16, 72].map((sx, i) => (
          <g key={i}>
            <path d={`M${sx} -128 v-44`} stroke={WOOD_D} strokeWidth={4}/>
            <path d={`M${sx} -172 q26 12 0 30 Z`} fill={ORANGE} stroke={INK} strokeWidth={1.6}/>
            <path d={`M${sx - 16} -128 h32 l-6 12 h-20 Z`} fill={WOOD} stroke={INK} strokeWidth={1.8}/>
          </g>
        ))}
      </g>}
      {st === 'conditions' && <g>
        <rect x={-118} y={-196} width={236} height={74} fill="#f2ead8" stroke={WOOD_D} strokeWidth={4}/>
        {[-168, -150, -132].map((ly, i) => (
          <path key={i} d={`M-96 ${ly} h168 M-80 ${ly + 8} h140`} stroke={DARK} strokeWidth={3.2} opacity={0.6}/>
        ))}
      </g>}
    </g>;
  }
  if (p.k === 'bill_wm') {
    // The Bill of Rights, 1689: a long parchment roll laid flat on the
    // table, its origin the table line; the great seal hangs at its foot.
    return <g>
      <ellipse cx={0} cy={4} rx={190} ry={10} fill="#000" opacity={0.16}/>
      <path d="M-176 0 L-164 -238 Q0 -256 164 -238 L176 0 Q0 16 -176 0 Z" fill="#f2ead8" stroke={WOOD_D} strokeWidth={5}/>
      {[-206, -178, -150, -122, -94, -66].map((ly, i) => (
        <path key={i} d={`M-140 ${ly} h${i % 2 ? 236 : 268} M-124 ${ly + 10} h220`} stroke={DARK} strokeWidth={3.4} opacity={0.55}/>
      ))}
      <path d="M0 -34 v26" stroke={GOLD_D} strokeWidth={4}/>
      <circle cx={0} cy={4} r={17} fill={GOLD} stroke={GOLD_D} strokeWidth={3}/>
    </g>;
  }
  if (p.k === 'crown_wm') {
    // The joint crown of 1689, resting on its cushion; the cushion's base
    // is the prop origin (the table or floor line it rests on).
    return <g>
      <ellipse cx={0} cy={4} rx={130} ry={9} fill="#000" opacity={0.16}/>
      <path d="M-118 0 Q0 -26 118 0 L104 -34 Q0 -54 -104 -34 Z" fill={ENG_RED} stroke={ENG_RED_D} strokeWidth={4}/>
      <path d="M-96 -38 Q0 -120 96 -38" stroke={GOLD_D} strokeWidth={9} fill="none"/>
      <path d="M-96 -38 Q-40 -96 0 -104 Q40 -96 96 -38" stroke={GOLD} strokeWidth={5} fill="none"/>
      <path d="M-100 -36 h200 l-10 26 h-180 Z" fill={GOLD} stroke={GOLD_D} strokeWidth={3}/>
      {[-72, -36, 0, 36, 72].map((cx, i) => (
        <path key={i} d={`M${cx} -62 l7 -20 l7 20 l-7 -6 Z`} fill={GOLD} stroke={GOLD_D} strokeWidth={2}/>
      ))}
      <circle cx={0} cy={-112} r={9} fill={GOLD} stroke={GOLD_D} strokeWidth={2.4}/>
      <path d="M0 -128 v10 M-6 -122 h12" stroke={GOLD_D} strokeWidth={3.4}/>
    </g>;
  }
  if (p.k === 'chart_wm') {
    // The Channel crossing chart: a parchment map of the narrow sea,
    // resting on the table; England above, France below, the crossing
    // route inked as a dashed line to the Devon coast.
    return <g>
      <ellipse cx={0} cy={4} rx={210} ry={10} fill="#000" opacity={0.16}/>
      <path d="M-200 0 L-188 -190 Q0 -208 188 -190 L200 0 Q0 16 -200 0 Z" fill={PARCH} stroke={WOOD_D} strokeWidth={5}/>
      <path d="M-188 -190 Q-60 -168 40 -178 Q140 -186 188 -176 L186 -128 Q60 -146 -40 -132 Q-130 -122 -186 -140 Z" fill={LEAF} opacity={0.75}/>
      <path d="M-186 -58 Q-40 -76 80 -62 Q150 -56 188 -66 L190 -6 Q0 8 -196 -4 Z" fill={LEAF_D} opacity={0.6}/>
      <path d="M-150 -96 Q-40 -116 60 -104" stroke={DARK} strokeWidth={4} strokeDasharray="10 8" fill="none"/>
      <circle cx={-150} cy={-96} r={7} fill={ORANGE} stroke={INK} strokeWidth={2}/>
      <circle cx={60} cy={-104} r={7} fill={ENG_RED} stroke={INK} strokeWidth={2}/>
      <path d="M-168 -150 h64 M-168 -134 h48" stroke={DARK} strokeWidth={3.2} opacity={0.55}/>
    </g>;
  }
  return null;
};
export const WILLIAM_PROPS = ['letter_wm', 'bill_wm', 'crown_wm', 'chart_wm'];
export const isWilliamProp = (k: string) => WILLIAM_PROPS.includes(k);

// ── BACKDROPS ───────────────────────────────────────────────────────────────
export type WilliamBgKind = 'hague_wm' | 'torbay_wm' | 'exeter_wm' | 'whitehall_wm' | 'westminster_wm' | 'boyne_wm';
export const WilliamBg: React.FC<{bg: WilliamBgKind; f: number; cx: number; seed: string}> = (props) => (
  <g>
    <defs>
      <linearGradient id="wm-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#8ec3e8"/>
        <stop offset="100%" stopColor="#f2e6c4"/>
      </linearGradient>
    </defs>
    <rect x={-40} y={0} width={2000} height={700} fill="url(#wm-sky)"/>
    <rect x={-40} y={700} width={2000} height={380} fill={WILLIAM_GROUND[props.bg] ?? '#c9b690'}/>
    <WilliamArt {...props}/>
  </g>
);
const WilliamArt: React.FC<{bg: WilliamBgKind; f: number; cx: number; seed: string}> = ({bg: kind}) => {
  if (kind === 'hague_wm') {
    // The Stadholder's court at The Hague: a panelled chamber with the
    // tall windows of the Binnenhof, the orange banner of the House of
    // Orange. The council table is the kit desk prop staged at y 892.
    return <g>
      <rect x={-40} y={0} width={2000} height={700} fill="#6e5638"/>
      {Array.from({length: 9}, (_, i) => (
        <rect key={i} x={-20 + i * 224} y={40} width={190} height={560} fill="none" stroke="#4c3a22" strokeWidth={6}/>
      ))}
      {[330, 830, 1330].map((wx, i) => (
        <g key={i}>
          <rect x={wx} y={90} width={260} height={420} fill="#bcd9ea" stroke={DARK} strokeWidth={6}/>
          <path d={`M${wx + 130} 90 v420 M${wx} 300 h260`} stroke={DARK} strokeWidth={5}/>
        </g>
      ))}
      <g>
        <rect x={96} y={110} width={104} height={250} fill={ORANGE} stroke={INK} strokeWidth={3}/>
        <path d="M96 196 h104 M96 282 h104" stroke="#f2ead8" strokeWidth={16}/>
      </g>
      <g>
        <rect x={1720} y={110} width={104} height={250} fill={ORANGE} stroke={INK} strokeWidth={3}/>
        <path d="M1720 196 h104 M1720 282 h104" stroke="#f2ead8" strokeWidth={16}/>
      </g>
    </g>;
  }
  if (kind === 'torbay_wm') {
    // Torbay, 5 November 1688: the wide bay at Brixham — Berry Head to
    // the south, the little fishing town under its hill, the water band
    // 694-790 (the harbour convention), the beach below where the army
    // comes ashore. Vessels staged here sit in the band at the
    // measured waterline.
    return <g>
      <path d="M-40 700 L1960 700 L1960 430 Q1500 380 1180 470 Q700 560 -40 500 Z" fill="#7a8a5a"/>
      <path d="M1500 470 Q1700 380 1960 400 L1960 700 L1560 700 Q1480 580 1500 470 Z" fill={LEAF_D}/>
      {[240, 420, 600, 780].map((hx, i) => (
        <g key={i}>
          <rect x={hx} y={560 + (i % 2) * 18} width={104} height={84} fill={i % 2 ? '#e8ddc2' : '#d9c9a3'} stroke={INK} strokeWidth={2.4}/>
          <path d={`M${hx - 8} ${560 + (i % 2) * 18} L${hx + 52} ${524 + (i % 2) * 18} L${hx + 112} ${560 + (i % 2) * 18} Z`} fill={ENG_RED} stroke={INK} strokeWidth={2.2}/>
          <rect x={hx + 38} y={598 + (i % 2) * 18} width={26} height={46} fill={WOOD_D}/>
        </g>
      ))}
      <rect x={-40} y={694} width={2000} height={96} fill={RIVER}/>
      <path d="M-40 694 q120 -10 240 0 t240 0 t240 0 t240 0 t240 0 t240 0 t240 0 t240 0" stroke="#eaf6fb" strokeWidth={4} fill="none" opacity={0.65}/>
      <path d="M-40 790 L1960 790 L1960 830 Q1000 800 -40 826 Z" fill="#d9c08a"/>
    </g>;
  }
  if (kind === 'exeter_wm') {
    // Exeter, November 1688: the cathedral's two Norman towers over the
    // close, the gabled houses of the city that declared for William.
    // Ground line y~700.
    return <g>
      <path d="M-40 700 L1960 700 L1960 580 Q1000 540 -40 596 Z" fill="#8a9a6a"/>
      <g>
        <rect x={760} y={400} width={400} height={200} fill="#c9bfa5" stroke={INK} strokeWidth={3}/>
        <path d="M736 400 L960 316 L1184 400 Z" fill={STONE_D} stroke={INK} strokeWidth={3}/>
        <rect x={792} y={238} width={72} height={180} fill={STONE} stroke={INK} strokeWidth={2.6}/>
        <rect x={1056} y={238} width={72} height={180} fill={STONE} stroke={INK} strokeWidth={2.6}/>
        <path d="M792 238 L828 196 L864 238 Z M1056 238 L1092 196 L1128 238 Z" fill={STONE_D} stroke={INK} strokeWidth={2.4}/>
        <circle cx={960} cy={452} r={44} fill="#8ec9ee" stroke={INK} strokeWidth={3}/>
        <path d="M960 408 v88 M916 452 h88" stroke={INK} strokeWidth={3.4}/>
        <rect x={928} y={520} width={64} height={80} fill={WOOD_D}/>
      </g>
      {[180, 380, 1300, 1520].map((hx, i) => (
        <g key={i}>
          <rect x={hx} y={540 + (i % 2) * 16} width={118} height={96} fill={i % 2 ? '#e8ddc2' : '#d9c9a3'} stroke={INK} strokeWidth={2.4}/>
          <path d={`M${hx - 8} ${540 + (i % 2) * 16} L${hx + 20} ${506 + (i % 2) * 16} L${hx + 50} ${540 + (i % 2) * 16} L${hx + 80} ${506 + (i % 2) * 16} L${hx + 126} ${540 + (i % 2) * 16} Z`} fill={ENG_RED} stroke={INK} strokeWidth={2.2}/>
          <rect x={hx + 44} y={582 + (i % 2) * 16} width={28} height={54} fill={WOOD_D}/>
        </g>
      ))}
    </g>;
  }
  if (kind === 'whitehall_wm') {
    // Whitehall Palace, December 1688: the Banqueting House front on the
    // street, the river stairs behind — the palace James fled from, by
    // boat, in the night. Ground line y~700.
    return <g>
      <path d="M-40 700 L1960 700 L1960 620 Q1000 590 -40 636 Z" fill="#9096a0"/>
      <g>
        <rect x={560} y={300} width={800} height={330} fill="#d9d2c1" stroke={INK} strokeWidth={3.4}/>
        <path d="M536 300 h848 M536 336 h848" stroke={STONE_D} strokeWidth={7}/>
        {[620, 800, 980, 1160].map((wx, i) => (
          <g key={i}>
            <rect x={wx} y={380} width={90} height={150} fill="#8ec9ee" stroke={INK} strokeWidth={2.6}/>
            <path d={`M${wx + 45} 380 v150 M${wx} 455 h90`} stroke={INK} strokeWidth={2.6}/>
            <path d={`M${wx - 8} 380 L${wx + 45} 348 L${wx + 98} 380 Z`} fill={STONE_D} stroke={INK} strokeWidth={2.2}/>
          </g>
        ))}
        <rect x={916} y={520} width={88} height={110} fill={WOOD_D} stroke={INK} strokeWidth={2.6}/>
        <path d="M880 300 L960 244 L1040 300 Z" fill={STONE_D} stroke={INK} strokeWidth={2.6}/>
      </g>
      <g>
        <rect x={1560} y={430} width={300} height={200} fill="#b9c4c9" stroke={INK} strokeWidth={2.6}/>
        <path d="M1560 520 h300 M1560 580 h300" stroke={STONE_D} strokeWidth={4}/>
        <path d="M1560 630 q50 -12 100 0 t100 0 t100 0" stroke={RIVER} strokeWidth={6} fill="none"/>
      </g>
    </g>;
  }
  if (kind === 'westminster_wm') {
    // Westminster Hall, February 1689: the great medieval hall where the
    // crown was offered on conditions — hammerbeam roof lines, the tall
    // west window, the red banner of England and the orange of Orange.
    // The table is the kit desk prop staged at y 892.
    return <g>
      <rect x={-40} y={0} width={2000} height={700} fill="#5d4630"/>
      {Array.from({length: 7}, (_, i) => (
        <path key={i} d={`M${120 + i * 280} 700 L${260 + i * 280} 130 L${400 + i * 280} 700`} stroke="#3f2f20" strokeWidth={10} fill="none"/>
      ))}
      <g>
        <rect x={810} y={80} width={300} height={400} fill="#bcd9ea" stroke={DARK} strokeWidth={6}/>
        <path d="M960 80 v400 M810 280 h300" stroke={DARK} strokeWidth={5}/>
        <path d="M810 80 L960 20 L1110 80 Z" fill={STONE_D} stroke={INK} strokeWidth={3}/>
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
  if (kind === 'boyne_wm') {
    // The Boyne at Oldbridge, 1 July 1690: the slow river under its
    // green banks, the ford where the army crossed. The river band runs
    // 560-700; the foreground bank below is where figures stand.
    return <g>
      <path d="M-40 560 L1960 560 L1960 430 Q1100 380 -40 470 Z" fill={LEAF}/>
      <path d="M-40 560 Q600 520 1100 548 Q1600 570 1960 540 L1960 700 Q1200 660 500 692 Q100 700 -40 690 Z" fill={RIVER}/>
      <path d="M-40 700 Q900 668 1960 696 L1960 760 Q900 726 -40 754 Z" fill="#d9c08a"/>
      {[300, 900, 1500].map((tx, i) => (
        <g key={i}>
          <path d={`M${tx} 500 q4 -60 -6 -92`} stroke={WOOD_D} strokeWidth={8} fill="none"/>
          <ellipse cx={tx - 4} cy={386} rx={76} ry={44} fill={LEAF_D} opacity={0.92}/>
        </g>
      ))}
      <path d="M-40 616 q120 -10 240 0 t240 0 t240 0 t240 0 t240 0 t240 0 t240 0 t240 0" stroke="#eaf6fb" strokeWidth={4} fill="none" opacity={0.6}/>
    </g>;
  }
  return null;
};
export const isWilliamBg = (k: string): k is WilliamBgKind => ['hague_wm', 'torbay_wm', 'exeter_wm', 'whitehall_wm', 'westminster_wm', 'boyne_wm'].includes(k);
export const WILLIAM_GROUND: Partial<Record<WilliamBgKind, string>> = {
  hague_wm: '#54401f', torbay_wm: '#c9b083', exeter_wm: '#9096a0', whitehall_wm: '#4a3826', westminster_wm: '#4a3826', boyne_wm: '#86a860',
};
