import React from 'react';
import {INK} from './world';
import type {PropT} from './world';

// ── SWEDEN PACK (2026-12-04) ───────────────────────────────────────────────
// For "Why Was Sweden Once Europe's Superpower?" (Vasa 1523 to Nystad 1721).
// Device: THE BALTIC LAKE — the baltic_ring_sw prop carries the story's
// state via p.t: 'open' (the sea unclaimed, 1523) → 'half' (the eastern
// shore Swedish, 1621) → 'ring' (the ring closed, 1648) → 'peak' (Scania
// taken, the lake ringed, 1658) → 'drained' (the eastern shore lost, 1721).
// Colours: Swedish blue (#2b5aa6) and gold (#e8c14a) — the Carolean colours;
// Russia green-grey (#5d6d5a), Denmark red (#b03a2e), the Commonwealth
// crimson-white (#a33327) — the geo library's own family, so stage and map
// speak one language. Every backdrop paints a FULL-FRAME BASE first (sky
// gradient + its SWEDEN_GROUND colour to y1080) — the Alexander black-scene
// lesson. Ground line for outdoor backdrops is y~700; actors stand at y990.
// WATER: stockholm_sw / riga_sw paint harbour water 694–790 with the quay
// below 790 (actors stand on the quay); baltic_sw is open water, surface
// y 694, filling the frame to its bottom edge — NO actor is ever staged on
// it. The kit 'ship' hull art runs -60..+10 about its origin, so a ship sits
// IN the water at origin y = 694 + 21.5 x s. frozen_sea_sw is the frozen
// Baltic itself: the ice IS the ground (y700 down), and the 1658 column
// stands ON the ice, which is the whole point of the scene.
// ANIMALS: horse_sw is the only animal. Its body is ONE filled path in the
// Alexander pack's approved HorseBody construction (single closed silhouette,
// legs as stroked lines, the belly the path's own solid underside — inspected
// 2026-12-04: no ellipse, no flipped stomach, no void). The kit's old horse
// ellipse blob is NOT used anywhere in this production.

const SW_BLUE = '#2b5aa6', SW_BLUE_D = '#1f447e';
const GOLD = '#e8c14a', GOLD_D = '#b8932e';
const WOOD = '#7a6248', WOOD_D = '#5d4630', PARCH = '#e8d5a8', PARCH_D = '#c9ae74';
const STONE = '#9aa0a4', STONE_D = '#6e7478';
const STEEL = '#9aa2ac', STEEL_D = '#6e767f', DARK = '#33302c';
const SEA_C = '#2f86c4', SEA_D = '#256fa5';
const DK_RED = '#b03a2e', RU_GREEN = '#5d6d5a', PL_CRIM = '#a33327';
const ICE = '#dcebf5', FALU = '#a33327';

// ── PROPS ───────────────────────────────────────────────────────────────────
export const SwedenProp: React.FC<{p: PropT; f: number; d?: number; seed: string}> = ({p}) => {
  if (p.k === 'baltic_ring_sw') {
    // THE DEVICE: the Baltic drawn as a lake on a parchment board — a blue
    // oval sea ringed by coast segments. Each segment is Swedish gold-blue
    // once Sweden holds that shore, grey before, Russian green once lost.
    const seg = (d: string, held: boolean, lost?: boolean) => (
      <path d={d} fill="none" stroke={lost ? RU_GREEN : held ? SW_BLUE : '#8a8272'} strokeWidth={17} strokeLinecap="round" opacity={held || lost ? 1 : 0.55}/>
    );
    const st = p.t ?? 'open';
    const east = st !== 'open';                 // Estonia/Livonia shore
    const south = st === 'ring' || st === 'peak' || st === 'drained'; // Pomerania
    const scania = st === 'peak';               // the Danish shore taken 1658
    const drained = st === 'drained';
    return <g>
      <ellipse cx={0} cy={5} rx={310} ry={12} fill="#000" opacity={0.16}/>
      <path d="M-200 0 L-168 -46 M200 0 L168 -46" stroke={WOOD_D} strokeWidth={13} strokeLinecap="round"/>
      <rect x={-282} y={-300} width={564} height={262} rx={10} fill={PARCH} stroke={WOOD_D} strokeWidth={10}/>
      <rect x={-282} y={-300} width={564} height={262} rx={10} fill="none" stroke={SW_BLUE_D} strokeWidth={2.6}/>
      {/* the lake itself */}
      <ellipse cx={10} cy={-168} rx={196} ry={104} fill={SEA_C} stroke={SEA_D} strokeWidth={3}/>
      {/* coast segments, clockwise from Sweden's own western shore */}
      {seg('M-150 -238 Q-196 -168 -158 -100', true)}
      {seg('M-150 -238 Q-60 -272 30 -266', true)}
      {seg('M30 -266 Q120 -262 168 -224', east, drained)}
      {seg('M168 -224 Q196 -168 172 -116', east, drained)}
      {seg('M172 -116 Q120 -76 40 -72', south && !drained, drained && false)}
      {seg('M40 -72 Q-60 -70 -128 -84', south)}
      {seg('M-128 -84 Q-146 -92 -158 -100', scania)}
      {/* the gold ring-line closes over the lake at the peak */}
      {st === 'peak' && <ellipse cx={10} cy={-168} rx={212} ry={118} fill="none" stroke={GOLD} strokeWidth={5} opacity={0.9}/>}
      {drained && <path d="M120 -250 L196 -96 M196 -250 L120 -96" stroke={RU_GREEN} strokeWidth={7} strokeLinecap="round" opacity={0.75}/>}
      {/* Stockholm's star on the western shore */}
      <path d="M-128 -196 l4.4 9 9.8 1.4 -7.1 6.9 1.7 9.7 -8.8 -4.6 -8.8 4.6 1.7 -9.7 -7.1 -6.9 9.8 -1.4 Z" fill={GOLD} stroke={INK} strokeWidth={1.6}/>
    </g>;
  }
  if (p.k === 'lion_sw') {
    // The Swedish lion: a heraldic lion rampant in gold on a blue shield —
    // a silhouette path, abstract heraldry, no copied arms.
    return <g>
      <ellipse cx={0} cy={5} rx={110} ry={9} fill="#000" opacity={0.16}/>
      <path d="M-84 -238 L84 -238 L84 -110 Q84 -28 0 0 Q-84 -28 -84 -110 Z" fill={SW_BLUE} stroke={INK} strokeWidth={3.4}/>
      <path d="M-84 -238 L84 -238 L84 -110 Q84 -28 0 0 Q-84 -28 -84 -110 Z" fill="none" stroke={GOLD} strokeWidth={3}/>
      <path d="M-38 -66 Q-52 -120 -34 -168 Q-26 -196 -6 -204 L-16 -178 Q2 -190 14 -172 L34 -186 Q30 -160 40 -140 Q58 -140 62 -118 Q44 -112 38 -96 Q52 -72 40 -52 Q22 -64 6 -58 Q-8 -52 -10 -70 Q-24 -58 -38 -66 Z" fill={GOLD} stroke={INK} strokeWidth={2.6}/>
      <path d="M-34 -168 Q-58 -150 -62 -116" fill="none" stroke={GOLD} strokeWidth={7} strokeLinecap="round"/>
      <circle cx={16} cy={-176} r={4} fill={SW_BLUE_D}/>
      {[-58, -20, 20, 58].map((cx, i) => (
        <path key={i} d={`M${cx} -224 l3.4 7 7.6 1.1 -5.5 5.4 1.3 7.6 -6.8 -3.6 -6.8 3.6 1.3 -7.6 -5.5 -5.4 7.6 -1.1 Z`} fill={GOLD} opacity={0.9}/>
      ))}
    </g>;
  }
  if (p.k === 'crown_sw') {
    // The Swedish crown: a closed crown with arches and an orb, in the
    // idiom of the crown made for Eric XIV — gold, pearls, a blue orb.
    return <g>
      <ellipse cx={0} cy={5} rx={120} ry={9} fill="#000" opacity={0.16}/>
      <path d="M-78 -34 L-84 -96 L-46 -58 L-22 -104 L0 -62 L22 -104 L46 -58 L84 -96 L78 -34 Z" fill={GOLD} stroke={INK} strokeWidth={3.2}/>
      <path d="M-70 -34 Q-40 -118 0 -128 Q40 -118 70 -34" fill="none" stroke={GOLD_D} strokeWidth={8}/>
      <path d="M-40 -40 Q-20 -104 0 -112 Q20 -104 40 -40" fill="none" stroke={GOLD_D} strokeWidth={6}/>
      <rect x={-80} y={-34} width={160} height={24} fill={GOLD_D} stroke={INK} strokeWidth={2.8}/>
      <circle cx={0} cy={-140} r={15} fill={SW_BLUE} stroke={INK} strokeWidth={2.6}/>
      <path d="M-15 -140 L15 -140 M0 -155 L0 -125 M-6 -152 L6 -152" stroke={GOLD} strokeWidth={3.4}/>
      {[-56, -28, 0, 28, 56].map((cx, i) => (
        <circle key={i} cx={cx} cy={-22} r={5.4} fill="#fff" stroke={INK} strokeWidth={1.6} opacity={0.92}/>
      ))}
      {[-46, 0, 46].map((cx, i) => (
        <circle key={i} cx={cx} cy={-88} r={4.6} fill={i === 1 ? DK_RED : SW_BLUE} stroke={INK} strokeWidth={1.4}/>
      ))}
    </g>;
  }
  if (p.k === 'treaty_sw') {
    // A treaty sheet: parchment, ruled lines, a hanging wax seal on cords.
    // Drawn flat so it RESTS on the desk it is staged with — stage it at
    // the desk's own y, never in the air.
    return <g>
      <rect x={-118} y={-64} width={236} height={66} rx={4} fill={PARCH} stroke={INK} strokeWidth={3} transform="rotate(-2)"/>
      {[-44, -28, -12].map((ly, i) => (
        <path key={i} d={`M-96 ${ly} L${i === 2 ? 30 : 92} ${ly - 3}`} stroke={PARCH_D} strokeWidth={4} strokeLinecap="round"/>
      ))}
      <path d="M58 -8 L74 22 M84 -10 L92 20" stroke={GOLD_D} strokeWidth={3.4}/>
      <circle cx={84} cy={34} r={17} fill={DK_RED} stroke={INK} strokeWidth={2.6}/>
      <path d="M74 34 L94 34 M84 24 L84 44" stroke="#7e2a20" strokeWidth={3}/>
      <path d="M-104 -58 Q0 -72 108 -60" fill="none" stroke={PARCH_D} strokeWidth={2.4}/>
    </g>;
  }
  if (p.k === 'musket_sw') {
    // A flintlock musket leaning on its rest, with a powder horn: the
    // volley line's tool. Barrel up, butt on the ground at the origin.
    return <g>
      <ellipse cx={0} cy={4} rx={86} ry={8} fill="#000" opacity={0.15}/>
      <path d="M-52 0 L-30 -196" stroke={WOOD_D} strokeWidth={9} strokeLinecap="round"/>
      <path d="M-30 -196 L58 -232" stroke={STEEL_D} strokeWidth={6} strokeLinecap="round"/>
      <path d="M-44 -6 Q-66 -34 -58 -64 L-34 -58 Q-40 -30 -30 -8 Z" fill={WOOD} stroke={INK} strokeWidth={2.8}/>
      <path d="M-24 -186 L66 -224" stroke={STEEL} strokeWidth={7} strokeLinecap="round"/>
      <rect x={-16} y={-172} width={26} height={13} fill={STEEL_D} stroke={INK} strokeWidth={2} transform="rotate(-20)"/>
      <path d="M28 -206 l20 -8 -3 13 -19 4 Z" fill={GOLD_D} stroke={INK} strokeWidth={2}/>
      <path d="M64 -52 Q92 -30 84 2 Q64 -14 58 -34 Z" fill={PARCH_D} stroke={INK} strokeWidth={2.6}/>
      <path d="M64 -52 Q74 -66 88 -62" fill="none" stroke={WOOD_D} strokeWidth={4} strokeLinecap="round"/>
    </g>;
  }
  if (p.k === 'horse_sw') {
    // The cavalry horse, built on the Alexander pack's approved HorseBody
    // construction: ONE filled body path (its underside is the path's own
    // solid belly curve — no ellipse, no flipped stomach, no void), legs
    // as stroked lines, head and neck in the same silhouette. Inspected
    // 2026-12-04 against the Alexander source before use. t:'carolean'
    // adds the blue saddle cloth with the gold crown of the Swedish horse.
    const coat = '#5d4630', mane = '#33261a';
    const Leg: React.FC<{hip: number; knee: number; foot: number}> = ({hip, knee, foot}) => (
      <g>
        <path d={`M${hip} -116 L${knee} -56`} stroke={INK} strokeWidth={17} strokeLinecap="round"/>
        <path d={`M${hip} -116 L${knee} -56`} stroke={coat} strokeWidth={12.5} strokeLinecap="round"/>
        <path d={`M${knee} -56 L${foot} -10`} stroke={INK} strokeWidth={13} strokeLinecap="round"/>
        <path d={`M${knee} -56 L${foot} -10`} stroke={coat} strokeWidth={9} strokeLinecap="round"/>
        <rect x={foot - 12} y={-9} width={25} height={9} fill="#241f1a" stroke={INK} strokeWidth={1.6}/>
      </g>
    );
    return <g>
      <ellipse cx={0} cy={5} rx={180} ry={11} fill="#000" opacity={0.15}/>
      <path d="M-146 -190 Q-180 -146 -173 -82 Q-170 -46 -155 -28" fill="none" stroke={mane} strokeWidth={13} strokeLinecap="round"/>
      <Leg hip={-80} knee={-73} foot={-69}/>
      <Leg hip={70} knee={75} foot={79}/>
      <path d="M-148 -196 Q-156 -146 -126 -124 Q-70 -102 -6 -106 Q66 -100 106 -124 Q132 -136 130 -168 Q148 -206 178 -252 Q184 -244 198 -238 L240 -214 Q252 -222 248 -236 L178 -292 Q168 -300 158 -294 Q128 -256 98 -228 Q30 -214 -60 -212 Q-120 -210 -148 -196 Z" fill={coat} stroke={INK} strokeWidth={3.6}/>
      <path d="M160 -294 L155 -321 L175 -303 Z" fill={coat} stroke={INK} strokeWidth={2.8}/>
      <path d="M177 -299 L182 -325 L193 -298 Z" fill={coat} stroke={INK} strokeWidth={2.8}/>
      <path d="M158 -290 Q116 -250 88 -218" fill="none" stroke={mane} strokeWidth={11} strokeLinecap="round"/>
      <Leg hip={-112} knee={-103} foot={-99}/>
      <Leg hip={97} knee={101} foot={103}/>
      <circle cx={207} cy={-261} r={4.6} fill={INK}/>
      <path d="M196 -250 Q216 -262 238 -236" fill="none" stroke={GOLD_D} strokeWidth={4.5}/>
      {p.t === 'carolean' && <g>
        <path d="M-44 -218 L58 -220 L50 -148 L-36 -146 Z" fill={SW_BLUE} stroke={INK} strokeWidth={3}/>
        <path d="M-14 -196 L-18 -172 L-6 -184 L7 -170 L7 -196 L0 -186 Z" fill={GOLD} stroke={INK} strokeWidth={1.8}/>
        <rect x={-50} y={-224} width={114} height={10} fill={WOOD_D} stroke={INK} strokeWidth={2}/>
      </g>}
    </g>;
  }
  return null;
};
export const SWEDEN_PROPS = ['baltic_ring_sw', 'lion_sw', 'crown_sw', 'treaty_sw', 'musket_sw', 'horse_sw'];
export const isSwedenProp = (k: string) => SWEDEN_PROPS.includes(k);

// ── BACKDROPS ───────────────────────────────────────────────────────────────
export type SwedenBgKind = 'stockholm_sw' | 'uppsala_sw' | 'falun_sw' | 'council_sw' | 'breitenfeld_sw' | 'lutzen_sw' | 'baltic_sw' | 'frozen_sea_sw' | 'riga_sw' | 'narva_sw' | 'poltava_sw';
export const SwedenBg: React.FC<{bg: SwedenBgKind; f: number; cx: number; seed: string}> = (props) => (
  <g>
    <defs>
      <linearGradient id="sw-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#93b4d4"/>
        <stop offset="100%" stopColor="#e9e2c8"/>
      </linearGradient>
    </defs>
    <rect x={-40} y={0} width={2000} height={700} fill="url(#sw-sky)"/>
    <rect x={-40} y={700} width={2000} height={380} fill={SWEDEN_GROUND[props.bg] ?? '#c9b690'}/>
    <SwedenArt {...props}/>
  </g>
);
const SwedenArt: React.FC<{bg: SwedenBgKind; f: number; cx: number; seed: string}> = ({bg: kind}) => {
  if (kind === 'stockholm_sw') {
    // Stockholm on its islands: the great palace block across the water,
    // church spires, the fleet's masts; harbour water 694–790, quay below.
    return <g>
      <path d="M-40 694 L1960 694 L1960 790 L-40 790 Z" fill={SEA_C}/>
      <path d="M-40 694 L1960 694" stroke="#e8f2fa" strokeWidth={4}/>
      {Array.from({length: 7}, (_, i) => (
        <path key={i} d={`M${i * 290 - 40} 742 q50 -12 100 0`} stroke="#e8f2fa" strokeWidth={3.6} fill="none" opacity={0.65}/>
      ))}
      {/* the palace block, long and low across the far shore */}
      <rect x={520} y={540} width={880} height={154} fill="#d9c9a4" stroke={INK} strokeWidth={3}/>
      <path d="M506 540 L1414 540 L1360 492 L560 492 Z" fill="#6e5638" stroke={INK} strokeWidth={2.8}/>
      {Array.from({length: 11}, (_, i) => (
        <rect key={i} x={556 + i * 76} y={576} width={34} height={52} fill="#8ec9ee" stroke={INK} strokeWidth={2}/>
      ))}
      {/* Riddarholm and Storkyrkan spires */}
      <g>
        <rect x={330} y={560} width={76} height={134} fill="#b8a67e" stroke={INK} strokeWidth={2.6}/>
        <path d="M322 560 L368 452 L414 560 Z" fill={DARK} stroke={INK} strokeWidth={2.6}/>
        <rect x={1470} y={576} width={64} height={118} fill="#c2b28c" stroke={INK} strokeWidth={2.6}/>
        <path d="M1464 576 L1502 486 L1540 576 Z" fill={DARK} stroke={INK} strokeWidth={2.6}/>
      </g>
      {/* merchants' houses on the near quay */}
      {[120, 1640].map((hx, i) => (
        <g key={i}>
          <rect x={hx} y={560} width={130} height={134} fill={i ? '#c9863f' : FALU} stroke={INK} strokeWidth={2.8}/>
          <path d={`M${hx - 10} 560 L${hx + 65} 506 L${hx + 140} 560 Z`} fill={DARK} stroke={INK} strokeWidth={2.6}/>
          <rect x={hx + 24} y={596} width={30} height={40} fill="#f7e3ac" stroke={INK} strokeWidth={2}/>
          <rect x={hx + 74} y={596} width={30} height={40} fill="#f7e3ac" stroke={INK} strokeWidth={2}/>
        </g>
      ))}
      {/* the quay the actors stand on */}
      <rect x={-40} y={790} width={2000} height={14} fill={WOOD_D}/>
      {[420, 760, 1180, 1520].map((px, i) => (
        <rect key={i} x={px} y={700} width={12} height={90} fill={WOOD_D}/>
      ))}
    </g>;
  }
  if (kind === 'uppsala_sw') {
    // Uppsala: the cathedral's twin spires over the river plain, the Vasa
    // tombs inside it; meadows and the Fyris river band in front.
    return <g>
      <path d="M-40 640 Q480 606 980 640 Q1480 668 1960 636 L1960 700 L-40 700 Z" fill="#7fa56a"/>
      <g>
        <rect x={700} y={380} width={520} height={262} fill="#b0563a" stroke={INK} strokeWidth={3.2}/>
        <path d="M684 380 L1236 380 L1170 322 L750 322 Z" fill="#5d4630" stroke={INK} strokeWidth={2.8}/>
        {[776, 1050].map((tx, i) => (
          <g key={i}>
            <rect x={tx} y={212} width={56} height={180} fill="#b0563a" stroke={INK} strokeWidth={2.8}/>
            <path d={`M${tx - 8} 212 L${tx + 28} 108 L${tx + 64} 212 Z`} fill={DARK} stroke={INK} strokeWidth={2.6}/>
            <path d={`M${tx + 28} 84 L${tx + 28} 108 M${tx + 20} 96 L${tx + 36} 96`} stroke={INK} strokeWidth={3}/>
          </g>
        ))}
        <path d="M928 322 L928 250 M916 268 L940 268" stroke={INK} strokeWidth={4}/>
        {[790, 880, 990, 1080].map((wx, i) => (
          <path key={i} d={`M${wx} 560 L${wx} 452 Q${wx + 22} 428 ${wx + 44} 452 L${wx + 44} 560 Z`} fill="#8ec9ee" stroke={INK} strokeWidth={2.2}/>
        ))}
        <rect x={916} y={540} width={88} height={102} fill="#5d4630" stroke={INK} strokeWidth={2.6}/>
      </g>
      {/* the river band and its bridge */}
      <path d="M-40 700 L1960 700 L1960 748 L-40 748 Z" fill={SEA_C}/>
      <path d="M240 748 L240 706 M760 748 L760 706 M1280 748 L1280 706 M1740 748 L1740 706" stroke={WOOD_D} strokeWidth={10}/>
      <path d="M-40 706 L1960 706" stroke={WOOD} strokeWidth={9}/>
      {[260, 560, 1300, 1560].map((gx, i) => (
        <path key={i} d={`M${gx} ${170 + i * 34} q15 -12 30 0 q15 -12 30 0`} stroke={INK} strokeWidth={3.2} fill="none" opacity={0.65}/>
      ))}
    </g>;
  }
  if (kind === 'falun_sw') {
    // Falun: the great copper pit, the headframe, Falu-red cottages and
    // the slag heaps — the mine that paid for the army.
    return <g>
      <path d="M-40 700 L520 700 L760 560 L1180 560 L1420 700 L1960 700 L1960 700 L-40 700 Z" fill="#8a6a4a"/>
      <path d="M560 690 L780 580 L1160 580 L1380 690 Q960 640 560 690 Z" fill="#4c3a28"/>
      <path d="M700 640 Q960 606 1220 640" stroke="#6e5638" strokeWidth={6} fill="none"/>
      {/* the headframe over the shaft */}
      <g>
        <path d="M880 560 L920 380 L960 560 M900 470 L940 470" stroke={WOOD_D} strokeWidth={11} fill="none"/>
        <circle cx={920} cy={404} r={26} fill="none" stroke={INK} strokeWidth={5}/>
        <path d="M920 430 L920 540" stroke={INK} strokeWidth={3.4}/>
        <rect x={872} y={540} width={96} height={26} fill={WOOD} stroke={INK} strokeWidth={2.6}/>
      </g>
      {/* Falu-red cottages */}
      {[140, 1560].map((hx, i) => (
        <g key={i}>
          <rect x={hx} y={586} width={190} height={114} fill={FALU} stroke={INK} strokeWidth={2.8}/>
          <path d={`M${hx - 12} 586 L${hx + 95} 528 L${hx + 202} 586 Z`} fill={DARK} stroke={INK} strokeWidth={2.6}/>
          <rect x={hx + 30} y={622} width={34} height={44} fill="#f7e3ac" stroke={INK} strokeWidth={2}/>
          <rect x={hx + 118} y={622} width={34} height={44} fill="#f7e3ac" stroke={INK} strokeWidth={2}/>
          <rect x={hx + 76} y={630} width={38} height={70} fill="#5d4630" stroke={INK} strokeWidth={2}/>
        </g>
      ))}
      {/* slag heaps */}
      <path d="M1180 700 L1420 700 L1330 622 Z" fill="#6e6a62"/>
      <path d="M60 700 L300 700 L210 636 Z" fill="#76726a"/>
    </g>;
  }
  if (kind === 'council_sw') {
    // The council chamber: panelled hall, a long table down the middle
    // (top surface band 856–892 — treaties, crowns and silver rest ON it),
    // high windows, the king's chair at the far end.
    return <g>
      <rect x={-40} y={0} width={2000} height={1080} fill="#46351f"/>
      <rect x={-40} y={90} width={2000} height={610} fill="#5f4930"/>
      {[180, 540, 900, 1260, 1620].map((bx, i) => (
        <rect key={i} x={bx} y={90} width={30} height={610} fill="#4a3823"/>
      ))}
      <path d="M-40 190 L1960 90 M-40 90 L1960 190" stroke="#4a3823" strokeWidth={15}/>
      {[430, 940, 1450].map((wx, i) => (
        <g key={i}>
          <rect x={wx} y={320} width={88} height={126} fill="#f7c873" stroke={INK} strokeWidth={2.6}/>
          <path d={`M${wx} 383 L${wx + 88} 383 M${wx + 44} 320 L${wx + 44} 446`} stroke={INK} strokeWidth={2.2}/>
        </g>
      ))}
      {/* the high seat at the far end */}
      <g>
        <rect x={896} y={560} width={128} height={150} fill={SW_BLUE_D} stroke={INK} strokeWidth={3}/>
        <path d="M888 560 L960 492 L1032 560 Z" fill={GOLD_D} stroke={INK} strokeWidth={2.6}/>
        <path d="M960 492 L960 452 M950 464 L970 464" stroke={INK} strokeWidth={3.2}/>
      </g>
      <rect x={-40} y={700} width={2000} height={380} fill="#54401f"/>
      {/* the long table: top surface band 856-892, legs below */}
      <rect x={300} y={856} width={1320} height={36} fill={WOOD} stroke={INK} strokeWidth={3}/>
      <path d="M330 892 L330 1010 M1590 892 L1590 1010" stroke={WOOD_D} strokeWidth={14}/>
      <rect x={330} y={960} width={1260} height={20} fill={WOOD_D}/>
      {[300, 1620].map((fx, i) => (
        <g key={i}>
          <path d={`M${fx} 700 L${fx} 540`} stroke={INK} strokeWidth={5}/>
          <ellipse cx={fx} cy={514} rx={13} ry={24} fill="#ffb347" stroke={GOLD_D} strokeWidth={2.4}/>
        </g>
      ))}
    </g>;
  }
  if (kind === 'breitenfeld_sw') {
    // The Breitenfeld field, 1631: a Saxon plain, the Leipzig church tower
    // far off, the volley lines' smoke drifting — the field itself quiet.
    return <g>
      <path d="M-40 660 Q600 630 1200 656 Q1600 668 1960 650 L1960 700 L-40 700 Z" fill="#a8a06a"/>
      <g opacity={0.85}>
        <rect x={1560} y={470} width={90} height={180} fill="#c2b28c" stroke={INK} strokeWidth={2.6}/>
        <path d="M1552 470 L1605 372 L1658 470 Z" fill={DARK} stroke={INK} strokeWidth={2.6}/>
        <rect x={1420} y={560} width={110} height={90} fill="#b8a67e" stroke={INK} strokeWidth={2.4}/>
        <path d="M1412 560 L1475 516 L1538 560 Z" fill="#5d4630" stroke={INK} strokeWidth={2.4}/>
      </g>
      {/* drifting powder smoke */}
      {[300, 700, 1150].map((sx, i) => (
        <g key={i} opacity={0.5}>
          <ellipse cx={sx} cy={520 + i * 30} rx={170} ry={30} fill="#e8e6da"/>
          <ellipse cx={sx + 90} cy={500 + i * 30} rx={120} ry={24} fill="#dedbd0"/>
        </g>
      ))}
      {/* a windmill on the low ridge */}
      <g>
        <path d="M240 660 L262 520 L292 520 L314 660 Z" fill={WOOD} stroke={INK} strokeWidth={2.8}/>
        <path d="M277 520 L277 420 M277 470 L196 396 M277 470 L358 396 M277 470 L204 548 M277 470 L350 548" stroke={WOOD_D} strokeWidth={8} strokeLinecap="round"/>
      </g>
      <path d="M-40 700 L1960 700" stroke="#8a7d4a" strokeWidth={4}/>
    </g>;
  }
  if (kind === 'lutzen_sw') {
    // Lutzen in the fog, November 1632: the field swallowed by fog bands,
    // the windmill a ghost, the ground drained of colour.
    return <g>
      <rect x={-40} y={0} width={2000} height={700} fill="#9aa0a2"/>
      <path d="M-40 660 Q600 636 1200 656 Q1600 666 1960 652 L1960 700 L-40 700 Z" fill="#8a8d84"/>
      <g opacity={0.4}>
        <path d="M240 660 L262 520 L292 520 L314 660 Z" fill={WOOD} stroke={INK} strokeWidth={2.8}/>
        <path d="M277 520 L277 420 M277 470 L196 396 M277 470 L358 396 M277 470 L204 548 M277 470 L350 548" stroke={WOOD_D} strokeWidth={8} strokeLinecap="round"/>
      </g>
      {[0, 1, 2, 3].map((i) => (
        <g key={i} opacity={0.55 - i * 0.08}>
          <ellipse cx={300 + i * 430} cy={430 + (i % 2) * 90} rx={330} ry={44} fill="#e3e6e2"/>
          <ellipse cx={480 + i * 400} cy={560 - (i % 2) * 60} rx={260} ry={36} fill="#d6dad4"/>
        </g>
      ))}
      <path d="M-40 700 L1960 700" stroke="#6e7268" strokeWidth={4}/>
    </g>;
  }
  if (kind === 'baltic_sw') {
    // The open Baltic: water from y 694 to the frame's bottom edge.
    // NO actor is ever staged here — the sea fills the whole lower body.
    return <g>
      <path d="M-40 694 L1960 694 L1960 1080 L-40 1080 Z" fill={SEA_C}/>
      <path d="M-40 694 L1960 694 L1960 760 L-40 760 Z" fill={SEA_D} opacity={0.55}/>
      {Array.from({length: 9}, (_, i) => (
        <path key={i} d={`M${i * 230 - 70} ${800 + (i % 3) * 84} q60 -14 120 0`} stroke="#e8f2fa" strokeWidth={4.4} fill="none" opacity={0.7}/>
      ))}
      <path d="M-40 694 L1960 694" stroke="#e8f2fa" strokeWidth={5}/>
      {[300, 900, 1500].map((gx, i) => (
        <path key={i} d={`M${gx} ${180 + i * 40} q15 -12 30 0 q15 -12 30 0`} stroke={INK} strokeWidth={3.2} fill="none" opacity={0.7}/>
      ))}
      {/* a far shore, low on the horizon */}
      <path d="M-40 694 Q500 664 1020 682 Q1560 698 1960 684 L1960 694 L-40 694 Z" fill="#5d7a4a" opacity={0.8}/>
    </g>;
  }
  if (kind === 'frozen_sea_sw') {
    // The frozen Belts, winter 1658: the sea become a road. The ice IS
    // the ground from y700 down — the column stands and marches ON it.
    return <g>
      <rect x={-40} y={0} width={2000} height={700} fill="#b9c9d6"/>
      <path d="M-40 668 Q600 650 1200 664 Q1600 672 1960 660 L1960 700 L-40 700 Z" fill="#c8d8e4"/>
      <rect x={-40} y={700} width={2000} height={380} fill={ICE}/>
      {/* pressure ridges and cracks in the ice */}
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M${-40 + i * 60} ${790 + i * 96} L560 ${762 + i * 96} L1040 ${800 + i * 90} L1960 ${770 + i * 96}`} stroke="#a9c6da" strokeWidth={5} fill="none"/>
      ))}
      <path d="M300 1080 L560 880 L520 800 M1200 1080 L1100 920 L1180 830" stroke="#9dbfd8" strokeWidth={4} fill="none"/>
      {[240, 700, 1240, 1680].map((rx, i) => (
        <path key={i} d={`M${rx} 700 l26 -26 30 18 34 -22 28 30`} fill="#eef6fb" stroke="#b9d2e2" strokeWidth={3}/>
      ))}
      {/* a low Danish shore far off, and falling snow flecks */}
      <path d="M-40 668 Q700 640 1960 656 L1960 668 L-40 668 Z" fill="#7d94a6" opacity={0.7}/>
      {Array.from({length: 26}, (_, i) => (
        <circle key={i} cx={(i * 173) % 1960} cy={(i * 97) % 620 + 30} r={3.2} fill="#fff" opacity={0.75}/>
      ))}
    </g>;
  }
  if (kind === 'riga_sw') {
    // Riga on the Daugava: Hanseatic warehouse gables, the cathedral
    // spire, harbour water 694–790 and the quay below it.
    return <g>
      <path d="M-40 694 L1960 694 L1960 790 L-40 790 Z" fill={SEA_C}/>
      <path d="M-40 694 L1960 694" stroke="#e8f2fa" strokeWidth={4}/>
      {Array.from({length: 7}, (_, i) => (
        <path key={i} d={`M${i * 290 - 30} 744 q50 -12 100 0`} stroke="#e8f2fa" strokeWidth={3.6} fill="none" opacity={0.65}/>
      ))}
      {/* the warehouse row with its stepped gables */}
      {[300, 520, 740, 1180, 1400].map((hx, i) => (
        <g key={i}>
          <rect x={hx} y={520} width={180} height={174} fill={i % 2 ? '#c9863f' : '#b8a67e'} stroke={INK} strokeWidth={2.8}/>
          <path d={`M${hx} 520 L${hx + 34} 520 L${hx + 34} 492 L${hx + 68} 492 L${hx + 68} 466 L${hx + 90} 448 L${hx + 112} 466 L${hx + 112} 492 L${hx + 146} 492 L${hx + 146} 520 L${hx + 180} 520`} fill={i % 2 ? '#a96f31' : '#9a8a64'} stroke={INK} strokeWidth={2.6}/>
          <rect x={hx + 66} y={580} width={48} height={66} fill="#5d4630" stroke={INK} strokeWidth={2.2}/>
          <rect x={hx + 22} y={556} width={30} height={38} fill="#f7e3ac" stroke={INK} strokeWidth={2}/>
          <rect x={hx + 128} y={556} width={30} height={38} fill="#f7e3ac" stroke={INK} strokeWidth={2}/>
        </g>
      ))}
      {/* the cathedral spire */}
      <g>
        <rect x={990} y={540} width={80} height={154} fill="#b0563a" stroke={INK} strokeWidth={2.8}/>
        <path d="M982 540 L1030 402 L1078 540 Z" fill={DARK} stroke={INK} strokeWidth={2.6}/>
        <path d="M1030 376 L1030 402 M1021 390 L1039 390" stroke={INK} strokeWidth={3}/>
      </g>
      <rect x={-40} y={790} width={2000} height={14} fill={WOOD_D}/>
      {[460, 900, 1330, 1700].map((px, i) => (
        <rect key={i} x={px} y={700} width={12} height={90} fill={WOOD_D}/>
      ))}
    </g>;
  }
  if (kind === 'narva_sw') {
    // Narva, 1700: Hermann Castle's tall tower over the river, the
    // fortress walls, snow on the ground — the snowstorm's stage.
    return <g>
      <rect x={-40} y={0} width={2000} height={700} fill="#aebccb"/>
      <path d="M-40 700 L1960 700 L1960 760 L-40 760 Z" fill="#7d94a6"/>
      <path d="M-40 730 L1960 730" stroke="#dcebf5" strokeWidth={5}/>
      <g>
        <rect x={660} y={430} width={600} height={270} fill={STONE} stroke={INK} strokeWidth={3.2}/>
        {[700, 830, 960, 1090].map((mx, i) => (
          <path key={i} d={`M${mx} 430 l14 -26 14 26`} fill={STONE_D} stroke={INK} strokeWidth={2.2}/>
        ))}
        <rect x={700} y={520} width={60} height={84} fill="#8ec9ee" stroke={INK} strokeWidth={2.2}/>
        <rect x={1160} y={520} width={60} height={84} fill="#8ec9ee" stroke={INK} strokeWidth={2.2}/>
        <path d="M920 700 L920 580 Q920 548 960 548 Q1000 548 1000 580 L1000 700 Z" fill={DARK}/>
        {/* the Tall Hermann tower */}
        <rect x={1300} y={270} width={110} height={430} fill={STONE} stroke={INK} strokeWidth={3.2}/>
        <path d="M1292 270 L1355 178 L1418 270 Z" fill={DARK} stroke={INK} strokeWidth={2.8}/>
        <rect x={1336} y={330} width={38} height={58} fill="#f7c873" stroke={INK} strokeWidth={2.2}/>
        <rect x={1336} y={450} width={38} height={58} fill="#8ec9ee" stroke={INK} strokeWidth={2.2}/>
        <path d="M1355 178 L1355 140 M1345 154 L1365 154" stroke={INK} strokeWidth={3.2}/>
      </g>
      {/* snow ridges on the fortress and ground */}
      <path d="M660 430 L1260 430" stroke="#fff" strokeWidth={7}/>
      <path d="M-40 700 L1960 700" stroke="#fff" strokeWidth={6}/>
      {Array.from({length: 30}, (_, i) => (
        <circle key={i} cx={(i * 149) % 1960} cy={(i * 83) % 600 + 40} r={3.4} fill="#fff" opacity={0.8}/>
      ))}
    </g>;
  }
  if (kind === 'poltava_sw') {
    // Poltava, 1709: the Ukrainian steppe, a Russian redoubt's earthwork
    // in the middle distance, the town's dome far off, summer heat.
    return <g>
      <rect x={-40} y={0} width={2000} height={700} fill="#a8c4de"/>
      <path d="M-40 668 Q600 644 1200 662 Q1600 672 1960 658 L1960 700 L-40 700 Z" fill="#b5a558"/>
      {/* the redoubt: a square earthwork with a ditch */}
      <g>
        <path d="M700 668 L800 596 L1120 596 L1220 668 Z" fill="#8a6f42" stroke={INK} strokeWidth={3}/>
        <path d="M760 640 L830 604 L1090 604 L1160 640 Q960 622 760 640 Z" fill="#6e5638"/>
        <path d="M700 668 L1220 668" stroke="#54401f" strokeWidth={7}/>
        {[830, 960, 1090].map((px, i) => (
          <path key={i} d={`M${px} 596 L${px} 540`} stroke={INK} strokeWidth={4.4}/>
        ))}
        <path d="M830 540 L878 550 L830 562 Z" fill={RU_GREEN} stroke={INK} strokeWidth={2}/>
      </g>
      {/* the town dome far off */}
      <g opacity={0.85}>
        <rect x={1560} y={576} width={130} height={92} fill="#e8e2d2" stroke={INK} strokeWidth={2.4}/>
        <path d="M1570 576 Q1625 512 1680 576 Z" fill="#7fa56a" stroke={INK} strokeWidth={2.4}/>
        <path d="M1625 512 L1625 482 M1617 494 L1633 494" stroke={INK} strokeWidth={3}/>
      </g>
      {/* steppe grass strokes */}
      {Array.from({length: 22}, (_, i) => (
        <path key={i} d={`M${(i * 173) % 1900 + 20} ${880 + (i % 4) * 44} q8 -22 4 -40`} stroke="#8a7d3a" strokeWidth={3.4} fill="none" opacity={0.7}/>
      ))}
      <path d="M-40 700 L1960 700" stroke="#97894a" strokeWidth={4}/>
    </g>;
  }
  return null;
};
export const isSwedenBg = (k: string): k is SwedenBgKind => ['stockholm_sw', 'uppsala_sw', 'falun_sw', 'council_sw', 'breitenfeld_sw', 'lutzen_sw', 'baltic_sw', 'frozen_sea_sw', 'riga_sw', 'narva_sw', 'poltava_sw'].includes(k);
export const SWEDEN_GROUND: Partial<Record<SwedenBgKind, string>> = {
  stockholm_sw: '#9a7b52', uppsala_sw: '#86a860', falun_sw: '#7a6244', council_sw: '#54401f',
  breitenfeld_sw: '#a8a06a', lutzen_sw: '#8a8d84', baltic_sw: '#2f86c4', frozen_sea_sw: '#dcebf5',
  riga_sw: '#9a7b52', narva_sw: '#eef3f8', poltava_sw: '#b5a558',
};
