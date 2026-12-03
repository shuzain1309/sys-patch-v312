import React from 'react';
import {INK} from './world';
import type {PropT} from './world';

// ── FINLAND PACK (2026-12-03) ───────────────────────────────────────────────
// For "Why Did Finland Humiliate the Soviet Union?" (the Winter War,
// 30 Nov 1939 – 13 Mar 1940). Device: THE MANNERHEIM LINE — the
// mannerheim_fl prop carries the story's state via p.t: 'drawn' (the
// line inked across the isthmus board) → 'held' (the line holds, Finnish
// flags on the bunkers) → 'breached' (the gap at Summa, a red arrow
// through) → 'moved' (the peace line drawn further west, the ceded
// Karelia washed Soviet red).
// Colours: Finland ice white-blue (#eef3f8 snow, #2e6da8 Finnish blue),
// the USSR #c0392b. Every backdrop paints a FULL-FRAME BASE first (sky
// gradient + its FINLAND_GROUND colour to y1080) — the Alexander
// black-scene lesson. Ground line for outdoor backdrops is y~700, as
// the kit's; actors stand at y990 on the snow.
//
// HORSE CONSTRUCTION (Bruce, 2026-12-01 — the flipped-stomach defect):
// the sledge horse is the Alexander pack's HorseBody construction,
// reused verbatim below as HorseFl (the same body path Poland shipped):
// ONE closed silhouette path whose underside sags DOWNWARD between the
// legs, jointed legs whose tops sit inside the body zone. The kit
// 'horse' prop (an ellipse blob) was code-read and is NOT used. The
// body path was rasterised and column-checked before this pack
// shipped: belly columns checked, 0 void (animal_check.py in the
// production's build folder).

const SNOW = '#eef3f8', SNOW_D = '#c9d8e6', ICE = '#bcd6ea';
const FIN_BLUE = '#2e6da8', FIN_BLUE_D = '#1f4d78';
const RUS = '#c0392b', RUS_D = '#8e2a20';
const WOOD = '#7a6248', WOOD_D = '#5d4630', PARCH = '#e8d5a8', PARCH_D = '#c9ae74';
const STEEL = '#9aa2ac', STEEL_D = '#6e767f', DARK = '#33302c';
const CONCRETE = '#a8a294', CONCRETE_D = '#7e786a';
const PINE = '#33523c', PINE_D = '#24402d';

// ── THE HORSE (Alexander HorseBody construction, verbatim) ──────────────────
const HorseFl: React.FC<{coat: string; mane: string}> = ({coat, mane}) => {
  const Leg: React.FC<{hip: number; knee: number; foot: number; upper: number}> = ({hip, knee, foot, upper}) => (
    <g>
      <path d={`M${hip} -118 L${knee} -56`} stroke={INK} strokeWidth={upper + 4} strokeLinecap="round"/>
      <path d={`M${hip} -118 L${knee} -56`} stroke={coat} strokeWidth={upper} strokeLinecap="round"/>
      <path d={`M${knee} -56 L${foot} -10`} stroke={INK} strokeWidth={13.5} strokeLinecap="round"/>
      <path d={`M${knee} -56 L${foot} -10`} stroke={coat} strokeWidth={9.5} strokeLinecap="round"/>
      <rect x={foot - 12} y={-9} width={25} height={9} fill="#241f1a" stroke={INK} strokeWidth={1.6}/>
    </g>
  );
  return (
  <g>
    <path d="M-146 -192 Q-180 -148 -173 -82 Q-170 -46 -155 -28" fill="none" stroke={mane} strokeWidth={13} strokeLinecap="round"/>
    <Leg hip={-80} knee={-73} foot={-69} upper={14}/>
    <Leg hip={70} knee={75} foot={79} upper={14}/>
    <path d="M-148 -198 Q-156 -148 -126 -126 Q-70 -104 -6 -108 Q66 -102 106 -126 Q132 -138 130 -170 Q148 -208 178 -254 Q184 -246 198 -240 L240 -216 Q252 -224 248 -238 L178 -294 Q168 -302 158 -296 Q128 -258 98 -230 Q30 -216 -60 -214 Q-120 -212 -148 -198 Z" fill={coat} stroke={INK} strokeWidth={3.6}/>
    <path d="M160 -296 L155 -323 L175 -305 Z" fill={coat} stroke={INK} strokeWidth={2.8}/>
    <path d="M177 -301 L182 -327 L193 -300 Z" fill={coat} stroke={INK} strokeWidth={2.8}/>
    <path d="M161 -301 Q170 -316 183 -303 Q172 -295 161 -301 Z" fill={mane}/>
    <path d="M158 -292 Q116 -252 88 -220" fill="none" stroke={mane} strokeWidth={11} strokeLinecap="round"/>
    <Leg hip={-112} knee={-103} foot={-99} upper={15}/>
    <Leg hip={97} knee={101} foot={103} upper={15}/>
    <path d="M196 -252 Q216 -264 238 -238" fill="none" stroke="#8a6d3b" strokeWidth={4.5}/>
    <circle cx={207} cy={-263} r={4.6} fill={INK}/>
    <ellipse cx={240} cy={-226} rx={3.6} ry={2.6} fill={INK} transform="rotate(-32 240 -226)"/>
  </g>
  );
};

// ── PROPS ───────────────────────────────────────────────────────────────────
export const FinlandProp: React.FC<{p: PropT; f: number; d?: number; seed: string}> = ({p}) => {
  if (p.k === 'mannerheim_fl') {
    // THE DEVICE: the isthmus on a framed board at headquarters — the
    // Gulf of Finland bottom-left, Lake Ladoga top-right, the land
    // between, and the line drawn across it. States carry the war.
    return <g>
      <ellipse cx={0} cy={5} rx={300} ry={12} fill="#000" opacity={0.16}/>
      <path d="M-190 0 L-160 -44 M190 0 L160 -44" stroke={WOOD_D} strokeWidth={13} strokeLinecap="round"/>
      <rect x={-268} y={-292} width={536} height={252} rx={10} fill={PARCH} stroke={WOOD_D} strokeWidth={10}/>
      <rect x={-268} y={-292} width={536} height={252} rx={10} fill="none" stroke={FIN_BLUE_D} strokeWidth={2.6}/>
      {/* the land of the isthmus, schematic */}
      <path d="M-250 -270 L-60 -282 L120 -268 L250 -240 L250 -70 L60 -52 L-120 -64 L-250 -90 Z" fill="#d9e6d2" stroke={INK} strokeWidth={2.6}/>
      {/* the Gulf of Finland, bottom-left */}
      <path d="M-268 -120 Q-190 -96 -150 -64 L-268 -52 Z" fill={ICE} stroke={INK} strokeWidth={2.2}/>
      {/* Lake Ladoga, top-right */}
      <path d="M120 -292 Q210 -286 268 -250 L268 -180 Q200 -196 150 -232 Q118 -258 120 -292 Z" fill={ICE} stroke={INK} strokeWidth={2.2}/>
      {/* Leningrad, the red dot below the line */}
      <circle cx={196} cy={-66} r={9} fill={RUS} stroke={INK} strokeWidth={2.2}/>
      {/* Viipuri, the Finnish dot above the line */}
      <circle cx={-96} cy={-196} r={8} fill={FIN_BLUE} stroke={INK} strokeWidth={2.2}/>
      {p.t !== 'moved' && <g>
        {/* THE LINE: bunkers and teeth across the isthmus */}
        <path d="M-238 -128 L-120 -158 L-16 -148 L84 -176 L168 -214" fill="none" stroke={DARK} strokeWidth={7} strokeLinecap="round"/>
        {[-196, -120, -44, 36, 108].map((bx, i) => (
          <rect key={i} x={bx - 13} y={[-146, -172, -162, -178, -204][i]} width={26} height={15} rx={4} fill={CONCRETE} stroke={INK} strokeWidth={2.2}/>
        ))}
        {p.t === 'held' && [-196, -44, 108].map((fx, i) => (
          <g key={i}>
            <path d={`M${fx} ${[-146, -162, -204][i]} L${fx} ${[-196, -212, -254][i]}`} stroke={INK} strokeWidth={3}/>
            <rect x={fx} y={[-196, -212, -254][i]} width={30} height={19} fill={SNOW} stroke={INK} strokeWidth={1.8}/>
            <path d={`M${fx + 10} ${[-196, -212, -254][i]} L${fx + 10} ${[-177, -193, -235][i]} M${fx} ${[-186, -202, -244][i]} L${fx + 30} ${[-186, -202, -244][i]}`} stroke={FIN_BLUE} strokeWidth={4.6}/>
          </g>
        ))}
        {p.t === 'breached' && <g>
          {/* the gap at Summa: the line broken, the red arrow through */}
          <path d="M-30 -152 L34 -168" stroke={PARCH} strokeWidth={13}/>
          <path d="M96 -84 L30 -138 L-24 -120" fill="none" stroke={RUS} strokeWidth={9} strokeLinecap="round"/>
          <path d="M-24 -120 L-52 -106 L-40 -136 Z" fill={RUS} stroke={INK} strokeWidth={2}/>
          <path d="M-52 -176 L-16 -140 M-16 -176 L-52 -140" stroke={RUS_D} strokeWidth={6} strokeLinecap="round"/>
        </g>}
      </g>}
      {p.t === 'moved' && <g>
        {/* the peace: ceded Karelia washed red, the new line west */}
        <path d="M-60 -282 L120 -268 L250 -240 L250 -70 L60 -52 L20 -96 L-30 -160 L-44 -230 Z" fill={RUS} opacity={0.55} stroke={INK} strokeWidth={2.4}/>
        <path d="M-238 -110 L-120 -138 L-44 -128 L30 -160" fill="none" stroke={DARK} strokeWidth={7} strokeLinecap="round" strokeDasharray="12 8"/>
        <circle cx={-96} cy={-196} r={8} fill={RUS} stroke={INK} strokeWidth={2.2}/>
      </g>}
    </g>;
  }
  if (p.k === 'bunker_fl') {
    // A concrete strongpoint of the line: low dome, firing slit, snow
    // banked against it, camouflage poles above.
    return <g>
      <ellipse cx={0} cy={4} rx={210} ry={11} fill="#000" opacity={0.15}/>
      <path d="M-190 0 Q-196 -96 -120 -128 Q0 -158 120 -128 Q196 -96 190 0 Z" fill={CONCRETE} stroke={INK} strokeWidth={3.4}/>
      <path d="M-190 0 Q-196 -96 -120 -128 Q0 -158 120 -128 Q196 -96 190 0" fill="none" stroke={CONCRETE_D} strokeWidth={2} strokeDasharray="16 22" opacity={0.6}/>
      <rect x={-58} y={-96} width={116} height={17} rx={8} fill={DARK} stroke={INK} strokeWidth={2.6}/>
      <path d="M-210 0 Q-160 -34 -90 -26 Q-30 -44 30 -28 Q110 -40 210 0 L210 6 L-210 6 Z" fill={SNOW} opacity={0.95}/>
      <path d="M-150 -132 L-118 -176 M150 -132 L118 -176" stroke={WOOD_D} strokeWidth={6} strokeLinecap="round"/>
      <path d="M-118 -176 Q0 -204 118 -176" fill="none" stroke={WOOD_D} strokeWidth={4}/>
    </g>;
  }
  if (p.k === 'teeth_fl') {
    // Dragon's teeth: a row of concrete pyramids in the snow, wire
    // strung between posts behind them.
    return <g>
      <ellipse cx={0} cy={4} rx={250} ry={10} fill="#000" opacity={0.13}/>
      {[-190, -95, 0, 95, 190].map((tx, i) => (
        <g key={i}>
          <path d={`M${tx - 42} 0 L${tx} -86 L${tx + 42} 0 Z`} fill={CONCRETE} stroke={INK} strokeWidth={3}/>
          <path d={`M${tx - 42} 0 L${tx} -86 L${tx} 0 Z`} fill="#fff" opacity={0.35}/>
        </g>
      ))}
      {[-150, 150].map((px, i) => (
        <path key={i} d={`M${px} 0 L${px} -118`} stroke={WOOD_D} strokeWidth={7} strokeLinecap="round"/>
      ))}
      <path d="M-150 -108 Q0 -88 150 -108 M-150 -84 Q0 -64 150 -84" fill="none" stroke={STEEL_D} strokeWidth={2.4}/>
    </g>;
  }
  if (p.k === 'ski_fl') {
    // A ski trooper's skis and poles, resting against a pine trunk —
    // never floating: tips in the snow, backs against the bark.
    return <g>
      <ellipse cx={0} cy={4} rx={130} ry={9} fill="#000" opacity={0.14}/>
      <path d="M52 0 L66 -330 L96 -330 L92 0 Z" fill={PINE_D} stroke={INK} strokeWidth={3}/>
      <path d="M66 -330 L20 -180 M66 -280 L110 -190" stroke={PINE_D} strokeWidth={9} strokeLinecap="round"/>
      <path d="M30 0 Q44 -190 58 -316" fill="none" stroke={WOOD} strokeWidth={11} strokeLinecap="round"/>
      <path d="M30 0 Q44 -190 58 -316" fill="none" stroke="#a5825c" strokeWidth={5} strokeLinecap="round"/>
      <path d="M58 -316 Q70 -338 84 -330" fill="none" stroke={WOOD} strokeWidth={9} strokeLinecap="round"/>
      <path d="M2 0 Q12 -180 22 -300" fill="none" stroke={WOOD} strokeWidth={11} strokeLinecap="round"/>
      <path d="M2 0 Q12 -180 22 -300" fill="none" stroke="#a5825c" strokeWidth={5} strokeLinecap="round"/>
      <path d="M-52 0 L-30 -268 M-24 0 L-6 -262" stroke={STEEL_D} strokeWidth={5} strokeLinecap="round"/>
      <circle cx={-41} cy={-272} r={9} fill="none" stroke={STEEL_D} strokeWidth={4}/>
      <circle cx={-15} cy={-266} r={9} fill="none" stroke={STEEL_D} strokeWidth={4}/>
      <path d="M-70 2 Q0 -14 84 2 L84 8 L-70 8 Z" fill={SNOW}/>
    </g>;
  }
  if (p.k === 'rifle_fl') {
    // The sniper's rifle: a bolt-action rifle with plain iron sights —
    // no scope — resting on a forked stick over a snow-covered log.
    return <g>
      <ellipse cx={0} cy={4} rx={190} ry={9} fill="#000" opacity={0.14}/>
      <path d="M-180 -6 L180 -6 L186 -34 L-186 -34 Z" fill={WOOD_D} stroke={INK} strokeWidth={3}/>
      <path d="M-186 -34 L186 -34 L186 -44 L-186 -44 Z" fill={SNOW}/>
      <path d="M-30 -40 L-52 -108 M-30 -40 L-6 -108" stroke={WOOD_D} strokeWidth={8} strokeLinecap="round"/>
      <g transform="rotate(-4)">
        <rect x={-168} y={-128} width={238} height={21} rx={9} fill={WOOD} stroke={INK} strokeWidth={3}/>
        <rect x={66} y={-124} width={128} height={10} rx={5} fill={STEEL_D} stroke={INK} strokeWidth={2.4}/>
        <rect x={-58} y={-138} width={52} height={12} rx={5} fill={STEEL} stroke={INK} strokeWidth={2.4}/>
        <circle cx={-30} cy={-118} r={7} fill={STEEL_D} stroke={INK} strokeWidth={2}/>
        <path d="M-118 -107 L-104 -76 L-84 -107 Z" fill={WOOD_D} stroke={INK} strokeWidth={2.6}/>
        {/* iron sights only: post and notch, no tube */}
        <rect x={178} y={-138} width={6} height={15} fill={DARK}/>
        <rect x={-8} y={-140} width={6} height={13} fill={DARK}/>
      </g>
    </g>;
  }
  if (p.k === 'radio_fl') {
    // A field radio set on its crate: box, dials, a key, headphones,
    // the aerial wire rising. Rests on the ground or a table by its y.
    return <g>
      <ellipse cx={0} cy={4} rx={130} ry={9} fill="#000" opacity={0.15}/>
      <rect x={-96} y={-26} width={192} height={26} rx={4} fill={WOOD_D} stroke={INK} strokeWidth={3}/>
      <rect x={-84} y={-118} width={168} height={94} rx={10} fill="#4a5548" stroke={INK} strokeWidth={3.4}/>
      <circle cx={-46} cy={-84} r={19} fill={SNOW_D} stroke={INK} strokeWidth={2.6}/>
      <path d="M-46 -84 L-34 -96" stroke={RUS_D} strokeWidth={3.4} strokeLinecap="round"/>
      <circle cx={16} cy={-84} r={13} fill={STEEL} stroke={INK} strokeWidth={2.4}/>
      <circle cx={56} cy={-84} r={13} fill={STEEL} stroke={INK} strokeWidth={2.4}/>
      <rect x={-66} y={-52} width={132} height={12} rx={6} fill={DARK}/>
      <path d="M84 -118 L150 -268" stroke={STEEL_D} strokeWidth={3.4} strokeLinecap="round"/>
      <path d="M104 -30 Q150 -52 138 -84" fill="none" stroke={DARK} strokeWidth={4}/>
      <path d="M132 -92 a15 15 0 1 1 12 26 l-6 -8 a8 8 0 1 0 -8 -12 Z" fill={DARK}/>
    </g>;
  }
  if (p.k === 'flag_fl') {
    // The Finnish flag on its pole: white field, blue Nordic cross.
    return <g>
      <ellipse cx={0} cy={4} rx={60} ry={7} fill="#000" opacity={0.15}/>
      <path d="M0 0 L0 -330" stroke={WOOD_D} strokeWidth={9} strokeLinecap="round"/>
      <circle cx={0} cy={-336} r={8} fill={FIN_BLUE_D} stroke={INK} strokeWidth={2.2}/>
      <g>
        <rect x={4} y={-330} width={196} height={126} fill={SNOW} stroke={INK} strokeWidth={3}/>
        <rect x={58} y={-330} width={30} height={126} fill={FIN_BLUE}/>
        <rect x={4} y={-282} width={196} height={30} fill={FIN_BLUE}/>
      </g>
    </g>;
  }
  if (p.k === 'bottle_fl') {
    // The bottle with its cloth wick — the "drink to go with the food".
    return <g>
      <ellipse cx={0} cy={3} rx={42} ry={6} fill="#000" opacity={0.16}/>
      <path d="M-17 0 L-17 -64 Q-17 -84 -7 -96 L-7 -122 L7 -122 L7 -96 Q17 -84 17 -64 L17 0 Z" fill="#5d7a4a" stroke={INK} strokeWidth={3}/>
      <path d="M-17 -40 L17 -40 L17 -18 L-17 -18 Z" fill={PARCH} opacity={0.9}/>
      <path d="M0 -122 Q-14 -152 4 -176 Q16 -152 6 -124" fill="#e8e2d2" stroke={INK} strokeWidth={2.6}/>
    </g>;
  }
  if (p.k === 'sledge_fl') {
    // The evacuee sledge: the horse (Alexander construction) in the
    // shafts, the sledge behind piled with a family's bundles.
    return <g>
      <ellipse cx={-40} cy={5} rx={330} ry={12} fill="#000" opacity={0.13}/>
      <g transform="translate(120,0)">
        <HorseFl coat="#8a7360" mane="#4a3a2c"/>
      </g>
      {/* shafts */}
      <path d="M-30 -120 L-190 -96 M-30 -160 L-196 -150" stroke={WOOD_D} strokeWidth={8} strokeLinecap="round"/>
      {/* sledge runners and bed */}
      <path d="M-330 0 L-120 0 M-322 -4 Q-300 -22 -268 -20" fill="none" stroke={STEEL_D} strokeWidth={8} strokeLinecap="round"/>
      <path d="M-310 -8 L-310 -34 M-240 -8 L-240 -34 M-170 -8 L-170 -34" stroke={WOOD_D} strokeWidth={8}/>
      <rect x={-326} y={-52} width={212} height={20} rx={5} fill={WOOD} stroke={INK} strokeWidth={3}/>
      {/* the bundles: a family's whole life, tied down */}
      <path d="M-318 -52 Q-300 -108 -252 -104 Q-214 -118 -196 -84 L-190 -52 Z" fill="#7a4a3a" stroke={INK} strokeWidth={3}/>
      <path d="M-238 -52 Q-226 -128 -172 -118 Q-128 -108 -132 -52 Z" fill="#5d6e52" stroke={INK} strokeWidth={3}/>
      <rect x={-196} y={-96} width={52} height={44} rx={5} fill={PARCH_D} stroke={INK} strokeWidth={2.8}/>
      <path d="M-318 -66 Q-220 -84 -128 -62" fill="none" stroke={WOOD_D} strokeWidth={5}/>
      <path d="M-290 -100 L-282 -140 M-160 -112 L-150 -146" stroke={WOOD_D} strokeWidth={6} strokeLinecap="round"/>
      <circle cx={-282} cy={-146} r={10} fill={STEEL} stroke={INK} strokeWidth={2.2}/>
    </g>;
  }
  return null;
};
export const FINLAND_PROPS = ['mannerheim_fl', 'bunker_fl', 'teeth_fl', 'ski_fl', 'rifle_fl', 'radio_fl', 'flag_fl', 'bottle_fl', 'sledge_fl'];
export const isFinlandProp = (k: string) => FINLAND_PROPS.includes(k);

// ── BACKDROPS ───────────────────────────────────────────────────────────────
export type FinlandBgKind = 'helsinki_fl' | 'line_fl' | 'forest_fl' | 'road_fl' | 'lake_fl' | 'kollaa_fl' | 'viipuri_fl' | 'farm_fl' | 'hq_fl' | 'treaty_fl';
export const FinlandBg: React.FC<{bg: FinlandBgKind; f: number; cx: number; seed: string}> = (props) => (
  <g>
    <defs>
      <linearGradient id="fin-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#aebfd2"/>
        <stop offset="100%" stopColor="#e8e2cc"/>
      </linearGradient>
    </defs>
    <rect x={-40} y={0} width={2000} height={700} fill="url(#fin-sky)"/>
    <rect x={-40} y={700} width={2000} height={380} fill={FINLAND_GROUND[props.bg] ?? '#dfe9f2'}/>
    <FinlandArt {...props}/>
  </g>
);
// A snow pine: dark green triangles under white, trunk at the base point.
const Pine: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-7} y={-60} width={14} height={60} fill={WOOD_D}/>
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <path d={`M${-64 + i * 11} ${-52 - i * 52} L0 ${-148 - i * 52} L${64 - i * 11} ${-52 - i * 52} Z`} fill={i % 2 ? PINE : PINE_D} stroke={INK} strokeWidth={2.2}/>
        <path d={`M${-64 + i * 11} ${-52 - i * 52} L0 ${-148 - i * 52} L${64 - i * 11} ${-52 - i * 52} L${40 - i * 8} ${-66 - i * 52} L0 ${-128 - i * 52} L${-40 + i * 8} ${-66 - i * 52} Z`} fill="#fff" opacity={0.55}/>
      </g>
    ))}
  </g>
);
const FinlandArt: React.FC<{bg: FinlandBgKind; f: number; cx: number; seed: string}> = ({bg: kind}) => {
  if (kind === 'helsinki_fl') {
    // Helsinki, winter 1939: the white cathedral with its green dome
    // above the harbour, warehouses along the quay, the harbour ice.
    return <g>
      <path d="M-40 700 L1960 700 L1960 760 L-40 760 Z" fill={ICE}/>
      <path d="M-40 726 Q480 712 980 726 Q1480 740 1960 724" stroke="#e8f2fa" strokeWidth={5} fill="none"/>
      {/* cathedral hill */}
      <path d="M120 700 Q420 596 760 606 Q1040 596 1240 700 Z" fill="#cfd9e2"/>
      <g>
        <rect x={430} y={470} width={300} height={150} fill="#f4f1e6" stroke={INK} strokeWidth={3}/>
        <path d="M418 470 L742 470 L700 428 L460 428 Z" fill="#e8e2d2" stroke={INK} strokeWidth={2.8}/>
        <path d="M520 428 Q580 330 640 428 Z" fill="#4d7a5e" stroke={INK} strokeWidth={3}/>
        <circle cx={580} cy={336} r={13} fill="#4d7a5e" stroke={INK} strokeWidth={2.4}/>
        <path d="M580 300 L580 322 M570 312 L590 312" stroke={INK} strokeWidth={3}/>
        {[452, 668].map((tx, i) => (
          <g key={i}>
            <rect x={tx} y={486} width={44} height={134} fill="#f4f1e6" stroke={INK} strokeWidth={2.6}/>
            <path d={`M${tx - 4} 486 L${tx + 22} 440 L${tx + 48} 486 Z`} fill="#4d7a5e" stroke={INK} strokeWidth={2.4}/>
          </g>
        ))}
        {Array.from({length: 5}, (_, i) => (
          <rect key={i} x={478 + i * 44} y={520} width={20} height={42} fill="#5d6d7a" stroke={INK} strokeWidth={1.8}/>
        ))}
      </g>
      {/* harbour warehouses, right */}
      {[1300, 1520, 1740].map((wx, i) => (
        <g key={i}>
          <rect x={wx} y={560} width={180} height={140} fill={i % 2 ? '#8a4a3a' : '#96604a'} stroke={INK} strokeWidth={3}/>
          <path d={`M${wx - 10} 560 L${wx + 90} 512 L${wx + 190} 560 Z`} fill={SNOW} stroke={INK} strokeWidth={2.6}/>
          <rect x={wx + 66} y={616} width={48} height={84} fill={WOOD_D} stroke={INK} strokeWidth={2.4}/>
        </g>
      ))}
      {/* a ship locked in the harbour ice, left */}
      <g>
        <path d="M60 716 L330 716 L296 756 L96 756 Z" fill="#3d4450" stroke={INK} strokeWidth={3}/>
        <rect x={150} y={676} width={90} height={40} fill="#5d6672" stroke={INK} strokeWidth={2.6}/>
        <path d="M196 676 L196 596 M196 596 L262 660 M196 596 L138 656" stroke={INK} strokeWidth={4}/>
      </g>
      <path d="M-40 700 L1960 700" stroke="#fff" strokeWidth={4}/>
    </g>;
  }
  if (kind === 'line_fl') {
    // The Mannerheim Line: snow field, concrete strongpoints, dragon's
    // teeth and wire, the dark forest wall behind.
    return <g>
      {[-30, 130, 290, 1560, 1720, 1880].map((px, i) => <Pine key={i} x={px} y={706} s={1.5 + (i % 3) * 0.3}/>)}
      <path d="M-40 560 Q960 520 1960 566 L1960 706 L-40 706 Z" fill="#3c5a44"/>
      {Array.from({length: 26}, (_, i) => <Pine key={i} x={40 + i * 76} y={640 + (i % 4) * 16} s={0.9 + (i % 3) * 0.22}/>)}
      {/* strongpoints along the line */}
      {[420, 940, 1460].map((bx, i) => (
        <g key={i}>
          <path d={`M${bx - 130} 712 Q${bx - 136} 648 ${bx - 80} 632 Q${bx} 616 ${bx + 80} 632 Q${bx + 136} 648 ${bx + 130} 712 Z`} fill={CONCRETE} stroke={INK} strokeWidth={3}/>
          <rect x={bx - 38} y={652} width={76} height={12} rx={6} fill={DARK} stroke={INK} strokeWidth={2.2}/>
        </g>
      ))}
      {/* dragon's teeth in front */}
      {Array.from({length: 11}, (_, i) => (
        <path key={i} d={`M${120 + i * 160 - 30} 760 L${120 + i * 160} 706 L${120 + i * 160 + 30} 760 Z`} fill={CONCRETE} stroke={INK} strokeWidth={2.6}/>
      ))}
      {/* wire on posts */}
      {[240, 700, 1160, 1620].map((px, i) => <path key={i} d={`M${px} 700 L${px} 788`} stroke={WOOD_D} strokeWidth={6}/>)}
      <path d="M240 716 Q960 690 1620 716 M240 748 Q960 722 1620 748" fill="none" stroke={STEEL_D} strokeWidth={2.2}/>
      <path d="M-40 830 Q700 806 1960 838 L1960 1080 L-40 1080 Z" fill={SNOW} opacity={0.5}/>
    </g>;
  }
  if (kind === 'forest_fl') {
    // Deep snow forest: pines closing both sides, a white clearing.
    return <g>
      <path d="M-40 620 Q960 580 1960 626 L1960 712 L-40 712 Z" fill="#46684e"/>
      {Array.from({length: 30}, (_, i) => <Pine key={i} x={16 + i * 66} y={676 + (i % 5) * 9} s={1.0 + (i % 4) * 0.24}/>)}
      {[-20, 120, 260, 1660, 1800, 1940].map((px, i) => <Pine key={i} x={px} y={1000} s={2.6 + (i % 3) * 0.5}/>)}
      <path d="M560 1080 Q760 880 900 760 L1040 760 Q1180 890 1380 1080 Z" fill="#f4f8fc"/>
      <path d="M760 1080 Q880 920 950 800 M1120 1080 Q1030 930 990 810" stroke={SNOW_D} strokeWidth={7} fill="none" opacity={0.8}/>
    </g>;
  }
  if (kind === 'road_fl') {
    // One road through the forest: a cleared strip running to a
    // vanishing point, deep banks, the trees pressing in.
    return <g>
      <path d="M-40 600 Q960 566 1960 606 L1960 712 L-40 712 Z" fill="#46684e"/>
      {Array.from({length: 30}, (_, i) => <Pine key={i} x={16 + i * 66} y={668 + (i % 5) * 9} s={1.0 + (i % 4) * 0.24}/>)}
      {[-30, 110, 1810, 1950].map((px, i) => <Pine key={i} x={px} y={1010} s={2.8 + (i % 2) * 0.6}/>)}
      <path d="M300 1080 L872 700 L1088 700 L1640 1080 Z" fill="#cfd9e2"/>
      <path d="M420 1080 L906 700 M1540 1080 L1054 700" stroke="#aebfd0" strokeWidth={10} fill="none"/>
      <path d="M700 1080 L946 700 M1260 1080 L1014 700" stroke="#8fa5ba" strokeWidth={6} fill="none" opacity={0.7}/>
      <path d="M300 1080 L872 700 M1640 1080 L1088 700" stroke="#fff" strokeWidth={9} fill="none"/>
    </g>;
  }
  if (kind === 'lake_fl') {
    // A frozen lake: ice to the horizon, a low winter sun, the far
    // shore a dark line of trees, huts on the near shore.
    return <g>
      <circle cx={1470} cy={300} r={86} fill="#f2d492" opacity={0.85}/>
      <circle cx={1470} cy={300} r={130} fill="#f2d492" opacity={0.25}/>
      <path d="M-40 596 Q960 566 1960 600 L1960 660 L-40 660 Z" fill="#3c5a44"/>
      {Array.from({length: 34}, (_, i) => <Pine key={i} x={8 + i * 58} y={640 + (i % 3) * 7} s={0.62 + (i % 3) * 0.14}/>)}
      <path d="M-40 656 L1960 656 L1960 1080 L-40 1080 Z" fill={ICE}/>
      <path d="M-40 700 Q600 684 1240 700 Q1680 712 1960 698 M-40 830 Q700 812 1960 836 M-40 960 Q800 940 1960 966" stroke="#e8f2fa" strokeWidth={6} fill="none" opacity={0.8}/>
      {/* shore huts, left */}
      {[120, 300].map((hx, i) => (
        <g key={i}>
          <rect x={hx} y={590} width={130} height={72} fill={WOOD} stroke={INK} strokeWidth={2.8}/>
          <path d={`M${hx - 12} 590 L${hx + 65} 544 L${hx + 142} 590 Z`} fill={SNOW} stroke={INK} strokeWidth={2.6}/>
          <rect x={hx + 48} y={618} width={34} height={44} fill={WOOD_D} stroke={INK} strokeWidth={2.2}/>
        </g>
      ))}
      <ellipse cx={1180} cy={900} rx={52} ry={13} fill="#5d7d99"/>
      <ellipse cx={1180} cy={896} rx={52} ry={13} fill="#33506b"/>
    </g>;
  }
  if (kind === 'kollaa_fl') {
    // Kollaa: a frozen river bending through forest, a trench zigzag
    // on the near bank, felled trees as abatis in the snow.
    return <g>
      <path d="M-40 580 Q960 540 1960 586 L1960 700 L-40 700 Z" fill="#46684e"/>
      {Array.from({length: 30}, (_, i) => <Pine key={i} x={16 + i * 66} y={662 + (i % 5) * 9} s={0.95 + (i % 4) * 0.22}/>)}
      <path d="M-40 760 Q500 690 900 736 Q1400 790 1960 716 L1960 830 Q1400 900 900 850 Q460 806 -40 880 Z" fill={ICE}/>
      <path d="M-40 760 Q500 690 900 736 Q1400 790 1960 716" fill="none" stroke="#e8f2fa" strokeWidth={5}/>
      {/* the trench zigzag on the near bank */}
      <path d="M120 950 L340 918 L470 962 L700 924 L830 966 L1060 928 L1190 968 L1420 932 L1550 970 L1800 940" fill="none" stroke={WOOD_D} strokeWidth={13} strokeLinejoin="round"/>
      <path d="M120 950 L340 918 L470 962 L700 924 L830 966 L1060 928 L1190 968 L1420 932 L1550 970 L1800 940" fill="none" stroke={SNOW_D} strokeWidth={5} strokeLinejoin="round"/>
      {/* abatis: felled pines, points outward */}
      {[300, 620, 940, 1260, 1580].map((ax, i) => (
        <g key={i} transform={`rotate(${i % 2 ? -7 : 6} ${ax} 850)`}>
          <path d={`M${ax - 90} 872 L${ax + 110} 838`} stroke={WOOD_D} strokeWidth={11} strokeLinecap="round"/>
          <path d={`M${ax + 60} 846 L${ax + 130} 812 M${ax + 44} 852 L${ax + 96} 880`} stroke={PINE_D} strokeWidth={8} strokeLinecap="round"/>
        </g>
      ))}
      {[-20, 1900].map((px, i) => <Pine key={i} x={px} y={1010} s={2.7}/>)}
    </g>;
  }
  if (kind === 'viipuri_fl') {
    // Viipuri: the castle tower on its rocky point, the town's roofs
    // behind, the bay frozen in front.
    return <g>
      <path d="M-40 690 Q500 660 1000 682 Q1500 700 1960 676 L1960 1080 L-40 1080 Z" fill={ICE}/>
      <path d="M-40 730 Q700 706 1960 736 M-40 880 Q800 856 1960 890" stroke="#e8f2fa" strokeWidth={6} fill="none" opacity={0.75}/>
      {/* the town shore */}
      <path d="M1060 690 L1960 690 L1960 620 Q1500 590 1060 624 Z" fill="#cfd9e2"/>
      {[1180, 1360, 1540, 1720].map((hx, i) => (
        <g key={i}>
          <rect x={hx} y={600 - (i % 2) * 26} width={140} height={86} fill={i % 2 ? '#96604a' : '#7a6a52'} stroke={INK} strokeWidth={2.8}/>
          <path d={`M${hx - 10} ${600 - (i % 2) * 26} L${hx + 70} ${556 - (i % 2) * 26} L${hx + 150} ${600 - (i % 2) * 26} Z`} fill={SNOW} stroke={INK} strokeWidth={2.6}/>
        </g>
      ))}
      <g>
        <rect x={1620} y={470} width={34} height={140} fill="#e8e2d2" stroke={INK} strokeWidth={2.6}/>
        <path d="M1612 470 L1637 420 L1662 470 Z" fill="#4d7a5e" stroke={INK} strokeWidth={2.4}/>
      </g>
      {/* the castle point and St Olaf's tower */}
      <path d="M240 700 Q420 620 700 640 Q900 656 940 700 Z" fill="#8d99a4"/>
      <g>
        <path d="M470 648 L486 420 L654 420 L670 648 Z" fill="#a89a80" stroke={INK} strokeWidth={3.2}/>
        <rect x={486} y={330} width={168} height={96} fill="#b3a68c" stroke={INK} strokeWidth={3}/>
        <path d="M478 330 L570 262 L662 330 Z" fill="#5d6d7a" stroke={INK} strokeWidth={3}/>
        <path d="M570 262 L570 232 M560 244 L580 244" stroke={INK} strokeWidth={3.4}/>
        {[516, 556, 596].map((wy, i) => <rect key={i} x={556} y={wy - 170} width={26} height={40} fill="#3d4450" stroke={INK} strokeWidth={2}/>)}
        <path d="M300 660 L470 640 M670 640 L860 664" stroke={INK} strokeWidth={3}/>
        <rect x={330} y={600} width={110} height={52} fill="#978a6e" stroke={INK} strokeWidth={2.8}/>
        <path d="M322 600 L385 566 L448 600 Z" fill={SNOW} stroke={INK} strokeWidth={2.4}/>
      </g>
    </g>;
  }
  if (kind === 'farm_fl') {
    // A Karelian farmstead: the red house, the barn, the sauna hut,
    // fences across a snow field, the forest wall behind.
    return <g>
      <path d="M-40 606 Q960 570 1960 612 L1960 706 L-40 706 Z" fill="#46684e"/>
      {Array.from({length: 30}, (_, i) => <Pine key={i} x={16 + i * 66} y={672 + (i % 5) * 8} s={0.95 + (i % 4) * 0.22}/>)}
      {/* the house */}
      <g>
        <rect x={300} y={560} width={340} height={170} fill="#8e3b2f" stroke={INK} strokeWidth={3.4}/>
        <path d="M282 560 L470 452 L658 560 Z" fill={SNOW} stroke={INK} strokeWidth={3}/>
        <path d="M282 560 L470 452 L658 560 L600 560 L470 486 L340 560 Z" fill="#e8f2fa"/>
        <rect x={520} y={470} width={34} height={64} fill="#6e4a3a" stroke={INK} strokeWidth={2.6}/>
        {[340, 420, 520].map((wx, i) => <rect key={i} x={wx} y={596} width={52} height={62} fill="#f2d492" stroke={INK} strokeWidth={2.6}/>)}
        <rect x={446} y={640} width={48} height={90} fill={WOOD_D} stroke={INK} strokeWidth={2.6}/>
      </g>
      {/* the barn */}
      <g>
        <rect x={1180} y={596} width={280} height={134} fill="#7a4636" stroke={INK} strokeWidth={3.2}/>
        <path d="M1164 596 L1320 508 L1476 596 Z" fill={SNOW} stroke={INK} strokeWidth={2.8}/>
        <rect x={1278} y={640} width={84} height={90} fill={WOOD_D} stroke={INK} strokeWidth={2.6}/>
        <path d="M1278 640 L1362 730 M1362 640 L1278 730" stroke={INK} strokeWidth={3}/>
      </g>
      {/* the sauna hut */}
      <g>
        <rect x={1560} y={646} width={130} height={84} fill="#5d4630" stroke={INK} strokeWidth={2.8}/>
        <path d="M1548 646 L1625 600 L1702 646 Z" fill={SNOW} stroke={INK} strokeWidth={2.4}/>
        <path d="M1652 600 L1652 566" stroke={INK} strokeWidth={6}/>
        <path d="M1652 566 q10 -16 0 -30 q-8 -14 2 -28" fill="none" stroke="#cfd9e2" strokeWidth={6} opacity={0.8}/>
      </g>
      {/* fence line across the field */}
      {[140, 420, 700, 980, 1260, 1540, 1820].map((fx, i) => <path key={i} d={`M${fx} 800 L${fx} 876`} stroke={WOOD_D} strokeWidth={7}/>)}
      <path d="M140 818 L1820 806 M140 852 L1820 842" stroke={WOOD_D} strokeWidth={6} fill="none"/>
      <path d="M640 1080 Q760 900 830 790 L920 790 Q990 910 1100 1080 Z" fill="#f4f8fc"/>
    </g>;
  }
  if (kind === 'hq_fl') {
    // Headquarters: a wooden room, the great map on the wall, a stove,
    // a window of pale winter light. Table and chairs are staged.
    return <g>
      <rect x={-40} y={0} width={2000} height={730} fill="#6e5136"/>
      {Array.from({length: 12}, (_, i) => <path key={i} d={`M${-40 + i * 172} 0 L${-40 + i * 172} 730`} stroke="#5d4430" strokeWidth={5}/>)}
      <rect x={-40} y={730} width={2000} height={350} fill="#4f3a26"/>
      {Array.from({length: 8}, (_, i) => <path key={i} d={`M-40 ${770 + i * 40} L1960 ${770 + i * 40}`} stroke="#42301e" strokeWidth={4}/>)}
      {/* the great map on the wall */}
      <g>
        <rect x={560} y={120} width={800} height={470} fill={PARCH} stroke={WOOD_D} strokeWidth={10}/>
        <path d="M640 480 Q760 300 900 210 Q1060 130 1280 150 L1280 480 Q1080 420 920 460 Q740 500 640 480 Z" fill="#d9e6d2" stroke={INK} strokeWidth={2.6}/>
        <path d="M700 430 L860 380 L1010 396 L1180 330" fill="none" stroke={DARK} strokeWidth={7} strokeLinecap="round"/>
        <circle cx={1210} cy={452} r={10} fill={RUS} stroke={INK} strokeWidth={2.2}/>
        <circle cx={742} cy={392} r={8} fill={FIN_BLUE} stroke={INK} strokeWidth={2}/>
        <path d="M1080 470 L990 400 M1150 486 L1060 408" stroke={RUS} strokeWidth={6} fill="none"/>
      </g>
      {/* window, right */}
      <g>
        <rect x={1560} y={130} width={250} height={330} fill="#dfe9f2" stroke={WOOD_D} strokeWidth={10}/>
        <path d="M1685 130 L1685 460 M1560 295 L1810 295" stroke={WOOD_D} strokeWidth={8}/>
        <path d="M1590 430 L1640 340 L1690 420 L1740 330 L1790 430 Z" fill="#fff"/>
      </g>
      {/* stove, left */}
      <g>
        <rect x={170} y={430} width={150} height={300} rx={12} fill="#3d3d42" stroke={INK} strokeWidth={3.2}/>
        <rect x={206} y={540} width={78} height={90} rx={8} fill="#242428" stroke={INK} strokeWidth={2.6}/>
        <path d="M216 610 Q245 566 274 610 Q258 628 245 616 Q232 628 216 610 Z" fill="#e07b2a"/>
        <path d="M232 430 L232 210 L420 210" fill="none" stroke="#3d3d42" strokeWidth={26}/>
      </g>
      <rect x={-40} y={716} width={2000} height={16} fill="#42301e"/>
    </g>;
  }
  if (kind === 'treaty_fl') {
    // The Moscow room: tall windows, heavy drapes, a portrait in a
    // gilt frame, parquet underfoot. The long table is staged.
    return <g>
      <rect x={-40} y={0} width={2000} height={720} fill="#7a6a52"/>
      <rect x={-40} y={720} width={2000} height={360} fill="#5d4630"/>
      {Array.from({length: 9}, (_, i) => <path key={i} d={`M-40 ${756 + i * 38} L1960 ${756 + i * 38}`} stroke="#4c3826" strokeWidth={4}/>)}
      {[300, 830, 1360].map((wx, i) => (
        <g key={i}>
          <rect x={wx} y={90} width={260} height={430} fill="#cfd9e2" stroke={INK} strokeWidth={4}/>
          <path d={`M${wx + 130} 90 L${wx + 130} 520 M${wx} 305 L${wx + 260} 305`} stroke={INK} strokeWidth={4}/>
          <path d={`M${wx - 26} 60 L${wx + 40} 60 L${wx + 26} 540 L${wx - 12} 540 Z`} fill="#7d2a24" stroke={INK} strokeWidth={3}/>
          <path d={`M${wx + 220} 60 L${wx + 286} 60 L${wx + 272} 540 L${wx + 234} 540 Z`} fill="#7d2a24" stroke={INK} strokeWidth={3}/>
          <rect x={wx - 30} y={44} width={320} height={22} fill={PARCH_D} stroke={INK} strokeWidth={2.6}/>
        </g>
      ))}
      {/* the portrait */}
      <g>
        <rect x={1760} y={110} width={150} height={200} fill={PARCH_D} stroke={INK} strokeWidth={3}/>
        <rect x={1772} y={122} width={126} height={176} fill="#4a4238"/>
        <circle cx={1835} cy={180} r={30} fill="#c9a486"/>
        <path d="M1796 298 Q1835 240 1874 298 Z" fill="#3a4a3a"/>
      </g>
      {/* chandelier */}
      <path d="M960 0 L960 60" stroke={INK} strokeWidth={5}/>
      <path d="M830 130 Q960 60 1090 130 M860 130 L860 168 M960 118 L960 160 M1060 130 L1060 168" stroke={PARCH_D} strokeWidth={6} fill="none"/>
      {[860, 960, 1060].map((lx, i) => <circle key={i} cx={lx} cy={178} r={11} fill="#f2d492"/>)}
    </g>;
  }
  return null;
};
export const isFinlandBg = (k: string): k is FinlandBgKind => ['helsinki_fl', 'line_fl', 'forest_fl', 'road_fl', 'lake_fl', 'kollaa_fl', 'viipuri_fl', 'farm_fl', 'hq_fl', 'treaty_fl'].includes(k);
export const FINLAND_GROUND: Partial<Record<FinlandBgKind, string>> = {
  helsinki_fl: '#dfe9f2', line_fl: '#e6eef5', forest_fl: '#eef3f8', road_fl: '#dfe9f2',
  lake_fl: '#bcd6ea', kollaa_fl: '#e6eef5', viipuri_fl: '#bcd6ea', farm_fl: '#eef3f8',
  hq_fl: '#4f3a26', treaty_fl: '#5d4630',
};
