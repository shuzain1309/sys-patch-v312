import React from 'react';
import {INK} from './world';
import type {PropT} from './world';

// ── LITHUANIA PACK (2026-12-04) ────────────────────────────────────────────
// For "Why Was Lithuania Once the Largest Country in Europe?" (the pagan
// tribes to the Union of Lublin, 1253-1569, with the 1795-1990 coda).
// Device: THE GRAND DUCHY — the duchy_in prop carries the story's state via
// p.t: 'strip' (a forest strip on the Baltic, c. 1250) → 'kingdom'
// (Mindaugas, 1253) → 'capital' (Gediminas's Vilnius, 1323) → 'east' (the
// quiet conquest of the Rus lands, 1360s-1380s) → 'peak' (Vytautas, c.
// 1430, Baltic to Black Sea) → 'union' (Lublin 1569, the eastern half of
// one Commonwealth). Colours: Lithuanian forest green (#2e6b34) and gold
// (#e8c14a); the Teutonic Order white and black (#e8e2d2 / #33302c); the
// Rus lands russet (#a05a2c); Poland crimson (#a33327) — the geo library's
// own family, so stage and map speak one language. Every backdrop paints a
// FULL-FRAME BASE first (sky gradient + its LITHUANIA_GROUND colour to
// y1080) — the Alexander black-scene lesson. Ground line for outdoor
// backdrops is y~700; actors stand at y990. TRAKAI: the lake band runs
// 694-790 with the shore below it (actors stand on the shore, never in the
// lake). No vessel is staged in this production, so no waterline staging
// arises. ANIMALS: horse_lt is the only animal. Its body is ONE filled
// path in the Alexander pack's approved HorseBody construction (single
// closed silhouette, legs as stroked lines, the belly the path's own solid
// underside — inspected 2026-12-04: no ellipse, no flipped stomach, no
// void). The kit's old horse ellipse blob is NOT used anywhere. The iron
// wolf of the Gediminas legend is told in narration only, never staged.

const LT_GREEN = '#2e6b34', LT_GREEN_D = '#1f4d24';
const GOLD = '#e8c14a', GOLD_D = '#b8932e';
const WOOD = '#7a6248', WOOD_D = '#5d4630', PARCH = '#e8d5a8', PARCH_D = '#c9ae74';
const STONE = '#9aa0a4', STONE_D = '#6e7478';
const STEEL = '#9aa2ac', STEEL_D = '#6e767f', DARK = '#33302c';
const SEA_C = '#2f86c4', SEA_D = '#256fa5';
const ORD_W = '#e8e2d2', RUSSET = '#a05a2c', PL_CRIM = '#a33327', BRICK = '#a34a38';

// ── PROPS ───────────────────────────────────────────────────────────────────
export const LithuaniaProp: React.FC<{p: PropT; f: number; d?: number; seed: string}> = ({p}) => {
  if (p.k === 'duchy_in') {
    // THE DEVICE: the Grand Duchy drawn on a parchment board, growing state
    // by state. The silhouette is a simplified duchy outline that widens
    // eastward and finally runs down to the Black Sea at the peak; at
    // 'union' the western half is overpainted in Polish crimson.
    const st = p.t ?? 'strip';
    const W: Record<string, number> = {strip: 120, kingdom: 168, capital: 210, east: 300, peak: 356, union: 356};
    const w = W[st] ?? 120;
    const sea = st === 'peak' || st === 'union';   // reaches the Black Sea
    const path = `M${-w} -120 Q${-w + 30} -210 ${-w / 2} -232 Q0 -252 ${w / 2} -238 Q${w - 20} -228 ${w} -160 Q${w + 8} ${sea ? -30 : -80} ${w - 40} ${sea ? 6 : -44} Q0 ${sea ? 26 : -20} ${-w + 40} ${sea ? 2 : -48} Q${-w - 6} -70 ${-w} -120 Z`;
    return <g>
      <ellipse cx={0} cy={5} rx={330} ry={12} fill="#000" opacity={0.16}/>
      <path d="M-215 0 L-182 -48 M215 0 L182 -48" stroke={WOOD_D} strokeWidth={13} strokeLinecap="round"/>
      <rect x={-302} y={-308} width={604} height={268} rx={10} fill={PARCH} stroke={WOOD_D} strokeWidth={10}/>
      <rect x={-302} y={-308} width={604} height={268} rx={10} fill="none" stroke={LT_GREEN_D} strokeWidth={2.6}/>
      {/* the Baltic at the board's top-left, the Black Sea at its foot at the peak */}
      <path d="M-302 -308 L-150 -308 Q-196 -252 -176 -196 L-302 -176 Z" fill={SEA_C} opacity={0.85}/>
      {sea && <path d="M60 -40 Q180 -58 302 -34 L302 -40 L60 -40 Z" fill={SEA_C} opacity={0.0}/>}
      {sea && <path d="M96 -42 Q210 -20 302 -44 L302 -40 L96 -40 Z" fill="none" stroke="none"/>}
      <path d={path} fill={LT_GREEN} stroke={INK} strokeWidth={3} transform="translate(0,-6)"/>
      {st === 'union' && <path d={path} fill={PL_CRIM} opacity={0.55} transform="translate(0,-6)" clipPath="inset(0 50% 0 0)"/>}
      {/* Vilnius's gold star, once the capital exists */}
      {st !== 'strip' && <path d="M-58 -196 l4.4 9 9.8 1.4 -7.1 6.9 1.7 9.7 -8.8 -4.6 -8.8 4.6 1.7 -9.7 -7.1 -6.9 9.8 -1.4 Z" fill={GOLD} stroke={INK} strokeWidth={1.6}/>}
      {sea && <path d="M196 -52 l4.4 9 9.8 1.4 -7.1 6.9 1.7 9.7 -8.8 -4.6 -8.8 4.6 1.7 -9.7 -7.1 -6.9 9.8 -1.4 Z" fill={GOLD} stroke={INK} strokeWidth={1.6} opacity={0.9}/>}
    </g>;
  }
  if (p.k === 'crown_in') {
    // Mindaugas's crown: a gold crown with a cross, drawn flat so it RESTS
    // on the stone or table it is staged with — never in the air.
    return <g>
      <ellipse cx={0} cy={5} rx={120} ry={9} fill="#000" opacity={0.16}/>
      <path d="M-78 -34 L-84 -96 L-46 -58 L-22 -104 L0 -62 L22 -104 L46 -58 L84 -96 L78 -34 Z" fill={GOLD} stroke={INK} strokeWidth={3.2}/>
      <path d="M-70 -34 Q-40 -118 0 -128 Q40 -118 70 -34" fill="none" stroke={GOLD_D} strokeWidth={8}/>
      <rect x={-80} y={-34} width={160} height={24} fill={GOLD_D} stroke={INK} strokeWidth={2.8}/>
      <path d="M0 -128 L0 -152 M-9 -143 L9 -143" stroke={GOLD_D} strokeWidth={5} strokeLinecap="round"/>
      {[-56, -28, 0, 28, 56].map((cx, i) => (
        <circle key={i} cx={cx} cy={-22} r={5.4} fill="#fff" stroke={INK} strokeWidth={1.6} opacity={0.92}/>
      ))}
      {[-46, 0, 46].map((cx, i) => (
        <circle key={i} cx={cx} cy={-88} r={4.6} fill={i === 1 ? LT_GREEN : PL_CRIM} stroke={INK} strokeWidth={1.4}/>
      ))}
    </g>;
  }
  if (p.k === 'letters_in') {
    // Gediminas's letters of 1323: an open parchment sheet with ruled lines
    // and a hanging seal — drawn flat so it RESTS on the table.
    return <g>
      <rect x={-128} y={-70} width={256} height={74} rx={4} fill={PARCH} stroke={INK} strokeWidth={3} transform="rotate(-1.5)"/>
      {[-50, -34, -18].map((ly, i) => (
        <path key={i} d={`M-104 ${ly} L${i === 2 ? 22 : 100} ${ly - 3}`} stroke={PARCH_D} strokeWidth={4} strokeLinecap="round"/>
      ))}
      <path d="M66 -6 L80 24 M90 -8 L96 22" stroke={GOLD_D} strokeWidth={3.4}/>
      <circle cx={90} cy={36} r={17} fill={LT_GREEN} stroke={INK} strokeWidth={2.6}/>
      <path d="M80 36 L100 36 M90 26 L90 46" stroke={LT_GREEN_D} strokeWidth={3}/>
    </g>;
  }
  if (p.k === 'treaty_in') {
    // A union document (Krewo 1385 / Lublin 1569): parchment, ruled lines,
    // two hanging seals — Polish crimson and Lithuanian green side by side.
    // Drawn flat so it RESTS on the table it is staged with.
    return <g>
      <rect x={-118} y={-64} width={236} height={66} rx={4} fill={PARCH} stroke={INK} strokeWidth={3} transform="rotate(-2)"/>
      {[-44, -28, -12].map((ly, i) => (
        <path key={i} d={`M-96 ${ly} L${i === 2 ? 30 : 92} ${ly - 3}`} stroke={PARCH_D} strokeWidth={4} strokeLinecap="round"/>
      ))}
      <path d="M40 -8 L52 20 M62 -10 L66 18" stroke={GOLD_D} strokeWidth={3.2}/>
      <circle cx={60} cy={32} r={15} fill={PL_CRIM} stroke={INK} strokeWidth={2.6}/>
      <path d="M-66 -8 L-56 20 M-44 -10 L-42 18" stroke={GOLD_D} strokeWidth={3.2}/>
      <circle cx={-50} cy={32} r={15} fill={LT_GREEN} stroke={INK} strokeWidth={2.6}/>
    </g>;
  }
  if (p.k === 'sword_in') {
    // A Teutonic sword: a long cross-hilted blade, point down, RESTING
    // against a wall — its tip touches the ground at the origin.
    return <g>
      <ellipse cx={0} cy={4} rx={70} ry={8} fill="#000" opacity={0.15}/>
      <path d="M0 0 L-7 -196 L0 -232 L7 -196 Z" fill={STEEL} stroke={INK} strokeWidth={2.8}/>
      <path d="M0 -8 L0 -196" stroke={STEEL_D} strokeWidth={2.4}/>
      <rect x={-52} y={-252} width={104} height={13} rx={5} fill={DARK} stroke={INK} strokeWidth={2.6}/>
      <rect x={-8} y={-286} width={16} height={36} fill={WOOD_D} stroke={INK} strokeWidth={2.4}/>
      <circle cx={0} cy={-296} r={11} fill={GOLD_D} stroke={INK} strokeWidth={2.4}/>
      <path d="M-30 -226 L30 -226 M0 -252 L0 -200" stroke={INK} strokeWidth={3.4}/>
    </g>;
  }
  if (p.k === 'horse_lt') {
    // The Lithuanian cavalry horse, built on the Alexander pack's approved
    // HorseBody construction: ONE filled body path (its underside is the
    // path's own solid belly curve — no ellipse, no flipped stomach, no
    // void), legs as stroked lines, head and neck in the same silhouette.
    // Inspected 2026-12-04 against the Alexander source before use.
    // t:'duchy' adds the green saddle cloth with the gold star of the duchy.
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
      {p.t === 'duchy' && <g>
        <path d="M-44 -218 L58 -220 L50 -148 L-36 -146 Z" fill={LT_GREEN} stroke={INK} strokeWidth={3}/>
        <path d="M7 -196 l4.4 9 9.8 1.4 -7.1 6.9 1.7 9.7 -8.8 -4.6 -8.8 4.6 1.7 -9.7 -7.1 -6.9 9.8 -1.4 Z" fill={GOLD} stroke={INK} strokeWidth={1.8}/>
        <rect x={-50} y={-224} width={114} height={10} fill={WOOD_D} stroke={INK} strokeWidth={2}/>
      </g>}
    </g>;
  }
  return null;
};
export const LITHUANIA_PROPS = ['duchy_in', 'crown_in', 'letters_in', 'treaty_in', 'sword_in', 'horse_lt'];
export const isLithuaniaProp = (k: string) => LITHUANIA_PROPS.includes(k);

// ── BACKDROPS ───────────────────────────────────────────────────────────────
export type LithuaniaBgKind = 'vilnius_in' | 'trakai_in' | 'grove_in' | 'kernave_in' | 'kiev_in' | 'marienburg_in' | 'krewo_in' | 'lublin_in';
export const LithuaniaBg: React.FC<{bg: LithuaniaBgKind; f: number; cx: number; seed: string}> = (props) => (
  <g>
    <defs>
      <linearGradient id="lt-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#93b4d4"/>
        <stop offset="100%" stopColor="#e9e2c8"/>
      </linearGradient>
    </defs>
    <rect x={-40} y={0} width={2000} height={700} fill="url(#lt-sky)"/>
    <rect x={-40} y={700} width={2000} height={380} fill={LITHUANIA_GROUND[props.bg] ?? '#c9b690'}/>
    <LithuaniaArt {...props}/>
  </g>
);
const LithuaniaArt: React.FC<{bg: LithuaniaBgKind; f: number; cx: number; seed: string}> = ({bg: kind}) => {
  if (kind === 'vilnius_in') {
    // Vilnius: the castle hill over the river plain, the Gediminas tower on
    // its crest, the upper castle wall, wooden town houses below.
    return <g>
      <path d="M-40 700 Q300 470 700 430 Q1150 400 1500 520 Q1800 610 1960 660 L1960 700 L-40 700 Z" fill="#5d7a44"/>
      <path d="M-40 700 Q500 620 1000 648 Q1500 668 1960 640 L1960 700 L-40 700 Z" fill="#6d8a50"/>
      {/* the Gediminas tower on the crest */}
      <g>
        <rect x={880} y={330} width={92} height={150} fill={BRICK} stroke={INK} strokeWidth={3}/>
        <path d="M872 330 L926 282 L980 330 Z" fill={DARK} stroke={INK} strokeWidth={2.8}/>
        <rect x={912} y={368} width={26} height={40} fill="#f7e3ac" stroke={INK} strokeWidth={2}/>
        <path d="M926 282 L926 240" stroke={INK} strokeWidth={3.4}/>
        <path d="M926 240 L966 252 L926 264 Z" fill={LT_GREEN} stroke={GOLD} strokeWidth={1.6}/>
      </g>
      {/* the upper castle wall running down the hill */}
      <path d="M700 470 L884 420 M968 428 L1180 500" stroke={STONE_D} strokeWidth={16} strokeLinecap="round"/>
      <rect x={640} y={452} width={52} height={66} fill={STONE} stroke={INK} strokeWidth={2.6}/>
      <rect x={1180} y={478} width={52} height={66} fill={STONE} stroke={INK} strokeWidth={2.6}/>
      {/* wooden town houses at the hill's foot */}
      {[180, 1420].map((hx, i) => (
        <g key={i}>
          <rect x={hx} y={580} width={150} height={112} fill={i ? '#c9863f' : '#a8763e'} stroke={INK} strokeWidth={2.8}/>
          <path d={`M${hx - 10} 580 L${hx + 75} 522 L${hx + 160} 580 Z`} fill={WOOD_D} stroke={INK} strokeWidth={2.6}/>
          <rect x={hx + 28} y={612} width={32} height={42} fill="#f7e3ac" stroke={INK} strokeWidth={2}/>
          <rect x={hx + 84} y={612} width={32} height={42} fill="#f7e3ac" stroke={INK} strokeWidth={2}/>
        </g>
      ))}
      {/* pines on the slopes */}
      {[420, 560, 1290, 1560].map((px, i) => (
        <g key={i}>
          <path d={`M${px} 640 L${px + 22} 560 L${px + 44} 640 Z`} fill={LT_GREEN_D} stroke={INK} strokeWidth={2}/>
          <rect x={px + 18} y={640} width={8} height={26} fill={WOOD_D}/>
        </g>
      ))}
    </g>;
  }
  if (kind === 'trakai_in') {
    // Trakai: the red-brick island castle on its lake — the lake band runs
    // 694-790, the near shore below it is where the actors stand.
    return <g>
      <path d="M-40 694 L1960 694 L1960 790 L-40 790 Z" fill={SEA_C}/>
      <path d="M-40 694 L1960 694" stroke="#e8f2fa" strokeWidth={4}/>
      {Array.from({length: 7}, (_, i) => (
        <path key={i} d={`M${i * 290 - 40} 744 q50 -12 100 0`} stroke="#e8f2fa" strokeWidth={3.6} fill="none" opacity={0.6}/>
      ))}
      {/* the island and its castle */}
      <path d="M560 694 Q960 640 1360 694 Z" fill="#6d8a50"/>
      <g>
        <rect x={760} y={520} width={400} height={150} fill={BRICK} stroke={INK} strokeWidth={3}/>
        <path d="M748 520 L1172 520 L1120 474 L800 474 Z" fill={DARK} stroke={INK} strokeWidth={2.8}/>
        {[700, 1150].map((tx, i) => (
          <g key={i}>
            <rect x={tx} y={452} width={64} height={218} fill={BRICK} stroke={INK} strokeWidth={2.8}/>
            <path d={`M${tx - 6} 452 L${tx + 32} 396 L${tx + 70} 452 Z`} fill={DARK} stroke={INK} strokeWidth={2.6}/>
          </g>
        ))}
        <rect x={924} y={560} width={72} height={110} fill={WOOD_D} stroke={INK} strokeWidth={2.6}/>
        {[806, 856, 1020, 1070].map((wx, i) => (
          <rect key={i} x={wx} y={556} width={28} height={40} fill="#f7e3ac" stroke={INK} strokeWidth={2}/>
        ))}
      </g>
      {/* the wooden bridge to the shore */}
      <path d="M1200 700 L1620 762" stroke={WOOD_D} strokeWidth={12}/>
      <path d="M1240 706 L1246 742 M1420 730 L1426 762" stroke={WOOD_D} strokeWidth={8}/>
      {/* the shore the actors stand on */}
      <rect x={-40} y={790} width={2000} height={14} fill={WOOD_D}/>
    </g>;
  }
  if (kind === 'grove_in') {
    // The pagan sacred grove: great oaks, a stone altar circle, a low fire
    // pit — the old faith staged plainly, never mocked.
    return <g>
      <path d="M-40 700 L1960 700 L1960 640 Q1000 590 -40 646 Z" fill="#3d5c2e"/>
      {[120, 420, 1420, 1700].map((tx, i) => (
        <g key={i}>
          <path d={`M${tx + 30} 690 L${tx + 38} 430`} stroke={WOOD_D} strokeWidth={22} strokeLinecap="round"/>
          <ellipse cx={tx + 40} cy={360} rx={190} ry={130} fill={LT_GREEN_D} opacity={0.92}/>
          <ellipse cx={tx - 40} cy={410} rx={130} ry={90} fill={LT_GREEN} opacity={0.85}/>
          <ellipse cx={tx + 130} cy={420} rx={120} ry={84} fill={LT_GREEN} opacity={0.8}/>
        </g>
      ))}
      {/* the altar stones in a rough circle */}
      {[760, 850, 950, 1050, 1140].map((sx, i) => (
        <rect key={i} x={sx} y={636 - (i % 2) * 14} width={52} height={58 + (i % 2) * 14} rx={10} fill={STONE} stroke={INK} strokeWidth={2.6}/>
      ))}
      <rect x={896} y={600} width={128} height={40} rx={8} fill={STONE_D} stroke={INK} strokeWidth={2.8}/>
      {/* hanging ribbons on the nearest oak's low branch */}
      <path d="M440 470 Q560 500 660 462" stroke={WOOD_D} strokeWidth={9} fill="none"/>
      {[480, 540, 600].map((rx, i) => (
        <path key={i} d={`M${rx} ${478 - i * 4} l0 44 l12 -8 l12 8 l0 -46`} fill={i ? GOLD : ORD_W} stroke={INK} strokeWidth={1.8}/>
      ))}
    </g>;
  }
  if (kind === 'kernave_in') {
    // Kernave: the old capital's grassed hillfort mounds above the river
    // valley, palisade crowns on the two great hills.
    return <g>
      <path d="M-40 700 Q400 520 760 560 Q1000 480 1300 560 Q1700 620 1960 580 L1960 700 L-40 700 Z" fill="#7fa56a"/>
      {/* the two great mounds */}
      <path d="M180 700 Q430 470 700 700 Z" fill="#6d9455"/>
      <path d="M1080 700 Q1330 486 1600 700 Z" fill="#6d9455"/>
      {/* palisade crowns */}
      {Array.from({length: 9}, (_, i) => (
        <rect key={i} x={356 + i * 22} y={512 - Math.abs(i - 4) * 4} width={10} height={44} fill={WOOD_D} stroke={INK} strokeWidth={1.4}/>
      ))}
      {Array.from({length: 9}, (_, i) => (
        <rect key={'b' + i} x={1256 + i * 22} y={528 - Math.abs(i - 4) * 4} width={10} height={44} fill={WOOD_D} stroke={INK} strokeWidth={1.4}/>
      ))}
      {/* the river in the valley between */}
      <path d="M760 700 Q960 652 1080 700 Z" fill={SEA_C}/>
      <path d="M800 690 q60 -10 120 0" stroke="#e8f2fa" strokeWidth={3.4} fill="none" opacity={0.7}/>
      {/* scattered pines */}
      {[90, 860, 1720].map((px, i) => (
        <g key={i}>
          <path d={`M${px} 668 L${px + 22} 588 L${px + 44} 668 Z`} fill={LT_GREEN_D} stroke={INK} strokeWidth={2}/>
          <rect x={px + 18} y={668} width={8} height={24} fill={WOOD_D}/>
        </g>
      ))}
    </g>;
  }
  if (kind === 'kiev_in') {
    // A Rus principality town: log walls, a gate tower, wooden churches
    // with gilded domes over the rooftops.
    return <g>
      {/* the log wall and gate */}
      <rect x={-40} y={560} width={2000} height={26} fill={WOOD_D}/>
      {Array.from({length: 16}, (_, i) => (
        <rect key={i} x={i * 128 - 30} y={470} width={14} height={96} fill={WOOD} stroke={INK} strokeWidth={1.6}/>
      ))}
      <g>
        <rect x={880} y={420} width={160} height={160} fill={WOOD} stroke={INK} strokeWidth={3}/>
        <path d="M868 420 L960 352 L1052 420 Z" fill={DARK} stroke={INK} strokeWidth={2.8}/>
        <path d="M928 580 L928 500 Q960 478 992 500 L992 580 Z" fill={DARK} stroke={INK} strokeWidth={2.4}/>
      </g>
      {/* churches with gilded domes behind the wall */}
      {[420, 1330].map((cx, i) => (
        <g key={i}>
          <rect x={cx} y={430} width={150} height={140} fill="#ddd2b8" stroke={INK} strokeWidth={2.8}/>
          <path d={`M${cx + 75} 430 L${cx + 75} 372`} stroke={INK} strokeWidth={4}/>
          <path d={`M${cx + 75} 316 Q${cx + 108} 356 ${cx + 75} 380 Q${cx + 42} 356 ${cx + 75} 316 Z`} fill={GOLD} stroke={INK} strokeWidth={2.6}/>
          <path d={`M${cx + 75} 288 L${cx + 75} 316 M${cx + 66} 300 L${cx + 84} 300`} stroke={INK} strokeWidth={3}/>
          {[cx + 22, cx + 96].map((wx, j) => (
            <path key={j} d={`M${wx} 540 L${wx} 478 Q${wx + 13} 462 ${wx + 26} 478 L${wx + 26} 540 Z`} fill="#8ec9ee" stroke={INK} strokeWidth={2}/>
          ))}
        </g>
      ))}
      {/* rooftops of the town */}
      {[120, 620, 1120, 1620].map((hx, i) => (
        <g key={i}>
          <rect x={hx} y={600} width={130} height={92} fill="#a8763e" stroke={INK} strokeWidth={2.6}/>
          <path d={`M${hx - 8} 600 L${hx + 65} 548 L${hx + 138} 600 Z`} fill={WOOD_D} stroke={INK} strokeWidth={2.4}/>
        </g>
      ))}
    </g>;
  }
  if (kind === 'marienburg_in') {
    // Marienburg: the Order's great brick fortress — a long curtain wall,
    // the high castle block and its tower, the black cross on white.
    return <g>
      <rect x={300} y={430} width={1320} height={240} fill={BRICK} stroke={INK} strokeWidth={3.2}/>
      {Array.from({length: 12}, (_, i) => (
        <rect key={i} x={330 + i * 108} y={430} width={26} height={40} fill={BRICK} stroke={INK} strokeWidth={2}/>
      ))}
      {/* the high castle block and tower */}
      <rect x={760} y={300} width={400} height={150} fill="#b3563f" stroke={INK} strokeWidth={3}/>
      <path d="M744 300 L1176 300 L1116 248 L804 248 Z" fill={DARK} stroke={INK} strokeWidth={2.8}/>
      <rect x={906} y={168} width={108} height={140} fill={BRICK} stroke={INK} strokeWidth={3}/>
      <path d="M898 168 L960 108 L1022 168 Z" fill={DARK} stroke={INK} strokeWidth={2.8}/>
      {/* the Order's banner on the tower */}
      <path d="M960 108 L960 66" stroke={INK} strokeWidth={3.4}/>
      <path d="M960 66 L1012 78 L960 92 Z" fill={ORD_W} stroke={INK} strokeWidth={2}/>
      <path d="M972 72 L972 86 M966 79 L978 79" stroke={INK} strokeWidth={2.6}/>
      {/* the gate and its cross shield */}
      <path d="M896 670 L896 556 Q960 522 1024 556 L1024 670 Z" fill={DARK} stroke={INK} strokeWidth={2.8}/>
      <path d="M928 470 L992 470 L992 540 Q960 560 928 540 Z" fill={ORD_W} stroke={INK} strokeWidth={2.6}/>
      <path d="M960 482 L960 536 M942 500 L978 500" stroke={INK} strokeWidth={6}/>
      {[420, 620, 1230, 1430].map((wx, i) => (
        <path key={i} d={`M${wx} 620 L${wx} 540 Q${wx + 16} 524 ${wx + 32} 540 L${wx + 32} 620 Z`} fill="#5d4630" stroke={INK} strokeWidth={2}/>
      ))}
    </g>;
  }
  if (kind === 'krewo_in') {
    // Krewo, 1385: a castle chamber — stone walls, a long table whose top
    // edge sits at y 892 (documents and crowns REST on it), tall windows.
    return <g>
      <rect x={-40} y={0} width={2000} height={700} fill="#8c8578"/>
      <rect x={-40} y={120} width={2000} height={10} fill={STONE_D} opacity={0.6}/>
      <rect x={-40} y={330} width={2000} height={10} fill={STONE_D} opacity={0.6}/>
      {[300, 900, 1500].map((wx, i) => (
        <g key={i}>
          <path d={`M${wx} 420 L${wx} 170 Q${wx + 45} 138 ${wx + 90} 170 L${wx + 90} 420 Z`} fill="#8ec9ee" stroke={INK} strokeWidth={3}/>
          <path d={`M${wx + 45} 150 L${wx + 45} 420 M${wx} 290 L${wx + 90} 290`} stroke={INK} strokeWidth={2.4}/>
        </g>
      ))}
      {/* the long table: top edge y 892 */}
      <rect x={240} y={892} width={1440} height={26} fill={WOOD_D} stroke={INK} strokeWidth={2.6}/>
      <rect x={290} y={918} width={34} height={120} fill={WOOD_D}/>
      <rect x={1596} y={918} width={34} height={120} fill={WOOD_D}/>
      {/* candles on the table */}
      {[420, 1500].map((cx, i) => (
        <g key={i}>
          <rect x={cx} y={856} width={12} height={36} fill={ORD_W} stroke={INK} strokeWidth={1.8}/>
          <ellipse cx={cx + 6} cy={844} rx={7} ry={12} fill={GOLD}/>
        </g>
      ))}
    </g>;
  }
  if (kind === 'lublin_in') {
    // Lublin, 1569: the Sejm hall — a brighter chamber, benches in rows,
    // the union table at its heart (top edge y 892), banners on the walls.
    return <g>
      <rect x={-40} y={0} width={2000} height={700} fill="#c9b690"/>
      {[240, 840, 1440].map((wx, i) => (
        <g key={i}>
          <path d={`M${wx} 440 L${wx} 160 Q${wx + 55} 122 ${wx + 110} 160 L${wx + 110} 440 Z`} fill="#f7e3ac" stroke={INK} strokeWidth={3}/>
          <path d={`M${wx + 55} 132 L${wx + 55} 440`} stroke={INK} strokeWidth={2.4}/>
        </g>
      ))}
      {/* the two banners: crimson and green */}
      <g>
        <rect x={560} y={150} width={90} height={190} fill={PL_CRIM} stroke={INK} strokeWidth={2.6}/>
        <path d="M578 300 l27 -120 l27 120 l-27 -18 Z" fill={ORD_W} opacity={0.9}/>
        <rect x={1270} y={150} width={90} height={190} fill={LT_GREEN} stroke={INK} strokeWidth={2.6}/>
        <path d="M1292 250 l23 -52 l23 52 M1315 198 l0 96" stroke={GOLD} strokeWidth={6} fill="none"/>
      </g>
      {/* benches in rows */}
      {[600, 700].map((by, i) => (
        <g key={i}>
          <rect x={180} y={by} width={420} height={18} fill={WOOD} stroke={INK} strokeWidth={2}/>
          <rect x={1320} y={by} width={420} height={18} fill={WOOD} stroke={INK} strokeWidth={2}/>
        </g>
      ))}
      {/* the union table: top edge y 892 */}
      <rect x={340} y={892} width={1240} height={26} fill={WOOD_D} stroke={INK} strokeWidth={2.6}/>
      <rect x={390} y={918} width={34} height={120} fill={WOOD_D}/>
      <rect x={1496} y={918} width={34} height={120} fill={WOOD_D}/>
    </g>;
  }
  return null;
};
export const isLithuaniaBg = (k: string): k is LithuaniaBgKind => ['vilnius_in', 'trakai_in', 'grove_in', 'kernave_in', 'kiev_in', 'marienburg_in', 'krewo_in', 'lublin_in'].includes(k);
export const LITHUANIA_GROUND: Partial<Record<LithuaniaBgKind, string>> = {
  vilnius_in: '#7a9a58', trakai_in: '#9a7b52', grove_in: '#4a6b38', kernave_in: '#86a860',
  kiev_in: '#8a7a52', marienburg_in: '#8f8a7a', krewo_in: '#54401f', lublin_in: '#6b5136',
};
