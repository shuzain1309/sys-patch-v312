import React from 'react';
import {INK} from './world';
import type {PropT} from './world';

// ── DUTCH STOCK PACK (2026-12-04) ────────────────────────────────────────
// For "Why Did the Dutch Invent the Stock Market?" (1595-1792, with the
// modern coda). Device: THE SHARE — the share_in prop carries the story's
// state via p.t: 'promise' (1602: a name in the register, a receipt for
// guilders paid) → 'traded' (the courtyard: the receipt beside its price
// chalked on a slate) → 'shorted' (1609-10: the receipt under a falling
// arrow) → 'tulip' (1636-37: the paper become a tulip contract, a bulb
// drawn beside it) → 'bubble' (1720: the receipt multiplied into a fan of
// worthless company papers) → 'modern' (today: the receipt become a clean
// screen card, the ledger line become an index line).
// Colours: Amsterdam brick red (#8c2f26 family is England in the William
// pack; here the Dutch civic palette is brick #9a4a2e, Dutch orange
// #e07b2a, ledger green #4c6a3f, gold #e8c14a). Every backdrop paints a
// FULL-FRAME BASE first (sky/interior + its STOCK_GROUND colour to
// y1080) — the Alexander black-scene lesson. Interior chambers
// (exchange_in / countinghouse_in) stage the kit 'desk' prop at y 892 as
// the table, and every certificate, ledger and coin bag in this pack is
// drawn to REST on that table line — never in air. tulip_in stages its
// table as part of the backdrop art at the same y 892 line, and the
// tulip_in prop rests on it. coffeehouse_in (London, 1720) stages the
// kit 'desk' at y 892 as the coffee-house table.
// ANIMALS: none in this pack and none staged in this production — the
// framing rules no animals in this story, and no animal art is used
// (the kit horse ellipse blob is NOT used anywhere).

const ORANGE = '#e07b2a', ORANGE_D = '#b85c14';
const BRICK = '#9a4a2e', BRICK_D = '#6e3420';
const GOLD = '#e8c14a', GOLD_D = '#b8932e';
const WOOD = '#7a6248', WOOD_D = '#5d4630', PARCH = '#e8d5a8', PARCH_D = '#c9ae74';
const STONE = '#9aa0a4', STONE_D = '#6e7478';
const DARK = '#33302c';
const LEDGER = '#4c6a3f', LEDGER_D = '#33482a';
const TULIP_R = '#b03a2e', TULIP_Y = '#e8c14a';
const RIVER = '#2f86c4';

// ── PROPS ───────────────────────────────────────────────────────────────────
export const StockProp: React.FC<{p: PropT; f: number; d?: number; seed: string}> = ({p}) => {
  if (p.k === 'share_in') {
    // THE DEVICE: the VOC share — a receipt sheet resting on whatever
    // surface it is staged on (its origin is the surface line). No
    // printed certificates existed: the sheet is the chamber's receipt
    // for guilders paid, its state tracking the story chapter by chapter.
    const st = p.t ?? 'promise';
    return <g>
      <ellipse cx={0} cy={4} rx={150} ry={9} fill="#000" opacity={0.16}/>
      <path d="M-140 0 L-128 -150 Q0 -168 128 -150 L140 0 Q0 14 -140 0 Z" fill={PARCH} stroke={WOOD_D} strokeWidth={5}/>
      <path d="M-104 -128 h150 M-88 -112 h120" stroke={DARK} strokeWidth={3.4} opacity={0.55}/>
      {st === 'promise' && <g>
        <path d="M-104 -84 h168 M-104 -62 h140 M-104 -40 h96" stroke={DARK} strokeWidth={3.2} opacity={0.5}/>
        <circle cx={88} cy={-26} r={17} fill={BRICK} stroke={BRICK_D} strokeWidth={3}/>
        <path d="M80 -26 h16 M88 -34 v16" stroke={PARCH} strokeWidth={3.4}/>
      </g>}
      {st === 'traded' && <g>
        <rect x={-104} y={-96} width={120} height={62} fill={DARK} stroke={WOOD_D} strokeWidth={3}/>
        <path d="M-88 -66 h72 M-88 -50 h48" stroke="#f2ead8" strokeWidth={5}/>
        <path d="M40 -92 l26 -18 l18 12 l30 -24" stroke={LEDGER} strokeWidth={5} fill="none"/>
        <circle cx={114} cy={-122} r={6} fill={LEDGER}/>
      </g>}
      {st === 'shorted' && <g>
        <path d="M-96 -118 l44 20 l30 -10 l52 44" stroke={TULIP_R} strokeWidth={6} fill="none"/>
        <path d="M18 -56 l14 12 l-20 2 Z" fill={TULIP_R}/>
        <path d="M-104 -30 h150" stroke={DARK} strokeWidth={3.2} opacity={0.45}/>
      </g>}
      {st === 'tulip' && <g>
        <path d="M62 -34 q-4 -34 10 -52 q6 22 20 26 q-4 -18 6 -30 q10 26 -6 44 q-12 12 -30 12 Z" fill={TULIP_R} stroke={BRICK_D} strokeWidth={2.4}/>
        <path d="M72 -32 q2 16 -2 28" stroke={LEDGER_D} strokeWidth={4} fill="none"/>
        <ellipse cx={-58} cy={-24} rx={26} ry={17} fill={PARCH_D} stroke={WOOD_D} strokeWidth={3}/>
        <path d="M-58 -40 q2 -10 10 -14" stroke={LEDGER_D} strokeWidth={3.4} fill="none"/>
        <path d="M-104 -84 h120" stroke={DARK} strokeWidth={3.2} opacity={0.5}/>
      </g>}
      {st === 'bubble' && <g>
        {[-52, -18, 16, 50].map((rx, i) => (
          <g key={i} transform={`rotate(${rx / 3} 0 -20)`}>
            <path d={`M-34 -34 L-28 ${-118 - (i % 2) * 14} L28 ${-118 - (i % 2) * 14} L34 -34 Z`} fill={i % 2 ? '#ddd2b8' : PARCH} stroke={PARCH_D} strokeWidth={3}/>
          </g>
        ))}
        <path d="M-96 -22 l60 14 M-40 -30 l70 18 M20 -28 l58 12" stroke={TULIP_R} strokeWidth={4} opacity={0.7}/>
      </g>}
      {st === 'modern' && <g>
        <rect x={-104} y={-108} width={208} height={76} fill="#22364a" stroke={GOLD_D} strokeWidth={3}/>
        <path d="M-88 -52 l34 -22 l26 12 l36 -26 l30 14" stroke={GOLD} strokeWidth={4.4} fill="none"/>
        <circle cx={38} cy={-74} r={5.4} fill={GOLD}/>
      </g>}
    </g>;
  }
  if (p.k === 'tulip_in') {
    // A tulip bulb on its table: the brown bulb with its papery skin and
    // the first green shoot — the flower the contracts priced while it
    // slept in the ground. Origin is the table line it rests on.
    return <g>
      <ellipse cx={0} cy={4} rx={64} ry={7} fill="#000" opacity={0.16}/>
      <path d="M-40 0 Q-46 -52 0 -74 Q46 -52 40 0 Q0 10 -40 0 Z" fill="#a9743f" stroke={WOOD_D} strokeWidth={4}/>
      <path d="M-24 -8 Q-28 -44 -6 -64 M22 -10 Q26 -42 8 -62" stroke={WOOD_D} strokeWidth={3} fill="none" opacity={0.6}/>
      <path d="M0 -74 q-8 -22 2 -38 q12 14 4 30 q-3 8 -6 8 Z" fill={LEDGER} stroke={LEDGER_D} strokeWidth={2.6}/>
      <path d="M-14 2 q14 5 28 0" stroke={WOOD_D} strokeWidth={3.4} fill="none"/>
    </g>;
  }
  if (p.k === 'ledger_in') {
    // The broker's book: a bound ledger lying open on the desk, its
    // origin the desk line; names and sums in ruled columns — the book
    // in which a share actually lived.
    return <g>
      <ellipse cx={0} cy={4} rx={180} ry={10} fill="#000" opacity={0.16}/>
      <path d="M-168 0 L-158 -104 Q-80 -118 0 -104 Q80 -118 158 -104 L168 0 Q84 12 0 2 Q-84 12 -168 0 Z" fill={LEDGER} stroke={LEDGER_D} strokeWidth={5}/>
      <path d="M-150 -6 L-142 -92 Q-76 -102 -8 -92 L-6 -4 Q-78 4 -150 -6 Z" fill="#f2ead8"/>
      <path d="M150 -6 L142 -92 Q76 -102 8 -92 L6 -4 Q78 4 150 -6 Z" fill="#f2ead8"/>
      {[-76, -58, -40].map((ly, i) => (
        <path key={i} d={`M-128 ${ly} h72 M-40 ${ly} h24 M56 ${ly} h72 M132 ${ly} h-24`} stroke={DARK} strokeWidth={3} opacity={0.5}/>
      ))}
      <path d="M0 -100 v102" stroke={LEDGER_D} strokeWidth={4}/>
    </g>;
  }
  if (p.k === 'coinbag_in') {
    // A bag of guilders resting on the table: canvas sack, tied neck,
    // coins spilling at its foot. Origin is the surface line.
    return <g>
      <ellipse cx={0} cy={4} rx={96} ry={8} fill="#000" opacity={0.16}/>
      <path d="M-52 0 Q-62 -66 -26 -92 L26 -92 Q62 -66 52 0 Q0 12 -52 0 Z" fill="#b39b6d" stroke={WOOD_D} strokeWidth={4}/>
      <path d="M-26 -92 q26 -14 52 0 l-4 -18 q-22 -10 -44 0 Z" fill="#8a744e" stroke={WOOD_D} strokeWidth={3.4}/>
      <path d="M-30 -104 h60" stroke={BRICK} strokeWidth={6}/>
      {[-70, -46, 58, 82].map((cx, i) => (
        <circle key={i} cx={cx} cy={-4 - (i % 2) * 5} r={11} fill={GOLD} stroke={GOLD_D} strokeWidth={2.6}/>
      ))}
      <path d="M-20 -56 q20 -10 40 0" stroke={WOOD_D} strokeWidth={3.4} fill="none" opacity={0.6}/>
    </g>;
  }
  return null;
};
export const STOCK_PROPS = ['share_in', 'tulip_in', 'ledger_in', 'coinbag_in'];
export const isStockProp = (k: string) => STOCK_PROPS.includes(k);

// ── BACKDROPS ───────────────────────────────────────────────────────────────
export type StockBgKind = 'exchange_in' | 'tulip_in' | 'coffeehouse_in' | 'countinghouse_in';
export const StockBg: React.FC<{bg: StockBgKind; f: number; cx: number; seed: string}> = (props) => (
  <g>
    <defs>
      <linearGradient id="st-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#8ec3e8"/>
        <stop offset="100%" stopColor="#f2e6c4"/>
      </linearGradient>
    </defs>
    <rect x={-40} y={0} width={2000} height={700} fill="url(#st-sky)"/>
    <rect x={-40} y={700} width={2000} height={380} fill={STOCK_GROUND[props.bg] ?? '#c9b690'}/>
    <StockArt {...props}/>
  </g>
);
const StockArt: React.FC<{bg: StockBgKind; f: number; cx: number; seed: string}> = ({bg: kind}) => {
  if (kind === 'exchange_in') {
    // The 1611 exchange courtyard of Hendrick de Keyser: a great open
    // courtyard ringed by a covered walk on stone pillars, the clock
    // tower over the Rokin end, each trade at its pillar — the shares
    // at the pillar at the back. Ground line y~700; the courtyard floor
    // is the STOCK_GROUND below it.
    return <g>
      <rect x={-40} y={0} width={2000} height={700} fill="#a8c4d8"/>
      <path d="M-40 700 L560 380 L1360 380 L1960 700 Z" fill="#c9b083"/>
      <path d="M560 380 h800 v-64 h-800 Z" fill={BRICK} stroke={INK} strokeWidth={3}/>
      <path d="M520 322 L960 208 L1400 322 Z" fill={BRICK_D} stroke={INK} strokeWidth={3}/>
      <g>
        <rect x={896} y={96} width={128} height={150} fill={STONE} stroke={INK} strokeWidth={3}/>
        <path d="M884 96 L960 44 L1036 96 Z" fill={STONE_D} stroke={INK} strokeWidth={2.6}/>
        <circle cx={960} cy={158} r={42} fill="#f2ead8" stroke={INK} strokeWidth={3.4}/>
        <path d="M960 158 v-30 M960 158 l20 12" stroke={INK} strokeWidth={4}/>
      </g>
      {[120, 420, 1500, 1800].map((px, i) => (
        <g key={i}>
          <rect x={px} y={430} width={34} height={270} fill={STONE} stroke={INK} strokeWidth={2.4}/>
          <rect x={px - 10} y={404} width={54} height={28} fill={STONE_D} stroke={INK} strokeWidth={2.2}/>
        </g>
      ))}
      {[660, 880, 1100].map((px, i) => (
        <rect key={i} x={px} y={452} width={26} height={190} fill={STONE_D} stroke={INK} strokeWidth={2}/>
      ))}
      <path d="M-40 452 L560 380 M1960 452 L1360 380" stroke={BRICK_D} strokeWidth={10}/>
      <g>
        <rect x={96} y={120} width={96} height={220} fill={ORANGE} stroke={INK} strokeWidth={3}/>
        <path d="M96 194 h96 M96 268 h96" stroke="#f2ead8" strokeWidth={15}/>
      </g>
      <g>
        <rect x={1728} y={120} width={96} height={220} fill={BRICK} stroke={INK} strokeWidth={3}/>
        <path d="M1776 120 v220 M1728 230 h96" stroke="#f2ead8" strokeWidth={14}/>
      </g>
    </g>;
  }
  if (kind === 'tulip_in') {
    // A tulip auction in a Haarlem tavern, winter 1636-37: low beams,
    // a long table at the y 892 line where the bulbs and the contracts
    // rest, the striped tulips in a pot at its end. The table is part
    // of the backdrop art; figures stand behind it at y 990.
    return <g>
      <rect x={-40} y={0} width={2000} height={700} fill="#5d4630"/>
      {[180, 700, 1220, 1740].map((bx, i) => (
        <rect key={i} x={bx - 26} y={0} width={52} height={700} fill="#4c3a22"/>
      ))}
      <rect x={-40} y={120} width={2000} height={34} fill="#4c3a22"/>
      <rect x={-40} y={420} width={2000} height={26} fill="#4c3a22"/>
      {[420, 960, 1500].map((lx, i) => (
        <g key={i}>
          <path d={`M${lx} 154 v36`} stroke={DARK} strokeWidth={4}/>
          <path d={`M${lx - 20} 190 h40 l-8 44 h-24 Z`} fill={GOLD} opacity={0.85} stroke={GOLD_D} strokeWidth={2.4}/>
        </g>
      ))}
      <g>
        <rect x={240} y={872} width={1440} height={26} fill={WOOD} stroke={INK} strokeWidth={2.6}/>
        <rect x={280} y={898} width={30} height={92} fill={WOOD_D}/>
        <rect x={1610} y={898} width={30} height={92} fill={WOOD_D}/>
      </g>
      <g>
        <path d="M1560 872 q-4 -64 14 -96 q10 30 30 36 q-6 -24 8 -42 q14 34 -8 58 q-18 18 -44 44 Z" fill={TULIP_R} stroke={BRICK_D} strokeWidth={2.4}/>
        <path d="M1596 872 q4 -52 22 -78 q8 26 26 32 q-4 -20 6 -34 q12 30 -6 52 q-16 18 -48 28 Z" fill={TULIP_Y} stroke={GOLD_D} strokeWidth={2.4}/>
        <path d="M1570 872 h110 l-10 34 h-90 Z" fill={BRICK} stroke={INK} strokeWidth={2.4}/>
      </g>
      <g>
        <rect x={700} y={300} width={520} height={180} fill="#bcd9ea" stroke={DARK} strokeWidth={6}/>
        <path d="M960 300 v180 M700 390 h520" stroke={DARK} strokeWidth={5}/>
      </g>
    </g>;
  }
  if (kind === 'coffeehouse_in') {
    // A London coffee house in Exchange Alley, 1720: tall sash windows,
    // the long tables where the jobbers sat (the kit desk at y 892 is
    // the table), the price board on the wall. Ground line y~700.
    return <g>
      <rect x={-40} y={0} width={2000} height={700} fill="#6e5638"/>
      {Array.from({length: 9}, (_, i) => (
        <rect key={i} x={-20 + i * 224} y={40} width={190} height={560} fill="none" stroke="#4c3a22" strokeWidth={6}/>
      ))}
      {[300, 830, 1360].map((wx, i) => (
        <g key={i}>
          <rect x={wx} y={90} width={250} height={430} fill="#bcd9ea" stroke={DARK} strokeWidth={6}/>
          <path d={`M${wx + 125} 90 v430 M${wx} 236 h250 M${wx} 382 h250`} stroke={DARK} strokeWidth={4.4}/>
        </g>
      ))}
      <g>
        <rect x={1660} y={120} width={190} height={250} fill={DARK} stroke={WOOD_D} strokeWidth={5}/>
        <path d="M1684 168 h142 M1684 208 h118 M1684 248 h142 M1684 288 h96" stroke="#f2ead8" strokeWidth={6} opacity={0.8}/>
      </g>
      <g>
        <rect x={80} y={120} width={120} height={230} fill="#33506e" stroke={INK} strokeWidth={3}/>
        <path d="M140 120 v230 M80 235 h120" stroke="#f2ead8" strokeWidth={13}/>
      </g>
    </g>;
  }
  if (kind === 'countinghouse_in') {
    // An Amsterdam counting house: the merchant's office over the canal
    // — tall windows, the strong chest, the shelves of ledgers. The
    // desk is the kit desk prop staged at y 892; every certificate,
    // ledger and coin bag rests on it.
    return <g>
      <rect x={-40} y={0} width={2000} height={700} fill="#77603e"/>
      {Array.from({length: 9}, (_, i) => (
        <rect key={i} x={-20 + i * 224} y={40} width={190} height={560} fill="none" stroke="#5d4630" strokeWidth={6}/>
      ))}
      <g>
        <rect x={760} y={80} width={400} height={440} fill="#bcd9ea" stroke={DARK} strokeWidth={6}/>
        <path d="M960 80 v440 M760 300 h400" stroke={DARK} strokeWidth={5}/>
        <path d="M760 520 q200 -44 400 0" stroke={RIVER} strokeWidth={10} fill="none" opacity={0.7}/>
      </g>
      {[140, 1640].map((sx, i) => (
        <g key={i}>
          {[0, 1, 2].map((r) => (
            <g key={r}>
              <rect x={sx} y={150 + r * 130} width={190} height={14} fill={WOOD_D}/>
              {[0, 1, 2, 3].map((b) => (
                <rect key={b} x={sx + 12 + b * 46} y={104 + r * 130} width={34} height={48} fill={b % 2 ? LEDGER : BRICK} stroke={INK} strokeWidth={1.8}/>
              ))}
            </g>
          ))}
        </g>
      ))}
      <g>
        <rect x={1560} y={560} width={240} height={140} fill="#4a3826" stroke={INK} strokeWidth={3.4}/>
        <path d="M1560 606 h240 M1560 652 h240" stroke={GOLD_D} strokeWidth={7}/>
        <rect x={1652} y={612} width={56} height={44} fill={GOLD} stroke={GOLD_D} strokeWidth={3}/>
      </g>
    </g>;
  }
  return null;
};
export const isStockBg = (k: string): k is StockBgKind => ['exchange_in', 'tulip_in', 'coffeehouse_in', 'countinghouse_in'].includes(k);
export const STOCK_GROUND: Partial<Record<StockBgKind, string>> = {
  exchange_in: '#8f8578', tulip_in: '#54401f', coffeehouse_in: '#4a3826', countinghouse_in: '#54401f',
};
