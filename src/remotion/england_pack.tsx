import React from 'react';
import {INK} from './world';
import type {PropT} from './world';

// ENGLAND PACK (2026-12-28). Device: THE SEVEN CROWNS
// (crowns_en states seven/danelaw/alfred/edward/aethelstan/today).
const GOLD = '#e8c14a', GOLD_D = '#b8860b', RED = '#a63a2e', BLUE = '#2b4a8e';
const PURPLE = '#6a4a9e', TEAL = '#2e8a7a', GREEN = '#5a8a3a', GREEN_D = '#3d6428';
const STONE = '#c9bda6', STONE_D = '#9a8a6e', WOOD = '#7a5a38', WOOD_D = '#5a4028';
const PAPER = '#f2ead8', SKY = '#bcd6e8', SEA = '#2f6f9e';

const Crown: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = GOLD}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-70 0 L-84 -84 L-38 -34 L0 -104 L38 -34 L84 -84 L70 0 Z" fill={c} stroke={GOLD_D} strokeWidth={5} strokeLinejoin="round"/>
    <rect x={-72} y={-6} width={144} height={26} rx={8} fill={c} stroke={GOLD_D} strokeWidth={5}/>
    {[-40, 0, 40].map((cx, i) => <circle key={i} cx={cx} cy={7} r={9} fill={i === 1 ? RED : BLUE}/>)}
    {[-84, 0, 84].map((cx, i) => <circle key={i} cx={cx} cy={i === 1 ? -112 : -92} r={11} fill={c} stroke={GOLD_D} strokeWidth={4}/>)}
  </g>
);
const Tree: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g>
    <rect x={x - 8 * s} y={y - 90 * s} width={16 * s} height={90 * s} fill={WOOD_D}/>
    <circle cx={x} cy={y - 150 * s} r={72 * s} fill={GREEN}/>
    <circle cx={x - 52 * s} cy={y - 104 * s} r={48 * s} fill={GREEN_D}/>
    <circle cx={x + 52 * s} cy={y - 104 * s} r={48 * s} fill={GREEN_D}/>
  </g>
);
const HallShape: React.FC<{x: number; y: number; w?: number; c?: string}> = ({x, y, w = 520, c = WOOD}) => (
  <g>
    <rect x={x - w / 2} y={y - 200} width={w} height={200} fill="#e0d0ae" stroke={STONE_D} strokeWidth={4}/>
    <path d={`M${x - w / 2 - 40} ${y - 200} L${x} ${y - 340} L${x + w / 2 + 40} ${y - 200} Z`} fill={c} stroke={WOOD_D} strokeWidth={5} strokeLinejoin="round"/>
    <rect x={x - 42} y={y - 140} width={84} height={140} fill={WOOD_D}/>
    {[-0.32, 0.32].map((t, i) => <rect key={i} x={x + t * w - 34} y={y - 150} width={68} height={76} fill={GOLD} opacity={0.9} stroke={WOOD_D} strokeWidth={4}/>)}
    {[-0.44, -0.16, 0.16, 0.44].map((t, i) => <rect key={i} x={x + t * w - 7} y={y - 200} width={14} height={200} fill={WOOD_D} opacity={0.65}/>)}
  </g>
);

export const EnglandProp: React.FC<{p: PropT; f: number; d?: number; seed: string}> = ({p}) => {
  if (p.k === 'crowns_en') {
    const st = p.t ?? 'today';
    const conf: Record<string, {n: number; label: string; sub: string}> = {
      seven: {n: 7, label: 'SEVEN KINGDOMS', sub: 'NO ENGLAND YET'},
      danelaw: {n: 2, label: 'WESSEX AND THE DANELAW', sub: 'ONE KINGDOM LEFT STANDING'},
      alfred: {n: 1, label: 'ALFRED HOLDS WESSEX', sub: 'THE SEED OF ENGLAND'},
      edward: {n: 1, label: 'EDWARD AND AETHELFLAED', sub: 'THE BURHS MARCH NORTH'},
      aethelstan: {n: 1, label: 'ONE KING OF THE ENGLISH', sub: '927 — ENGLAND IS FORMED'},
      today: {n: 1, label: 'ONE ENGLAND', sub: 'SEVEN CROWNS BECAME ONE'},
    };
    const e = conf[st] ?? conf.today;
    const cols = [BLUE, PURPLE, TEAL, RED, GREEN, '#c97a2e', GOLD];
    const names = ['NORTHUMBRIA', 'MERCIA', 'EAST ANGLIA', 'ESSEX', 'KENT', 'SUSSEX', 'WESSEX'];
    return <g>
      <ellipse cx={0} cy={10} rx={380} ry={13} fill="#000" opacity={0.16}/>
      <rect x={-370} y={-70} width={740} height={70} fill={STONE} stroke={STONE_D} strokeWidth={5}/>
      {e.n === 7 ? names.map((nm, i) => (
        <g key={i}>
          <Crown x={-300 + i * 100} y={-92 - (i % 2) * 66} s={0.52} c={cols[i] === GOLD ? GOLD : cols[i]}/>
          <text x={-300 + i * 100} y={-30} textAnchor="middle" fontSize={17} fontWeight={800} fill={INK}>{nm}</text>
        </g>
      )) : e.n === 2 ? <g>
        <Crown x={-190} y={-110} s={1.15} c={GOLD}/>
        <text x={-190} y={-34} textAnchor="middle" fontSize={24} fontWeight={800} fill={INK}>WESSEX</text>
        <Crown x={190} y={-110} s={1.15} c="#8a93a6"/>
        <text x={190} y={-34} textAnchor="middle" fontSize={24} fontWeight={800} fill={INK}>THE DANELAW</text>
        <path d="M-40 -300 L40 -300" stroke={RED} strokeWidth={10} strokeLinecap="round"/>
      </g> : <g>
        <circle cx={0} cy={-300} r={190} fill={GOLD} opacity={0.22}/>
        <Crown x={0} y={-120} s={1.9}/>
        <text x={0} y={-34} textAnchor="middle" fontSize={26} fontWeight={800} fill={INK}>{st === 'today' ? 'ENGLAND' : st.toUpperCase()}</text>
      </g>}
      <text x={0} y={52} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>{e.label}</text>
      <text x={0} y={92} textAnchor="middle" fontSize={24} fontWeight={700} fill={RED}>{e.sub}</text>
    </g>;
  }
  if (p.k === 'burh_en') return <g>
    <ellipse cx={0} cy={10} rx={370} ry={13} fill="#000" opacity={0.16}/>
    <path d="M-360 0 L-320 -170 L320 -170 L360 0 Z" fill={GREEN_D}/>
    <rect x={-330} y={-250} width={660} height={90} fill={STONE} stroke={STONE_D} strokeWidth={5}/>
    {Array.from({length: 11}, (_, i) => <rect key={i} x={-330 + i * 60} y={-292} width={38} height={46} fill={STONE} stroke={STONE_D} strokeWidth={4}/>)}
    {[-300, 300].map((tx, i) => <g key={i}><rect x={tx - 42} y={-380} width={84} height={220} fill={STONE} stroke={STONE_D} strokeWidth={5}/><path d={`M${tx - 58} -380 L${tx} -470 L${tx + 58} -380 Z`} fill={RED}/></g>)}
    <HallShape x={0} y={-250} w={340}/>
    <rect x={-46} y={-170} width={92} height={170} fill={WOOD_D}/>
    <path d="M0 -470 v-90" stroke={WOOD_D} strokeWidth={8}/>
    <path d="M0 -560 q64 -18 128 0 v62 q-64 -18 -128 0 Z" fill={GOLD} stroke={GOLD_D} strokeWidth={4}/>
    <text x={0} y={52} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>A BURH — FORTIFIED TOWN</text>
  </g>;
  if (p.k === 'longship_en') return <g>
    <ellipse cx={0} cy={16} rx={380} ry={13} fill="#000" opacity={0.16}/>
    <path d="M-380 0 Q0 44 380 0 L340 -66 Q0 -24 -340 -66 Z" fill={WOOD} stroke={WOOD_D} strokeWidth={5}/>
    <path d="M-340 -66 q-56 -70 -18 -150 q44 52 66 96" fill="none" stroke={WOOD_D} strokeWidth={16} strokeLinecap="round"/>
    <path d="M340 -66 q56 -70 18 -150 q-44 52 -66 96" fill="none" stroke={WOOD_D} strokeWidth={16} strokeLinecap="round"/>
    <rect x={-8} y={-470} width={16} height={410} fill={WOOD_D}/>
    {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-168 + i * 56} y={-452} width={56} height={252} fill={i % 2 ? PAPER : RED} stroke={WOOD_D} strokeWidth={3}/>)}
    {[-260, -170, -80, 80, 170, 260].map((sx, i) => <g key={i}><circle cx={sx} cy={-92} r={34} fill={i % 2 ? GOLD : BLUE} stroke={INK} strokeWidth={4}/><circle cx={sx} cy={-92} r={11} fill={STONE}/></g>)}
    <path d="M-380 26 q90 -22 190 0 q100 22 190 0 q90 -22 190 0 q90 22 190 0" stroke={SEA} strokeWidth={9} fill="none" opacity={0.8}/>
    <text x={0} y={78} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>THE VIKING LONGSHIP</text>
  </g>;
  if (p.k === 'shieldwall_en') return <g>
    <ellipse cx={0} cy={10} rx={370} ry={13} fill="#000" opacity={0.16}/>
    {[-300, -200, -100, 0, 100, 200, 300].map((sx, i) => <g key={i}>
      <path d={`M${sx} -330 l16 -120`} stroke={STONE_D} strokeWidth={8} strokeLinecap="round"/>
      <path d={`M${sx + 16} -450 l-12 34 l26 0 Z`} fill="#b9c2cc"/>
      <circle cx={sx} cy={-180} r={88} fill={i % 2 ? RED : GOLD} stroke={WOOD_D} strokeWidth={7}/>
      <circle cx={sx} cy={-180} r={54} fill="none" stroke={PAPER} strokeWidth={10} opacity={0.55}/>
      <circle cx={sx} cy={-180} r={20} fill={STONE} stroke={INK} strokeWidth={4}/>
      <rect x={sx - 34} y={-92} width={68} height={92} fill="#5a6068"/>
    </g>)}
    <text x={0} y={52} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>THE SHIELD WALL</text>
  </g>;
  if (p.k === 'charter_en') return <g>
    <ellipse cx={0} cy={10} rx={300} ry={12} fill="#000" opacity={0.16}/>
    <rect x={-240} y={-470} width={480} height={460} fill={PAPER} stroke={STONE_D} strokeWidth={6}/>
    <text x={0} y={-398} textAnchor="middle" fontSize={38} fontWeight={800} fill={INK}>REX ANGLORUM</text>
    <text x={0} y={-352} textAnchor="middle" fontSize={25} fontWeight={700} fill={RED}>KING OF THE ENGLISH</text>
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-190 ${-300 + i * 52} h${380 - (i % 2) * 70}`} stroke="#8a7a5e" strokeWidth={9} strokeLinecap="round"/>)}
    <circle cx={150} cy={-84} r={52} fill={RED} stroke="#7a241c" strokeWidth={5}/>
    <Crown x={150} y={-70} s={0.42} c={PAPER}/>
    <text x={0} y={52} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>THE KING'S CHARTER</text>
  </g>;
  if (p.k === 'coin_en') return <g>
    <ellipse cx={0} cy={10} rx={320} ry={12} fill="#000" opacity={0.16}/>
    {[-190, 0, 190].map((cx, i) => <g key={i}>
      <circle cx={cx} cy={-220} r={150} fill="#d9d9de" stroke="#8a93a6" strokeWidth={8}/>
      <circle cx={cx} cy={-220} r={122} fill="none" stroke="#8a93a6" strokeWidth={4}/>
      <Crown x={cx} y={-196} s={0.95}/>
      <text x={cx} y={-112} textAnchor="middle" fontSize={27} fontWeight={800} fill={INK}>{['WESSEX', 'ENGLAND', 'ONE COIN'][i]}</text>
    </g>)}
    <text x={0} y={52} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>ONE KING, ONE COINAGE</text>
  </g>;
  if (p.k === 'dyke_en') return <g>
    <ellipse cx={0} cy={10} rx={380} ry={13} fill="#000" opacity={0.16}/>
    <path d="M-380 0 L-120 -300 L60 -300 L220 0 Z" fill={GREEN} stroke={GREEN_D} strokeWidth={5}/>
    <path d="M60 -300 L220 0 L380 0 L300 -210 Z" fill="#7a6a4e"/>
    {[-260, -150, -40].map((tx, i) => <Tree key={i} x={tx} y={-40 - i * 30} s={0.8}/>)}
    <path d="M-120 -300 h180" stroke={PAPER} strokeWidth={10}/>
    <text x={-30} y={-336} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>OFFA'S DYKE</text>
    <text x={0} y={52} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>A WALL BETWEEN PEOPLES</text>
  </g>;
  if (p.k === 'hall_en') return <g>
    <ellipse cx={0} cy={10} rx={360} ry={13} fill="#000" opacity={0.16}/>
    <HallShape x={0} y={0} w={640}/>
    <Tree x={-330} y={0} s={0.9}/><Tree x={330} y={0} s={0.9}/>
    <text x={0} y={52} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>THE KING'S HALL</text>
  </g>;
  if (p.k === 'jewel_en') return <g>
    <ellipse cx={0} cy={10} rx={300} ry={12} fill="#000" opacity={0.16}/>
    <path d="M0 -520 L150 -330 Q170 -150 0 -60 Q-170 -150 -150 -330 Z" fill={GOLD} stroke={GOLD_D} strokeWidth={7}/>
    <path d="M0 -470 L112 -330 Q126 -190 0 -112 Q-126 -190 -112 -330 Z" fill="#7ab8d9" stroke={BLUE} strokeWidth={5}/>
    <circle cx={0} cy={-360} r={44} fill={PAPER}/>
    <path d="M-58 -280 q58 -40 116 0 l-16 110 h-84 Z" fill={GREEN}/>
    <path d="M-120 -180 q120 60 240 0" stroke={RED} strokeWidth={16} fill="none"/>
    <text x={0} y={52} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>THE ALFRED JEWEL</text>
    <text x={0} y={90} textAnchor="middle" fontSize={23} fontWeight={700} fill={RED}>ALFRED ORDERED ME MADE</text>
  </g>;
  return null;
};
export const ENGLAND_PROPS = ['crowns_en', 'burh_en', 'longship_en', 'shieldwall_en', 'charter_en', 'coin_en', 'dyke_en', 'hall_en', 'jewel_en'];
export const isEnglandProp = (k: string) => ENGLAND_PROPS.includes(k);

export type EnglandBgKind = 'winchester_en' | 'marsh_en' | 'coast_en' | 'field_en' | 'york_en' | 'london_en' | 'tamworth_en';
export const EnglandBg: React.FC<{bg: EnglandBgKind; f: number; cx: number; seed: string}> = ({bg}) => {
  const sky = (c1 = '#a8c8e0', c2 = '#e8ddc0') => <g>
    <rect width={1920} height={1080} fill={c1}/>
    <rect y={520} width={1920} height={560} fill={c2}/>
    <circle cx={1620} cy={150} r={70} fill="#f2d98a"/>
  </g>;
  if (bg === 'winchester_en' || bg === 'york_en' || bg === 'london_en' || bg === 'tamworth_en') {
    const river = bg === 'london_en' || bg === 'york_en';
    return <g>
      {sky('#9fc0dc', '#8aa86a')}
      {[180, 520, 1380, 1720].map((hx, i) => <HallShape key={i} x={hx} y={760 + (i % 2) * 60} w={380}/>)}
      <g>
        <rect x={860} y={300} width={200} height={460} fill={STONE} stroke={STONE_D} strokeWidth={5}/>
        <path d="M830 300 L960 150 L1090 300 Z" fill={RED}/>
        <rect x={928} y={420} width={64} height={110} fill={GOLD}/>
        <rect x={928} y={600} width={64} height={160} fill={WOOD_D}/>
      </g>
      <rect y={760} width={1920} height={320} fill="#7a9a58"/>
      {river ? <g><rect y={880} width={1920} height={200} fill={SEA}/>{[0, 1].map((i) => <path key={i} d={`M-40 ${940 + i * 70} q300 -22 600 0 q300 22 600 0 q300 -22 760 0`} stroke={PAPER} strokeWidth={6} fill="none" opacity={0.55}/>)}</g> : null}
      <Tree x={120} y={1020} s={1.2}/><Tree x={1820} y={1020} s={1.2}/>
    </g>;
  }
  if (bg === 'marsh_en') return <g>
    {sky('#8aa8b8', '#6a8a5e')}
    {[0, 1, 2].map((i) => <path key={i} d={`M-40 ${640 + i * 130} Q500 ${580 + i * 130} 1000 ${650 + i * 130} Q1500 ${710 + i * 130} 1960 ${630 + i * 130} L1960 ${720 + i * 130} Q1000 ${790 + i * 130} -40 ${720 + i * 130} Z`} fill={i % 2 ? '#5a7a8a' : SEA} opacity={0.85}/>)}
    {Array.from({length: 26}, (_, i) => <path key={i} d={`M${60 + i * 74} 1080 q${(i % 3 - 1) * 26} -220 ${((i * 7) % 40) - 20} -330`} stroke={GREEN_D} strokeWidth={9} fill="none" strokeLinecap="round"/>)}
    <Tree x={240} y={700} s={1.1}/><Tree x={1700} y={680} s={1.0}/>
  </g>;
  if (bg === 'coast_en') return <g>
    {sky('#a8cce4', '#d9c9a0')}
    <rect y={560} width={1920} height={330} fill={SEA}/>
    {[0, 1, 2].map((i) => <path key={i} d={`M-40 ${640 + i * 80} q300 -24 600 0 q300 24 600 0 q300 -24 760 0`} stroke={PAPER} strokeWidth={6} fill="none" opacity={0.55}/>)}
    <path d="M-40 890 Q700 820 1960 910 L1960 1080 L-40 1080 Z" fill="#d9c9a0"/>
    <path d="M1240 560 L1420 300 L1600 560 Z" fill={STONE} stroke={STONE_D} strokeWidth={5}/>
    <rect x={1388} y={210} width={64} height={110} fill={STONE} stroke={STONE_D} strokeWidth={4}/>
    <path d="M1372 210 L1420 140 L1468 210 Z" fill={RED}/>
  </g>;
  // field_en
  return <g>
    {sky('#a8c8e0', '#86a860')}
    <path d="M-40 620 Q600 520 1200 610 Q1600 660 1960 600 L1960 1080 L-40 1080 Z" fill="#7a9a58"/>
    <path d="M-40 820 Q700 740 1960 840 L1960 1080 L-40 1080 Z" fill="#6a8a4e"/>
    <Tree x={180} y={900} s={1.3}/><Tree x={1740} y={880} s={1.2}/><Tree x={420} y={760} s={0.9}/>
  </g>;
};
export const isEnglandBg = (k: string): k is EnglandBgKind => ['winchester_en', 'marsh_en', 'coast_en', 'field_en', 'york_en', 'london_en', 'tamworth_en'].includes(k);
export const ENGLAND_GROUND: Partial<Record<EnglandBgKind, string>> = {
  winchester_en: '#7a9a58', marsh_en: '#6a8a5e', coast_en: '#d9c9a0',
  field_en: '#6a8a4e', york_en: '#7a9a58', london_en: '#7a9a58', tamworth_en: '#7a9a58',
};
