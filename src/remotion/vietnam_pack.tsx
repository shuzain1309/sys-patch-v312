import React from 'react';
import {INK} from './world';
import type {PropT} from './world';

// ── VIETNAM PACK (2026-12-24) ────────────────────────────────────────────
// For "Why Did Vietnam Beat Every Empire That Invaded It?" Device: THE
// RIVER GATE (gate_vn states: china / mongol / ming / france / america /
// today) — a stylised S-shaped Vietnam behind a river gate that each
// invader's banner tries, and fails, to hold. Colours: flag red #c0392b,
// flag gold #e8c14a, delta green #3a7d44, jungle #1f4a2e, river blue
// #2f6f9e, mud #7a6248, citadel stone #b8a888.
// Every backdrop paints a FULL-FRAME BASE first (sky + VIETNAM_GROUND to
// y1080). No vessel props are staged, so no water-surface rule applies;
// river_vn keeps its water band low with a mud bank for actors/props.

const RED = '#c0392b', RED_D = '#8e2a20', GOLD = '#e8c14a', GOLD_D = '#c9972e';
const GREEN = '#3a7d44', GREEN_D = '#1f4a2e', RICE = '#8fbf5a', BLUE = '#2f6f9e', BLUE_D = '#1f4f73';
const WOOD = '#7a6248', WOOD_D = '#5d4630', PAPER = '#f2ead8', BLACK = '#2b2b30';
const STONE = '#b8a888', STONE_D = '#8a7a5c', MUD = '#6e5638';

const Palm: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g>
    <path d={`M${x} ${y} q${18 * s} ${-90 * s} ${6 * s} ${-170 * s}`} stroke={WOOD_D} strokeWidth={11 * s} fill="none"/>
    {[-70, -35, 0, 35, 70].map((a, i) => (
      <path key={i} d={`M${x + 6 * s} ${y - 170 * s} q${a * 1.7 * s} ${-46 * s} ${a * 2.5 * s} ${26 * s}`}
        stroke={GREEN} strokeWidth={9 * s} fill="none"/>
    ))}
  </g>
);
const Karst: React.FC<{x: number; y: number; h: number; w?: number}> = ({x, y, h, w = 130}) => (
  <path d={`M${x - w} ${y} L${x - w * 0.55} ${y - h * 0.72} Q${x} ${y - h} ${x + w * 0.5} ${y - h * 0.78} L${x + w} ${y} Z`}
    fill={GREEN_D} stroke={GREEN} strokeWidth={3}/>
);

// ── PROPS ────────────────────────────────────────────────────────────────
export const VietnamProp: React.FC<{p: PropT; f: number; d?: number; seed: string}> = ({p}) => {
  if (p.k === 'gate_vn') {
    // THE DEVICE: S-shaped Vietnam, river gate, invader banner state.
    const st = p.t ?? 'today';
    const banner: Record<string, {c: string; label: string}> = {
      china: {c: '#a03a2a', label: 'CHINA'}, mongol: {c: '#33516e', label: 'THE MONGOLS'},
      ming: {c: '#8e2a3a', label: 'MING CHINA'}, france: {c: '#2b4a8e', label: 'FRANCE'},
      america: {c: '#3a4a8e', label: 'AMERICA'}, today: {c: RED, label: 'VIETNAM'},
    };
    const b = banner[st] ?? banner.today;
    return <g>
      <ellipse cx={0} cy={8} rx={340} ry={12} fill="#000" opacity={0.16}/>
      {/* S-shaped country board */}
      <path d="M60 -360 L190 -330 L150 -240 L96 -170 L150 -96 L120 -10 L-30 0 L-70 -90 L-6 -176 L-70 -252 L-30 -344 Z"
        fill={RICE} stroke={GREEN_D} strokeWidth={6}/>
      <path d="M60 -360 L190 -330 L176 -292 L30 -318 Z" fill={GREEN}/>
      <path d="M-30 0 L120 -10 L104 -54 L-52 -42 Z" fill={GREEN}/>
      {/* river across the gate */}
      <path d="M-330 -64 Q0 -104 330 -64 L330 -6 Q0 -40 -330 -6 Z" fill={BLUE} opacity={0.9}/>
      {/* gate posts + lintel */}
      <rect x={-196} y={-330} width={34} height={330} fill={STONE} stroke={STONE_D} strokeWidth={4}/>
      <rect x={162} y={-330} width={34} height={330} fill={STONE} stroke={STONE_D} strokeWidth={4}/>
      <path d="M-240 -330 Q0 -396 240 -330 L240 -282 Q0 -342 -240 -282 Z" fill={RED_D} stroke={WOOD_D} strokeWidth={4}/>
      {/* state banner, lowered/fallen for invaders, flying for today */}
      {st === 'today' ? <g>
        <path d="M0 -372 v-96" stroke={WOOD_D} strokeWidth={9}/>
        <path d="M0 -468 h168 v96 h-168 Z" fill={RED} stroke={INK} strokeWidth={3.4}/>
        <path d="M84 -448 L98 -410 L138 -410 L106 -386 L118 -348 L84 -372 L50 -348 L62 -386 L30 -410 L70 -410 Z" fill={GOLD}/>
      </g> : <g>
        <path d="M-150 -120 l120 62" stroke={WOOD_D} strokeWidth={9}/>
        <path d="M-96 -96 h150 v84 h-150 Z" fill={b.c} stroke={INK} strokeWidth={3.4} opacity={0.92}/>
        <text x={-21} y={-42} textAnchor="middle" fontSize={27} fontWeight={800} fill={PAPER}>{b.label}</text>
      </g>}
      <text x={0} y={44} textAnchor="middle" fontSize={30} fontWeight={800} fill={GREEN_D}>
        {st === 'today' ? 'THE GATE STILL STANDS' : 'THE GATE DID NOT HOLD FOR THEM'}
      </text>
    </g>;
  }
  if (p.k === 'stakes_vn') {
    // Bach Dang iron-tipped stakes in the mud at low tide.
    return <g>
      <ellipse cx={0} cy={8} rx={300} ry={12} fill="#000" opacity={0.16}/>
      <path d="M-320 0 Q0 -34 320 0 L320 8 L-320 8 Z" fill={MUD}/>
      {[-260, -180, -100, -20, 60, 140, 220].map((sx, i) => (
        <g key={i}>
          <path d={`M${sx} 0 L${sx + (i % 2 ? 26 : -14)} ${-196 - (i % 3) * 34}`} stroke={WOOD_D} strokeWidth={17}/>
          <path d={`M${sx + (i % 2 ? 26 : -14)} ${-196 - (i % 3) * 34} l${i % 2 ? 10 : -6} -40 l16 34 Z`} fill={BLACK}/>
        </g>
      ))}
      <path d="M-320 -44 Q0 -72 320 -44" stroke={BLUE} strokeWidth={7} fill="none" opacity={0.7}/>
      <text x={0} y={46} textAnchor="middle" fontSize={27} fontWeight={700} fill={INK}>STAKES UNDER THE TIDE</text>
    </g>;
  }
  if (p.k === 'conical_vn') {
    // Non la conical hat on a stand: the farmer's Vietnam.
    return <g>
      <ellipse cx={0} cy={6} rx={180} ry={11} fill="#000" opacity={0.16}/>
      <path d="M0 0 v-120" stroke={WOOD_D} strokeWidth={13}/>
      <path d="M0 -330 L230 -118 Q0 -70 -230 -118 Z" fill="#e8d8a0" stroke={GOLD_D} strokeWidth={4}/>
      {[-150, -75, 0, 75, 150].map((rx, i) => (
        <path key={i} d={`M0 -330 L${rx} ${-104 - Math.abs(rx) / 9}`} stroke={GOLD_D} strokeWidth={3} opacity={0.7}/>
      ))}
      <path d="M-70 -132 q70 34 140 0" stroke={RED} strokeWidth={8} fill="none"/>
    </g>;
  }
  if (p.k === 'banner_vn') {
    const t = p.t ?? 'vietnam';
    const cloth: Record<string, string> = {china: '#a03a2a', mongol: '#33516e', ming: '#8e2a3a', france: '#2b4a8e', america: '#3a4a8e', vietnam: RED};
    return <g>
      <ellipse cx={0} cy={6} rx={130} ry={10} fill="#000" opacity={0.16}/>
      <path d="M0 0 v-392" stroke={WOOD_D} strokeWidth={13}/>
      <path d="M0 -392 h238 v134 h-238 Z" fill={cloth[t] ?? RED} stroke={INK} strokeWidth={3.4}/>
      {t === 'vietnam' && <path d="M119 -366 L134 -324 L178 -324 L143 -298 L156 -256 L119 -282 L82 -256 L95 -298 L60 -324 L104 -324 Z" fill={GOLD}/>}
      {t === 'france' && <g><rect x={0} y={-392} width={80} height={134} fill="#2b4a8e"/><rect x={80} y={-392} width={79} height={134} fill={PAPER}/><rect x={159} y={-392} width={79} height={134} fill={RED}/></g>}
      {t === 'america' && <g>{[0, 1, 2, 3].map((i) => <rect key={i} x={0} y={-392 + i * 38} width={238} height={19} fill={PAPER}/>)}
        <rect x={0} y={-392} width={104} height={72} fill="#2b2b6e"/></g>}
      {(t === 'china' || t === 'ming') && <circle cx={119} cy={-325} r={40} fill={GOLD} stroke={GOLD_D} strokeWidth={4}/>}
      {t === 'mongol' && <path d="M60 -300 q59 -72 118 0 q-59 30 -118 0 Z" fill={GOLD}/>}
    </g>;
  }
  if (p.k === 'bicycle_vn') {
    // Dien Bien Phu supply bicycle, loaded far beyond design.
    return <g>
      <ellipse cx={0} cy={8} rx={290} ry={12} fill="#000" opacity={0.16}/>
      {[-168, 168].map((wx, i) => (
        <g key={i}><circle cx={wx} cy={-82} r={82} fill="none" stroke={BLACK} strokeWidth={9}/>
        {[0, 60, 120].map((a) => <path key={a} d={`M${wx - 76} -82 h152`} stroke={STONE_D} strokeWidth={4} transform={`rotate(${a} ${wx} -82)`}/>)}
        </g>
      ))}
      <path d="M-168 -82 L-30 -216 L150 -82 L-30 -216 L-58 -82 Z" stroke={GREEN_D} strokeWidth={11} fill="none"/>
      <path d="M150 -82 L182 -238 M182 -238 h-64 M-30 -216 l-14 -44 h-56" stroke={BLACK} strokeWidth={10} fill="none"/>
      {[-70, 6, 82].map((bx, i) => (
        <rect key={i} x={bx - 52} y={-348 + (i % 2) * 26} width={104} height={118} rx={16}
          fill={i % 2 ? '#c9b690' : WOOD} stroke={WOOD_D} strokeWidth={4}/>
      ))}
      <text x={0} y={46} textAnchor="middle" fontSize={27} fontWeight={700} fill={INK}>SUPPLIES BY BICYCLE</text>
    </g>;
  }
  if (p.k === 'cannon_vn') {
    return <g>
      <ellipse cx={0} cy={8} rx={280} ry={12} fill="#000" opacity={0.16}/>
      <path d="M-190 -128 L210 -196 L226 -140 L-160 -66 Z" fill={BLACK}/>
      <rect x={196} y={-208} width={34} height={80} fill={BLACK} transform="rotate(-10 213 -168)"/>
      <path d="M-120 -70 L-230 0 h120 L-40 -60 Z" fill={WOOD_D}/>
      {[-96, 44].map((wx, i) => (
        <g key={i}><circle cx={wx} cy={-62} r={62} fill={WOOD} stroke={WOOD_D} strokeWidth={6}/>
        <circle cx={wx} cy={-62} r={16} fill={BLACK}/></g>
      ))}
      {[150, 212, 182].map((cx, i) => <circle key={i} cx={cx} cy={-26 - (i === 2 ? 44 : 0)} r={27} fill={BLACK}/>)}
    </g>;
  }
  if (p.k === 'flag_vn') {
    // Modern Vietnamese flag on a pole.
    return <g>
      <ellipse cx={0} cy={6} rx={140} ry={10} fill="#000" opacity={0.16}/>
      <path d="M0 0 v-430" stroke={WOOD_D} strokeWidth={13}/>
      <path d="M0 -430 q130 -26 258 0 v142 q-128 -26 -258 0 Z" fill={RED} stroke={RED_D} strokeWidth={3.4}/>
      <path d="M129 -404 L145 -358 L194 -358 L155 -330 L170 -284 L129 -312 L88 -284 L103 -330 L64 -358 L113 -358 Z" fill={GOLD}/>
    </g>;
  }
  if (p.k === 'rice_vn') {
    // Sheaf of rice: the delta that feeds resistance.
    return <g>
      <ellipse cx={0} cy={6} rx={220} ry={11} fill="#000" opacity={0.16}/>
      {[-150, -90, -30, 30, 90, 150].map((wx, i) => (
        <g key={i}>
          <path d={`M${wx} 0 q${i % 2 ? 16 : -16} -150 ${i % 2 ? 34 : -34} -248`} stroke={GREEN} strokeWidth={8} fill="none"/>
          {[0, 1, 2, 3].map((r) => (
            <ellipse key={r} cx={wx + (i % 2 ? 32 : -32) + (r % 2 ? 15 : -15)} cy={-208 - r * 30} rx={13} ry={23}
              fill={GOLD} stroke={GOLD_D} strokeWidth={2.6} transform={`rotate(${r % 2 ? 30 : -30} ${wx} ${-208 - r * 30})`}/>
          ))}
        </g>
      ))}
      <path d="M-90 -66 h180" stroke={RED} strokeWidth={13}/>
    </g>;
  }
  return null;
};
export const VIETNAM_PROPS = ['gate_vn', 'stakes_vn', 'conical_vn', 'banner_vn', 'bicycle_vn', 'cannon_vn', 'flag_vn', 'rice_vn'];
export const isVietnamProp = (k: string) => VIETNAM_PROPS.includes(k);

// ── BACKDROPS ────────────────────────────────────────────────────────────
export type VietnamBgKind = 'delta_vn' | 'jungle_vn' | 'river_vn' | 'citadel_vn' | 'village_vn' | 'mountain_vn' | 'saigon_vn' | 'tunnel_vn';
export const VietnamBg: React.FC<{bg: VietnamBgKind; f: number; cx: number; seed: string}> = (props) => (
  <g>
    <defs>
      <linearGradient id="vn-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#9fd0e8"/>
        <stop offset="100%" stopColor="#f2ead8"/>
      </linearGradient>
      <linearGradient id="vn-dusk" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#5a6e9e"/>
        <stop offset="62%" stopColor="#e8a65a"/>
        <stop offset="100%" stopColor="#f2d8a0"/>
      </linearGradient>
    </defs>
    <rect x={-40} y={0} width={2000} height={700} fill={props.bg === 'saigon_vn' ? 'url(#vn-dusk)' : 'url(#vn-sky)'}/>
    <rect x={-40} y={700} width={2000} height={380} fill={VIETNAM_GROUND[props.bg] ?? '#c9b690'}/>
    <VietnamArt {...props}/>
  </g>
);

const VietnamArt: React.FC<{bg: VietnamBgKind; f: number; cx: number; seed: string}> = ({bg: kind}) => {
  if (kind === 'delta_vn') {
    // Rice terraces stepping down to a flooded delta plain.
    return <g>
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M-40 ${470 + i * 62} Q${480 + i * 90} ${410 + i * 62} 1960 ${486 + i * 62} L1960 ${540 + i * 62} Q900 ${478 + i * 62} -40 ${532 + i * 62} Z`}
          fill={i % 2 ? RICE : GREEN} opacity={0.92}/>
      ))}
      <path d="M-40 760 Q700 700 1960 780 L1960 1080 L-40 1080 Z" fill="#a8c86a"/>
      {[0, 1, 2].map((i) => <path key={i} d={`M-40 ${820 + i * 84} Q960 ${764 + i * 84} 1960 ${830 + i * 84}`} stroke={BLUE} strokeWidth={6} fill="none" opacity={0.55}/>)}
      <Palm x={260} y={660} s={1.1}/><Palm x={1720} y={640} s={1.25}/>
      <circle cx={1640} cy={140} r={56} fill={GOLD}/>
    </g>;
  }
  if (kind === 'jungle_vn') {
    return <g>
      <path d="M-40 700 L420 500 Q960 430 1500 500 L1960 700 Z" fill={GREEN_D}/>
      {[80, 340, 600, 860, 1120, 1380, 1640, 1880].map((tx, i) => (
        <g key={i}>
          <path d={`M${tx} 700 v${-190 - (i % 3) * 50}`} stroke={WOOD_D} strokeWidth={15}/>
          <circle cx={tx} cy={470 - (i % 3) * 50} r={104 - (i % 3) * 14} fill={i % 2 ? GREEN : GREEN_D} opacity={0.94}/>
        </g>
      ))}
      <path d="M-40 860 Q700 790 1960 880 L1960 1080 L-40 1080 Z" fill={GREEN_D}/>
      <Palm x={520} y={900} s={1.3}/><Palm x={1480} y={920} s={1.15}/>
    </g>;
  }
  if (kind === 'river_vn') {
    // Bach Dang river: karst hills, water band low, mud bank foreground.
    return <g>
      <Karst x={300} y={660} h={430} w={210}/><Karst x={760} y={660} h={330} w={170}/>
      <Karst x={1280} y={660} h={470} w={230}/><Karst x={1740} y={660} h={350} w={180}/>
      <rect x={-40} y={660} width={2000} height={190} fill={BLUE}/>
      {[0, 1].map((i) => <path key={i} d={`M-40 ${716 + i * 62} q300 -22 600 0 q300 22 600 0 q300 -22 760 0`} stroke={PAPER} strokeWidth={5} fill="none" opacity={0.55}/>)}
      <path d="M-40 850 Q800 806 1960 866 L1960 1080 L-40 1080 Z" fill={MUD}/>
      <circle cx={330} cy={130} r={54} fill={GOLD}/>
    </g>;
  }
  if (kind === 'citadel_vn') {
    // Hue-style imperial citadel wall, gate tower, tiled roofs.
    return <g>
      <rect x={-40} y={520} width={2000} height={210} fill={STONE} stroke={STONE_D} strokeWidth={4}/>
      {[120, 420, 1420, 1720].map((wx, i) => (
        <rect key={i} x={wx} y={580} width={90} height={110} fill="#3a4a5e" stroke={STONE_D} strokeWidth={3}/>
      ))}
      <rect x={820} y={430} width={280} height={300} fill={STONE} stroke={STONE_D} strokeWidth={4}/>
      <path d="M880 730 v-150 q80 -70 160 0 v150 Z" fill="#241c17"/>
      <path d="M760 430 L960 320 L1160 430 Z" fill={RED_D} stroke={WOOD_D} strokeWidth={4}/>
      <path d="M820 340 L960 258 L1100 340 Z" fill={RED_D} stroke={WOOD_D} strokeWidth={4}/>
      <path d="M960 258 v-70" stroke={BLACK} strokeWidth={7}/>
      <path d="M960 188 h86 v46 h-86 Z" fill={RED}/>
      <Palm x={240} y={730} s={1.15}/><Palm x={1700} y={730} s={1.15}/>
    </g>;
  }
  if (kind === 'village_vn') {
    return <g>
      <path d="M-40 700 Q960 610 1960 700 L1960 1080 L-40 1080 Z" fill={RICE}/>
      {[300, 820, 1400].map((hx, i) => (
        <g key={i}>
          <rect x={hx - 130} y={520} width={260} height={180} fill="#e8d8b0" stroke={WOOD_D} strokeWidth={4}/>
          <path d={`M${hx - 168} 520 L${hx} 408 L${hx + 168} 520 Z`} fill="#8a6a3a" stroke={WOOD_D} strokeWidth={4}/>
          <rect x={hx - 36} y={596} width={72} height={104} fill={BLACK}/>
        </g>
      ))}
      <Palm x={120} y={730} s={1.2}/><Palm x={1150} y={720} s={1.05}/><Palm x={1820} y={730} s={1.2}/>
      <circle cx={1640} cy={140} r={56} fill={GOLD}/>
    </g>;
  }
  if (kind === 'mountain_vn') {
    // Northern highlands / Dien Bien Phu ring of hills.
    return <g>
      <path d="M-40 700 L340 380 L720 580 L1080 330 L1460 560 L1760 420 L1960 700 Z" fill={GREEN_D}/>
      <path d="M340 380 L720 580 L560 700 L180 700 Z" fill={GREEN}/>
      <path d="M1080 330 L1460 560 L1300 700 L920 700 Z" fill="#2e5d3a"/>
      <path d="M-40 820 Q760 740 1960 840 L1960 1080 L-40 1080 Z" fill="#8fbf5a"/>
      {[240, 900, 1560].map((tx, i) => <Palm key={i} x={tx} y={800} s={0.95}/>)}
    </g>;
  }
  if (kind === 'saigon_vn') {
    // Saigon street at dusk: shophouses, wires, city towers behind.
    return <g>
      {[80, 420, 1240, 1580].map((tx, i) => (
        <rect key={i} x={tx} y={300 + (i % 2) * 60} width={170} height={430} fill="#8a94a6" stroke={STONE_D} strokeWidth={3}/>
      ))}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={180 + i * 560} y={500} width={420} height={230} fill={i % 2 ? '#e8d8b0' : '#d8b890'} stroke={WOOD_D} strokeWidth={4}/>
          <path d={`M${150 + i * 560} 500 L${390 + i * 560} 412 L${630 + i * 560} 500 Z`} fill={RED_D}/>
          {[0, 1, 2].map((w) => <rect key={w} x={230 + i * 560 + w * 130} y={548} width={76} height={96} fill={GOLD} opacity={0.9}/>)}
        </g>
      ))}
      <path d="M-40 330 Q700 420 1960 310" stroke={BLACK} strokeWidth={5} fill="none"/>
      <path d="M-40 386 Q800 470 1960 372" stroke={BLACK} strokeWidth={4} fill="none"/>
      <circle cx={960} cy={470} r={86} fill={GOLD} opacity={0.9}/>
    </g>;
  }
  if (kind === 'tunnel_vn') {
    // Cutaway earth: surface jungle, tunnel network below.
    return <g>
      <rect x={-40} y={0} width={2000} height={430} fill={GREEN_D}/>
      {[160, 560, 960, 1360, 1760].map((tx, i) => (
        <g key={i}><path d={`M${tx} 430 v-150`} stroke={WOOD_D} strokeWidth={14}/>
        <circle cx={tx} cy={240} r={96} fill={GREEN}/></g>
      ))}
      <rect x={-40} y={430} width={2000} height={650} fill="#5d4630"/>
      <path d="M120 1080 V700 Q120 610 260 610 H760 Q900 610 900 720 V860 H1400 Q1560 860 1560 740 V600" stroke="#241c17" strokeWidth={86} fill="none"/>
      <path d="M900 720 H1180 V980" stroke="#241c17" strokeWidth={70} fill="none"/>
      {[360, 700, 1120, 1480].map((lx, i) => <circle key={i} cx={lx} cy={i % 2 ? 640 : 880} r={17} fill={GOLD}/>)}
    </g>;
  }
  return null;
};
export const isVietnamBg = (k: string): k is VietnamBgKind => ['delta_vn', 'jungle_vn', 'river_vn', 'citadel_vn', 'village_vn', 'mountain_vn', 'saigon_vn', 'tunnel_vn'].includes(k);
export const VIETNAM_GROUND: Partial<Record<VietnamBgKind, string>> = {
  delta_vn: '#a8c86a', jungle_vn: '#1f4a2e', river_vn: '#6e5638', citadel_vn: '#7a9a6a',
  village_vn: '#8fbf5a', mountain_vn: '#8fbf5a', saigon_vn: '#9096a0', tunnel_vn: '#5d4630',
};
