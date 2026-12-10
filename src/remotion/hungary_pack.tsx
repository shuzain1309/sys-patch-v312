import React from 'react';
import {INK} from './world';
import type {PropT} from './world';

// ── HUNGARY PACK (2026-12-04) ──────────────────────────────────────────────
// For "Why Was Hungary Once Three Times Bigger?" (Arpad c. 895 to Trianon
// 1920, with the modern coda). Device: THE MAP THAT SHRANK — the map_hu
// prop carries the story's state via p.t: 'basin' (the Carpathian Basin
// filled, c. 895) → 'kingdom' (Stephen's kingdom, 1000) → 'peak'
// (Matthias, c. 1490, the widest shape, down to the Adriatic) → 'split'
// (1541-1699: Royal Hungary gold in the west, Ottoman Hungary teal in the
// middle, Transylvania violet in the east — the geo library's own colours,
// so stage and map speak one language) → 'whole' (1686-1848, one colour
// again under the Habsburg crown) → 'empire' (1867, large again inside the
// Dual Monarchy, a second star at Budapest) → 'cut' (1920, the small
// Trianon shape inside the ghost of the old outline). Colours: Hungarian
// green (#2e7d46) and gold (#e8c14a); the Crown of St Stephen is the
// through-prop (crown_hu, with its famously bent cross, drawn from the
// real crown's documented shape). Every backdrop paints a FULL-FRAME BASE
// first (sky gradient + its HUNGARY_GROUND colour to y1080) — the
// Alexander black-scene lesson. Ground line for outdoor backdrops is
// y~700; actors stand at y990. ESZTERGOM / BUDA / PARLIAMENT: the Danube
// band runs 694-790 with the quay/shore below it (actors stand on the
// shore, never in the river). No vessel is staged in this production, so
// no waterline staging arises. ANIMALS: horse_hu is the only animal. Its
// body is ONE filled path in the Alexander pack's approved HorseBody
// construction (single closed silhouette, legs as stroked lines, the
// belly the path's own solid underside — inspected 2026-12-04: no
// ellipse, no flipped stomach, no void). The kit's old horse ellipse blob
// is NOT used anywhere.

const HU_GREEN = '#2e7d46', HU_GREEN_D = '#1f5c32';
const GOLD = '#e8c14a', GOLD_D = '#b8932e';
const WOOD = '#7a6248', WOOD_D = '#5d4630', PARCH = '#e8d5a8', PARCH_D = '#c9ae74';
const STONE = '#9aa0a4', STONE_D = '#6e7478';
const STEEL = '#9aa2ac', STEEL_D = '#6e767f', DARK = '#33302c';
const RIVER = '#2f86c4';
const ROYAL = '#d9a441', OTTOMAN = '#1f6f6b', TRANSY = '#7a5aa0', BRICK = '#a34a38';
const HU_RED = '#b03a2e';

// ── PROPS ───────────────────────────────────────────────────────────────────
export const HungaryProp: React.FC<{p: PropT; f: number; d?: number; seed: string}> = ({p}) => {
  if (p.k === 'map_hu') {
    // THE DEVICE: the kingdom drawn on a parchment board, state by state.
    // One simplified kingdom silhouette; the states change its width, its
    // colouring and, at the end, leave only the small Trianon shape inside
    // the ghost outline of the whole.
    const st = p.t ?? 'basin';
    const W: Record<string, number> = {basin: 300, kingdom: 262, peak: 330, split: 320, whole: 320, empire: 330, cut: 330};
    const w = W[st] ?? 300;
    const sea = st === 'peak' || st === 'empire';   // reaches the Adriatic
    const path = `M${-w} -110 Q${-w + 26} -196 ${-w / 2} -218 Q0 -238 ${w / 2} -224 Q${w - 18} -214 ${w} -148 Q${w + 8} ${sea ? -18 : -66} ${w - 38} ${sea ? 16 : -30} Q0 ${sea ? 38 : 26} ${-w + 38} ${sea ? 12 : -34} Q${-w - 6} -60 ${-w} -110 Z`;
    return <g>
      <ellipse cx={0} cy={5} rx={330} ry={12} fill="#000" opacity={0.16}/>
      <path d="M-215 0 L-182 -48 M215 0 L182 -48" stroke={WOOD_D} strokeWidth={13} strokeLinecap="round"/>
      <rect x={-302} y={-308} width={604} height={268} rx={10} fill={PARCH} stroke={WOOD_D} strokeWidth={10}/>
      <rect x={-302} y={-308} width={604} height={268} rx={10} fill="none" stroke={HU_GREEN_D} strokeWidth={2.6}/>
      {/* the Adriatic at the board's bottom-left corner, once the kingdom reaches it */}
      {sea && <path d="M-302 -40 L-196 -40 Q-238 -76 -226 -118 L-302 -128 Z" fill={RIVER} opacity={0.85}/>}
      {st === 'split' ? <g>
        <path d={path} fill={ROYAL} stroke={INK} strokeWidth={3} transform="translate(0,-6)" clipPath="inset(0 66% 0 0)"/>
        <path d={path} fill={OTTOMAN} stroke={INK} strokeWidth={3} transform="translate(0,-6)" clipPath="inset(0 33% 0 33%)"/>
        <path d={path} fill={TRANSY} stroke={INK} strokeWidth={3} transform="translate(0,-6)" clipPath="inset(0 0 0 66%)"/>
        <path d={path} fill="none" stroke={INK} strokeWidth={3} transform="translate(0,-6)"/>
      </g> : st === 'cut' ? <g>
        <path d={path} fill="none" stroke={HU_GREEN_D} strokeWidth={3.4} strokeDasharray="10 8" transform="translate(0,-6)" opacity={0.75}/>
        <path d="M-104 -128 Q-60 -168 0 -172 Q64 -170 104 -140 Q112 -104 84 -84 Q0 -66 -84 -82 Q-110 -100 -104 -128 Z" fill={HU_GREEN} stroke={INK} strokeWidth={3} transform="translate(0,-6)"/>
      </g> : <path d={path} fill={HU_GREEN} stroke={INK} strokeWidth={3} transform="translate(0,-6)"/>}
      {/* Buda's gold star, once the kingdom exists */}
      {st !== 'basin' && <path d="M-30 -168 l4.4 9 9.8 1.4 -7.1 6.9 1.7 9.7 -8.8 -4.6 -8.8 4.6 1.7 -9.7 -7.1 -6.9 9.8 -1.4 Z" fill={GOLD} stroke={INK} strokeWidth={1.6}/>}
      {/* the Adriatic star at the peak / in the Dual Monarchy */}
      {sea && <path d="M-238 -84 l4.4 9 9.8 1.4 -7.1 6.9 1.7 9.7 -8.8 -4.6 -8.8 4.6 1.7 -9.7 -7.1 -6.9 9.8 -1.4 Z" fill={GOLD} stroke={INK} strokeWidth={1.6} opacity={0.9}/>}
    </g>;
  }
  if (p.k === 'crown_hu') {
    // The Crown of St Stephen: the gold band with its enamel plates, the
    // two crossing arches, and the cross on top BENT to one side — the
    // real crown's documented, famous detail. Drawn so it RESTS on the
    // cushion or table it is staged with — never in the air.
    return <g>
      <ellipse cx={0} cy={5} rx={128} ry={9} fill="#000" opacity={0.16}/>
      {/* the crossing arches */}
      <path d="M-72 -40 Q-64 -128 0 -142 Q64 -128 72 -40" fill="none" stroke={GOLD_D} strokeWidth={13}/>
      <path d="M-72 -40 Q0 -104 72 -40" fill="none" stroke={GOLD_D} strokeWidth={10} opacity={0.85}/>
      {/* the bent cross */}
      <g transform="rotate(14 0 -158)">
        <path d="M0 -142 L0 -176 M-11 -166 L11 -166" stroke={GOLD_D} strokeWidth={6} strokeLinecap="round"/>
        <circle cx={0} cy={-180} r={5} fill={GOLD} stroke={INK} strokeWidth={1.6}/>
      </g>
      {/* the band with its enamel plates and pearls */}
      <path d="M-84 -40 L84 -40 L76 2 L-76 2 Z" fill={GOLD} stroke={INK} strokeWidth={3.2}/>
      {[-56, -28, 0, 28, 56].map((cx, i) => (
        <rect key={i} x={cx - 10} y={-34} width={20} height={28} rx={3} fill={i % 2 ? HU_GREEN : HU_RED} stroke={INK} strokeWidth={1.8}/>
      ))}
      {[-70, -42, -14, 14, 42, 70].map((cx, i) => (
        <circle key={i} cx={cx} cy={-46} r={4.4} fill="#fff" stroke={INK} strokeWidth={1.4} opacity={0.92}/>
      ))}
      {/* the hanging chains at the sides */}
      {[-84, 84].map((cx, i) => (
        <g key={i}>
          <path d={`M${cx} -38 L${cx + (i ? 8 : -8)} -6`} stroke={GOLD_D} strokeWidth={3.4}/>
          <circle cx={cx + (i ? 10 : -10)} cy={0} r={5} fill={GOLD} stroke={INK} strokeWidth={1.6}/>
        </g>
      ))}
    </g>;
  }
  if (p.k === 'treaty_hu') {
    // A treaty document (the Golden Bull's charter form / the Trianon
    // document): parchment, ruled lines, a hanging seal — drawn flat so
    // it RESTS on the table it is staged with. t:'bull' gives the golden
    // seal of 1222; the default is the plain 1920 document.
    const bull = p.t === 'bull';
    return <g>
      <rect x={-118} y={-64} width={236} height={66} rx={4} fill={PARCH} stroke={INK} strokeWidth={3} transform="rotate(-2)"/>
      {[-44, -28, -12].map((ly, i) => (
        <path key={i} d={`M-96 ${ly} L${i === 2 ? 30 : 92} ${ly - 3}`} stroke={PARCH_D} strokeWidth={4} strokeLinecap="round"/>
      ))}
      <path d="M52 -8 L62 20" stroke={GOLD_D} strokeWidth={3.2}/>
      <circle cx={64} cy={32} r={16} fill={bull ? GOLD : HU_RED} stroke={INK} strokeWidth={2.6}/>
      {bull && <path d="M54 32 L74 32 M64 22 L64 42" stroke={GOLD_D} strokeWidth={3}/>}
    </g>;
  }
  if (p.k === 'sabre_hu') {
    // A Magyar sabre: a curved single-edged blade, point down, RESTING
    // against a wall — its tip touches the ground at the origin.
    return <g>
      <ellipse cx={0} cy={4} rx={70} ry={8} fill="#000" opacity={0.15}/>
      <path d="M0 0 Q-16 -110 6 -208 L16 -204 Q2 -108 12 -4 Z" fill={STEEL} stroke={INK} strokeWidth={2.8}/>
      <path d="M6 -208 L6 -238" stroke={DARK} strokeWidth={11} strokeLinecap="round"/>
      <path d="M-14 -216 Q8 -228 22 -214" stroke={GOLD_D} strokeWidth={6} fill="none" strokeLinecap="round"/>
      <circle cx={6} cy={-246} r={8} fill={GOLD_D} stroke={INK} strokeWidth={2.2}/>
    </g>;
  }
  if (p.k === 'poem_hu') {
    // Petofi's verses, March 1848: a printed sheet with dense lines of
    // verse and a bold title bar — drawn flat so it RESTS on the table
    // or in the hand's place on the desk. No readable text is drawn (the
    // kit's rule): lines and a title bar only.
    return <g>
      <rect x={-96} y={-128} width={192} height={132} rx={4} fill="#f2ead8" stroke={INK} strokeWidth={3} transform="rotate(-1.5)"/>
      <rect x={-72} y={-112} width={144} height={16} fill={HU_RED} opacity={0.85}/>
      {[-76, -58, -40, -22].map((ly, i) => (
        <path key={i} d={`M-70 ${ly} L${i === 3 ? 6 : 66} ${ly - 2}`} stroke={PARCH_D} strokeWidth={4.5} strokeLinecap="round"/>
      ))}
      <path d="M-70 -2 L40 -4" stroke={PARCH_D} strokeWidth={4.5} strokeLinecap="round"/>
    </g>;
  }
  if (p.k === 'horse_hu') {
    // The Magyar horse, built on the Alexander pack's approved HorseBody
    // construction: ONE filled body path (its underside is the path's own
    // solid belly curve — no ellipse, no flipped stomach, no void), legs
    // as stroked lines, head and neck in the same silhouette. Inspected
    // 2026-12-04 against the Alexander source before use.
    // t:'magyar' adds the red saddle cloth with white and green trim.
    const coat = '#6e5136', mane = '#3a2c1c';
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
      {p.t === 'magyar' && <g>
        <path d="M-44 -218 L58 -220 L50 -148 L-36 -146 Z" fill={HU_RED} stroke={INK} strokeWidth={3}/>
        <path d="M-44 -218 L58 -220 L56 -200 L-42 -198 Z" fill="#f2ead8"/>
        <path d="M-40 -166 L54 -168 L50 -148 L-36 -146 Z" fill={HU_GREEN}/>
        <rect x={-50} y={-224} width={114} height={10} fill={WOOD_D} stroke={INK} strokeWidth={2}/>
      </g>}
    </g>;
  }
  return null;
};
export const HUNGARY_PROPS = ['map_hu', 'crown_hu', 'treaty_hu', 'sabre_hu', 'poem_hu', 'horse_hu'];
export const isHungaryProp = (k: string) => HUNGARY_PROPS.includes(k);

// ── BACKDROPS ───────────────────────────────────────────────────────────────
export type HungaryBgKind = 'puszta_in' | 'esztergom_in' | 'buda_in' | 'eger_in' | 'mohacs_in' | 'transylvania_in' | 'parliament_in' | 'trianon_in';
export const HungaryBg: React.FC<{bg: HungaryBgKind; f: number; cx: number; seed: string}> = (props) => (
  <g>
    <defs>
      <linearGradient id="hu-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#8ec3e8"/>
        <stop offset="100%" stopColor="#f2e6c4"/>
      </linearGradient>
    </defs>
    <rect x={-40} y={0} width={2000} height={700} fill="url(#hu-sky)"/>
    <rect x={-40} y={700} width={2000} height={380} fill={HUNGARY_GROUND[props.bg] ?? '#c9b690'}/>
    <HungaryArt {...props}/>
  </g>
);
const HungaryArt: React.FC<{bg: HungaryBgKind; f: number; cx: number; seed: string}> = ({bg: kind}) => {
  if (kind === 'puszta_in') {
    // The Great Plain: an endless flat horizon, the sweep well (the
    // gemeskut of the puszta), a distant farmstead and a mirage line of
    // trees. The horsemen's home.
    return <g>
      <circle cx={1560} cy={210} r={64} fill="#f7d774" opacity={0.8}/>
      <path d="M-40 700 L1960 700 L1960 668 Q1000 640 -40 672 Z" fill="#a8bf6a"/>
      {/* the sweep well */}
      <g>
        <path d="M420 690 L470 470 L520 690" stroke={WOOD_D} strokeWidth={13} fill="none"/>
        <path d="M470 470 L640 560" stroke={WOOD_D} strokeWidth={9}/>
        <path d="M640 560 L640 640" stroke={WOOD_D} strokeWidth={5}/>
        <rect x={622} y={640} width={36} height={26} fill={WOOD} stroke={INK} strokeWidth={2.2}/>
        <rect x={400} y={676} width={140} height={18} fill={STONE_D} stroke={INK} strokeWidth={2.2}/>
        <path d="M470 470 L330 545" stroke={WOOD_D} strokeWidth={7}/>
        <rect x={318} y={530} width={26} height={44} fill={STONE} stroke={INK} strokeWidth={2}/>
      </g>
      {/* a distant farmstead, low on the horizon */}
      <g>
        <rect x={1330} y={618} width={170} height={56} fill="#e8ddc2" stroke={INK} strokeWidth={2.4}/>
        <path d="M1318 618 L1415 572 L1512 618 Z" fill="#a34a38" stroke={INK} strokeWidth={2.4}/>
        <rect x={1396} y={634} width={34} height={40} fill={WOOD_D}/>
      </g>
      {/* mirage trees on the horizon */}
      {[180, 900, 1120, 1720].map((tx, i) => (
        <ellipse key={i} cx={tx} cy={656} rx={64} ry={22} fill={HU_GREEN_D} opacity={0.55}/>
      ))}
      {/* grass tufts in the foreground */}
      {[240, 760, 1240, 1660].map((tx, i) => (
        <path key={i} d={`M${tx} 800 q6 -34 14 -44 M${tx + 18} 802 q-2 -30 -12 -42 M${tx + 36} 800 q8 -26 20 -36`} stroke={HU_GREEN_D} strokeWidth={4} fill="none" opacity={0.6}/>
      ))}
    </g>;
  }
  if (kind === 'esztergom_in') {
    // Esztergom: the basilica on its hill over the Danube — the great
    // green dome and colonnade above the river. The Danube band runs
    // 694-790; the near shore below it is where the actors stand.
    return <g>
      <path d="M-40 700 Q400 440 900 420 Q1500 420 1960 560 L1960 700 L-40 700 Z" fill="#7a9a58"/>
      <g>
        {/* the basilica block */}
        <rect x={700} y={380} width={520} height={130} fill="#ddd2b8" stroke={INK} strokeWidth={3}/>
        {/* the colonnade */}
        {[730, 790, 850, 1070, 1130, 1190].map((cx, i) => (
          <rect key={i} x={cx} y={404} width={20} height={82} fill="#efe8d2" stroke={INK} strokeWidth={1.8}/>
        ))}
        {/* the great dome */}
        <path d="M856 380 Q960 236 1064 380 Z" fill={HU_GREEN} stroke={INK} strokeWidth={3}/>
        <rect x={936} y={252} width={48} height={34} fill="#ddd2b8" stroke={INK} strokeWidth={2.4}/>
        <path d="M960 226 L960 252 M950 238 L970 238" stroke={INK} strokeWidth={4}/>
        {/* the side towers */}
        {[668, 1204].map((tx, i) => (
          <g key={i}>
            <rect x={tx} y={330} width={52} height={180} fill="#d3c6a6" stroke={INK} strokeWidth={2.6}/>
            <path d={`M${tx - 5} 330 L${tx + 26} 282 L${tx + 57} 330 Z`} fill={HU_GREEN_D} stroke={INK} strokeWidth={2.4}/>
          </g>
        ))}
      </g>
      {/* castle walls running down the hill */}
      <path d="M520 540 L706 470 M1214 480 L1420 560" stroke={STONE_D} strokeWidth={15} strokeLinecap="round"/>
      {/* the Danube */}
      <path d="M-40 694 L1960 694 L1960 790 L-40 790 Z" fill={RIVER}/>
      <path d="M-40 694 L1960 694" stroke="#e8f2fa" strokeWidth={4}/>
      {Array.from({length: 7}, (_, i) => (
        <path key={i} d={`M${i * 290 - 40} 744 q50 -12 100 0`} stroke="#e8f2fa" strokeWidth={3.6} fill="none" opacity={0.6}/>
      ))}
      <rect x={-40} y={790} width={2000} height={14} fill={WOOD_D}/>
    </g>;
  }
  if (kind === 'buda_in') {
    // Buda: the castle palace along the hill over the Danube, the long
    // baroque block and its green dome, the walls falling to the river.
    // The Danube band runs 694-790; actors stand on the quay below it.
    return <g>
      <path d="M-40 700 Q500 470 1100 450 Q1600 450 1960 580 L1960 700 L-40 700 Z" fill="#6d8a50"/>
      <g>
        <rect x={520} y={430} width={880} height={120} fill="#e3d7ba" stroke={INK} strokeWidth={3}/>
        <path d="M508 430 L1412 430 L1350 388 L570 388 Z" fill="#7a4a38" stroke={INK} strokeWidth={2.8}/>
        {/* the dome at the centre */}
        <path d="M896 388 Q960 300 1024 388 Z" fill={HU_GREEN} stroke={INK} strokeWidth={2.8}/>
        <path d="M960 282 L960 302 M951 292 L969 292" stroke={INK} strokeWidth={3.6}/>
        {/* the palace windows */}
        {Array.from({length: 11}, (_, i) => (
          <rect key={i} x={556 + i * 76} y={462} width={30} height={46} fill="#8ec9ee" stroke={INK} strokeWidth={1.8}/>
        ))}
        {/* the terrace wall and the walls to the river */}
        <rect x={480} y={550} width={960} height={22} fill={STONE} stroke={INK} strokeWidth={2.4}/>
        <path d="M560 572 L520 694 M1360 572 L1400 694" stroke={STONE_D} strokeWidth={16}/>
      </g>
      {/* the Danube */}
      <path d="M-40 694 L1960 694 L1960 790 L-40 790 Z" fill={RIVER}/>
      <path d="M-40 694 L1960 694" stroke="#e8f2fa" strokeWidth={4}/>
      {Array.from({length: 7}, (_, i) => (
        <path key={i} d={`M${i * 290 - 40} 744 q50 -12 100 0`} stroke="#e8f2fa" strokeWidth={3.6} fill="none" opacity={0.6}/>
      ))}
      <rect x={-40} y={790} width={2000} height={14} fill={WOOD_D}/>
    </g>;
  }
  if (kind === 'eger_in') {
    // Eger, 1552: the border castle on its hill — long curtain walls, the
    // great bastions, the gate tower, the town's rooftops below.
    return <g>
      <path d="M-40 700 Q500 500 1000 486 Q1500 500 1960 580 L1960 700 L-40 700 Z" fill="#86a860"/>
      <g>
        <rect x={480} y={470} width={960} height={130} fill={STONE} stroke={INK} strokeWidth={3.2}/>
        {Array.from({length: 10}, (_, i) => (
          <rect key={i} x={506 + i * 94} y={470} width={26} height={38} fill={STONE} stroke={INK} strokeWidth={2}/>
        ))}
        {/* the two great bastions */}
        {[400, 1400].map((bx, i) => (
          <path key={i} d={`M${bx} 600 L${bx + 30} 486 L${bx + 110} 486 L${bx + 140} 600 Z`} fill={STONE_D} stroke={INK} strokeWidth={2.8}/>
        ))}
        {/* the gate tower */}
        <rect x={896} y={380} width={128} height={220} fill="#a8adb2" stroke={INK} strokeWidth={3}/>
        <path d="M886 380 L960 322 L1034 380 Z" fill={DARK} stroke={INK} strokeWidth={2.8}/>
        <path d="M928 600 L928 512 Q960 488 992 512 L992 600 Z" fill={DARK} stroke={INK} strokeWidth={2.4}/>
        {/* the captain's banner on the tower: red, white and green */}
        <path d="M960 322 L960 272" stroke={INK} strokeWidth={3.4}/>
        <g>
          <rect x={960} y={272} width={64} height={13} fill={HU_RED}/>
          <rect x={960} y={285} width={64} height={13} fill="#f2ead8"/>
          <rect x={960} y={298} width={64} height={13} fill={HU_GREEN}/>
        </g>
        {[580, 720, 1120, 1260].map((wx, i) => (
          <path key={i} d={`M${wx} 566 L${wx} 512 Q${wx + 15} 498 ${wx + 30} 512 L${wx + 30} 566 Z`} fill="#5d4630" stroke={INK} strokeWidth={2}/>
        ))}
      </g>
      {/* the town's rooftops at the hill's foot */}
      {[140, 1560].map((hx, i) => (
        <g key={i}>
          <rect x={hx} y={606} width={150} height={86} fill="#c9863f" stroke={INK} strokeWidth={2.6}/>
          <path d={`M${hx - 10} 606 L${hx + 75} 552 L${hx + 160} 606 Z`} fill={WOOD_D} stroke={INK} strokeWidth={2.4}/>
        </g>
      ))}
    </g>;
  }
  if (kind === 'mohacs_in') {
    // Mohacs, 1526: the open field — flat ground to a distant forest
    // line, the Danube shimmering far to the east, a wagon camp at the
    // edge. One scene's ground; the battle itself is told on the map.
    return <g>
      <path d="M-40 700 L1960 700 L1960 640 Q1000 612 -40 646 Z" fill="#7fa56a"/>
      {/* the distant forest line */}
      {[120, 300, 520, 1480, 1680, 1840].map((tx, i) => (
        <ellipse key={i} cx={tx} cy={628} rx={110} ry={34} fill={HU_GREEN_D} opacity={0.7}/>
      ))}
      {/* the Danube shimmer, far east */}
      <path d="M1700 660 Q1830 640 1960 656 L1960 700 L1700 700 Z" fill={RIVER} opacity={0.75}/>
      {/* a wagon of the camp, at the field's edge */}
      <g>
        <rect x={240} y={596} width={190} height={66} fill={WOOD} stroke={INK} strokeWidth={2.6}/>
        <path d="M232 596 Q335 540 438 596 Z" fill="#e8ddc2" stroke={INK} strokeWidth={2.4}/>
        <circle cx={282} cy={676} r={26} fill={WOOD_D} stroke={INK} strokeWidth={2.4}/>
        <circle cx={392} cy={676} r={26} fill={WOOD_D} stroke={INK} strokeWidth={2.4}/>
      </g>
      {/* grass tufts */}
      {[700, 1000, 1300].map((tx, i) => (
        <path key={i} d={`M${tx} 810 q6 -34 14 -44 M${tx + 18} 812 q-2 -30 -12 -42`} stroke={HU_GREEN_D} strokeWidth={4} fill="none" opacity={0.55}/>
      ))}
    </g>;
  }
  if (kind === 'transylvania_in') {
    // A Transylvanian fortified church town: the church inside its thick
    // ring wall with towers, Saxon village roofs below, the Carpathian
    // ridge behind everything.
    return <g>
      {/* the Carpathian ridge */}
      <path d="M-40 560 L240 330 L430 470 L700 280 L960 480 L1240 300 L1500 470 L1740 340 L1960 520 L1960 700 L-40 700 Z" fill="#8a9a7a"/>
      <path d="M700 280 L770 340 L640 348 Z M1240 300 L1306 356 L1180 362 Z" fill="#eef3f8" opacity={0.85}/>
      <path d="M-40 700 Q600 580 1100 606 Q1600 626 1960 590 L1960 700 L-40 700 Z" fill="#7fa56a"/>
      <g>
        {/* the ring wall */}
        <path d="M620 640 L620 520 Q960 470 1300 520 L1300 640 Z" fill={STONE} stroke={INK} strokeWidth={3}/>
        {/* the wall towers */}
        {[600, 1246].map((tx, i) => (
          <g key={i}>
            <rect x={tx} y={440} width={54} height={170} fill="#a8adb2" stroke={INK} strokeWidth={2.6}/>
            <path d={`M${tx - 6} 440 L${tx + 27} 388 L${tx + 60} 440 Z`} fill={DARK} stroke={INK} strokeWidth={2.4}/>
          </g>
        ))}
        {/* the church inside the wall */}
        <rect x={830} y={470} width={260} height={120} fill="#ddd2b8" stroke={INK} strokeWidth={2.8}/>
        <path d="M818 470 L960 404 L1102 470 Z" fill="#7a4a38" stroke={INK} strokeWidth={2.6}/>
        <rect x={928} y={330} width={64} height={130} fill="#d3c6a6" stroke={INK} strokeWidth={2.6}/>
        <path d="M920 330 L960 272 L1000 330 Z" fill={DARK} stroke={INK} strokeWidth={2.4}/>
        <path d="M960 246 L960 272 M951 259 L969 259" stroke={INK} strokeWidth={3.6}/>
        <path d="M946 540 L946 492 Q960 480 974 492 L974 540 Z" fill={WOOD_D} stroke={INK} strokeWidth={2}/>
      </g>
      {/* Saxon village roofs at the wall's foot */}
      {[240, 1420].map((hx, i) => (
        <g key={i}>
          <rect x={hx} y={610} width={160} height={82} fill="#e8ddc2" stroke={INK} strokeWidth={2.6}/>
          <path d={`M${hx - 10} 610 L${hx + 80} 550 L${hx + 170} 610 Z`} fill="#a34a38" stroke={INK} strokeWidth={2.4}/>
          <rect x={hx + 58} y={640} width={36} height={52} fill={WOOD_D}/>
        </g>
      ))}
    </g>;
  }
  if (kind === 'parliament_in') {
    // Budapest: the Parliament on the Danube — the long neo-Gothic facade,
    // the great dome, the spires, the river in front. The Danube band runs
    // 694-790; actors stand on the quay below it.
    return <g>
      <g>
        <rect x={300} y={470} width={1320} height={150} fill="#e8dfca" stroke={INK} strokeWidth={3}/>
        {/* the great dome */}
        <path d="M856 470 Q960 268 1064 470 Z" fill="#8a4b3a" stroke={INK} strokeWidth={3}/>
        <path d="M960 226 L960 268 M950 244 L970 244" stroke={INK} strokeWidth={4}/>
        <rect x={940} y={262} width={40} height={30} fill="#e8dfca" stroke={INK} strokeWidth={2.2}/>
        {/* the spires along the facade */}
        {[330, 560, 1300, 1530].map((tx, i) => (
          <g key={i}>
            <rect x={tx} y={400} width={34} height={220} fill="#ded2b4" stroke={INK} strokeWidth={2.4}/>
            <path d={`M${tx - 5} 400 L${tx + 17} 330 L${tx + 39} 400 Z`} fill="#8a4b3a" stroke={INK} strokeWidth={2.2}/>
          </g>
        ))}
        {/* the arched windows in two rows */}
        {Array.from({length: 12}, (_, i) => (
          <path key={i} d={`M${420 + i * 92} 560 L${420 + i * 92} 512 Q${420 + i * 92 + 16} 496 ${420 + i * 92 + 32} 512 L${420 + i * 92 + 32} 560 Z`} fill="#8ec9ee" stroke={INK} strokeWidth={1.7}/>
        ))}
        {Array.from({length: 12}, (_, i) => (
          <rect key={'b' + i} x={424 + i * 92} y={578} width={24} height={30} fill="#8ec9ee" stroke={INK} strokeWidth={1.5}/>
        ))}
        {/* the terrace and the quay wall */}
        <rect x={280} y={620} width={1360} height={20} fill={STONE} stroke={INK} strokeWidth={2.4}/>
      </g>
      {/* the Danube */}
      <path d="M-40 694 L1960 694 L1960 790 L-40 790 Z" fill={RIVER}/>
      <path d="M-40 694 L1960 694" stroke="#e8f2fa" strokeWidth={4}/>
      {Array.from({length: 7}, (_, i) => (
        <path key={i} d={`M${i * 290 - 40} 744 q50 -12 100 0`} stroke="#e8f2fa" strokeWidth={3.6} fill="none" opacity={0.6}/>
      ))}
      <rect x={-40} y={790} width={2000} height={14} fill={WOOD_D}/>
    </g>;
  }
  if (kind === 'trianon_in') {
    // The Trianon chamber, 1920: a palace room — tall windows, a
    // chandelier, and the long treaty table whose top edge sits at
    // y 892 (the document RESTS on it).
    return <g>
      <rect x={-40} y={0} width={2000} height={700} fill="#c9bda6"/>
      <rect x={-40} y={120} width={2000} height={10} fill={GOLD_D} opacity={0.5}/>
      <rect x={-40} y={330} width={2000} height={10} fill={GOLD_D} opacity={0.5}/>
      {[260, 860, 1460].map((wx, i) => (
        <g key={i}>
          <path d={`M${wx} 430 L${wx} 160 Q${wx + 55} 122 ${wx + 110} 160 L${wx + 110} 430 Z`} fill="#f7e3ac" stroke={INK} strokeWidth={3}/>
          <path d={`M${wx + 55} 132 L${wx + 55} 430 M${wx} 290 L${wx + 110} 290`} stroke={INK} strokeWidth={2.4}/>
        </g>
      ))}
      {/* the chandelier */}
      <g>
        <path d="M960 0 L960 90" stroke={INK} strokeWidth={4}/>
        <path d="M860 150 Q960 104 1060 150" stroke={GOLD_D} strokeWidth={6} fill="none"/>
        {[876, 928, 992, 1044].map((cx, i) => (
          <ellipse key={i} cx={cx} cy={140 - Math.abs(i - 1.5) * 10} rx={8} ry={13} fill={GOLD}/>
        ))}
      </g>
      {/* the long table: top edge y 892 */}
      <rect x={240} y={892} width={1440} height={26} fill={WOOD_D} stroke={INK} strokeWidth={2.6}/>
      <rect x={290} y={918} width={34} height={120} fill={WOOD_D}/>
      <rect x={1596} y={918} width={34} height={120} fill={WOOD_D}/>
      {/* candles on the table */}
      {[420, 1500].map((cx, i) => (
        <g key={i}>
          <rect x={cx} y={856} width={12} height={36} fill="#f2ead8" stroke={INK} strokeWidth={1.8}/>
          <ellipse cx={cx + 6} cy={844} rx={7} ry={12} fill={GOLD}/>
        </g>
      ))}
    </g>;
  }
  return null;
};
export const isHungaryBg = (k: string): k is HungaryBgKind => ['puszta_in', 'esztergom_in', 'buda_in', 'eger_in', 'mohacs_in', 'transylvania_in', 'parliament_in', 'trianon_in'].includes(k);
export const HUNGARY_GROUND: Partial<Record<HungaryBgKind, string>> = {
  puszta_in: '#b5c46e', esztergom_in: '#9a7b52', buda_in: '#9a7b52', eger_in: '#8a7a52',
  mohacs_in: '#86a860', transylvania_in: '#7a9a58', parliament_in: '#9a7b52', trianon_in: '#54401f',
};
