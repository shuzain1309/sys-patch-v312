import React from 'react';
import {INK} from './world';
import type {PropT} from './world';

// ── DENMARK PACK (2026-12-04) ──────────────────────────────────────────────
// For "Why Did Denmark Once Rule England?" (Jelling c. 965 to the collapse
// after 1035). Device: THE THREE CROWNS — the crowns_dk prop carries the
// story's state via p.t: 'one' (England alone, 1016) → 'two' (England and
// Denmark, 1018/19) → 'three' (all three crowns on one head, 1028) →
// 'split' (the crowns divided among the sons, after 1035).
// Colours: Denmark red (#b03a2e, the library's Denmark colour), England
// gold-brown (#8a6d3b), Norway fjord blue (#2b6cb0) — the geo library's own
// region colours, so stage and map speak one language. Every backdrop
// paints a FULL-FRAME BASE first (sky gradient + its DENMARK_GROUND colour
// to y1080) — the Alexander black-scene lesson. Ground line for outdoor
// backdrops is y~700, as the kit's; actors stand at y990.
// WATER: northsea_dk and hedeby_dk paint their water surface at y 694
// (the measured kit surface, HZ 700). The longship_dk hull art runs
// -70..+10 about its origin (the kit 'ship' offsets), so a longship sits
// IN the water at origin y = 694 + 21.5 x s. No actor is ever staged on
// northsea_dk (open water fills the frame to its bottom edge).
// ANIMALS: this story stages no animal prop. Campaign movement is by
// fleet, on water, per the framing; no horse art was needed, so no
// animal drawing code was reused or inspected.

const DK_RED = '#b03a2e', DK_RED_D = '#7e2a20';
const ENG = '#8a6d3b', ENG_L = '#c9a227';
const NOR = '#2b6cb0', NOR_D = '#1f4d78';
const WOOD = '#7a6248', WOOD_D = '#5d4630', PARCH = '#e8d5a8', PARCH_D = '#c9ae74';
const STONE = '#9aa0a4', STONE_D = '#6e7478';
const STEEL = '#9aa2ac', STEEL_D = '#6e767f', DARK = '#33302c';
const SEA_C = '#2f86c4', SEA_D = '#256fa5';
const GOLD = '#e8c14a', GOLD_D = '#b8932e';

// ── PROPS ───────────────────────────────────────────────────────────────────
export const DenmarkProp: React.FC<{p: PropT; f: number; d?: number; seed: string}> = ({p}) => {
  if (p.k === 'crowns_dk') {
    // THE DEVICE: three crowns on a parchment board. States carry the
    // empire: one crown (England 1016), two (Denmark joins 1018/19),
    // three joined on one head (1028), then split apart (after 1035).
    const Crown: React.FC<{x: number; y: number; col: string; band: string; dim?: boolean; tilt?: number}> = ({x, y, col, band, dim, tilt}) => (
      <g transform={`translate(${x},${y}) rotate(${tilt ?? 0})`} opacity={dim ? 0.35 : 1}>
        <path d="M-52 0 L-58 -44 L-30 -18 L0 -52 L30 -18 L58 -44 L52 0 Z" fill={col} stroke={INK} strokeWidth={3}/>
        <rect x={-52} y={0} width={104} height={16} fill={band} stroke={INK} strokeWidth={2.6}/>
        <circle cx={0} cy={-52} r={6} fill={band} stroke={INK} strokeWidth={2}/>
        <circle cx={-30} cy={-6} r={4.4} fill="#fff" opacity={0.85}/>
        <circle cx={0} cy={-2} r={4.4} fill="#fff" opacity={0.85}/>
        <circle cx={30} cy={-6} r={4.4} fill="#fff" opacity={0.85}/>
      </g>
    );
    return <g>
      <ellipse cx={0} cy={5} rx={300} ry={12} fill="#000" opacity={0.16}/>
      <path d="M-190 0 L-160 -44 M190 0 L160 -44" stroke={WOOD_D} strokeWidth={13} strokeLinecap="round"/>
      <rect x={-268} y={-292} width={536} height={252} rx={10} fill={PARCH} stroke={WOOD_D} strokeWidth={10}/>
      <rect x={-268} y={-292} width={536} height={252} rx={10} fill="none" stroke={DK_RED_D} strokeWidth={2.6}/>
      {/* the North Sea, schematic: three shores on one board */}
      <path d="M-268 -120 Q-140 -150 -40 -128 Q60 -106 268 -140 L268 -40 L-268 -40 Z" fill={SEA_C} opacity={0.75}/>
      <path d="M-268 -128 Q-120 -156 -10 -132 Q120 -108 268 -146" fill="none" stroke={SEA_D} strokeWidth={3}/>
      {p.t === 'one' && <g>
        <Crown x={-120} y={-196} col={GOLD} band={ENG}/>
        <Crown x={60} y={-196} col={GOLD} band={DK_RED} dim/>
        <Crown x={170} y={-196} col={GOLD} band={NOR} dim/>
      </g>}
      {p.t === 'two' && <g>
        <Crown x={-120} y={-196} col={GOLD} band={ENG}/>
        <Crown x={60} y={-196} col={GOLD} band={DK_RED}/>
        <Crown x={170} y={-196} col={GOLD} band={NOR} dim/>
      </g>}
      {(p.t === 'three' || !p.t) && <g>
        {/* one head, three crowns: the centre crown raised, joined by a bar */}
        <path d="M-120 -196 L60 -228 L170 -196" stroke={GOLD_D} strokeWidth={7} fill="none"/>
        <Crown x={-120} y={-196} col={GOLD} band={ENG}/>
        <Crown x={60} y={-228} col={GOLD} band={DK_RED}/>
        <Crown x={170} y={-196} col={GOLD} band={NOR}/>
      </g>}
      {p.t === 'split' && <g>
        <Crown x={-170} y={-180} col={GOLD} band={ENG} tilt={-14}/>
        <Crown x={30} y={-216} col={GOLD} band={DK_RED} tilt={6}/>
        <Crown x={190} y={-168} col={GOLD} band={NOR} tilt={16}/>
        <path d="M-96 -240 L-70 -262 M-70 -240 L-96 -262" stroke={DK_RED_D} strokeWidth={6} strokeLinecap="round"/>
        <path d="M104 -244 L130 -222 M130 -244 L104 -222" stroke={DK_RED_D} strokeWidth={6} strokeLinecap="round"/>
      </g>}
    </g>;
  }
  if (p.k === 'runestone_dk') {
    // The great Jelling stone: a three-sided granite block, one face carved
    // with the intertwined serpent, one with the Christ figure, runes down
    // the edge. Abstract carving strokes only — no real inscription text.
    return <g>
      <ellipse cx={0} cy={4} rx={120} ry={10} fill="#000" opacity={0.18}/>
      <path d="M-78 0 L-88 -238 Q-84 -268 -40 -276 L36 -280 Q76 -274 80 -240 L72 0 Z" fill={STONE} stroke={INK} strokeWidth={3.4}/>
      <path d="M-10 -276 L-4 0" stroke={STONE_D} strokeWidth={3}/>
      {/* the serpent face */}
      <path d="M-64 -240 Q-30 -210 -56 -176 Q-78 -146 -48 -124 Q-22 -106 -34 -76 Q-42 -52 -24 -40" fill="none" stroke={DK_RED_D} strokeWidth={6} strokeLinecap="round"/>
      <circle cx={-24} cy={-38} r={7} fill={DK_RED_D}/>
      {/* the Christ face */}
      <path d="M40 -238 L40 -120 M16 -196 L64 -196 M40 -120 L24 -64 M40 -120 L56 -64" stroke={STEEL_D} strokeWidth={6} strokeLinecap="round" fill="none"/>
      <circle cx={40} cy={-252} r={13} fill="none" stroke={STEEL_D} strokeWidth={5}/>
      {/* rune strokes down the right edge */}
      {[-238, -204, -170, -136, -102, -68].map((ry, i) => (
        <path key={i} d={`M62 ${ry} L62 ${ry + 22} M62 ${ry + 6} L70 ${ry - 2} M62 ${ry + 14} L70 ${ry + 22}`} stroke={DARK} strokeWidth={3}/>
      ))}
    </g>;
  }
  if (p.k === 'longship_dk') {
    // A Danish longship: clinker hull, curled prow, striped sail (the
    // Vikings pack's sail grammar in Denmark red and white), shields along
    // the rail. Hull art runs -70..+10 about the origin (the kit 'ship'
    // offsets): author the origin at surface + 21.5 x s so the painted
    // waterline crosses the hull and the keel sits below the surface.
    return <g>
      <path d="M-190 10 Q0 34 190 10 L190 22 Q0 46 -190 22 Z" fill={SEA_D} opacity={0.5}/>
      <path d="M-168 -18 Q-120 -34 -104 -66 M168 -18 Q120 -34 104 -66" fill="none" stroke={WOOD_D} strokeWidth={10} strokeLinecap="round"/>
      <path d="M-176 -16 L176 -16 L138 10 L-138 10 Z" fill={WOOD} stroke={INK} strokeWidth={3.2}/>
      <path d="M-176 -16 L176 -16" stroke={WOOD_D} strokeWidth={5}/>
      {[-120, -72, -24, 24, 72, 120].map((sx, i) => (
        <g key={i}>
          <circle cx={sx} cy={-26} r={17} fill={i % 2 ? GOLD : DK_RED} stroke={INK} strokeWidth={2.6}/>
          <circle cx={sx} cy={-26} r={5.4} fill={STEEL_D} stroke={INK} strokeWidth={1.8}/>
        </g>
      ))}
      <path d="M0 -16 L0 -196" stroke={WOOD_D} strokeWidth={8}/>
      <path d="M0 -196 L96 -188 L96 -96 L0 -88 Z" fill="#f2ead8" stroke={INK} strokeWidth={2.8}/>
      {[16, 40, 64].map((sx, i) => (
        <path key={i} d={`M${sx} -192 L${sx} -92`} stroke={DK_RED} strokeWidth={15}/>
      ))}
      <path d="M0 -196 L96 -188" stroke={WOOD_D} strokeWidth={5}/>
      <path d="M-104 -66 Q-128 -84 -118 -104" fill="none" stroke={WOOD_D} strokeWidth={8} strokeLinecap="round"/>
    </g>;
  }
  if (p.k === 'silver_dk') {
    // The Danegeld: an open chest of silver pennies ON its table line —
    // the prop's base is the surface it rests on; stage it at a desk's
    // top edge, never in air. Coins spill in a counted pile, not a heap
    // in the sky.
    return <g>
      <ellipse cx={0} cy={4} rx={130} ry={9} fill="#000" opacity={0.2}/>
      <path d="M-104 -64 Q0 -96 104 -64 L96 -30 Q0 -54 -96 -30 Z" fill={WOOD_D} stroke={INK} strokeWidth={3}/>
      <rect x={-104} y={-64} width={208} height={64} fill={WOOD} stroke={INK} strokeWidth={3.2}/>
      <path d="M-104 -32 L104 -32" stroke={WOOD_D} strokeWidth={4}/>
      <rect x={-14} y={-44} width={28} height={24} fill={STEEL} stroke={INK} strokeWidth={2.4}/>
      {[-70, -34, 6, 44, 76].map((cx, i) => (
        <g key={i}>
          <ellipse cx={cx} cy={-66 - (i % 2) * 9} rx={17} ry={6} fill="#d8dde2" stroke={STEEL_D} strokeWidth={2}/>
        </g>
      ))}
      {[-52, -12, 30, 62].map((cx, i) => (
        <circle key={i} cx={cx} cy={-78 - (i % 3) * 8} r={8.5} fill="#d8dde2" stroke={STEEL_D} strokeWidth={2}/>
      ))}
      <path d="M-52 -80 L52 -80" stroke={STEEL_D} strokeWidth={1.6} opacity={0.6}/>
    </g>;
  }
  if (p.k === 'cross_dk') {
    // The altar cross of the Stowe image: Cnut and Emma's gift, a tall
    // gold cross on a stepped base. It stands ON the floor line.
    return <g>
      <ellipse cx={0} cy={4} rx={86} ry={8} fill="#000" opacity={0.18}/>
      <path d="M-58 0 L58 0 L44 -20 L-44 -20 Z" fill={STONE_D} stroke={INK} strokeWidth={2.8}/>
      <rect x={-30} y={-44} width={60} height={24} fill={STONE} stroke={INK} strokeWidth={2.6}/>
      <path d="M0 -44 L0 -238" stroke={GOLD_D} strokeWidth={13}/>
      <path d="M-46 -186 L46 -186" stroke={GOLD_D} strokeWidth={11}/>
      <path d="M0 -44 L0 -238" stroke={GOLD} strokeWidth={7}/>
      <path d="M-46 -186 L46 -186" stroke={GOLD} strokeWidth={5.4}/>
      <circle cx={0} cy={-186} r={10} fill={GOLD} stroke={GOLD_D} strokeWidth={2.6}/>
      <circle cx={0} cy={-252} r={8} fill={GOLD} stroke={GOLD_D} strokeWidth={2.4}/>
    </g>;
  }
  if (p.k === 'chair_dk') {
    // The tide chair: a plain wooden chair, staged ON the shore at the
    // water's edge in the legend beat. Its feet are the prop's base.
    return <g>
      <ellipse cx={0} cy={4} rx={92} ry={8} fill="#000" opacity={0.16}/>
      <rect x={-58} y={-96} width={116} height={14} fill={WOOD} stroke={INK} strokeWidth={3}/>
      <path d="M-52 -82 L-58 0 M52 -82 L58 0 M-52 -40 L54 -40" stroke={WOOD_D} strokeWidth={9} strokeLinecap="round"/>
      <path d="M-58 -96 L-62 -238 M58 -96 L62 -238" stroke={WOOD_D} strokeWidth={10} strokeLinecap="round"/>
      {[-196, -156].map((ry, i) => (
        <path key={i} d={`M-60 ${ry} L60 ${ry}`} stroke={WOOD} strokeWidth={12}/>
      ))}
      <path d="M-62 -238 L62 -238" stroke={WOOD} strokeWidth={13}/>
    </g>;
  }
  return null;
};
export const DENMARK_PROPS = ['crowns_dk', 'runestone_dk', 'longship_dk', 'silver_dk', 'cross_dk', 'chair_dk'];
export const isDenmarkProp = (k: string) => DENMARK_PROPS.includes(k);

// ── BACKDROPS ───────────────────────────────────────────────────────────────
export type DenmarkBgKind = 'jelling_dk' | 'roskilde_dk' | 'winchester_dk' | 'canterbury_dk' | 'london_dk' | 'hedeby_dk' | 'northsea_dk' | 'rome_dk' | 'tide_dk' | 'oxford_dk';
export const DenmarkBg: React.FC<{bg: DenmarkBgKind; f: number; cx: number; seed: string}> = (props) => (
  <g>
    <defs>
      <linearGradient id="dk-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#8fb8d8"/>
        <stop offset="100%" stopColor="#e9e4cf"/>
      </linearGradient>
    </defs>
    <rect x={-40} y={0} width={2000} height={700} fill="url(#dk-sky)"/>
    <rect x={-40} y={700} width={2000} height={380} fill={DENMARK_GROUND[props.bg] ?? '#c9b690'}/>
    <DenmarkArt {...props}/>
  </g>
);
// A standing stone / church tower helper is inlined per backdrop below;
// each backdrop paints place-faithful features over the full-frame base.
const DenmarkArt: React.FC<{bg: DenmarkBgKind; f: number; cx: number; seed: string}> = ({bg: kind}) => {
  if (kind === 'jelling_dk') {
    // Jelling: the two great mounds, the church between them, and the
    // open ground where the great stone is raised.
    return <g>
      <path d="M-40 700 Q300 560 640 640 Q760 668 820 700 Z" fill="#7fa56a" stroke={INK} strokeWidth={2.6}/>
      <path d="M1100 700 Q1420 552 1760 636 Q1880 664 1960 700 Z" fill="#7fa56a" stroke={INK} strokeWidth={2.6}/>
      <g>
        <rect x={838} y={540} width={150} height={160} fill="#e8e2d2" stroke={INK} strokeWidth={3}/>
        <path d="M826 540 L913 486 L1000 540 Z" fill="#8a4a3a" stroke={INK} strokeWidth={2.8}/>
        <rect x={884} y={452} width={58} height={88} fill="#e8e2d2" stroke={INK} strokeWidth={2.8}/>
        <path d="M876 452 L913 414 L950 452 Z" fill="#8a4a3a" stroke={INK} strokeWidth={2.6}/>
        <path d="M913 388 L913 414 M904 402 L922 402" stroke={INK} strokeWidth={3.4}/>
        <rect x={896} y={606} width={34} height={94} fill={WOOD_D} stroke={INK} strokeWidth={2.4}/>
      </g>
      {[240, 420, 1420, 1620].map((tx, i) => (
        <g key={i}>
          <rect x={tx - 6} y={620} width={12} height={80} fill={WOOD_D}/>
          <circle cx={tx} cy={586} r={46} fill="#4f7f3f" stroke={INK} strokeWidth={2.4}/>
        </g>
      ))}
      <path d="M-40 700 L1960 700" stroke="#5d7a48" strokeWidth={4}/>
    </g>;
  }
  if (kind === 'roskilde_dk') {
    // Roskilde Cathedral interior: brick Gothic nave, pointed arches,
    // the kings' sarcophagi along the floor.
    return <g>
      <rect x={-40} y={0} width={2000} height={1080} fill="#4a3430"/>
      <rect x={-40} y={120} width={2000} height={580} fill="#6e4438"/>
      {[180, 560, 940, 1320, 1700].map((ax, i) => (
        <g key={i}>
          <path d={`M${ax - 90} 700 L${ax - 90} 300 Q${ax} 210 ${ax + 90} 300 L${ax + 90} 700 Z`} fill="#59362c" stroke={INK} strokeWidth={3}/>
          <path d={`M${ax - 52} 700 L${ax - 52} 330 Q${ax} 262 ${ax + 52} 330 L${ax + 52} 700 Z`} fill="#7d5240"/>
        </g>
      ))}
      <rect x={-40} y={700} width={2000} height={380} fill="#5d4636"/>
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M${i * 520 - 60} 700 L${i * 520 + 160} 1080 M${i * 520 + 460} 700 L${i * 520 + 240} 1080`} stroke="#4a382a" strokeWidth={4}/>
      ))}
      {[420, 900, 1380].map((sx, i) => (
        <g key={i}>
          <path d={`M${sx - 110} 800 L${sx + 110} 800 L${sx + 88} 742 L${sx - 88} 742 Z`} fill={STONE} stroke={INK} strokeWidth={3}/>
          <rect x={sx - 88} y={716} width={176} height={28} fill={STONE_D} stroke={INK} strokeWidth={2.6}/>
        </g>
      ))}
      {[300, 1620].map((fx, i) => (
        <g key={i}>
          <path d={`M${fx} 700 L${fx} 560`} stroke={INK} strokeWidth={5}/>
          <ellipse cx={fx} cy={536} rx={13} ry={24} fill="#ffb347" stroke={GOLD_D} strokeWidth={2.4}/>
        </g>
      ))}
    </g>;
  }
  if (kind === 'winchester_dk') {
    // Winchester Cathedral: the long nave, the great west window, and
    // the painted mortuary chests on the presbytery screens.
    return <g>
      <rect x={-40} y={0} width={2000} height={1080} fill="#3d3830"/>
      <rect x={-40} y={100} width={2000} height={600} fill="#6b6252"/>
      {[240, 620, 1000, 1380, 1760].map((ax, i) => (
        <g key={i}>
          <rect x={ax - 64} y={240} width={128} height={460} fill="#7d7462" stroke={INK} strokeWidth={3}/>
          <path d={`M${ax - 64} 240 Q${ax} 168 ${ax + 64} 240 Z`} fill="#7d7462" stroke={INK} strokeWidth={3}/>
          <path d={`M${ax - 30} 660 L${ax - 30} 300 Q${ax} 258 ${ax + 30} 300 L${ax + 30} 660 Z`} fill="#a8c4de"/>
        </g>
      ))}
      <rect x={-40} y={700} width={2000} height={380} fill="#57503f"/>
      {/* the mortuary chests on their shelf, right and left */}
      {[180, 480, 1320, 1620].map((cx2, i) => (
        <g key={i}>
          <rect x={cx2} y={452} width={180} height={18} fill={WOOD_D}/>
          <path d={`M${cx2 + 8} 452 L${cx2 + 24} 404 L${cx2 + 156} 404 L${cx2 + 172} 452 Z`} fill={i % 2 ? '#8a6d3b' : '#7e4a3a'} stroke={INK} strokeWidth={2.8}/>
          <path d={`M${cx2 + 24} 404 L${cx2 + 90} 382 L${cx2 + 156} 404`} fill="none" stroke={INK} strokeWidth={2.6}/>
        </g>
      ))}
    </g>;
  }
  if (kind === 'canterbury_dk') {
    // Canterbury Cathedral: the nave arcades and the Trinity Chapel
    // shrine, gold and candles, where Aelfheah's bones were brought home.
    return <g>
      <rect x={-40} y={0} width={2000} height={1080} fill="#38322a"/>
      <rect x={-40} y={110} width={2000} height={590} fill="#655a46"/>
      {[200, 580, 1340, 1720].map((ax, i) => (
        <g key={i}>
          <path d={`M${ax - 80} 700 L${ax - 80} 320 Q${ax} 236 ${ax + 80} 320 L${ax + 80} 700 Z`} fill="#524836" stroke={INK} strokeWidth={3}/>
          <path d={`M${ax - 44} 700 L${ax - 44} 344 Q${ax} 282 ${ax + 44} 344 L${ax + 44} 700 Z`} fill="#77694e"/>
        </g>
      ))}
      <rect x={-40} y={700} width={2000} height={380} fill="#4c4433"/>
      {/* the shrine, centre: gold casket on its stone base, candles round it */}
      <g>
        <rect x={800} y={618} width={320} height={82} fill={STONE_D} stroke={INK} strokeWidth={3}/>
        <path d="M816 618 L848 540 L1072 540 L1104 618 Z" fill={GOLD} stroke={GOLD_D} strokeWidth={3.4}/>
        <path d="M848 540 L960 496 L1072 540" fill="none" stroke={GOLD_D} strokeWidth={4}/>
        {[836, 900, 1020, 1084].map((fx, i) => (
          <g key={i}>
            <path d={`M${fx} 700 L${fx} 640`} stroke={INK} strokeWidth={4}/>
            <ellipse cx={fx} cy={620} rx={10} ry={19} fill="#ffb347" stroke={GOLD_D} strokeWidth={2}/>
          </g>
        ))}
      </g>
    </g>;
  }
  if (kind === 'london_dk') {
    // London, 1016: the walled city on the Thames' north bank, the old
    // London Bridge of timber, ships below the walls on the water.
    return <g>
      <path d="M-40 694 L1960 694 L1960 1080 L-40 1080 Z" fill={SEA_C}/>
      {Array.from({length: 9}, (_, i) => (
        <path key={i} d={`M${i * 240 - 60} ${770 + (i % 3) * 74} q60 -14 120 0`} stroke="#e8f2fa" strokeWidth={4} fill="none" opacity={0.6}/>
      ))}
      <path d="M-40 694 L1960 694 L1960 640 L-40 640 Z" fill="#8a7a5c"/>
      {/* the city wall and towers */}
      <rect x={-40} y={470} width={2000} height={172} fill="#9a8a68" stroke={INK} strokeWidth={3}/>
      {Array.from({length: 12}, (_, i) => (
        <rect key={i} x={i * 168 - 30} y={446} width={54} height={26} fill="#9a8a68" stroke={INK} strokeWidth={2.4}/>
      ))}
      {[300, 900, 1560].map((tx, i) => (
        <g key={i}>
          <rect x={tx - 52} y={330} width={104} height={312} fill="#a5946e" stroke={INK} strokeWidth={3}/>
          <path d={`M${tx - 62} 330 L${tx} 272 L${tx + 62} 330 Z`} fill="#6e4438" stroke={INK} strokeWidth={2.8}/>
        </g>
      ))}
      {/* rooftops and the old minster behind the wall */}
      {[120, 560, 1180, 1700].map((hx, i) => (
        <path key={i} d={`M${hx} 470 L${hx + 70} 396 L${hx + 140} 470 Z`} fill="#7d5240" stroke={INK} strokeWidth={2.6}/>
      ))}
      <g>
        <rect x={620} y={300} width={66} height={170} fill="#e8e2d2" stroke={INK} strokeWidth={2.8}/>
        <path d="M612 300 L653 238 L694 300 Z" fill="#5d6d7a" stroke={INK} strokeWidth={2.6}/>
        <path d="M653 214 L653 238 M645 226 L661 226" stroke={INK} strokeWidth={3}/>
      </g>
      {/* the timber bridge, right */}
      <path d="M1420 694 L1960 640" stroke={WOOD_D} strokeWidth={16}/>
      {[1500, 1640, 1780, 1900].map((bx, i) => (
        <path key={i} d={`M${bx} ${688 - i * 12} L${bx} 760`} stroke={WOOD_D} strokeWidth={10}/>
      ))}
      <path d="M-40 694 L1960 694" stroke="#e8f2fa" strokeWidth={4}/>
    </g>;
  }
  if (kind === 'hedeby_dk') {
    // Hedeby: the trading town inside its semi-circular rampart, jetties
    // into the Schlei inlet, ships in the water at the waterline, the
    // quay band below the water (harbour grammar: water 694-790).
    return <g>
      <path d="M-40 560 Q960 430 1960 560 L1960 694 L-40 694 Z" fill="#86a860"/>
      <path d="M-40 694 L1960 694 L1960 790 L-40 790 Z" fill={SEA_C}/>
      <rect x={-40} y={790} width={2000} height={290} fill="#9a7b52"/>
      <path d="M-40 790 L1960 790" stroke={WOOD_D} strokeWidth={8}/>
      {/* rampart arc and town roofs */}
      <path d="M140 640 Q960 470 1780 640" fill="none" stroke="#6e7a48" strokeWidth={26}/>
      {[260, 480, 720, 980, 1240, 1500, 1680].map((hx, i) => (
        <g key={i}>
          <rect x={hx} y={600} width={110} height={62} fill={i % 2 ? '#a5946e' : '#96835e'} stroke={INK} strokeWidth={2.6}/>
          <path d={`M${hx - 8} 600 L${hx + 55} 560 L${hx + 118} 600 Z`} fill="#6e4438" stroke={INK} strokeWidth={2.4}/>
        </g>
      ))}
      {/* jetties */}
      {[420, 960, 1500].map((jx, i) => (
        <g key={i}>
          <rect x={jx} y={694} width={150} height={14} fill={WOOD_D}/>
          <path d={`M${jx + 12} 708 L${jx + 12} 748 M${jx + 132} 708 L${jx + 132} 748`} stroke={WOOD_D} strokeWidth={8}/>
        </g>
      ))}
      {[200, 640, 1180, 1700].map((cx2, i) => (
        <g key={i}>
          <rect x={cx2} y={880} width={92} height={66} fill={WOOD} stroke={INK} strokeWidth={2.8}/>
          <path d={`M${cx2} 880 L${cx2 + 92} 880`} stroke={WOOD_D} strokeWidth={5}/>
        </g>
      ))}
      <path d="M-40 694 L1960 694" stroke="#e8f2fa" strokeWidth={4}/>
    </g>;
  }
  if (kind === 'northsea_dk') {
    // The North Sea crossing: open water to the frame's bottom edge,
    // surface at y 694, a low Danish shore strip far left, gulls above.
    // NO figure is ever staged here — water fills the whole lower frame.
    return <g>
      <path d="M-40 694 L1960 694 L1960 1080 L-40 1080 Z" fill={SEA_C}/>
      <path d="M-40 694 L520 694 Q300 640 -40 620 Z" fill="#86a860"/>
      {Array.from({length: 12}, (_, i) => (
        <path key={i} d={`M${i * 170 - 40} ${748 + (i % 4) * 76} q54 -13 108 0`} stroke="#e8f2fa" strokeWidth={4.4} fill="none" opacity={0.65}/>
      ))}
      {Array.from({length: 7}, (_, i) => (
        <path key={i} d={`M${i * 190 - 60} ${880 + (i % 3) * 70} q54 -13 108 0`} stroke="#bcd9ee" strokeWidth={4} fill="none" opacity={0.5}/>
      ))}
      {[420, 700, 1150, 1520].map((gx, i) => (
        <path key={i} d={`M${gx} ${210 + (i % 2) * 60} q16 -13 32 0 q16 -13 32 0`} stroke={INK} strokeWidth={3.4} fill="none"/>
      ))}
      <circle cx={1720} cy={150} r={52} fill="#f7e3a1" stroke={GOLD_D} strokeWidth={3}/>
      <path d="M-40 694 L1960 694" stroke="#e8f2fa" strokeWidth={4}/>
    </g>;
  }
  if (kind === 'rome_dk') {
    // Rome, 1027: old Saint Peter's basilica — the long nave block, the
    // atrium, the campanile — and the imperial banners for the coronation
    // Cnut walked to as a pilgrim.
    return <g>
      <path d="M-40 700 L1960 700 L1960 660 L-40 660 Z" fill="#c9b690"/>
      <g>
        <rect x={560} y={420} width={640} height={240} fill="#e8ddc4" stroke={INK} strokeWidth={3.2}/>
        <path d="M540 420 L880 330 L1220 420 Z" fill="#a5714f" stroke={INK} strokeWidth={3}/>
        {[600, 690, 780, 870, 960, 1050].map((wx, i) => (
          <path key={i} d={`M${wx} 640 L${wx} 500 Q${wx + 26} 466 ${wx + 52} 500 L${wx + 52} 640 Z`} fill="#8ec9ee" stroke={INK} strokeWidth={2.2}/>
        ))}
        <rect x={1240} y={300} width={84} height={360} fill="#d9c9a4" stroke={INK} strokeWidth={3}/>
        <path d="M1232 300 L1282 246 L1332 300 Z" fill="#a5714f" stroke={INK} strokeWidth={2.8}/>
        <path d="M1282 218 L1282 246 M1274 232 L1290 232" stroke={INK} strokeWidth={3.2}/>
      </g>
      {/* the atrium colonnade */}
      {[240, 380, 1420, 1560].map((cx2, i) => (
        <g key={i}>
          <rect x={cx2} y={520} width={30} height={140} fill="#d9c9a4" stroke={INK} strokeWidth={2.6}/>
          <rect x={cx2 - 8} y={502} width={46} height={18} fill="#b8a67e" stroke={INK} strokeWidth={2.2}/>
        </g>
      ))}
      <path d="M200 502 L480 502 M1380 502 L1660 502" stroke="#b8a67e" strokeWidth={10}/>
      {/* imperial and papal banners */}
      {[180, 1700].map((bx, i) => (
        <g key={i}>
          <path d={`M${bx} 700 L${bx} 470`} stroke={INK} strokeWidth={5}/>
          <path d={`M${bx} 470 L${bx + (i ? -96 : 96)} 486 L${bx + (i ? -96 : 96)} 548 L${bx} 532 Z`} fill={i ? GOLD : '#e8e2d2'} stroke={INK} strokeWidth={2.6}/>
        </g>
      ))}
      <path d="M-40 700 L1960 700" stroke="#a08c5e" strokeWidth={4}/>
    </g>;
  }
  if (kind === 'tide_dk') {
    // The tide shore (the legend beat, staged plainly): flat wet sand,
    // the sea coming in at y 694, a low grey sky. The chair prop sits ON
    // the sand at the water's edge.
    return <g>
      <rect x={-40} y={0} width={2000} height={700} fill="#aebfd2"/>
      <path d="M-40 694 L1960 694 L1960 1080 L-40 1080 Z" fill={SEA_C}/>
      <path d="M-40 694 L1960 694 L1960 760 L-40 760 Z" fill="#c9bfa4"/>
      {Array.from({length: 8}, (_, i) => (
        <path key={i} d={`M${i * 260 - 60} ${820 + (i % 3) * 80} q60 -14 120 0`} stroke="#e8f2fa" strokeWidth={4.4} fill="none" opacity={0.7}/>
      ))}
      <path d="M-40 694 L1960 694" stroke="#e8f2fa" strokeWidth={5}/>
      {[300, 900, 1500].map((gx, i) => (
        <path key={i} d={`M${gx} ${180 + i * 40} q15 -12 30 0 q15 -12 30 0`} stroke={INK} strokeWidth={3.2} fill="none" opacity={0.7}/>
      ))}
    </g>;
  }
  if (kind === 'oxford_dk') {
    // The council hall: timber hall, long table down the middle (its top
    // edge at y ~880 — documents and silver rest ON it), benches, and the
    // high seat at the far end.
    return <g>
      <rect x={-40} y={0} width={2000} height={1080} fill="#4a3826"/>
      <rect x={-40} y={90} width={2000} height={610} fill="#6b5136"/>
      {[160, 500, 840, 1180, 1520].map((bx, i) => (
        <rect key={i} x={bx} y={90} width={34} height={610} fill="#543e26"/>
      ))}
      <path d="M-40 200 L1960 90 M-40 90 L1960 200" stroke="#543e26" strokeWidth={16}/>
      {[420, 940, 1460].map((wx, i) => (
        <g key={i}>
          <rect x={wx} y={330} width={86} height={120} fill="#f7c873" stroke={INK} strokeWidth={2.6}/>
          <path d={`M${wx} 390 L${wx + 86} 390 M${wx + 43} 330 L${wx + 43} 450`} stroke={INK} strokeWidth={2.2}/>
        </g>
      ))}
      <rect x={-40} y={700} width={2000} height={380} fill="#5d4630"/>
      {/* the long table: top surface band 856-892, legs below */}
      <rect x={300} y={856} width={1320} height={36} fill={WOOD} stroke={INK} strokeWidth={3}/>
      <path d="M330 892 L330 1010 M1590 892 L1590 1010" stroke={WOOD_D} strokeWidth={14}/>
      {/* benches either side of the table */}
      <rect x={330} y={960} width={1260} height={20} fill={WOOD_D}/>
      {[300, 1620].map((fx, i) => (
        <g key={i}>
          <path d={`M${fx} 700 L${fx} 540`} stroke={INK} strokeWidth={5}/>
          <ellipse cx={fx} cy={514} rx={13} ry={24} fill="#ffb347" stroke={GOLD_D} strokeWidth={2.4}/>
        </g>
      ))}
    </g>;
  }
  return null;
};
export const isDenmarkBg = (k: string): k is DenmarkBgKind => ['jelling_dk', 'roskilde_dk', 'winchester_dk', 'canterbury_dk', 'london_dk', 'hedeby_dk', 'northsea_dk', 'rome_dk', 'tide_dk', 'oxford_dk'].includes(k);
export const DENMARK_GROUND: Partial<Record<DenmarkBgKind, string>> = {
  jelling_dk: '#8fae74', roskilde_dk: '#5d4636', winchester_dk: '#57503f', canterbury_dk: '#4c4433',
  london_dk: '#2f86c4', hedeby_dk: '#9a7b52', northsea_dk: '#2f86c4', rome_dk: '#c9b690',
  tide_dk: '#2f86c4', oxford_dk: '#5d4630',
};
