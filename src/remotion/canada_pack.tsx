import React from 'react';
import {INK} from './world';
import type {PropT} from './world';

// ── CANADA PACK (2026-12-23) ─────────────────────────────────────────────
// For "Why Is Canada So Empty?" Device: THE DENSITY BOARD (density_ca
// states: land / strip / shield / rail / cities / today) — a stylised
// Canada outline whose red population dots hug the southern edge while
// the north stays rock, forest and ice. Colours: maple red #c0392b,
// shield grey #7a7f87, boreal green #2e5d3a, arctic ice #dceef5,
// prairie gold #d9a441, river blue #2f6f9e.
// Every backdrop paints a FULL-FRAME BASE first (sky + CANADA_GROUND to
// y1080). Water backdrop (harbour_ca) puts the surface at y694; the
// canoe prop is staged ONLY on harbour_ca. No animals staged (beaver
// appears only as a stack of pelts). Indigenous presence is drawn with
// respect: inukshuk prop, labelled leaders, no costume caricature.

const RED = '#c0392b', RED_D = '#8e2a20', ICE = '#dceef5', ICE_D = '#a8c8dc';
const GREY = '#7a7f87', GREY_D = '#565b63', GREEN = '#2e5d3a', GREEN_D = '#1f4229';
const GOLD = '#d9a441', WHEAT = '#e8c46a', BLUE = '#2f6f9e', BLUE_D = '#1f4f73';
const WOOD = '#7a6248', WOOD_D = '#5d4630', PAPER = '#f2ead8', BLACK = '#2b2b30';
const STONE = '#b8a888', SNOW = '#eef3f8';

const Pine: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = GREEN}) => (
  <g>
    <rect x={x - 5 * s} y={y - 26 * s} width={10 * s} height={26 * s} fill={WOOD_D}/>
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M${x} ${y - (150 - i * 42) * s} L${x - (52 - i * 12) * s} ${y - (52 + i * 34) * s} L${x + (52 - i * 12) * s} ${y - (52 + i * 34) * s} Z`} fill={c} stroke={GREEN_D} strokeWidth={2.4}/>
    ))}
  </g>
);
const Tower: React.FC<{x: number; y: number; h: number; label?: string}> = ({x, y, h, label}) => (
  <g>
    <rect x={x - 30} y={y - h} width={60} height={h} fill="#8a94a6" stroke={GREY_D} strokeWidth={3}/>
    {[0, 1, 2, 3].map((r) => [0, 1].map((c) => (
      <rect key={`${r}-${c}`} x={x - 20 + c * 24} y={y - h + 16 + r * (h / 4.4)} width={15} height={18} fill={GOLD} opacity={0.9}/>
    )))}
    {label && <text x={x} y={y + 34} textAnchor="middle" fontSize={25} fontWeight={700} fill={INK}>{label}</text>}
  </g>
);

// ── PROPS ────────────────────────────────────────────────────────────────
export const CanadaProp: React.FC<{p: PropT; f: number; d?: number; seed: string}> = ({p}) => {
  if (p.k === 'density_ca') {
    // THE DEVICE: Canada outline, population dots hugging the south edge.
    const st = p.t ?? 'land';
    return <g>
      <ellipse cx={0} cy={8} rx={350} ry={12} fill="#000" opacity={0.16}/>
      <path d="M-340 0 L-330 -190 L-250 -250 L-150 -300 L-40 -330 L90 -310 L190 -350 L300 -300 L335 -180 L300 -60 L210 -20 L60 0 L-140 0 Z"
        fill={st === 'shield' ? '#c9ccd2' : PAPER} stroke={WOOD_D} strokeWidth={6}/>
      {/* Hudson Bay bite */}
      <path d="M60 -330 Q130 -270 105 -185 Q70 -150 35 -195 Q15 -275 60 -330 Z" fill={BLUE}/>
      {/* arctic band */}
      <path d="M-250 -250 L-150 -300 L-40 -330 L90 -310 L190 -350 L300 -300 L290 -262 L150 -282 L-60 -278 L-220 -222 Z" fill={ICE}/>
      {/* boreal band */}
      <path d="M-330 -190 L-250 -250 L-220 -222 L-60 -278 L150 -282 L290 -262 L335 -180 L300 -150 L-40 -168 L-320 -150 Z" fill={GREEN} opacity={0.75}/>
      {st === 'shield' && <g>
        {[-240, -140, -20, 160, 250].map((rx, i) => (
          <path key={i} d={`M${rx} -120 l44 -34 l40 34 l-18 26 h-52 Z`} fill={GREY} stroke={GREY_D} strokeWidth={3}/>
        ))}
        <text x={0} y={-196} textAnchor="middle" fontSize={34} fontWeight={800} fill={GREY_D}>THE SHIELD</text>
      </g>}
      {(st === 'strip' || st === 'rail' || st === 'cities' || st === 'today') && <g>
        <path d="M-330 -46 Q0 -78 315 -56 L300 -14 Q0 -34 -320 -8 Z" fill={RED} opacity={0.28}/>
        {[-290, -230, -160, -90, -20, 50, 120, 185, 250, 295].map((dx, i) => (
          <circle key={i} cx={dx} cy={-34 - (i % 3) * 12} r={11} fill={RED} stroke={PAPER} strokeWidth={2.6}/>
        ))}
      </g>}
      {st === 'rail' && <g>
        <path d="M-310 -96 Q-60 -130 120 -108 Q240 -96 310 -118" stroke={BLACK} strokeWidth={7} fill="none"/>
        {[-280, -190, -100, -10, 80, 170, 260].map((tx, i) => (
          <path key={i} d={`M${tx} -128 v34`} stroke={WOOD_D} strokeWidth={7}/>
        ))}
        <text x={0} y={-150} textAnchor="middle" fontSize={30} fontWeight={800} fill={BLACK}>ONE RAILWAY, ONE COUNTRY</text>
      </g>}
      {st === 'cities' && <g>
        <Tower x={190} y={-52} h={128} label="TORONTO"/>
        <Tower x={262} y={-52} h={104} label="MONTREAL"/>
        <Tower x={-292} y={-52} h={96} label="VANCOUVER"/>
      </g>}
      {st === 'today' && <g>
        <text x={0} y={-196} textAnchor="middle" fontSize={40} fontWeight={800} fill={RED_D}>41 MILLION, ONE EDGE</text>
      </g>}
      {st === 'land' && <g>
        <text x={0} y={-196} textAnchor="middle" fontSize={38} fontWeight={800} fill={RED_D}>SECOND-LARGEST ON EARTH</text>
      </g>}
    </g>;
  }
  if (p.k === 'canoe_ca') {
    // Birchbark canoe. Water bg (harbour_ca) only.
    return <g>
      <ellipse cx={0} cy={10} rx={260} ry={12} fill="#000" opacity={0.18}/>
      <path d="M-260 -30 Q0 44 260 -30 L214 -86 Q0 -40 -214 -86 Z" fill="#c9a06a" stroke={WOOD_D} strokeWidth={4}/>
      <path d="M-214 -86 Q0 -40 214 -86" stroke={RED_D} strokeWidth={8} fill="none"/>
      {[-130, 0, 130].map((ox, i) => <path key={i} d={`M${ox} -72 v34`} stroke={WOOD_D} strokeWidth={6}/>)}
      {[-90, 60].map((mx, i) => (
        <g key={i}><rect x={mx - 11} y={-150} width={22} height={66} fill={i ? BLUE : RED}/>
        <circle cx={mx} cy={-166} r={15} fill="#e0aa72" stroke={INK} strokeWidth={2.4}/>
        <path d={`M${mx + 10} -132 l52 62`} stroke={WOOD_D} strokeWidth={8}/></g>
      ))}
      <rect x={-34} y={-118} width={72} height={40} fill={WOOD} stroke={WOOD_D} strokeWidth={3.4}/>
    </g>;
  }
  if (p.k === 'pelt_ca') {
    // Stack of beaver pelts: the fur trade, no animal drawn.
    return <g>
      <ellipse cx={0} cy={6} rx={220} ry={11} fill="#000" opacity={0.16}/>
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M${-170 + i * 14} ${-i * 42} q170 -44 340 0 q-14 42 -52 46 h-236 q-38 -4 -52 -46 Z`}
          fill={i % 2 ? '#6e4a2e' : '#8a5f3a'} stroke={WOOD_D} strokeWidth={3.6}/>
      ))}
      <path d="M-40 -190 q40 -30 80 0 l-12 34 h-56 Z" fill={BLACK}/>
      <text x={0} y={42} textAnchor="middle" fontSize={26} fontWeight={700} fill={INK}>BEAVER PELTS</text>
    </g>;
  }
  if (p.k === 'rail_ca') {
    // Steam locomotive, CPR era.
    return <g>
      <ellipse cx={0} cy={8} rx={300} ry={12} fill="#000" opacity={0.18}/>
      <path d="M-300 0 h600" stroke={BLACK} strokeWidth={8}/>
      {[-270, -190, -110, -30, 50, 130, 210, 280].map((tx, i) => (
        <path key={i} d={`M${tx} -12 v22`} stroke={WOOD_D} strokeWidth={9}/>
      ))}
      <rect x={-250} y={-150} width={300} height={92} rx={40} fill={BLACK}/>
      <rect x={40} y={-226} width={150} height={168} fill={RED_D} stroke={INK} strokeWidth={3.6}/>
      <rect x={66} y={-204} width={62} height={62} fill="#8ec9ee" stroke={INK} strokeWidth={3}/>
      <path d="M-232 -150 v-64 h44 v64 Z" fill={BLACK}/>
      <circle cx={-210} cy={-262} r={30} fill="#cfd6de" opacity={0.85}/>
      <circle cx={-168} cy={-300} r={40} fill="#cfd6de" opacity={0.7}/>
      <path d="M-250 -58 l-62 52 h86 Z" fill={GREY_D}/>
      {[-170, -60, 90].map((wx, i) => (
        <g key={i}><circle cx={wx} cy={-38} r={38} fill={RED} stroke={INK} strokeWidth={4}/>
        <circle cx={wx} cy={-38} r={12} fill={BLACK}/></g>
      ))}
    </g>;
  }
  if (p.k === 'wheat_ca') {
    return <g>
      <ellipse cx={0} cy={6} rx={240} ry={11} fill="#000" opacity={0.16}/>
      {[-190, -130, -70, -10, 50, 110, 170].map((wx, i) => (
        <g key={i}>
          <path d={`M${wx} 0 q${i % 2 ? 14 : -14} -140 ${i % 2 ? 26 : -26} -236`} stroke={GOLD} strokeWidth={7} fill="none"/>
          {[0, 1, 2, 3].map((r) => (
            <ellipse key={r} cx={wx + (i % 2 ? 24 : -24) + (r % 2 ? 14 : -14)} cy={-196 - r * 30} rx={13} ry={22}
              fill={WHEAT} stroke={GOLD} strokeWidth={2.6} transform={`rotate(${r % 2 ? 28 : -28} ${wx} ${-196 - r * 30})`}/>
          ))}
        </g>
      ))}
    </g>;
  }
  if (p.k === 'shield_ca') {
    // Canadian Shield: bare grey rock, thin soil, lakes.
    return <g>
      <ellipse cx={0} cy={6} rx={290} ry={12} fill="#000" opacity={0.16}/>
      <path d="M-290 0 L-220 -150 L-90 -196 L60 -160 L190 -210 L290 -90 L290 0 Z" fill={GREY} stroke={GREY_D} strokeWidth={5}/>
      <path d="M-220 -150 L-90 -196 L-40 -90 L-150 -40 Z" fill="#8f959e"/>
      <path d="M60 -160 L190 -210 L230 -110 L120 -70 Z" fill="#6a7078"/>
      <ellipse cx={-120} cy={-52} rx={86} ry={20} fill={BLUE}/>
      <ellipse cx={150} cy={-34} rx={70} ry={16} fill={BLUE}/>
      <Pine x={-256} y={-96} s={0.62}/>
      <Pine x={256} y={-70} s={0.55}/>
    </g>;
  }
  if (p.k === 'inukshuk_ca') {
    // Inukshuk: stacked stones, Inuit waymark of the Arctic.
    return <g>
      <ellipse cx={0} cy={6} rx={170} ry={11} fill="#000" opacity={0.16}/>
      <rect x={-52} y={-96} width={38} height={96} fill={GREY} stroke={GREY_D} strokeWidth={3.6}/>
      <rect x={16} y={-96} width={38} height={96} fill="#8f959e" stroke={GREY_D} strokeWidth={3.6}/>
      <rect x={-118} y={-142} width={238} height={42} rx={10} fill={GREY} stroke={GREY_D} strokeWidth={3.6}/>
      <rect x={-34} y={-226} width={70} height={86} rx={10} fill="#8f959e" stroke={GREY_D} strokeWidth={3.6}/>
      <rect x={-24} y={-282} width={50} height={58} rx={12} fill={GREY} stroke={GREY_D} strokeWidth={3.6}/>
    </g>;
  }
  if (p.k === 'maple_ca') {
    return <g>
      <ellipse cx={0} cy={6} rx={130} ry={10} fill="#000" opacity={0.16}/>
      <path d="M0 0 v-150" stroke={WOOD_D} strokeWidth={16}/>
      <path d="M0 -360 L34 -286 L104 -320 L84 -242 L160 -240 L104 -182 L156 -140 L74 -128 L88 -58 L24 -104 L0 -40 L-24 -104 L-88 -58 L-74 -128 L-156 -140 L-104 -182 L-160 -240 L-84 -242 L-104 -320 L-34 -286 Z"
        fill={RED} stroke={RED_D} strokeWidth={4}/>
    </g>;
  }
  if (p.k === 'banner_ca') {
    const t = p.t ?? 'canada';
    const cloth = t === 'france' ? '#2b4a8e' : t === 'britain' ? '#8e2a3a' : PAPER;
    return <g>
      <ellipse cx={0} cy={6} rx={120} ry={10} fill="#000" opacity={0.16}/>
      <path d="M0 0 v-380" stroke={WOOD_D} strokeWidth={13}/>
      <path d="M0 -380 h226 v128 h-226 Z" fill={cloth} stroke={INK} strokeWidth={3.4}/>
      {t === 'france' && <g fill={GOLD}>{[56, 113, 170].map((fx, i) => (
        <path key={i} d={`M${fx} -352 q20 34 0 68 q-20 -34 0 -68 M${fx - 24} -330 q24 8 24 30 q-24 -2 -24 -30 M${fx + 24} -330 q-24 8 -24 30 q24 -2 24 -30`}/>
      ))}</g>}
      {t === 'britain' && <g><path d="M0 -380 L226 -252 M226 -380 L0 -252" stroke={PAPER} strokeWidth={22}/>
        <path d="M113 -380 v128 M0 -316 h226" stroke={PAPER} strokeWidth={34}/>
        <path d="M113 -380 v128 M0 -316 h226" stroke={RED} strokeWidth={20}/></g>}
      {t === 'canada' && <g><rect x={0} y={-380} width={52} height={128} fill={RED}/>
        <rect x={174} y={-380} width={52} height={128} fill={RED}/>
        <path d="M113 -356 L126 -328 L152 -340 L144 -312 L170 -310 L148 -290 L166 -274 L134 -278 L138 -252 L118 -270 L113 -248 L108 -270 L88 -252 L92 -278 L60 -274 L78 -290 L56 -310 L82 -312 L74 -340 L100 -328 Z" fill={RED}/></g>}
    </g>;
  }
  if (p.k === 'points_ca') {
    // Immigration points-system scorecard (1967).
    return <g>
      <ellipse cx={0} cy={6} rx={220} ry={11} fill="#000" opacity={0.16}/>
      <rect x={-200} y={-330} width={400} height={330} rx={14} fill={PAPER} stroke={WOOD_D} strokeWidth={5}/>
      <rect x={-200} y={-330} width={400} height={64} fill={RED}/>
      <text x={0} y={-288} textAnchor="middle" fontSize={32} fontWeight={800} fill={PAPER}>POINTS, 1967</text>
      {['EDUCATION', 'LANGUAGE', 'AGE', 'JOB OFFER'].map((row, i) => (
        <g key={i}>
          <text x={-168} y={-208 + i * 56} fontSize={27} fontWeight={700} fill={INK}>{row}</text>
          <path d={`M60 ${-218 + i * 56} h${118 - i * 16}`} stroke={GREEN} strokeWidth={14}/>
        </g>
      ))}
    </g>;
  }
  return null;
};
export const CANADA_PROPS = ['density_ca', 'canoe_ca', 'pelt_ca', 'rail_ca', 'wheat_ca', 'shield_ca', 'inukshuk_ca', 'maple_ca', 'banner_ca', 'points_ca'];
export const isCanadaProp = (k: string) => CANADA_PROPS.includes(k);

// ── BACKDROPS ────────────────────────────────────────────────────────────
export type CanadaBgKind = 'rock_ca' | 'boreal_ca' | 'arctic_ca' | 'prairie_ca' | 'river_ca' | 'city_ca' | 'parliament_ca' | 'harbour_ca' | 'winter_ca';
export const CanadaBg: React.FC<{bg: CanadaBgKind; f: number; cx: number; seed: string}> = (props) => (
  <g>
    <defs>
      <linearGradient id="ca-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#8fc3e0"/>
        <stop offset="100%" stopColor="#eef3f8"/>
      </linearGradient>
      <linearGradient id="ca-dusk" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#5a6e9e"/>
        <stop offset="62%" stopColor="#e8a65a"/>
        <stop offset="100%" stopColor="#f2d8a0"/>
      </linearGradient>
    </defs>
    <rect x={-40} y={0} width={2000} height={700} fill={props.bg === 'arctic_ca' ? 'url(#ca-dusk)' : 'url(#ca-sky)'}/>
    <rect x={-40} y={700} width={2000} height={380} fill={CANADA_GROUND[props.bg] ?? '#c9b690'}/>
    <CanadaArt {...props}/>
  </g>
);

const CanadaArt: React.FC<{bg: CanadaBgKind; f: number; cx: number; seed: string}> = ({bg: kind}) => {
  if (kind === 'harbour_ca') {
    // Water surface y694; quay band below for actors. Canoe prop only here.
    return <g>
      <path d="M-40 694 L-40 500 Q520 420 1040 500 Q1520 560 1960 500 L1960 694 Z" fill={GREEN}/>
      {[140, 420, 760, 1180, 1500, 1800].map((tx, i) => <Pine key={i} x={tx} y={590} s={1.15}/>)}
      <rect x={-40} y={694} width={2000} height={150} fill={BLUE}/>
      {[0, 1, 2].map((i) => <path key={i} d={`M-40 ${728 + i * 38} q240 -18 480 0 q240 18 480 0 q240 -18 480 0 q240 18 520 0`} stroke={BLUE_D} strokeWidth={5} fill="none" opacity={0.55}/>)}
      <rect x={-40} y={844} width={2000} height={236} fill="#9a7b52"/>
      <circle cx={300} cy={128} r={54} fill={GOLD} opacity={0.9}/>
    </g>;
  }
  if (kind === 'rock_ca') {
    return <g>
      <path d="M-40 700 L260 470 L620 560 L980 430 L1340 550 L1680 460 L1960 700 Z" fill={GREY}/>
      <path d="M260 470 L620 560 L520 700 L180 700 Z" fill="#8f959e"/>
      <path d="M980 430 L1340 550 L1240 700 L900 700 Z" fill="#6a7078"/>
      {[180, 560, 1080, 1520, 1820].map((tx, i) => <Pine key={i} x={tx} y={660} s={0.9}/>)}
      <ellipse cx={760} cy={760} rx={300} ry={34} fill={BLUE} opacity={0.85}/>
      <ellipse cx={1500} cy={820} rx={240} ry={28} fill={BLUE} opacity={0.8}/>
    </g>;
  }
  if (kind === 'boreal_ca') {
    return <g>
      <path d="M-40 700 L420 520 Q960 450 1500 520 L1960 700 Z" fill={GREEN_D}/>
      {[80, 300, 520, 760, 1000, 1240, 1480, 1720, 1880].map((tx, i) => (
        <Pine key={i} x={tx} y={690 - (i % 3) * 26} s={1.5 - (i % 3) * 0.22}/>
      ))}
      <circle cx={1640} cy={140} r={56} fill={GOLD}/>
    </g>;
  }
  if (kind === 'arctic_ca') {
    return <g>
      <circle cx={960} cy={520} r={104} fill={GOLD} opacity={0.95}/>
      <path d="M-40 700 L300 580 L700 640 L1100 560 L1500 640 L1960 580 L1960 1080 L-40 1080 Z" fill={SNOW}/>
      <path d="M-40 820 Q620 760 1960 850 L1960 1080 L-40 1080 Z" fill={ICE}/>
      {[240, 760, 1320, 1720].map((ix, i) => (
        <path key={i} d={`M${ix} 700 l60 -90 l70 90 Z`} fill={ICE_D} opacity={0.8}/>
      ))}
    </g>;
  }
  if (kind === 'prairie_ca') {
    return <g>
      <path d="M-40 700 Q960 610 1960 700 L1960 1080 L-40 1080 Z" fill={WHEAT}/>
      {[0, 1, 2].map((i) => <path key={i} d={`M-40 ${760 + i * 90} Q960 ${700 + i * 90} 1960 ${770 + i * 90}`} stroke={GOLD} strokeWidth={7} fill="none" opacity={0.7}/>)}
      <rect x={1500} y={430} width={120} height={220} fill={RED_D} stroke={WOOD_D} strokeWidth={4}/>
      <path d="M1484 430 L1560 356 L1636 430 Z" fill={WOOD_D}/>
      <rect x={1540} y={540} width={42} height={110} fill={BLACK}/>
      <circle cx={320} cy={150} r={58} fill={GOLD}/>
    </g>;
  }
  if (kind === 'river_ca') {
    return <g>
      <path d="M-40 700 L-40 480 Q600 400 1200 480 Q1640 540 1960 480 L1960 700 Z" fill={GREEN}/>
      {[200, 560, 980, 1400, 1780].map((tx, i) => <Pine key={i} x={tx} y={610} s={1.05}/>)}
      <path d="M-40 760 Q520 680 1020 750 Q1520 820 1960 740 L1960 1080 L-40 1080 Z" fill={BLUE}/>
      {[0, 1].map((i) => <path key={i} d={`M-40 ${820 + i * 70} q300 -24 600 0 q300 24 600 0 q300 -24 760 0`} stroke={PAPER} strokeWidth={5} fill="none" opacity={0.55}/>)}
    </g>;
  }
  if (kind === 'city_ca') {
    return <g>
      <rect x={-40} y={0} width={2000} height={700} fill="#b8c8dc"/>
      {[60, 300, 560, 1240, 1500, 1740].map((tx, i) => (
        <Tower key={i} x={tx + 80} y={720} h={330 + (i % 3) * 110}/>
      ))}
      <path d="M940 720 L962 300 h14 L998 720 Z" fill={GREY_D}/>
      <ellipse cx={969} cy={430} rx={54} ry={30} fill={GREY}/>
      <path d="M969 300 v-120" stroke={GREY_D} strokeWidth={7}/>
    </g>;
  }
  if (kind === 'parliament_ca') {
    return <g>
      <rect x={-40} y={0} width={2000} height={700} fill="#a8c4de"/>
      <rect x={240} y={500} width={1440} height={220} fill={STONE} stroke={WOOD_D} strokeWidth={4}/>
      <path d="M220 500 L960 400 L1700 500 Z" fill={GREEN_D}/>
      <rect x={900} y={250} width={120} height={470} fill={STONE} stroke={WOOD_D} strokeWidth={4}/>
      <path d="M884 250 L960 120 L1036 250 Z" fill={GREEN_D}/>
      <circle cx={960} cy={330} r={34} fill={PAPER} stroke={BLACK} strokeWidth={4}/>
      <path d="M960 330 v-24 M960 330 h18" stroke={BLACK} strokeWidth={5}/>
      {[360, 560, 1240, 1440].map((wx, i) => (
        <rect key={i} x={wx} y={560} width={64} height={110} fill="#3a4a5e" stroke={WOOD_D} strokeWidth={3}/>
      ))}
      <path d="M960 120 v-56" stroke={BLACK} strokeWidth={6}/>
      <path d="M960 64 h64 v34 h-64 Z" fill={RED}/>
    </g>;
  }
  if (kind === 'winter_ca') {
    return <g>
      <rect x={-40} y={0} width={2000} height={700} fill="#c8d8e8"/>
      <path d="M-40 700 Q620 620 1960 710 L1960 1080 L-40 1080 Z" fill={SNOW}/>
      {[160, 520, 1080, 1460, 1820].map((tx, i) => <Pine key={i} x={tx} y={680} s={1.2} c="#3a6e4a"/>)}
      {[200, 480, 820, 1160, 1500, 1780].map((sx, i) => (
        <circle key={i} cx={sx} cy={140 + (i % 3) * 120} r={9} fill={PAPER}/>
      ))}
      <rect x={760} y={520} width={300} height={180} fill={WOOD} stroke={WOOD_D} strokeWidth={4}/>
      <path d="M730 520 L910 420 L1090 520 Z" fill={SNOW} stroke={GREY} strokeWidth={4}/>
      <rect x={876} y={596} width={68} height={104} fill={BLACK}/>
      <rect x={800} y={566} width={46} height={46} fill={GOLD}/>
    </g>;
  }
  return null;
};
export const isCanadaBg = (k: string): k is CanadaBgKind => ['rock_ca', 'boreal_ca', 'arctic_ca', 'prairie_ca', 'river_ca', 'city_ca', 'parliament_ca', 'harbour_ca', 'winter_ca'].includes(k);
export const CANADA_GROUND: Partial<Record<CanadaBgKind, string>> = {
  rock_ca: '#9aa0a8', boreal_ca: '#2e5d3a', arctic_ca: '#eef3f8', prairie_ca: '#e8c46a',
  river_ca: '#2f6f9e', city_ca: '#8a94a6', parliament_ca: '#7a9a6a', harbour_ca: '#9a7b52', winter_ca: '#eef3f8',
};
