import React from 'react';
import {INK} from './world';
import type {PropT} from './world';

// ── INDIA PACK (2026-11-30) ─────────────────────────────────────────────────
// For "Why Was India Split in Two in 20 Minutes" (Partition, 1947).
// Device: THE LINE — Radcliffe's pencil line, carried by the line_map_in
// prop (the great map that takes the line, state per chapter via p.t:
// 'blank' | 'provinces' | 'demand' | 'punjab' | 'bengal' | 'both').
// Every backdrop paints a FULL-FRAME BASE first (sky gradient + its
// INDIA_GROUND colour to y1080) — the Alexander black-scene lesson:
// world.tsx returns a pack backdrop directly with no base of its own.
// House colours: Congress saffron #c9852a, League/Pakistan green #2f6e4a,
// the Raj deep red #a52a21, the LINE itself gold #ffd23c, Radcliffe's
// rooms in brown and grey. Placement realism is authored in the script:
// maps and files rest ON tables, figures sit on chairs behind desks,
// vessels only in the harbour water of karachi_in / the Dal Lake water
// of kashmir_in (houseboats sit ON that water band).

const SAFFRON = '#c9852a', GREEN = '#2f6e4a', RAJ = '#a52a21', LINE_GOLD = '#ffd23c';
const STONE = '#b09a78', STONE_D = '#8a7554', WOOD = '#7a6248', WOOD_D = '#5d4630';
const WHITE = '#f2ead8', SAND = '#d9c49a', RED_SAND = '#9a4a34', MARBLE = '#e6ddc8';

// ── shared scenery helpers ──────────────────────────────────────────────────
const Tree: React.FC<{x: number; y: number; s: number; c?: string}> = ({x, y, s, c}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M0 0 L0 -120" stroke={WOOD_D} strokeWidth={11} strokeLinecap="round"/>
    <path d="M-52 -96 Q-58 -168 0 -186 Q58 -168 52 -96 Q30 -66 0 -78 Q-30 -66 -52 -96 Z" fill={c ?? '#4f7f3f'} stroke={INK} strokeWidth={2.6}/>
  </g>
);
const Palm: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M0 0 Q10 -90 4 -170" stroke={WOOD_D} strokeWidth={10} fill="none" strokeLinecap="round"/>
    {[-70, -35, 0, 35, 70].map((a, i) => (
      <path key={i} d={`M4 -170 Q${a} -215 ${a * 1.7} -178`} stroke="#3e6e35" strokeWidth={8} fill="none" strokeLinecap="round"/>
    ))}
  </g>
);
const Dome: React.FC<{x: number; y: number; s: number; c?: string}> = ({x, y, s, c}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-70 0 Q-70 -78 0 -88 Q70 -78 70 0 Z" fill={c ?? MARBLE} stroke={INK} strokeWidth={3}/>
    <rect x={-4} y={-112} width={8} height={26} fill={c ?? MARBLE} stroke={INK} strokeWidth={2}/>
    <circle cx={0} cy={-118} r={6} fill={LINE_GOLD} stroke={INK} strokeWidth={2}/>
    <rect x={-78} y={0} width={156} height={10} fill={c ?? MARBLE} stroke={INK} strokeWidth={2.4}/>
  </g>
);
const Minaret: React.FC<{x: number; y: number; s: number; c?: string}> = ({x, y, s, c}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-13} y={-300} width={26} height={300} fill={c ?? RED_SAND} stroke={INK} strokeWidth={2.6}/>
    <rect x={-22} y={-190} width={44} height={12} fill={c ?? RED_SAND} stroke={INK} strokeWidth={2.2}/>
    <rect x={-22} y={-90} width={44} height={12} fill={c ?? RED_SAND} stroke={INK} strokeWidth={2.2}/>
    <path d="M-18 -300 Q0 -348 18 -300 Z" fill={c ?? RED_SAND} stroke={INK} strokeWidth={2.6}/>
    <circle cx={0} cy={-352} r={5} fill={LINE_GOLD} stroke={INK} strokeWidth={1.8}/>
  </g>
);
// A zebu bullock (humped, the Indian draught animal) — silhouette
// discipline as the fixed pack horses: jointed legs, feet at y=0.
const Bullock: React.FC<{coat: string; flip?: boolean}> = ({coat, flip}) => (
  <g transform={flip ? 'scale(-1,1)' : undefined}>
    <ellipse cx={0} cy={5} rx={150} ry={10} fill="#000" opacity={0.15}/>
    <path d="M-108 -150 L-100 -84 M96 -150 L102 -84" stroke={INK} strokeWidth={15} strokeLinecap="round"/>
    <path d="M-108 -150 L-100 -84 M96 -150 L102 -84" stroke={coat} strokeWidth={10} strokeLinecap="round"/>
    <path d="M-118 -84 L-114 -8 M112 -84 L116 -8" stroke={INK} strokeWidth={12} strokeLinecap="round"/>
    <path d="M-118 -84 L-114 -8 M112 -84 L116 -8" stroke={coat} strokeWidth={8} strokeLinecap="round"/>
    <path d="M-128 -196 Q-138 -150 -128 -128 L-116 -168 Q-60 -186 8 -184 Q70 -186 104 -168 Q128 -156 140 -176 L168 -214 Q176 -224 166 -230 L128 -238 Q108 -242 96 -228 Q84 -206 60 -196 Q20 -214 -30 -206 Q-52 -230 -84 -224 Q-116 -218 -128 -196 Z" fill={coat} stroke={INK} strokeWidth={3.4}/>
    <path d="M-38 -208 Q-22 -238 6 -232 Q26 -228 30 -204 Q0 -196 -38 -208 Z" fill={coat} stroke={INK} strokeWidth={3}/>
    <path d="M104 -226 Q96 -252 108 -262 M122 -230 Q122 -256 134 -262" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round"/>
    <circle cx={140} cy={-216} r={4.4} fill={INK}/>
    <path d="M-128 -192 Q-146 -160 -140 -120" stroke={coat} strokeWidth={9} fill="none" strokeLinecap="round"/>
  </g>
);
// A plain horse for the tonga (lighter build, no hump).
const HorseLite: React.FC<{coat: string}> = ({coat}) => (
  <g>
    <ellipse cx={0} cy={5} rx={150} ry={10} fill="#000" opacity={0.15}/>
    <path d="M-104 -146 L-98 -82 M94 -146 L100 -82" stroke={INK} strokeWidth={14} strokeLinecap="round"/>
    <path d="M-104 -146 L-98 -82 M94 -146 L100 -82" stroke={coat} strokeWidth={9.5} strokeLinecap="round"/>
    <path d="M-114 -82 L-112 -8 M110 -82 L114 -8" stroke={INK} strokeWidth={11} strokeLinecap="round"/>
    <path d="M-114 -82 L-112 -8 M110 -82 L114 -8" stroke={coat} strokeWidth={7.5} strokeLinecap="round"/>
    <path d="M-124 -188 Q-60 -204 10 -200 Q66 -198 100 -176 Q124 -162 138 -186 L164 -226 Q172 -236 160 -240 L124 -246 Q106 -248 96 -232 Q80 -206 52 -196 Q-40 -186 -96 -184 Q-118 -184 -124 -188 Z" fill={coat} stroke={INK} strokeWidth={3.4}/>
    <path d="M100 -238 L98 -262 L114 -244 Z" fill={coat} stroke={INK} strokeWidth={2.4}/>
    <circle cx={138} cy={-222} r={4.2} fill={INK}/>
    <path d="M-124 -184 Q-142 -150 -134 -112" stroke="#33241a" strokeWidth={9} fill="none" strokeLinecap="round"/>
  </g>
);

// ── PROPS ───────────────────────────────────────────────────────────────────
export const IndiaProp: React.FC<{p: PropT; f: number; d?: number; seed: string}> = ({p}) => {
  if (p.k === 'line_map_in') {
    // THE DEVICE: the great map of India on its board, taking the pencil
    // line state by state (p.t): 'blank' outline only · 'provinces' the
    // two mixed provinces tinted · 'demand' the demanded Pakistan shaded ·
    // 'punjab' the Punjab line drawn · 'bengal' the Bengal line drawn ·
    // 'both' both lines, the finished cut. The map board stands on its
    // easel legs on the floor; in table scenes the script rests it on a
    // desk instead (same prop, authored y).
    const india = "M-150 -330 L-96 -336 L-52 -306 L-30 -262 L-14 -214 L4 -238 L26 -268 L58 -282 L96 -268 L128 -238 L120 -196 L96 -168 L104 -128 L84 -96 L52 -84 L30 -52 L6 -70 L-16 -44 L-34 -84 L-66 -104 L-104 -112 L-132 -142 L-140 -196 L-158 -262 Z";
    return <g>
      <path d="M-190 0 L-150 -60 M190 0 L150 -60" stroke={WOOD_D} strokeWidth={12} strokeLinecap="round"/>
      <rect x={-215} y={-420} width={430} height={370} fill="#e9dcba" stroke={INK} strokeWidth={4}/>
      <rect x={-215} y={-420} width={430} height={370} fill="none" stroke={WOOD_D} strokeWidth={10}/>
      <path d={india} fill="#d9c491" stroke={INK} strokeWidth={3.4} transform="translate(0,40)"/>
      {(p.t === 'provinces' || p.t === 'punjab' || p.t === 'bengal' || p.t === 'both') && <g transform="translate(0,40)">
        <path d="M-104 -112 L-66 -104 L-34 -84 L-52 -58 L-96 -66 Z" fill={SAFFRON} opacity={0.55}/>
        <path d="M84 -96 L128 -110 L120 -66 L86 -60 Z" fill={SAFFRON} opacity={0.55}/>
      </g>}
      {p.t === 'demand' && <g transform="translate(0,40)">
        <path d="M-150 -330 L-96 -336 L-104 -112 L-132 -142 L-140 -196 Z" fill={GREEN} opacity={0.6}/>
        <path d="M96 -168 L128 -238 L120 -196 L96 -168 L84 -96 L52 -84 L86 -60 Z" fill={GREEN} opacity={0.6}/>
      </g>}
      {(p.t === 'punjab' || p.t === 'both') && <path d="M-96 -128 L-88 -104 L-104 -84 L-92 -64" fill="none" stroke={LINE_GOLD} strokeWidth={6} transform="translate(0,40)"/>}
      {(p.t === 'bengal' || p.t === 'both') && <path d="M92 -104 L88 -76 L96 -56" fill="none" stroke={LINE_GOLD} strokeWidth={6} transform="translate(0,40)"/>}
    </g>;
  }
  if (p.k === 'pencil_in') {
    // The instrument of the cut: an outsized draughtsman's pencil and
    // dividers, resting on the table surface at their origin.
    return <g>
      <g transform="rotate(-24)">
        <rect x={-130} y={-13} width={215} height={26} fill={LINE_GOLD} stroke={INK} strokeWidth={3}/>
        <path d="M85 -13 L128 0 L85 13 Z" fill={SAND} stroke={INK} strokeWidth={3}/>
        <path d="M112 0 L128 0" stroke={INK} strokeWidth={5} strokeLinecap="round"/>
        <rect x={-146} y={-13} width={16} height={26} fill="#b3312a" stroke={INK} strokeWidth={2.6}/>
      </g>
      <g transform="translate(120,6) rotate(14)">
        <circle cx={0} cy={-58} r={11} fill="#9aa0a8" stroke={INK} strokeWidth={2.6}/>
        <path d="M0 -52 L-26 8 M0 -52 L26 8" stroke="#9aa0a8" strokeWidth={7} strokeLinecap="round"/>
        <path d="M0 -52 L-26 8 M0 -52 L26 8" stroke={INK} strokeWidth={1.6} strokeLinecap="round"/>
      </g>
    </g>;
  }
  if (p.k === 'boundary_pillar_in') {
    // A concrete survey pillar of the new border, standing in a field.
    return <g>
      <ellipse cx={0} cy={5} rx={70} ry={9} fill="#000" opacity={0.16}/>
      <path d="M-26 0 L-20 -128 L20 -128 L26 0 Z" fill="#c9c2b2" stroke={INK} strokeWidth={3.2}/>
      <path d="M-20 -128 L0 -152 L20 -128" fill="#b5ad9c" stroke={INK} strokeWidth={3}/>
      <rect x={-13} y={-96} width={26} height={34} fill="none" stroke={INK} strokeWidth={2.4}/>
      <path d="M-8 -78 L8 -78 M-8 -66 L8 -66" stroke={INK} strokeWidth={2.4}/>
    </g>;
  }
  if (p.k === 'refugee_train_in') {
    // A 1947 refugee train: locomotive and two coaches, figures on the
    // roof as the record describes, luggage bundles along the side.
    // Wheels on the rail line at y=0.
    return <g>
      <rect x={-460} y={-6} width={920} height={8} fill="#4a423a"/>
      {[-420, -300, -60, 60, 300, 420].map((x, i) => <circle key={i} cx={x} cy={-16} r={17} fill="#2b2622" stroke={INK} strokeWidth={2.6}/>)}
      <rect x={-470} y={-128} width={215} height={96} fill="#3d3a38" stroke={INK} strokeWidth={3.4}/>
      <rect x={-440} y={-196} width={105} height={70} fill="#333130" stroke={INK} strokeWidth={3.2}/>
      <rect x={-424} y={-182} width={34} height={30} fill="#cfe0ea" stroke={INK} strokeWidth={2.4}/>
      <path d="M-258 -128 L-232 -196 L-206 -196 L-196 -128 Z" fill="#2e2c2b" stroke={INK} strokeWidth={3}/>
      <rect x={-215} y={-216} width={26} height={24} fill="#2e2c2b" stroke={INK} strokeWidth={2.6}/>
      {[-190, 60].map((x, i) => <g key={i}>
        <rect x={x} y={-118} width={230} height={88} fill={i ? '#6e4a2f' : '#5d5638'} stroke={INK} strokeWidth={3.4}/>
        {[-160, -100, -40].map((dx, j) => <rect key={j} x={x - dx - 60} y={-100} width={36} height={42} fill="#cfe0ea" stroke={INK} strokeWidth={2.2}/>)}
        {[-150, -70, 10].map((dx, j) => <g key={j} transform={`translate(${x - dx - 40},-118)`}>
          <circle cx={0} cy={-26} r={10} fill="#eec39b" stroke={INK} strokeWidth={2}/>
          <path d="M-11 -16 L11 -16 L14 2 L-14 2 Z" fill={j % 2 ? SAFFRON : GREEN} stroke={INK} strokeWidth={2}/>
        </g>)}
      </g>)}
      {[-360, -120, 130, 330].map((x, i) => <g key={i} transform={`translate(${x},-30)`}>
        <path d="M-16 0 Q0 -22 16 0 Q0 8 -16 0 Z" fill={i % 2 ? '#a08bb0' : '#7a9a6e'} stroke={INK} strokeWidth={2.2}/>
      </g>)}
    </g>;
  }
  if (p.k === 'bullock_cart_in') {
    // The migration's other vehicle: a wooden cart, high spoked wheels,
    // a bullock pair in the yoke, the family's goods piled under a cloth.
    return <g>
      <g transform="translate(-215,-118)"><Bullock coat="#cfc4ae"/></g>
      <g transform="translate(-395,-118)"><Bullock coat="#b8a888"/></g>
      <path d="M-92 -128 L-30 -118" stroke={WOOD_D} strokeWidth={10} strokeLinecap="round"/>
      <circle cx={88} cy={-52} r={52} fill="none" stroke={WOOD_D} strokeWidth={11}/>
      <circle cx={88} cy={-52} r={10} fill={WOOD_D}/>
      {[-52, 0, 52].map((a, i) => <path key={i} d={`M88 -52 L${88 + a} ${-52 + (i === 1 ? 50 : -38)}`} stroke={WOOD_D} strokeWidth={6}/>)}
      <rect x={-6} y={-148} width={215} height={16} fill={WOOD} stroke={INK} strokeWidth={3}/>
      <path d="M-6 -148 L-14 -104 L216 -104 L208 -148" fill={WOOD} stroke={INK} strokeWidth={3}/>
      <path d="M6 -148 Q60 -196 120 -188 Q180 -196 202 -148 Q100 -128 6 -148 Z" fill="#a8523f" stroke={INK} strokeWidth={3}/>
      <rect x={36} y={-176} width={52} height={30} fill="#7a9a6e" stroke={INK} strokeWidth={2.4}/>
      <rect x={120} y={-170} width={44} height={26} fill="#a08bb0" stroke={INK} strokeWidth={2.4}/>
    </g>;
  }
  if (p.k === 'oxen_in') {
    return <g>
      <g transform="translate(-120,-2)"><Bullock coat="#cfc4ae"/></g>
      <g transform="translate(150,-2) scale(0.94)"><Bullock coat="#b8a888"/></g>
      <path d="M-268 -150 L268 -150" stroke={WOOD_D} strokeWidth={9} strokeLinecap="round"/>
    </g>;
  }
  if (p.k === 'buffalo_in') {
    return <g transform="scale(1.06)">
      <ellipse cx={0} cy={5} rx={155} ry={10} fill="#000" opacity={0.16}/>
      <path d="M-110 -146 L-102 -82 M98 -146 L104 -82" stroke={INK} strokeWidth={15} strokeLinecap="round"/>
      <path d="M-110 -146 L-102 -82 M98 -146 L104 -82" stroke="#4c4640" strokeWidth={10} strokeLinecap="round"/>
      <path d="M-120 -82 L-116 -8 M114 -82 L118 -8" stroke={INK} strokeWidth={12} strokeLinecap="round"/>
      <path d="M-120 -82 L-116 -8 M114 -82 L118 -8" stroke="#4c4640" strokeWidth={8} strokeLinecap="round"/>
      <path d="M-130 -192 Q-70 -212 10 -208 Q76 -206 112 -180 Q136 -164 150 -190 L172 -224 Q180 -234 168 -238 L132 -242 Q110 -244 100 -224 Q88 -200 56 -192 Q-40 -182 -104 -182 Q-124 -182 -130 -192 Z" fill="#57504a" stroke={INK} strokeWidth={3.4}/>
      <path d="M112 -228 Q92 -252 74 -246 M138 -234 Q134 -262 118 -268" stroke="#57504a" strokeWidth={8} fill="none" strokeLinecap="round"/>
      <circle cx={146} cy={-214} r={4.4} fill={INK}/>
    </g>;
  }
  if (p.k === 'bundle_in') {
    // The tied cloth bundle — the migration's universal luggage. Rests
    // on whatever surface its origin is placed on.
    return <g>
      <path d="M-44 0 Q-50 -38 -22 -48 Q0 -64 24 -48 Q50 -36 44 0 Q0 10 -44 0 Z" fill={p.c ?? '#a8523f'} stroke={INK} strokeWidth={3.2}/>
      <path d="M-24 -48 Q0 -30 24 -48 M0 -58 L0 -34" stroke={INK} strokeWidth={3} fill="none"/>
      <circle cx={0} cy={-58} r={7} fill={p.c ?? '#a8523f'} stroke={INK} strokeWidth={2.6}/>
    </g>;
  }
  if (p.k === 'flag_india_in' || p.k === 'flag_pakistan_in') {
    const india = p.k === 'flag_india_in';
    return <g>
      <rect x={-5} y={-330} width={9} height={330} fill={WOOD_D} stroke={INK} strokeWidth={2}/>
      <circle cx={0} cy={-338} r={8} fill={LINE_GOLD} stroke={INK} strokeWidth={2.2}/>
      <g>
        <rect x={4} y={-326} width={196} height={44} fill={india ? '#e08a2e' : GREEN} stroke={INK} strokeWidth={2.6}/>
        <rect x={4} y={-282} width={196} height={44} fill={WHITE} stroke={INK} strokeWidth={2.6}/>
        <rect x={4} y={-238} width={196} height={44} fill={india ? '#3e7d3a' : GREEN} stroke={INK} strokeWidth={2.6}/>
        {india
          ? <circle cx={102} cy={-260} r={15} fill="none" stroke="#2a3a8f" strokeWidth={4}/>
          : <g><path d="M118 -292 A30 30 0 1 0 118 -228 A24 24 0 1 1 118 -292 Z" fill={WHITE}/><path d="M132 -282 L136 -270 L148 -270 L139 -262 L142 -250 L132 -257 L122 -250 L125 -262 L116 -270 L128 -270 Z" fill={WHITE}/></g>}
      </g>
    </g>;
  }
  if (p.k === 'radio_in') {
    // A 1947 valve radio on its table: wooden cabinet, cloth grille,
    // two knobs, the announcement coming out of it.
    return <g>
      <ellipse cx={0} cy={4} rx={86} ry={8} fill="#000" opacity={0.14}/>
      <rect x={-82} y={-108} width={164} height={108} rx={10} fill={WOOD} stroke={INK} strokeWidth={3.4}/>
      <rect x={-66} y={-88} width={76} height={66} fill="#c9a86a" stroke={INK} strokeWidth={2.4}/>
      {[-72, -56, -40].map((y, i) => <path key={i} d={`M-66 ${y} L10 ${y}`} stroke={WOOD_D} strokeWidth={3}/>)}
      <rect x={22} y={-88} width={44} height={22} fill="#e8dcbc" stroke={INK} strokeWidth={2.2}/>
      <circle cx={34} cy={-44} r={11} fill={WOOD_D} stroke={INK} strokeWidth={2.2}/>
      <circle cx={58} cy={-44} r={11} fill={WOOD_D} stroke={INK} strokeWidth={2.2}/>
      <path d="M-30 -108 L44 -168" stroke={INK} strokeWidth={3} strokeLinecap="round"/>
    </g>;
  }
  if (p.k === 'calendar_in') {
    // The five weeks: a desk calendar whose pages tear to the deadline.
    // p.t = the page label state is carried by the script's texts; the
    // prop draws the calendar block on its stand.
    return <g>
      <path d="M-58 0 L58 0 L44 -14 L-44 -14 Z" fill={WOOD_D} stroke={INK} strokeWidth={2.6}/>
      <rect x={-52} y={-118} width={104} height={106} fill={WHITE} stroke={INK} strokeWidth={3.2}/>
      <rect x={-52} y={-118} width={104} height={26} fill={RAJ} stroke={INK} strokeWidth={2.6}/>
      <circle cx={-30} cy={-118} r={7} fill="#9aa0a8" stroke={INK} strokeWidth={2.2}/>
      <circle cx={30} cy={-118} r={7} fill="#9aa0a8" stroke={INK} strokeWidth={2.2}/>
      <path d="M-34 -66 L34 -66 M-34 -44 L34 -44" stroke="#b8ad94" strokeWidth={5}/>
      <path d="M40 -104 Q66 -84 58 -56" fill={WHITE} stroke={INK} strokeWidth={2.4}/>
    </g>;
  }
  if (p.k === 'vintage_car_in') {
    // A 1940s saloon — the viceregal and official cars. Wheels on the
    // road at y=0.
    return <g>
      <ellipse cx={0} cy={5} rx={215} ry={11} fill="#000" opacity={0.16}/>
      <circle cx={-128} cy={-34} r={34} fill="#22201e" stroke={INK} strokeWidth={3}/><circle cx={-128} cy={-34} r={14} fill="#9aa0a8" stroke={INK} strokeWidth={2.4}/>
      <circle cx={132} cy={-34} r={34} fill="#22201e" stroke={INK} strokeWidth={3}/><circle cx={132} cy={-34} r={14} fill="#9aa0a8" stroke={INK} strokeWidth={2.4}/>
      <path d="M-208 -52 Q-214 -96 -168 -104 L-120 -108 Q-104 -158 -52 -164 L44 -164 Q96 -158 116 -110 L168 -102 Q206 -96 204 -58 Q204 -40 184 -38 L166 -38 A40 40 0 0 0 92 -38 L-88 -38 A40 40 0 0 0 -168 -38 Q-202 -38 -208 -52 Z" fill={p.c ?? '#2e3138'} stroke={INK} strokeWidth={3.6}/>
      <path d="M-96 -112 Q-88 -152 -50 -156 L-14 -156 L-14 -112 Z" fill="#cfe0ea" stroke={INK} strokeWidth={2.6}/>
      <path d="M2 -156 L42 -156 Q84 -152 100 -112 L2 -112 Z" fill="#cfe0ea" stroke={INK} strokeWidth={2.6}/>
      <rect x={-196} y={-84} width={20} height={13} fill={LINE_GOLD} stroke={INK} strokeWidth={2.2}/>
      <path d="M-208 -64 L204 -64" stroke={LINE_GOLD} strokeWidth={3.4} opacity={0.7}/>
    </g>;
  }
  if (p.k === 'tonga_in') {
    // A horse-drawn tonga: two big wheels, a bench seat with a canopy,
    // the horse in shafts ahead.
    return <g>
      <g transform="translate(-218,-6)"><HorseLite coat="#6e5138"/></g>
      <path d="M-96 -96 L-30 -88 M-96 -70 L-32 -76" stroke={WOOD_D} strokeWidth={7} strokeLinecap="round"/>
      <circle cx={66} cy={-56} r={56} fill="none" stroke={WOOD_D} strokeWidth={11}/>
      <circle cx={66} cy={-56} r={10} fill={WOOD_D}/>
      {[-56, 0, 56].map((a, i) => <path key={i} d={`M66 -56 L${66 + a} ${-56 + (i === 1 ? 52 : -40)}`} stroke={WOOD_D} strokeWidth={6}/>)}
      <rect x={-16} y={-142} width={170} height={15} fill={WOOD} stroke={INK} strokeWidth={3}/>
      <path d="M-16 -142 L-24 -102 L156 -102 L148 -142" fill={WOOD} stroke={INK} strokeWidth={3}/>
      <path d="M-24 -196 L162 -196 M-10 -142 L-24 -196 M148 -142 L162 -196" stroke={WOOD_D} strokeWidth={7}/>
      <path d="M-30 -196 Q66 -224 168 -196 L168 -186 Q66 -212 -30 -186 Z" fill="#a8523f" stroke={INK} strokeWidth={2.8}/>
    </g>;
  }
  if (p.k === 'bicycle_in') {
    return <g stroke={INK} fill="none">
      <circle cx={-52} cy={-34} r={34} strokeWidth={5}/><circle cx={58} cy={-34} r={34} strokeWidth={5}/>
      <path d="M-52 -34 L-6 -34 L22 -86 L58 -34 L2 -84 L-34 -86 M22 -86 L14 -98 M-34 -86 L-42 -96" strokeWidth={5} strokeLinecap="round"/>
      <path d="M-50 -98 L-26 -98" strokeWidth={6} strokeLinecap="round"/>
    </g>;
  }
  if (p.k === 'rickshaw_in') {
    // A cycle rickshaw: bicycle rear, passenger bench under a hood.
    return <g>
      <circle cx={-118} cy={-32} r={32} fill="none" stroke={INK} strokeWidth={5}/>
      <circle cx={66} cy={-40} r={40} fill="none" stroke={INK} strokeWidth={5}/>
      <circle cx={118} cy={-40} r={40} fill="none" stroke={INK} strokeWidth={5}/>
      <path d="M-118 -32 L-52 -32 L-30 -78 M-52 -32 L-84 -78" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round"/>
      <rect x={-6} y={-104} width={150} height={14} fill={WOOD} stroke={INK} strokeWidth={3}/>
      <path d="M-6 -104 L-12 -66 L146 -66 L140 -104" fill="#7a9a6e" stroke={INK} strokeWidth={3}/>
      <path d="M2 -104 L2 -150 M138 -104 L138 -150 M2 -150 Q70 -176 138 -150" stroke={WOOD_D} strokeWidth={7} fill="none"/>
      <path d="M-4 -150 Q70 -180 144 -150 L144 -138 Q70 -166 -4 -138 Z" fill="#a8523f" stroke={INK} strokeWidth={2.6}/>
    </g>;
  }
  return null;
};

export const INDIA_PROPS = ['line_map_in', 'pencil_in', 'boundary_pillar_in', 'refugee_train_in', 'bullock_cart_in', 'oxen_in', 'buffalo_in', 'bundle_in', 'flag_india_in', 'flag_pakistan_in', 'radio_in', 'calendar_in', 'vintage_car_in', 'tonga_in', 'bicycle_in', 'rickshaw_in'];
export const isIndiaProp = (k: string) => INDIA_PROPS.includes(k);

// ── BACKDROPS ───────────────────────────────────────────────────────────────
export type IndiaBgKind = 'parliament_in' | 'viceroy_in' | 'redfort_in' | 'indiagate_in' | 'maproom_in' | 'punjab_in' | 'bengal_in' | 'train_in' | 'station_in' | 'village_in' | 'camp_in' | 'lahore_in' | 'golden_temple_in' | 'calcutta_in' | 'karachi_in' | 'simla_in' | 'noakhali_in' | 'kashmir_in' | 'wagah_in' | 'london_in';
// FULL-FRAME BASE (the Alexander lesson): world.tsx returns a pack
// backdrop directly — no sky/ground base is painted by the engine on
// the pack branch. This wrapper paints the base FIRST — a day-sky
// gradient over y 0-700 and the backdrop's INDIA_GROUND colour over
// y 700-1080 — then the scenery on top. Interior backdrops repaint
// their walls over the whole frame. StageOne's tod tint still applies
// over everything, so dusk/night scenes stay tinted.
export const IndiaBg: React.FC<{bg: IndiaBgKind; f: number; cx: number; seed: string}> = (props) => (
  <g>
    <defs>
      <linearGradient id="ind-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#7ba3cf"/>
        <stop offset="100%" stopColor="#e8dcbc"/>
      </linearGradient>
    </defs>
    <rect x={-40} y={0} width={2000} height={700} fill="url(#ind-sky)"/>
    <rect x={-40} y={700} width={2000} height={380} fill={INDIA_GROUND[props.bg] ?? '#8a7a56'}/>
    <IndiaArt {...props}/>
  </g>
);
const Colonnade: React.FC<{x: number; y: number; n: number; gap: number; h: number; c?: string}> = ({x, y, n, gap, h, c}) => (
  <g>
    {Array.from({length: n}, (_, i) => <rect key={i} x={x + i * gap} y={y - h} width={17} height={h} fill={c ?? SAND} stroke={INK} strokeWidth={2.2}/>)}
    <rect x={x - 18} y={y - h - 16} width={(n - 1) * gap + 53} height={16} fill={c ?? SAND} stroke={INK} strokeWidth={2.4}/>
  </g>
);
const IndiaArt: React.FC<{bg: IndiaBgKind; f: number; cx: number; seed: string}> = ({bg: kind}) => {
  if (kind === 'parliament_in') {
    // Parliament House (the Council House), New Delhi: the great
    // circular colonnade in sandstone, the central dome behind.
    return <g>
      <rect x={330} y={470} width={1260} height={230} fill={SAND} stroke={INK} strokeWidth={3.4}/>
      <Colonnade x={380} y={640} n={17} gap={72} h={150}/>
      <rect x={330} y={640} width={1260} height={60} fill={STONE_D} stroke={INK} strokeWidth={3}/>
      <g transform="translate(960,478) scale(1.5)"><Dome x={0} y={0} s={1} c={SAND}/></g>
      <rect x={120} y={700} width={1680} height={16} fill="#b8a888"/>
      <Tree x={180} y={760} s={1.1}/><Tree x={1740} y={760} s={1.1}/>
    </g>;
  }
  if (kind === 'viceroy_in') {
    // The Viceroy's House study: panelled walls, tall windows, the
    // durbar formality of the great house on Raisina Hill.
    return <g>
      <rect x={-40} y={0} width={2000} height={1080} fill="#5d4630"/>
      <rect x={-40} y={760} width={2000} height={320} fill="#4a3426"/>
      {[240, 700, 1160].map((x, i) => <g key={i}>
        <rect x={x} y={90} width={300} height={560} fill="#cfe0ea" stroke={INK} strokeWidth={4}/>
        <path d={`M${x} 370 L${x + 300} 370 M${x + 150} 90 L${x + 150} 650`} stroke={INK} strokeWidth={3}/>
      </g>)}
      <rect x={-40} y={650} width={2000} height={110} fill="#6e5138"/>
      <path d="M-40 650 L1960 650" stroke={LINE_GOLD} strokeWidth={4} opacity={0.5}/>
      <rect x={820} y={180} width={280} height={190} fill="none" stroke={LINE_GOLD} strokeWidth={5} opacity={0.65}/>
    </g>;
  }
  if (kind === 'redfort_in') {
    // The Red Fort: long red sandstone walls, the Lahori Gate, the
    // chhatri-topped towers.
    return <g>
      <rect x={-40} y={470} width={2000} height={230} fill={RED_SAND} stroke={INK} strokeWidth={3.4}/>
      {Array.from({length: 26}, (_, i) => <rect key={i} x={20 + i * 74} y={448} width={34} height={24} fill={RED_SAND} stroke={INK} strokeWidth={2}/>)}
      <rect x={760} y={330} width={400} height={370} fill={RED_SAND} stroke={INK} strokeWidth={3.6}/>
      <path d="M790 330 Q960 240 1130 330" fill="none" stroke={INK} strokeWidth={4}/>
      <path d="M880 700 L880 520 Q960 460 1040 520 L1040 700" fill="#3a2a20" stroke={INK} strokeWidth={3.4}/>
      {[180, 1620].map((x, i) => <g key={i}>
        <rect x={x} y={360} width={110} height={340} fill={RED_SAND} stroke={INK} strokeWidth={3.2}/>
        <path d={`M${x - 12} 360 Q${x + 55} 300 ${x + 122} 360`} fill={RED_SAND} stroke={INK} strokeWidth={3}/>
      </g>)}
    </g>;
  }
  if (kind === 'indiagate_in') {
    // India Gate: the great arch on the Rajpath, lawns either side.
    return <g>
      <path d="M700 700 L830 300 L1090 300 L1220 700 L1064 700 L1064 470 Q960 400 856 470 L856 700 Z" fill={SAND} stroke={INK} strokeWidth={4}/>
      <rect x={818} y={268} width={284} height={36} fill={SAND} stroke={INK} strokeWidth={3.4}/>
      <path d="M856 470 Q960 400 1064 470" fill="none" stroke={INK} strokeWidth={3.4}/>
      <rect x={-40} y={700} width={760} height={380} fill="#7fae4c"/>
      <rect x={1240} y={700} width={720} height={380} fill="#7fae4c"/>
      <path d="M700 1080 L856 700 L1064 700 L1220 1080 Z" fill="#b8a888"/>
      <Tree x={240} y={740} s={1.2}/><Tree x={1620} y={740} s={1.2}/>
    </g>;
  }
  if (kind === 'maproom_in') {
    // The boundary commission room: wood panelling, one tall window,
    // a wall map board. Tables and desks are staged as props so maps
    // and files rest on them.
    return <g>
      <rect x={-40} y={0} width={2000} height={1080} fill="#4f3d2a"/>
      <rect x={-40} y={720} width={2000} height={360} fill="#3c2c1e"/>
      <rect x={1240} y={80} width={330} height={540} fill="#cfe0ea" stroke={INK} strokeWidth={4}/>
      <path d="M1240 350 L1570 350 M1405 80 L1405 620" stroke={INK} strokeWidth={3}/>
      <rect x={180} y={120} width={560} height={400} fill="#e9dcba" stroke={WOOD_D} strokeWidth={10}/>
      <path d="M250 440 L300 250 L420 210 L560 240 L640 320 L560 450 L380 470 L270 470 Z" fill="#d9c491" stroke={INK} strokeWidth={3}/>
      <rect x={-40} y={620} width={2000} height={100} fill="#5d4630"/>
    </g>;
  }
  if (kind === 'punjab_in') {
    // Canal-colony Punjab: flat irrigated green, a canal band, a well,
    // wheat at the field edge, a village on the horizon.
    return <g>
      <rect x={-40} y={560} width={2000} height={140} fill="#8fc45e"/>
      {[300, 520, 1480].map((x, i) => <rect key={i} x={x} y={520} width={120} height={60} fill="#cbb98f" stroke={INK} strokeWidth={2.4}/>)}
      <path d="M-40 700 L1960 640 L1960 716 L-40 780 Z" fill="#5d94b8" stroke={INK} strokeWidth={2.6}/>
      <g transform="translate(1560,690)">
        <circle cx={0} cy={0} r={64} fill="none" stroke={STONE_D} strokeWidth={12}/>
        <path d="M-70 -10 L0 -96 L70 -10" fill="none" stroke={WOOD_D} strokeWidth={9}/>
        <rect x={-8} y={-104} width={16} height={20} fill={WOOD_D}/>
      </g>
      {Array.from({length: 12}, (_, i) => <path key={i} d={`M${120 + i * 60} 800 q6 -34 0 -52 M${126 + i * 60} 748 q16 6 22 -8 M${114 + i * 60} 748 q-16 6 -22 -8`} stroke="#d9a83c" strokeWidth={4} fill="none"/>)}
      <Tree x={180} y={700} s={1.15}/>
    </g>;
  }
  if (kind === 'bengal_in') {
    // The Bengal delta: rice green, shifting channels, palms. The
    // water band sits low (y 830-1080) — figures stand on the bank.
    return <g>
      <rect x={-40} y={540} width={2000} height={180} fill="#6fae5f"/>
      <path d="M-40 830 Q500 780 1000 830 T1960 830 L1960 936 L-40 936 Z" fill="#5d94b8"/>
      <path d="M-40 872 Q500 826 1000 872 T1960 872" fill="none" stroke="#cfe0ea" strokeWidth={4} opacity={0.6}/>
      <rect x={-40} y={700} width={2000} height={140} fill="#5f9e57"/>
      <rect x={-40} y={936} width={2000} height={144} fill="#8a7a4e"/>
      <Palm x={240} y={720} s={1.25}/><Palm x={1640} y={716} s={1.35}/><Palm x={1830} y={726} s={1.05}/>
      {[420, 700, 1250].map((x, i) => <rect key={i} x={x} y={600} width={110} height={52} fill="#cbb98f" stroke={INK} strokeWidth={2.4}/>)}
    </g>;
  }
  if (kind === 'train_in') {
    // A station platform in 1947: canopy on iron pillars, a board,
    // the rails along the bottom edge (trains rest on them).
    return <g>
      <rect x={-40} y={0} width={2000} height={1080} fill="#8a7f6e"/>
      <rect x={-40} y={0} width={2000} height={240} fill="#6e6257"/>
      {[160, 640, 1120, 1600].map((x, i) => <rect key={i} x={x} y={240} width={18} height={560} fill="#4a423a" stroke={INK} strokeWidth={2.4}/>)}
      <path d="M-40 240 L1960 240" stroke={INK} strokeWidth={5}/>
      <rect x={700} y={90} width={520} height={84} fill="#2e3138" stroke={INK} strokeWidth={3.4}/>
      <rect x={-40} y={800} width={2000} height={280} fill="#7a7264"/>
      <rect x={-40} y={986} width={2000} height={12} fill="#4a423a"/>
      <rect x={-40} y={1030} width={2000} height={12} fill="#4a423a"/>
    </g>;
  }
  if (kind === 'station_in') {
    // Inside the great station: arches, benches, a departure board.
    // Families camp on the floor — figures and bundles rest on it.
    return <g>
      <rect x={-40} y={0} width={2000} height={1080} fill="#6e5a44"/>
      <rect x={-40} y={780} width={2000} height={300} fill="#57452f"/>
      {[120, 560, 1000, 1440].map((x, i) => <g key={i}>
        <path d={`M${x} 780 L${x} 300 Q${x + 170} 190 ${x + 340} 300 L${x + 340} 780 L${x + 262} 780 L${x + 262} 340 Q${x + 170} 262 ${x + 78} 340 L${x + 78} 780 Z`} fill="#7d6a4f" stroke={INK} strokeWidth={3}/>
      </g>)}
      <rect x={760} y={110} width={400} height={120} fill="#2e3138" stroke={INK} strokeWidth={3.4}/>
      {[300, 1300].map((x, i) => <g key={i}>
        <rect x={x} y={880} width={320} height={22} fill={WOOD} stroke={INK} strokeWidth={2.6}/>
        <path d={`M${x + 20} 902 L${x + 12} 962 M${x + 300} 902 L${x + 308} 962`} stroke={WOOD_D} strokeWidth={8}/>
      </g>)}
    </g>;
  }
  if (kind === 'village_in') {
    // A Punjab village street: mud-brick and flat roofs, one well at
    // the centre — the village the line will divide.
    return <g>
      {[60, 420, 1330, 1640].map((x, i) => <g key={i}>
        <rect x={x} y={520} width={280} height={190} fill="#c2a878" stroke={INK} strokeWidth={3}/>
        <rect x={x - 12} y={498} width={304} height={24} fill={WOOD_D} stroke={INK} strokeWidth={2.6}/>
        <rect x={x + 100} y={596} width={70} height={114} fill="#4a3426" stroke={INK} strokeWidth={2.6}/>
        <rect x={x + 30} y={556} width={48} height={48} fill="#3c2c1e" stroke={INK} strokeWidth={2.2}/>
      </g>)}
      <g transform="translate(960,760)">
        <circle cx={0} cy={0} r={78} fill="none" stroke={STONE_D} strokeWidth={14}/>
        <path d="M-84 -12 L0 -110 L84 -12" fill="none" stroke={WOOD_D} strokeWidth={10}/>
        <rect x={-9} y={-120} width={18} height={22} fill={WOOD_D}/>
        <path d="M0 -98 L0 -30" stroke={INK} strokeWidth={3}/>
        <rect x={-13} y={-34} width={26} height={30} fill="#9aa0a8" stroke={INK} strokeWidth={2.4}/>
      </g>
      <Tree x={120} y={730} s={1.3}/><Tree x={1800} y={730} s={1.2}/>
    </g>;
  }
  if (kind === 'camp_in') {
    // The Purana Qila refugee camp: the old fort's walls behind rows
    // of tents, a single water pump, dust everywhere.
    return <g>
      <rect x={-40} y={430} width={2000} height={270} fill="#8a6a4e" stroke={INK} strokeWidth={3}/>
      {Array.from({length: 24}, (_, i) => <rect key={i} x={16 + i * 80} y={406} width={38} height={26} fill="#8a6a4e" stroke={INK} strokeWidth={2}/>)}
      <path d="M860 700 L860 500 Q960 430 1060 500 L1060 700" fill="#6e5138" stroke={INK} strokeWidth={3.4}/>
      {Array.from({length: 9}, (_, i) => <g key={i} transform={`translate(${130 + i * 200},${880 + (i % 2) * 90})`}>
        <path d="M-78 0 L0 -84 L78 0 Z" fill="#d9cdb2" stroke={INK} strokeWidth={3}/>
        <path d="M0 -84 L0 0" stroke={INK} strokeWidth={2.2}/>
      </g>)}
      <g transform="translate(1640,930)">
        <rect x={-10} y={-70} width={20} height={70} fill="#4a5560" stroke={INK} strokeWidth={2.6}/>
        <path d="M10 -62 L52 -84" stroke="#4a5560" strokeWidth={9} strokeLinecap="round"/>
        <circle cx={0} cy={-80} r={11} fill="#4a5560" stroke={INK} strokeWidth={2.2}/>
      </g>
    </g>;
  }
  if (kind === 'lahore_in') {
    // Lahore: the Badshahi Mosque — red sandstone, three white marble
    // domes, four minarets — with the Fort's wall at the edge.
    return <g>
      <rect x={240} y={560} width={1440} height={150} fill={RED_SAND} stroke={INK} strokeWidth={3.4}/>
      <rect x={180} y={700} width={1560} height={18} fill={STONE_D}/>
      <g transform="translate(960,566) scale(1.65)"><Dome x={0} y={0} s={1}/></g>
      <g transform="translate(620,566) scale(1.05)"><Dome x={0} y={0} s={1}/></g>
      <g transform="translate(1300,566) scale(1.05)"><Dome x={0} y={0} s={1}/></g>
      <Minaret x={300} y={700} s={1.05}/><Minaret x={1620} y={700} s={1.05}/>
      <rect x={-40} y={520} width={190} height={190} fill="#7a4a3a" stroke={INK} strokeWidth={3}/>
    </g>;
  }
  if (kind === 'golden_temple_in') {
    // Amritsar: the sarovar's water (y 700-890), the golden sanctum
    // standing IN it on its causeway, the white marble parikrama
    // below where figures walk.
    return <g>
      <rect x={-40} y={430} width={2000} height={270} fill={MARBLE} stroke={INK} strokeWidth={3}/>
      {[300, 900, 1500].map((x, i) => <path key={i} d={`M${x} 700 L${x} 520 Q${x + 60} 460 ${x + 120} 520 L${x + 120} 700`} fill="#efe8d8" stroke={INK} strokeWidth={2.6}/>)}
      <rect x={-40} y={700} width={2000} height={190} fill="#5d94b8"/>
      <path d="M-40 742 Q480 722 960 742 T1960 742" stroke="#cfe0ea" strokeWidth={4} fill="none" opacity={0.55}/>
      <rect x={856} y={600} width={208} height={110} fill="#d9a83c" stroke={INK} strokeWidth={3.4}/>
      <g transform="translate(960,606) scale(0.92)"><Dome x={0} y={0} s={1} c="#d9a83c"/></g>
      <rect x={946} y={700} width={28} height={190} fill={MARBLE} stroke={INK} strokeWidth={2.4}/>
      <rect x={-40} y={890} width={2000} height={190} fill={MARBLE}/>
      <path d="M-40 890 L1960 890" stroke={STONE_D} strokeWidth={5}/>
    </g>;
  }
  if (kind === 'calcutta_in') {
    // Calcutta: the Victoria Memorial in white marble, the Howrah
    // Bridge's steel cantilever behind it, green lawns.
    return <g>
      <path d="M1180 560 L1330 400 L1460 560 M1330 400 L1420 560 M1240 560 L1370 452" stroke="#6e6257" strokeWidth={13} fill="none"/>
      <rect x={1150} y={540} width={26} height={170} fill="#6e6257"/><rect x={1470} y={540} width={26} height={170} fill="#6e6257"/>
      <rect x={330} y={520} width={700} height={180} fill={MARBLE} stroke={INK} strokeWidth={3.4}/>
      <g transform="translate(680,526) scale(1.35)"><Dome x={0} y={0} s={1} c={MARBLE}/></g>
      <Colonnade x={380} y={660} n={9} gap={66} h={104} c={MARBLE}/>
      <Tree x={150} y={740} s={1.25}/><Tree x={1700} y={740} s={1.15}/><Palm x={1830} y={736} s={1.1}/>
    </g>;
  }
  if (kind === 'karachi_in') {
    // Karachi harbour: the water band runs y 694-790 exactly like the
    // kit's harbor — ships sit IN it, figures stand on the quay below
    // y 790. Cranes and the Assembly's dome behind.
    return <g>
      <rect x={1080} y={430} width={620} height={264} fill={SAND} stroke={INK} strokeWidth={3.2}/>
      <g transform="translate(1390,436) scale(1.1)"><Dome x={0} y={0} s={1} c={SAND}/></g>
      {[180, 560].map((x, i) => <g key={i}>
        <path d={`M${x} 694 L${x} 380 L${x + 240} 380`} stroke="#4a423a" strokeWidth={13} fill="none"/>
        <path d={`M${x + 226} 380 L${x + 226} 470`} stroke="#4a423a" strokeWidth={7}/>
      </g>)}
      <rect x={-40} y={694} width={2000} height={96} fill="#2f6e9e"/>
      <path d="M-40 716 Q480 700 960 716 T1960 716" stroke="#cfe0ea" strokeWidth={4} fill="none" opacity={0.6}/>
      <rect x={-40} y={790} width={2000} height={290} fill="#9a7b52"/>
      <path d="M-40 790 L1960 790" stroke={WOOD_D} strokeWidth={7}/>
    </g>;
  }
  if (kind === 'simla_in') {
    // Simla: pine ridges, the Viceregal Lodge on its hill.
    return <g>
      <path d="M-40 640 L420 380 L900 600 L1300 360 L1960 620 L1960 700 L-40 700 Z" fill="#5f7f52"/>
      <path d="M-40 700 L500 520 L1100 680 L1600 540 L1960 660 L1960 760 L-40 760 Z" fill="#6f8f5f"/>
      <g transform="translate(330,560) scale(0.9)"><Tree x={0} y={0} s={1} c="#3e6e35"/></g>
      <g transform="translate(1560,540) scale(1.0)"><Tree x={0} y={0} s={1} c="#3e6e35"/></g>
      <rect x={700} y={470} width={520} height={170} fill="#8a7a68" stroke={INK} strokeWidth={3.4}/>
      <path d="M680 470 L960 380 L1240 470 Z" fill="#5d4630" stroke={INK} strokeWidth={3.2}/>
      <rect x={920} y={330} width={80} height={80} fill="#8a7a68" stroke={INK} strokeWidth={3}/>
      <path d="M910 330 L960 296 L1010 330 Z" fill="#5d4630" stroke={INK} strokeWidth={2.8}/>
      {[760, 880, 1000].map((x, i) => <rect key={i} x={x} y={530} width={44} height={60} fill="#e8dcbc" stroke={INK} strokeWidth={2.2}/>)}
    </g>;
  }
  if (kind === 'noakhali_in') {
    // A Bengal village path: palms, a pond, huts — the road Gandhi
    // walked, village to village.
    return <g>
      <rect x={-40} y={560} width={900} height={150} fill="#6fae5f"/>
      <ellipse cx={1420} cy={800} rx={430} ry={90} fill="#5d94b8"/>
      <path d="M700 1080 L900 700 L1020 700 L940 1080 Z" fill="#b09a6a"/>
      {[240, 1560].map((x, i) => <g key={i}>
        <rect x={x} y={560} width={210} height={130} fill="#cbb98f" stroke={INK} strokeWidth={3}/>
        <path d={`M${x - 14} 560 L${x + 105} 486 L${x + 224} 560`} fill="#8a6a44" stroke={INK} strokeWidth={3}/>
      </g>)}
      <Palm x={120} y={710} s={1.4}/><Palm x={640} y={706} s={1.15}/><Palm x={1800} y={712} s={1.3}/>
    </g>;
  }
  if (kind === 'kashmir_in') {
    // The Kashmir valley: mountains, chinars, Dal Lake across the
    // lower frame (water y 760-960) with houseboats ON it; figures
    // stand on the bank below y 960.
    return <g>
      <path d="M-40 560 L300 300 L560 500 L860 260 L1180 520 L1460 320 L1960 560 L1960 700 L-40 700 Z" fill="#7d90a8"/>
      <path d="M300 300 L380 380 L240 380 Z M860 260 L950 350 L780 350 Z M1460 320 L1540 396 L1390 396 Z" fill="#eef3f8"/>
      <rect x={-40} y={600} width={2000} height={160} fill="#5f8f6f"/>
      <g transform="translate(240,690) scale(1.2)"><Tree x={0} y={0} s={1} c="#a85f2a"/></g>
      <g transform="translate(1700,694) scale(1.1)"><Tree x={0} y={0} s={1} c="#a85f2a"/></g>
      <rect x={-40} y={760} width={2000} height={200} fill="#4a7fa5"/>
      <path d="M-40 800 Q480 784 960 800 T1960 800" stroke="#cfe0ea" strokeWidth={4} fill="none" opacity={0.55}/>
      {[420, 1180].map((x, i) => <g key={i} transform={`translate(${x},838)`}>
        <rect x={-110} y={-26} width={220} height={30} fill={WOOD} stroke={INK} strokeWidth={2.8}/>
        <path d="M-96 -26 Q0 -62 96 -26" fill="#a8523f" stroke={INK} strokeWidth={2.6}/>
        <rect x={-60} y={-44} width={120} height={20} fill={WOOD} stroke={INK} strokeWidth={2.4}/>
      </g>)}
      <rect x={-40} y={960} width={2000} height={120} fill="#6f8f5f"/>
    </g>;
  }
  if (kind === 'wagah_in') {
    // The Wagah road: two gates facing across one road, flag poles
    // either side, the stands behind. The closing image of the video.
    return <g>
      <rect x={120} y={430} width={420} height={270} fill="#c9c2b2" stroke={INK} strokeWidth={3.4}/>
      <rect x={1380} y={430} width={420} height={270} fill="#c9c2b2" stroke={INK} strokeWidth={3.4}/>
      <path d="M120 430 Q330 340 540 430 M1380 430 Q1590 340 1800 430" fill="none" stroke={INK} strokeWidth={4}/>
      <path d="M700 1080 L880 700 L1040 700 L1220 1080 Z" fill="#8f8574"/>
      <path d="M960 700 L960 1080" stroke={WHITE} strokeWidth={6} strokeDasharray="26 20"/>
      <rect x={872} y={560} width={16} height={520} fill={WOOD_D}/><rect x={1032} y={560} width={16} height={520} fill={WOOD_D}/>
      <Tree x={90} y={740} s={1.1}/><Tree x={1830} y={740} s={1.1}/>
    </g>;
  }
  if (kind === 'london_in') {
    // A Whitehall room: grey light, a tall sash window with rain on
    // it, the room where the deadline was set.
    return <g>
      <rect x={-40} y={0} width={2000} height={1080} fill="#4c4a48"/>
      <rect x={-40} y={780} width={2000} height={300} fill="#3a3836"/>
      <rect x={660} y={70} width={600} height={640} fill="#aebfc8" stroke={INK} strokeWidth={5}/>
      <path d="M660 390 L1260 390 M960 70 L960 710" stroke={INK} strokeWidth={4}/>
      {Array.from({length: 16}, (_, i) => <path key={i} d={`M${700 + i * 34} ${110 + (i % 4) * 60} l-12 44`} stroke="#e8f0f4" strokeWidth={3.4} opacity={0.65}/>)}
      <rect x={120} y={300} width={330} height={410} fill="none" stroke={LINE_GOLD} strokeWidth={5} opacity={0.5}/>
      <rect x={1500} y={330} width={300} height={380} fill="#38322c" stroke={INK} strokeWidth={3.4}/>
      <path d="M1560 640 Q1650 540 1740 640" fill="#b3542e" opacity={0.75}/>
    </g>;
  }
  return null;
};
export const isIndiaBg = (k: string): k is IndiaBgKind => ['parliament_in', 'viceroy_in', 'redfort_in', 'indiagate_in', 'maproom_in', 'punjab_in', 'bengal_in', 'train_in', 'station_in', 'village_in', 'camp_in', 'lahore_in', 'golden_temple_in', 'calcutta_in', 'karachi_in', 'simla_in', 'noakhali_in', 'kashmir_in', 'wagah_in', 'london_in'].includes(k);
export const INDIA_GROUND: Partial<Record<IndiaBgKind, string>> = {
  parliament_in: '#a5936d', viceroy_in: '#4a3426', redfort_in: '#9a6a4a', indiagate_in: '#b8a888',
  maproom_in: '#3c2c1e', punjab_in: '#7fae4c', bengal_in: '#5f9e57', train_in: '#7a7264',
  station_in: '#57452f', village_in: '#a08a5e', camp_in: '#b09a6a', lahore_in: '#cbb98f',
  golden_temple_in: '#e6ddc8', calcutta_in: '#8fae6a', karachi_in: '#9a7b52', simla_in: '#6f8f5f',
  noakhali_in: '#6fae5f', kashmir_in: '#6f8f5f', wagah_in: '#8f8574', london_in: '#3a3836',
};
