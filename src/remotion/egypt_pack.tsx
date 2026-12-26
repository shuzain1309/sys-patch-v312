import React from 'react';
import {INK} from './world';
import type {PropT} from './world';

// ── EGYPT PACK (2026-12-26) ──────────────────────────────────────────────
// For "Why Did Ancient Egypt Last 3,000 Years?" Device: THE NILOMETER
// (nilometer_eg states: old / middle / new / foreign / ptolemaic / today)
// — a flood gauge on the river bank; dynasties fall, the flood returns.
// Colours: sand #e0c184, gold #e8c14a, lapis #2b4a8e, turquoise #3a9e8a,
// Nile blue #2f7d9e, red crown #b03a2e, white crown #f2ead8, black land
// #3a3226. Every backdrop paints a FULL-FRAME BASE first (sky + ground
// to y1080). nile_eg keeps its water band low with a bank foreground.

const SAND = '#e0c184', SAND_D = '#c9a15a', GOLD = '#e8c14a', GOLD_D = '#c9972e';
const LAPIS = '#2b4a8e', LAPIS_D = '#1d3566', TURQ = '#3a9e8a', NILE = '#2f7d9e';
const RED = '#b03a2e', PAPER = '#f2ead8', BLACK = '#2b2620', STONE = '#d9c9a0';
const STONE_D = '#b09a6a', GREEN = '#6a9a4a', GREEN_D = '#4a7034', WOOD = '#7a6248';

const Palm: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g>
    <path d={`M${x} ${y} q${14 * s} ${-90 * s} ${4 * s} ${-170 * s}`} stroke={WOOD} strokeWidth={13 * s} fill="none"/>
    {[-70, -38, 0, 38, 70].map((a, i) => (
      <path key={i} d={`M${x + 4 * s} ${y - 170 * s} q${a * s} ${-46 * s} ${a * 1.9 * s} ${18 * s}`}
        stroke={i % 2 ? GREEN : GREEN_D} strokeWidth={10 * s} fill="none" strokeLinecap="round"/>
    ))}
    <circle cx={x} cy={y - 162 * s} r={11 * s} fill={GOLD_D}/>
    <circle cx={x + 16 * s} cy={y - 154 * s} r={9 * s} fill={GOLD_D}/>
  </g>
);
const PyramidShape: React.FC<{x: number; y: number; w: number; h: number; c?: string}> = ({x, y, w, h, c = SAND}) => (
  <g>
    <path d={`M${x - w / 2} ${y} L${x} ${y - h} L${x + w / 2} ${y} Z`} fill={c} stroke={SAND_D} strokeWidth={4}/>
    <path d={`M${x} ${y - h} L${x + w / 2} ${y} L${x} ${y} Z`} fill="#000" opacity={0.14}/>
    {[0.25, 0.5, 0.75].map((t, i) => (
      <path key={i} d={`M${x - w / 2 + w * t / 2} ${y - h * t} h${w * (1 - t)}`} stroke={SAND_D} strokeWidth={3} opacity={0.7}/>
    ))}
  </g>
);
const Pylon: React.FC<{x: number; y: number; w?: number; h?: number}> = ({x, y, w = 420, h = 330}) => (
  <g>
    <path d={`M${x - w / 2} ${y} L${x - w / 2 + 46} ${y - h} L${x - 52} ${y - h} L${x - 40} ${y} Z`} fill={STONE} stroke={STONE_D} strokeWidth={4}/>
    <path d={`M${x + w / 2} ${y} L${x + w / 2 - 46} ${y - h} L${x + 52} ${y - h} L${x + 40} ${y} Z`} fill={STONE} stroke={STONE_D} strokeWidth={4}/>
    <rect x={x - 40} y={y - h + 40} width={80} height={h - 40} fill={BLACK}/>
    <path d={`M${x - w / 2 + 30} ${y - h} h${w - 60}`} stroke={LAPIS} strokeWidth={16}/>
    {[-1, 1].map((s) => [0, 1, 2].map((i) => (
      <rect key={`${s}-${i}`} x={x + s * (w / 4) - 26} y={y - h + 60 + i * 82} width={52} height={58}
        fill={i % 2 ? TURQ : GOLD} opacity={0.85} stroke={STONE_D} strokeWidth={3}/>
    )))}
  </g>
);

// ── PROPS ────────────────────────────────────────────────────────────────
export const EgyptProp: React.FC<{p: PropT; f: number; d?: number; seed: string}> = ({p}) => {
  if (p.k === 'nilometer_eg') {
    // THE DEVICE: flood gauge stair into the Nile, era banner, water level.
    const st = p.t ?? 'today';
    const eras: Record<string, {label: string; c: string; level: number}> = {
      old: {label: 'OLD KINGDOM', c: GOLD_D, level: 0.82},
      middle: {label: 'MIDDLE KINGDOM', c: TURQ, level: 0.78},
      new: {label: 'NEW KINGDOM', c: RED, level: 0.86},
      foreign: {label: 'FOREIGN PHARAOHS', c: LAPIS, level: 0.7},
      ptolemaic: {label: 'PTOLEMIES', c: '#6a5a9e', level: 0.74},
      today: {label: 'EGYPT TODAY', c: RED, level: 0.8},
    };
    const e = eras[st] ?? eras.today;
    const waterY = -30 - e.level * 190;
    return <g>
      <ellipse cx={0} cy={8} rx={370} ry={12} fill="#000" opacity={0.16}/>
      {/* river strip at base */}
      <path d="M-370 -6 Q0 -34 370 -6 L370 0 L-370 0 Z" fill={NILE}/>
      {/* gauge tower with measuring stair */}
      <rect x={-120} y={-430} width={240} height={430} fill={STONE} stroke={STONE_D} strokeWidth={5}/>
      <path d="M-150 -430 h300 l-24 -52 h-252 Z" fill={LAPIS} stroke={LAPIS_D} strokeWidth={4}/>
      {[-330, -262, -194, -126, -58].map((gy, i) => (
        <g key={i}>
          <path d={`M-120 ${gy} h240`} stroke={STONE_D} strokeWidth={4}/>
          <text x={-96} y={gy - 10} fontSize={26} fontWeight={800} fill={LAPIS_D}>{5 - i}</text>
          {[0, 1, 2].map((j) => <rect key={j} x={-30 + j * 52} y={gy - 34} width={34} height={24} fill={j % 2 ? TURQ : GOLD} opacity={0.9}/>)}
        </g>
      ))}
      {/* flood water inside the gauge */}
      <rect x={-120} y={waterY} width={240} height={-waterY} fill={NILE} opacity={0.72}/>
      <path d={`M-120 ${waterY} q60 -14 120 0 q60 14 120 0`} stroke={PAPER} strokeWidth={6} fill="none"/>
      {/* sun disc above */}
      <circle cx={0} cy={-548} r={44} fill={GOLD} stroke={GOLD_D} strokeWidth={5}/>
      <path d="M-70 -520 q70 34 140 0" stroke={GOLD_D} strokeWidth={7} fill="none"/>
      {/* era banner: fallen for past, flying for today */}
      {st === 'today' ? <g>
        <path d="M252 -60 v-250" stroke={WOOD} strokeWidth={9}/>
        <path d="M252 -310 q70 -16 140 0 v76 q-70 -16 -140 0 Z" fill={e.c} stroke={INK} strokeWidth={3.4}/>
        <text x={322} y={-262} textAnchor="middle" fontSize={25} fontWeight={800} fill={PAPER}>EGYPT</text>
      </g> : <g>
        <path d="M-352 -44 l150 36" stroke={WOOD} strokeWidth={9}/>
        <rect x={-330} y={-86} width={196} height={80} fill={e.c} stroke={INK} strokeWidth={3.4} opacity={0.95}/>
        <text x={-232} y={-38} textAnchor="middle" fontSize={24} fontWeight={800} fill={PAPER}>{e.label}</text>
      </g>}
      <Palm x={-292} y={-4} s={0.85}/><Palm x={318} y={-4} s={0.7}/>
      <text x={0} y={48} textAnchor="middle" fontSize={29} fontWeight={800} fill={LAPIS_D}>
        {st === 'today' ? 'THE FLOOD STILL COMES' : 'THE DYNASTY FELL — THE FLOOD RETURNED'}
      </text>
    </g>;
  }
  if (p.k === 'pyramid_eg') {
    return <g>
      <ellipse cx={0} cy={8} rx={360} ry={12} fill="#000" opacity={0.16}/>
      <PyramidShape x={-60} y={0} w={560} h={400}/>
      <PyramidShape x={238} y={0} w={330} h={250} c="#d9b878"/>
      <path d="M-60 -400 l34 44 h-68 Z" fill={GOLD} stroke={GOLD_D} strokeWidth={3}/>
      <circle cx={268} cy={-360} r={40} fill={GOLD}/>
      <text x={0} y={48} textAnchor="middle" fontSize={28} fontWeight={800} fill={INK}>THE PYRAMIDS OF GIZA</text>
    </g>;
  }
  if (p.k === 'step_pyramid_eg') {
    return <g>
      <ellipse cx={0} cy={8} rx={330} ry={12} fill="#000" opacity={0.16}/>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={-300 + i * 44} y={-64 - i * 58} width={600 - i * 88} height={64}
          fill={i % 2 ? SAND : '#d9b878'} stroke={SAND_D} strokeWidth={4}/>
      ))}
      <Palm x={-330} y={0} s={0.8}/><Palm x={330} y={0} s={0.8}/>
      <text x={0} y={48} textAnchor="middle" fontSize={28} fontWeight={800} fill={INK}>THE STEP PYRAMID, SAQQARA</text>
    </g>;
  }
  if (p.k === 'temple_eg') {
    return <g>
      <ellipse cx={0} cy={8} rx={350} ry={12} fill="#000" opacity={0.16}/>
      <Pylon x={0} y={0} w={520} h={390}/>
      {[-252, 252].map((ox, i) => (
        <g key={i}>
          <path d={`M${ox - 17} 0 L${ox - 10} -470 L${ox} -528 L${ox + 10} -470 L${ox + 17} 0 Z`} fill={STONE} stroke={STONE_D} strokeWidth={4}/>
          <path d={`M${ox} -528 l0 0`} stroke={GOLD_D} strokeWidth={4}/>
          <rect x={ox - 13} y={-430} width={26} height={60} fill={TURQ} opacity={0.85}/>
          <rect x={ox - 13} y={-330} width={26} height={60} fill={GOLD} opacity={0.85}/>
        </g>
      ))}
      <text x={0} y={48} textAnchor="middle" fontSize={28} fontWeight={800} fill={INK}>A TEMPLE OF THE GODS</text>
    </g>;
  }
  if (p.k === 'sphinx_eg') {
    return <g>
      <ellipse cx={0} cy={8} rx={340} ry={12} fill="#000" opacity={0.16}/>
      <path d="M-320 0 L-300 -120 Q-120 -190 60 -160 L150 -96 L320 -70 L330 0 Z" fill={SAND} stroke={SAND_D} strokeWidth={5}/>
      <path d="M60 -160 L96 -330 Q150 -376 208 -330 L226 -150 Q150 -110 60 -160 Z" fill="#d9b878" stroke={SAND_D} strokeWidth={5}/>
      <path d="M96 -330 Q152 -392 208 -330 L196 -282 Q152 -312 108 -282 Z" fill={LAPIS}/>
      {[-1, 1].map((s) => <path key={s} d={`M${152 + s * 44} -330 q${s * 20} 90 ${s * 8} 168`} stroke={GOLD} strokeWidth={12} fill="none"/>)}
      <circle cx={134} cy={-300} r={6} fill={INK}/><circle cx={172} cy={-300} r={6} fill={INK}/>
      <path d="M138 -258 q15 10 30 0" stroke={INK} strokeWidth={5} fill="none"/>
      <path d="M150 -96 L330 -70" stroke={SAND_D} strokeWidth={5}/>
      <text x={0} y={48} textAnchor="middle" fontSize={28} fontWeight={800} fill={INK}>THE GREAT SPHINX</text>
    </g>;
  }
  if (p.k === 'papyrus_eg') {
    return <g>
      <ellipse cx={0} cy={8} rx={330} ry={12} fill="#000" opacity={0.16}/>
      <rect x={-300} y={-380} width={600} height={370} fill={PAPER} stroke={SAND_D} strokeWidth={5}/>
      <ellipse cx={-300} cy={-195} rx={34} ry={185} fill="#e8d9b0" stroke={SAND_D} strokeWidth={4}/>
      <ellipse cx={300} cy={-195} rx={34} ry={185} fill="#e8d9b0" stroke={SAND_D} strokeWidth={4}/>
      {[0, 1, 2, 3].map((r) => [0, 1, 2, 3, 4, 5].map((c) => {
        const gx = -228 + c * 84, gy = -322 + r * 84;
        return (r + c) % 3 === 0
          ? <circle key={`${r}-${c}`} cx={gx} cy={gy} r={20} fill="none" stroke={LAPIS} strokeWidth={6}/>
          : (r + c) % 3 === 1
            ? <path key={`${r}-${c}`} d={`M${gx - 22} ${gy + 16} q22 -40 44 0`} stroke={RED} strokeWidth={7} fill="none"/>
            : <path key={`${r}-${c}`} d={`M${gx} ${gy - 24} v48 M${gx - 18} ${gy - 6} h36`} stroke={TURQ} strokeWidth={7}/>;
      }))}
      <text x={0} y={48} textAnchor="middle" fontSize={28} fontWeight={800} fill={INK}>HIEROGLYPHS ON PAPYRUS</text>
    </g>;
  }
  if (p.k === 'chariot_eg') {
    return <g>
      <ellipse cx={0} cy={8} rx={350} ry={12} fill="#000" opacity={0.16}/>
      {/* horse */}
      <path d="M40 -210 Q150 -258 250 -226 L316 -292 L352 -262 L292 -196 Q330 -130 300 -60 L268 -60 L252 -150 Q140 -120 60 -150 L44 -60 L12 -60 L4 -170 Z"
        fill="#8a5a33" stroke="#6b4226" strokeWidth={5}/>
      <path d="M316 -292 q40 -34 30 8 q-26 4 -30 -8Z" fill="#6b4226"/>
      <circle cx={322} cy={-262} r={6} fill={INK}/>
      <path d="M250 -226 q60 -70 66 -66" stroke={BLACK} strokeWidth={14} fill="none"/>
      <rect x={96} y={-238} width={110} height={52} fill={RED} stroke={GOLD_D} strokeWidth={4}/>
      {/* chariot cab + wheel */}
      <path d="M-300 -230 h210 v120 h-210 Z" fill={GOLD} stroke={GOLD_D} strokeWidth={5}/>
      <path d="M-300 -230 q105 -52 210 0" fill={LAPIS}/>
      <circle cx={-195} cy={-66} r={66} fill="none" stroke={WOOD} strokeWidth={13}/>
      {[0, 60, 120].map((a, i) => (
        <path key={i} d={`M${-195 - 60 * Math.cos(a * Math.PI / 180)} ${-66 - 60 * Math.sin(a * Math.PI / 180)} L${-195 + 60 * Math.cos(a * Math.PI / 180)} ${-66 + 60 * Math.sin(a * Math.PI / 180)}`} stroke={WOOD} strokeWidth={9}/>
      ))}
      <path d="M-90 -200 L60 -210" stroke={WOOD} strokeWidth={10}/>
      <text x={0} y={48} textAnchor="middle" fontSize={28} fontWeight={800} fill={INK}>THE WAR CHARIOT</text>
    </g>;
  }
  if (p.k === 'crown_eg') {
    const st = p.t ?? 'double';
    return <g>
      <ellipse cx={0} cy={8} rx={300} ry={12} fill="#000" opacity={0.16}/>
      <rect x={-230} y={-70} width={460} height={62} fill={STONE} stroke={STONE_D} strokeWidth={4}/>
      {(st === 'white' || st === 'double') && <path d="M-40 -70 Q-84 -300 0 -420 Q84 -300 40 -70 Z" fill={PAPER} stroke={SAND_D} strokeWidth={5}/>}
      {(st === 'red' || st === 'double') && <g>
        <path d="M-150 -70 L-150 -300 L30 -300 L30 -70 Z" fill={RED} stroke="#8e2a20" strokeWidth={5}/>
        <path d="M30 -300 q86 -6 74 84" stroke={RED} strokeWidth={30} fill="none"/>
      </g>}
      <circle cx={0} cy={-96} r={26} fill={GOLD} stroke={GOLD_D} strokeWidth={4}/>
      <text x={0} y={48} textAnchor="middle" fontSize={28} fontWeight={800} fill={INK}>
        {st === 'red' ? 'THE RED CROWN OF THE NORTH' : st === 'white' ? 'THE WHITE CROWN OF THE SOUTH' : 'THE DOUBLE CROWN'}
      </text>
    </g>;
  }
  if (p.k === 'boat_eg') {
    return <g>
      <path d="M-340 -30 Q0 26 340 -30 L292 34 Q0 84 -292 34 Z" fill={WOOD} stroke="#5d4630" strokeWidth={5}/>
      <path d="M-340 -30 q-44 -66 6 -110 M340 -30 q44 -66 -6 -110" stroke={WOOD} strokeWidth={13} fill="none"/>
      <path d="M0 10 v-360" stroke={WOOD} strokeWidth={11}/>
      <path d="M8 -356 Q190 -300 176 -120 L8 -120 Z" fill={PAPER} stroke={SAND_D} strokeWidth={4}/>
      <circle cx={86} cy={-238} r={42} fill={GOLD} opacity={0.9}/>
      {[-220, -120, 120, 220].map((ox, i) => <path key={i} d={`M${ox} 8 l-34 66`} stroke={WOOD} strokeWidth={8}/>)}
      <text x={0} y={118} textAnchor="middle" fontSize={28} fontWeight={800} fill={INK}>A BOAT ON THE NILE</text>
    </g>;
  }
  if (p.k === 'tomb_eg') {
    return <g>
      <ellipse cx={0} cy={8} rx={330} ry={12} fill="#000" opacity={0.16}/>
      <path d="M-320 0 L-180 -360 L180 -360 L320 0 Z" fill={SAND} stroke={SAND_D} strokeWidth={5}/>
      <path d="M-70 0 L-46 -220 h92 L70 0 Z" fill={BLACK}/>
      <path d="M-46 -220 h92" stroke={GOLD} strokeWidth={10}/>
      <circle cx={0} cy={-286} r={38} fill={GOLD} stroke={GOLD_D} strokeWidth={4}/>
      {[-220, 220].map((ox, i) => <g key={i}>
        <rect x={ox - 30} y={-190} width={60} height={190} fill={STONE} stroke={STONE_D} strokeWidth={4}/>
        <rect x={ox - 20} y={-160} width={40} height={44} fill={TURQ} opacity={0.85}/>
        <rect x={ox - 20} y={-96} width={40} height={44} fill={RED} opacity={0.85}/>
      </g>)}
      <text x={0} y={48} textAnchor="middle" fontSize={28} fontWeight={800} fill={INK}>A TOMB IN THE VALLEY OF THE KINGS</text>
    </g>;
  }
  if (p.k === 'lighthouse_eg') {
    return <g>
      <ellipse cx={0} cy={8} rx={300} ry={12} fill="#000" opacity={0.16}/>
      <rect x={-150} y={-170} width={300} height={170} fill={STONE} stroke={STONE_D} strokeWidth={5}/>
      <path d="M-96 -170 L-72 -400 h144 L96 -170 Z" fill="#e8dcc0" stroke={STONE_D} strokeWidth={5}/>
      <rect x={-52} y={-520} width={104} height={122} fill={STONE} stroke={STONE_D} strokeWidth={5}/>
      <path d="M-70 -520 L0 -596 L70 -520 Z" fill={LAPIS}/>
      <circle cx={0} cy={-466} r={30} fill={GOLD}/>
      {[-1, 1].map((s) => <path key={s} d={`M${s * 44} -466 L${s * 320} -540 L${s * 320} -392 Z`} fill={GOLD} opacity={0.4}/>)}
      {[-90, 0, 90].map((wx, i) => <rect key={i} x={wx - 22} y={-120} width={44} height={70} fill={LAPIS}/>)}
      <text x={0} y={48} textAnchor="middle" fontSize={28} fontWeight={800} fill={INK}>THE LIGHTHOUSE OF ALEXANDRIA</text>
    </g>;
  }
  return null;
};
export const EGYPT_PROPS = ['nilometer_eg', 'pyramid_eg', 'step_pyramid_eg', 'temple_eg', 'sphinx_eg', 'papyrus_eg', 'chariot_eg', 'crown_eg', 'boat_eg', 'tomb_eg', 'lighthouse_eg'];
export const isEgyptProp = (k: string) => EGYPT_PROPS.includes(k);

// ── BACKDROPS ────────────────────────────────────────────────────────────
export type EgyptBgKind = 'nile_eg' | 'giza_eg' | 'thebes_eg' | 'delta_eg' | 'desert_eg' | 'alexandria_eg';
export const EgyptBg: React.FC<{bg: EgyptBgKind; f: number; cx: number; seed: string}> = (props) => (
  <g>
    <defs>
      <linearGradient id="eg-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#8ec9e8"/>
        <stop offset="100%" stopColor="#f6e3b8"/>
      </linearGradient>
      <linearGradient id="eg-dusk" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#5a6e9e"/>
        <stop offset="62%" stopColor="#e8a65a"/>
        <stop offset="100%" stopColor="#f2d8a0"/>
      </linearGradient>
    </defs>
    <rect x={-40} y={0} width={2000} height={700} fill={props.bg === 'alexandria_eg' ? 'url(#eg-dusk)' : 'url(#eg-sky)'}/>
    <rect x={-40} y={700} width={2000} height={380} fill={EGYPT_GROUND[props.bg] ?? SAND}/>
    <EgyptArt {...props}/>
  </g>
);

const EgyptArt: React.FC<{bg: EgyptBgKind; f: number; cx: number; seed: string}> = ({bg: kind}) => {
  if (kind === 'nile_eg') {
    return <g>
      <circle cx={1640} cy={140} r={56} fill={GOLD}/>
      <path d="M-40 620 Q700 540 1960 620 L1960 700 L-40 700 Z" fill={GREEN_D}/>
      {[220, 620, 1240, 1700].map((tx, i) => <Palm key={i} x={tx} y={680} s={1.05}/>)}
      <rect x={-40} y={700} width={2000} height={170} fill={NILE}/>
      {[0, 1].map((i) => <path key={i} d={`M-40 ${752 + i * 58} q300 -20 600 0 q300 20 600 0 q300 -20 760 0`} stroke={PAPER} strokeWidth={5} fill="none" opacity={0.55}/>)}
      <path d="M-40 870 Q800 826 1960 886 L1960 1080 L-40 1080 Z" fill="#7a9a5a"/>
      <Palm x={180} y={980} s={1.15}/><Palm x={1760} y={980} s={1.15}/>
    </g>;
  }
  if (kind === 'giza_eg') {
    return <g>
      <circle cx={330} cy={140} r={58} fill={GOLD}/>
      <PyramidShape x={620} y={720} w={820} h={560}/>
      <PyramidShape x={1330} y={720} w={600} h={420} c="#d9b878"/>
      <PyramidShape x={1800} y={720} w={380} h={270} c="#cdb078"/>
      <path d="M-40 860 Q800 800 1960 880 L1960 1080 L-40 1080 Z" fill="#d9b878"/>
      {[0, 1].map((i) => <path key={i} d={`M-40 ${940 + i * 70} Q900 ${890 + i * 70} 1960 ${950 + i * 70}`} stroke={SAND_D} strokeWidth={6} fill="none" opacity={0.6}/>)}
    </g>;
  }
  if (kind === 'thebes_eg') {
    return <g>
      <circle cx={1640} cy={140} r={56} fill={GOLD}/>
      <path d="M-40 700 L240 430 L560 620 L900 400 L1260 610 L1580 440 L1960 700 Z" fill="#c9a15a" opacity={0.85}/>
      <Pylon x={480} y={800} w={560} h={420}/>
      <Pylon x={1440} y={800} w={560} h={420}/>
      {[150, 810, 1110, 1770].map((ox, i) => (
        <path key={i} d={`M${ox - 16} 800 L${ox - 9} 300 L${ox} 240 L${ox + 9} 300 L${ox + 16} 800 Z`} fill={STONE} stroke={STONE_D} strokeWidth={4}/>
      ))}
      <path d="M-40 920 Q800 870 1960 940 L1960 1080 L-40 1080 Z" fill="#d9c9a0"/>
      <Palm x={960} y={1000} s={1.0}/>
    </g>;
  }
  if (kind === 'delta_eg') {
    return <g>
      <circle cx={330} cy={140} r={56} fill={GOLD}/>
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M-40 ${470 + i * 66} Q620 ${410 + i * 66} 1960 ${486 + i * 66} L1960 ${540 + i * 66} Q900 ${476 + i * 66} -40 ${532 + i * 66} Z`}
          fill={i % 2 ? '#8fbf5a' : GREEN} opacity={0.92}/>
      ))}
      {[320, 960, 1560].map((hx, i) => (
        <g key={i}>
          <rect x={hx - 140} y={600} width={280} height={150} fill="#e8dcc0" stroke={STONE_D} strokeWidth={4}/>
          <path d={`M${hx - 160} 600 h320 l-30 -44 h-260 Z`} fill={SAND_D}/>
          <rect x={hx - 34} y={660} width={68} height={90} fill={BLACK}/>
          <rect x={hx - 110} y={640} width={52} height={58} fill={GOLD} opacity={0.9}/>
          <rect x={hx + 58} y={640} width={52} height={58} fill={GOLD} opacity={0.9}/>
        </g>
      ))}
      <path d="M-40 880 Q800 830 1960 900 L1960 1080 L-40 1080 Z" fill="#a8c86a"/>
      <Palm x={140} y={860} s={1.1}/><Palm x={1820} y={860} s={1.1}/>
    </g>;
  }
  if (kind === 'desert_eg') {
    return <g>
      <circle cx={960} cy={170} r={72} fill={GOLD}/>
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M-40 ${560 + i * 130} Q560 ${440 + i * 130} 1120 ${580 + i * 130} Q1560 ${690 + i * 130} 1960 ${600 + i * 130} L1960 1080 L-40 1080 Z`}
          fill={i % 2 ? '#d9b878' : SAND} opacity={0.95}/>
      ))}
      {[300, 820, 1420].map((tx, i) => (
        <path key={i} d={`M${tx} ${820 + (i % 2) * 70} q60 -26 130 0`} stroke={SAND_D} strokeWidth={6} fill="none" opacity={0.7}/>
      ))}
    </g>;
  }
  if (kind === 'alexandria_eg') {
    return <g>
      <rect x={-40} y={640} width={2000} height={200} fill="#2f6f9e"/>
      {[0, 1].map((i) => <path key={i} d={`M-40 ${700 + i * 62} q300 -20 600 0 q300 20 600 0 q300 -20 760 0`} stroke={PAPER} strokeWidth={5} fill="none" opacity={0.5}/>)}
      {[120, 420, 1320, 1640].map((hx, i) => (
        <g key={i}>
          <rect x={hx} y={430 + (i % 2) * 50} width={230} height={230 - (i % 2) * 50} fill="#e8dcc0" stroke={STONE_D} strokeWidth={4}/>
          <path d={`M${hx - 18} ${430 + (i % 2) * 50} L${hx + 115} ${366 + (i % 2) * 50} L${hx + 248} ${430 + (i % 2) * 50} Z`} fill="#b03a2e"/>
          {[-60, 0, 60].map((wx, w) => <rect key={w} x={hx + 88 + wx} y={500 + (i % 2) * 50} width={40} height={64} fill={GOLD} opacity={0.9}/>)}
        </g>
      ))}
      <path d="M-40 900 Q800 850 1960 920 L1960 1080 L-40 1080 Z" fill="#c9b898"/>
      <Palm x={240} y={1020} s={1.05}/><Palm x={1720} y={1020} s={1.05}/>
    </g>;
  }
  return null;
};
export const isEgyptBg = (k: string): k is EgyptBgKind => ['nile_eg', 'giza_eg', 'thebes_eg', 'delta_eg', 'desert_eg', 'alexandria_eg'].includes(k);
export const EGYPT_GROUND: Partial<Record<EgyptBgKind, string>> = {
  nile_eg: '#7a9a5a', giza_eg: '#d9b878', thebes_eg: '#d9c9a0',
  delta_eg: '#a8c86a', desert_eg: '#e0c184', alexandria_eg: '#c9b898',
};
