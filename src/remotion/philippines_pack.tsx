import React from 'react';
import {INK} from './world';
import type {PropT} from './world';

// PHILIPPINES PACK (2026-12-29). Device: THE THREE FLAGS
// (flags_ph states kingdoms/spain/america/japan/today).
const GOLD = '#e8c14a', GOLD_D = '#b8860b', RED = '#a63a2e', BLUE = '#2b4a8e';
const TEAL = '#2e8a7a', GREEN = '#3d8a4a', GREEN_D = '#2a6428', PURPLE = '#6a4a9e';
const STONE = '#c9bda6', STONE_D = '#9a8a6e', WOOD = '#7a5a38', WOOD_D = '#5a4028';
const PAPER = '#f2ead8', SEA = '#2f7f9e';

const Palm: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g>
    <path d={`M${x} ${y} q${18 * s} ${-150 * s} ${8 * s} ${-270 * s}`} stroke={WOOD_D} strokeWidth={15 * s} fill="none" strokeLinecap="round"/>
    {[-70, -35, 0, 35, 70].map((a, i) => <path key={i} d={`M${x + 8 * s} ${y - 270 * s} q${a * 2.2 * s} ${-60 * s} ${a * 3.4 * s} ${30 * s}`} stroke={GREEN} strokeWidth={13 * s} fill="none" strokeLinecap="round"/>)}
    <circle cx={x} cy={y - 258 * s} r={15 * s} fill={WOOD}/>
  </g>
);
const HouseShape: React.FC<{x: number; y: number; w?: number; c?: string}> = ({x, y, w = 520, c = WOOD}) => (
  <g>
    <rect x={x - w / 2} y={y - 190} width={w} height={190} fill="#e8dcc0" stroke={STONE_D} strokeWidth={4}/>
    <path d={`M${x - w / 2 - 50} ${y - 190} L${x} ${y - 350} L${x + w / 2 + 50} ${y - 190} Z`} fill={c} stroke={WOOD_D} strokeWidth={5} strokeLinejoin="round"/>
    <rect x={x - 40} y={y - 135} width={80} height={135} fill={WOOD_D}/>
    {[-0.32, 0.32].map((t, i) => <rect key={i} x={x + t * w - 32} y={y - 145} width={64} height={72} fill={GOLD} opacity={0.9} stroke={WOOD_D} strokeWidth={4}/>)}
  </g>
);
const Flag: React.FC<{x: number; y: number; c1: string; c2: string; sun?: boolean}> = ({x, y, c1, c2, sun}) => (
  <g>
    <rect x={x - 5} y={y - 330} width={10} height={330} fill={WOOD_D}/>
    <rect x={x + 5} y={y - 330} width={190} height={58} fill={c1} stroke={INK} strokeWidth={3}/>
    <rect x={x + 5} y={y - 272} width={190} height={58} fill={c2} stroke={INK} strokeWidth={3}/>
    {sun ? <g><path d={`M${x + 5} ${y - 330} L${x + 95} ${y - 272} L${x + 5} ${y - 214} Z`} fill={PAPER}/><circle cx={x + 42} cy={y - 272} r={17} fill={GOLD}/></g> : null}
  </g>
);

export const PhilippinesProp: React.FC<{p: PropT; f: number; d?: number; seed: string}> = ({p}) => {
  if (p.k === 'flags_ph') {
    const st = p.t ?? 'today';
    const conf: Record<string, {label: string; sub: string}> = {
      kingdoms: {label: 'MANY KINGDOMS, NO PHILIPPINES', sub: '7,641 ISLANDS, MANY PEOPLES'},
      spain: {label: 'THE FLAG OF SPAIN', sub: '333 YEARS OF COLONY'},
      america: {label: 'THE FLAG OF AMERICA', sub: 'SOLD FOR TWENTY MILLION DOLLARS'},
      japan: {label: 'THE FLAG OF JAPAN', sub: 'OCCUPATION, 1942 TO 1945'},
      today: {label: 'ONE PHILIPPINES', sub: 'THREE EMPIRES COULD NOT ERASE IT'},
    };
    const e = conf[st] ?? conf.today;
    return <g>
      <ellipse cx={0} cy={10} rx={390} ry={13} fill="#000" opacity={0.16}/>
      <rect x={-380} y={-64} width={760} height={64} fill={STONE} stroke={STONE_D} strokeWidth={5}/>
      {st === 'kingdoms' ? <g>
        <Flag x={-280} y={-64} c1={TEAL} c2={GOLD}/><Flag x={-95} y={-64} c1={PURPLE} c2={PAPER}/><Flag x={90} y={-64} c1={GREEN} c2={RED}/>
        <text x={0} y={-24} textAnchor="middle" fontSize={23} fontWeight={800} fill={INK}>TONDO, CEBU, SULU, BUTUAN</text>
      </g> : st === 'spain' ? <g><Flag x={-100} y={-64} c1={RED} c2={GOLD}/><text x={0} y={-24} textAnchor="middle" fontSize={24} fontWeight={800} fill={INK}>SPAIN, 1565 TO 1898</text></g>
      : st === 'america' ? <g><Flag x={-100} y={-64} c1={BLUE} c2={RED}/><text x={0} y={-24} textAnchor="middle" fontSize={24} fontWeight={800} fill={INK}>AMERICA, 1898 TO 1946</text></g>
      : st === 'japan' ? <g><Flag x={-100} y={-64} c1={PAPER} c2={PAPER}/><circle cx={0} cy={-330} r={42} fill={RED}/><text x={0} y={-24} textAnchor="middle" fontSize={24} fontWeight={800} fill={INK}>JAPAN, 1942 TO 1945</text></g>
      : <g><circle cx={0} cy={-300} r={185} fill={GOLD} opacity={0.2}/><Flag x={-100} y={-64} c1={BLUE} c2={RED} sun={true}/><text x={0} y={-24} textAnchor="middle" fontSize={24} fontWeight={800} fill={INK}>THE PHILIPPINES, INDEPENDENT</text></g>}
      <text x={0} y={52} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>{e.label}</text>
      <text x={0} y={92} textAnchor="middle" fontSize={24} fontWeight={700} fill={RED}>{e.sub}</text>
    </g>;
  }
  if (p.k === 'balangay_ph') return <g>
    <ellipse cx={0} cy={16} rx={380} ry={13} fill="#000" opacity={0.16}/>
    <path d="M-370 0 Q0 48 370 0 L320 -72 Q0 -26 -320 -72 Z" fill={WOOD} stroke={WOOD_D} strokeWidth={5}/>
    <path d="M-320 -72 q-50 -66 -14 -140 q40 48 60 90" fill="none" stroke={WOOD_D} strokeWidth={15} strokeLinecap="round"/>
    <path d="M320 -72 q50 -66 14 -140 q-40 48 -60 90" fill="none" stroke={WOOD_D} strokeWidth={15} strokeLinecap="round"/>
    <rect x={-7} y={-440} width={14} height={380} fill={WOOD_D}/>
    <path d="M7 -430 L250 -300 L7 -170 Z" fill={PAPER} stroke={WOOD_D} strokeWidth={4}/>
    <path d="M-7 -400 L-210 -290 L-7 -180 Z" fill={TEAL} stroke={WOOD_D} strokeWidth={4}/>
    {[-240, -140, 140, 240].map((sx, i) => <path key={i} d={`M${sx} -60 l${sx > 0 ? 70 : -70} 66`} stroke={WOOD_D} strokeWidth={10} strokeLinecap="round"/>)}
    <path d="M-380 30 q90 -22 190 0 q100 22 190 0 q90 -22 190 0 q90 22 190 0" stroke={SEA} strokeWidth={9} fill="none" opacity={0.8}/>
    <text x={0} y={82} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>THE BALANGAY BOAT</text>
  </g>;
  if (p.k === 'church_ph') return <g>
    <ellipse cx={0} cy={10} rx={360} ry={13} fill="#000" opacity={0.16}/>
    <rect x={-300} y={-260} width={420} height={260} fill={STONE} stroke={STONE_D} strokeWidth={5}/>
    <path d="M-330 -260 L-90 -410 L150 -260 Z" fill={RED} stroke={WOOD_D} strokeWidth={5}/>
    <rect x={150} y={-470} width={130} height={470} fill={STONE} stroke={STONE_D} strokeWidth={5}/>
    <path d="M135 -470 L215 -580 L295 -470 Z" fill={RED}/>
    <path d="M215 -580 v-56 M188 -612 h54" stroke={INK} strokeWidth={8}/>
    <rect x={-140} y={-150} width={100} height={150} fill={WOOD_D}/>
    <circle cx={-90} cy={-320} r={34} fill={GOLD} stroke={WOOD_D} strokeWidth={4}/>
    <Palm x={-340} y={0} s={0.9}/><Palm x={330} y={0} s={0.8}/>
    <text x={0} y={52} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>THE STONE CHURCH</text>
  </g>;
  if (p.k === 'fort_ph') return <g>
    <ellipse cx={0} cy={10} rx={380} ry={13} fill="#000" opacity={0.16}/>
    <path d="M-370 0 L-320 -180 L320 -180 L370 0 Z" fill={GREEN_D}/>
    <rect x={-340} y={-260} width={680} height={90} fill={STONE} stroke={STONE_D} strokeWidth={5}/>
    {Array.from({length: 11}, (_, i) => <rect key={i} x={-340 + i * 62} y={-302} width={40} height={46} fill={STONE} stroke={STONE_D} strokeWidth={4}/>)}
    {[-300, 300].map((tx, i) => <g key={i}><rect x={tx - 44} y={-400} width={88} height={230} fill={STONE} stroke={STONE_D} strokeWidth={5}/><path d={`M${tx - 60} -400 L${tx} -490 L${tx + 60} -400 Z`} fill={RED}/></g>)}
    <rect x={-48} y={-180} width={96} height={180} fill={WOOD_D}/>
    <path d="M0 -490 v-90 M0 -580 h120 v58 h-120" stroke={WOOD_D} strokeWidth={8} fill={GOLD}/>
    <text x={0} y={52} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>INTRAMUROS, THE WALLED CITY</text>
  </g>;
  if (p.k === 'book_ph') return <g>
    <ellipse cx={0} cy={10} rx={310} ry={12} fill="#000" opacity={0.16}/>
    <rect x={-230} y={-480} width={460} height={470} fill={PAPER} stroke={STONE_D} strokeWidth={6}/>
    <rect x={-230} y={-480} width={460} height={110} fill={BLUE}/>
    <text x={0} y={-410} textAnchor="middle" fontSize={42} fontWeight={800} fill={PAPER}>NOLI ME TANGERE</text>
    <text x={0} y={-322} textAnchor="middle" fontSize={27} fontWeight={700} fill={RED}>JOSE RIZAL, 1887</text>
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M-180 ${-260 + i * 54} h${360 - (i % 2) * 70}`} stroke="#8a7a5e" strokeWidth={9} strokeLinecap="round"/>)}
    <circle cx={0} cy={-70} r={40} fill={GOLD} stroke={GOLD_D} strokeWidth={5}/>
    <text x={0} y={52} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>THE NOVEL THAT WOKE A NATION</text>
  </g>;
  if (p.k === 'bolo_ph') return <g>
    <ellipse cx={0} cy={10} rx={340} ry={13} fill="#000" opacity={0.16}/>
    {[-220, 0, 220].map((sx, i) => <g key={i} transform={`rotate(${i === 1 ? 0 : i === 0 ? -14 : 14} ${sx} -60)`}>
      <path d={`M${sx} -60 L${sx + 34} -430 Q${sx + 70} -470 ${sx + 62} -380 L${sx + 40} -60 Z`} fill="#c8d2da" stroke={INK} strokeWidth={4}/>
      <rect x={sx - 8} y={-70} width={52} height={70} fill={WOOD_D}/>
    </g>)}
    <text x={0} y={52} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>THE BOLO, TOOL AND WEAPON</text>
  </g>;
  if (p.k === 'treaty_ph') return <g>
    <ellipse cx={0} cy={10} rx={310} ry={12} fill="#000" opacity={0.16}/>
    <rect x={-240} y={-480} width={480} height={470} fill={PAPER} stroke={STONE_D} strokeWidth={6}/>
    <text x={0} y={-405} textAnchor="middle" fontSize={40} fontWeight={800} fill={INK}>TREATY OF PARIS</text>
    <text x={0} y={-358} textAnchor="middle" fontSize={26} fontWeight={700} fill={RED}>10 DECEMBER 1898</text>
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M-190 ${-300 + i * 52} h${380 - (i % 2) * 70}`} stroke="#8a7a5e" strokeWidth={9} strokeLinecap="round"/>)}
    <circle cx={140} cy={-80} r={54} fill={RED} stroke="#7a241c" strokeWidth={5}/>
    <text x={140} y={-68} textAnchor="middle" fontSize={30} fontWeight={800} fill={PAPER}>$20M</text>
    <text x={0} y={52} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>SOLD WITHOUT BEING ASKED</text>
  </g>;
  if (p.k === 'school_ph') return <g>
    <ellipse cx={0} cy={10} rx={370} ry={13} fill="#000" opacity={0.16}/>
    <HouseShape x={0} y={0} w={620} c={TEAL}/>
    <rect x={-150} y={-470} width={300} height={86} fill={PAPER} stroke={STONE_D} strokeWidth={5}/>
    <text x={0} y={-415} textAnchor="middle" fontSize={40} fontWeight={800} fill={INK}>PUBLIC SCHOOL</text>
    <Palm x={-360} y={0} s={0.9}/><Palm x={360} y={0} s={0.9}/>
    <text x={0} y={52} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>ENGLISH IN EVERY CLASSROOM</text>
  </g>;
  if (p.k === 'jeepney_ph') return <g>
    <ellipse cx={0} cy={10} rx={380} ry={13} fill="#000" opacity={0.16}/>
    <rect x={-350} y={-230} width={700} height={170} rx={26} fill={TEAL} stroke={INK} strokeWidth={5}/>
    <rect x={-350} y={-300} width={560} height={84} rx={20} fill={GOLD} stroke={INK} strokeWidth={5}/>
    {[-280, -170, -60, 50, 150].map((wx, i) => <rect key={i} x={wx} y={-292} width={84} height={66} fill="#bfe3f2" stroke={INK} strokeWidth={3}/>)}
    <rect x={230} y={-210} width={120} height={90} fill="#bfe3f2" stroke={INK} strokeWidth={4}/>
    {[-230, 230].map((wx, i) => <g key={i}><circle cx={wx} cy={-46} r={58} fill="#2b2b33"/><circle cx={wx} cy={-46} r={26} fill={STONE}/></g>)}
    <text x={-40} y={-130} textAnchor="middle" fontSize={44} fontWeight={800} fill={PAPER}>MANILA</text>
    <text x={0} y={52} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>THE JEEPNEY, BORN OF WAR</text>
  </g>;
  return null;
};
export const PHILIPPINES_PROPS = ['flags_ph', 'balangay_ph', 'church_ph', 'fort_ph', 'book_ph', 'bolo_ph', 'treaty_ph', 'school_ph', 'jeepney_ph'];
export const isPhilippinesProp = (k: string) => PHILIPPINES_PROPS.includes(k);

export type PhilippinesBgKind = 'manila_ph' | 'cebu_ph' | 'coast_ph' | 'rice_ph' | 'city_ph' | 'field_ph' | 'harbor_ph';
export const PhilippinesBg: React.FC<{bg: PhilippinesBgKind; f: number; cx: number; seed: string}> = ({bg}) => {
  const sky = (c1 = '#a8d4e8', c2 = '#8ab86a') => <g>
    <rect width={1920} height={1080} fill={c1}/>
    <rect y={540} width={1920} height={540} fill={c2}/>
    <circle cx={1640} cy={145} r={72} fill="#f2d98a"/>
  </g>;
  if (bg === 'manila_ph' || bg === 'city_ph') return <g>
    {sky('#9fc8dc', '#7a9a68')}
    {[140, 480, 1400, 1740].map((hx, i) => <HouseShape key={i} x={hx} y={780 + (i % 2) * 50} w={370}/>)}
    <g><rect x={860} y={310} width={200} height={450} fill={STONE} stroke={STONE_D} strokeWidth={5}/><path d="M830 310 L960 165 L1090 310 Z" fill={RED}/><rect x={928} y={430} width={64} height={110} fill={GOLD}/><rect x={928} y={610} width={64} height={150} fill={WOOD_D}/></g>
    <rect y={770} width={1920} height={310} fill="#6f9455"/>
    <Palm x={110} y={1030} s={1.15}/><Palm x={1830} y={1030} s={1.15}/>
  </g>;
  if (bg === 'coast_ph' || bg === 'harbor_ph' || bg === 'cebu_ph') return <g>
    {sky('#a8dcec', '#e3d3a4')}
    <rect y={540} width={1920} height={350} fill={SEA}/>
    {[0, 1, 2].map((i) => <path key={i} d={`M-40 ${620 + i * 82} q300 -24 600 0 q300 24 600 0 q300 -24 760 0`} stroke={PAPER} strokeWidth={6} fill="none" opacity={0.55}/>)}
    <path d="M-40 890 Q700 815 1960 905 L1960 1080 L-40 1080 Z" fill="#e3d3a4"/>
    <path d="M1250 540 L1430 300 L1610 540 Z" fill={GREEN_D}/>
    <Palm x={180} y={1010} s={1.1}/><Palm x={1750} y={1000} s={1.0}/>
  </g>;
  if (bg === 'rice_ph') return <g>
    {sky('#a8d4e8', '#7ab86a')}
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M-40 ${620 + i * 115} Q600 ${560 + i * 115} 1200 ${625 + i * 115} Q1600 ${670 + i * 115} 1960 ${610 + i * 115} L1960 ${700 + i * 115} Q1000 ${770 + i * 115} -40 ${700 + i * 115} Z`} fill={i % 2 ? '#5a9a4a' : '#8ac86a'}/>)}
    <Palm x={220} y={760} s={1.0}/><Palm x={1720} y={740} s={0.95}/>
  </g>;
  return <g>
    {sky('#a8d4e8', '#86a860')}
    <path d="M-40 630 Q600 530 1200 620 Q1600 670 1960 610 L1960 1080 L-40 1080 Z" fill="#7a9a58"/>
    <path d="M-40 830 Q700 750 1960 850 L1960 1080 L-40 1080 Z" fill="#688a4e"/>
    <Palm x={190} y={920} s={1.2}/><Palm x={1750} y={900} s={1.1}/>
  </g>;
};
export const isPhilippinesBg = (k: string): k is PhilippinesBgKind => ['manila_ph', 'cebu_ph', 'coast_ph', 'rice_ph', 'city_ph', 'field_ph', 'harbor_ph'].includes(k);
export const PHILIPPINES_GROUND: Partial<Record<PhilippinesBgKind, string>> = {
  manila_ph: '#6f9455', cebu_ph: '#e3d3a4', coast_ph: '#e3d3a4',
  rice_ph: '#5a9a4a', city_ph: '#6f9455', field_ph: '#688a4e', harbor_ph: '#e3d3a4',
};
