import React from 'react';
import {INK} from './world';
import type {PropT} from './world';

// ── CAECINA PACK (2026-12-21) ────────────────────────────────────────────
// For "Why Attacking a Sleeping Roman Army Was a Death Trap" (AD 15).
// Device: THE CAMP BOARD — the camp_ca schematic board carries the story's
// state via p.t: 'march' (column on the causeway) -> 'sleeping' (night
// camp, watch fires) -> 'attacked' (dawn assault on the rampart) ->
// 'held' (sally from the gates) -> 'dawn' (camp standing at first light,
// road to the Rhine open). Colours: legion red #8c2f26, eagle gold
// #e8c14a, Germanic forest green #33512e, swamp #5d6b4a, timber #7a6248.
// Every backdrop paints a FULL-FRAME BASE first (sky + CAECINA_GROUND to
// y1080) — the Alexander black-scene lesson. Water backdrop (rhine_ca)
// puts the surface at the measured y 694 line.
// ANIMALS: none in this pack and none staged (kit horse blob banned);
// Tacitus' stray horse and Caecina's fallen horse are told, never drawn.

const RED = '#8c2f26', RED_D = '#5e1f18', GOLD = '#e8c14a';
const FOREST = '#33512e', FOREST_D = '#22381f', MOSS = '#5d6b4a';
const WOOD = '#7a6248', WOOD_D = '#5d4630', EARTH = '#8a744e';
const CANVAS = '#e8dcc0', CANVAS_D = '#c9b690', RIVER = '#2f6f9e', RIVER_D = '#1f4f73';
const DARK = '#2b2b30';

// small eagle silhouette centred at (0,0), wingspan ~2r
const Eagle: React.FC<{r: number; fill: string}> = ({r, fill}) => (
  <path d={`M0 ${-r * 0.55} L${r * 0.18} ${-r * 0.1} L${r} ${-r * 0.75} L${r * 0.72} ${r * 0.05} L${r * 0.3} ${r * 0.02} L${r * 0.22} ${r * 0.72} L0 ${r * 0.42} L${-r * 0.22} ${r * 0.72} L${-r * 0.3} ${r * 0.02} L${-r * 0.72} ${r * 0.05} L${-r} ${-r * 0.75} L${-r * 0.18} ${-r * 0.1} Z`} fill={fill}/>
);

// ── PROPS ────────────────────────────────────────────────────────────────
export const CaecinaProp: React.FC<{p: PropT; f: number; d?: number; seed: string}> = ({p}) => {
  if (p.k === 'camp_ca') {
    // THE DEVICE: schematic board of the Roman marching camp resting on
    // its surface line (origin = surface). Square rampart, four gates,
    // tent rows, central headquarters tent, eagle at the centre.
    const st = p.t ?? 'sleeping';
    const night = st === 'sleeping' || st === 'attacked';
    return <g>
      <ellipse cx={0} cy={6} rx={310} ry={12} fill="#000" opacity={0.16}/>
      <path d="M-310 0 L-300 -340 Q0 -366 300 -340 L310 0 Q0 16 -310 0 Z" fill={night ? '#2e3a2c' : '#e8d5a8'} stroke={WOOD_D} strokeWidth={6}/>
      {st === 'march' && <g>
        <path d="M-290 -60 Q-120 -120 0 -170 Q140 -226 290 -300" stroke={WOOD} strokeWidth={26} fill="none"/>
        <path d="M-290 -60 Q-120 -120 0 -170 Q140 -226 290 -300" stroke={WOOD_D} strokeWidth={3} strokeDasharray="16 12" fill="none"/>
        {[-210, -110, 0, 110, 210].map((mx, i) => (
          <g key={i} transform={`translate(${mx} ${-96 - i * 42})`}><rect x={-9} y={-58} width={18} height={58} fill={RED}/><circle cx={0} cy={-72} r={13} fill="#eec39a" stroke={INK} strokeWidth={2.4}/><path d="M-16 -84 h32 l-16 -18 Z" fill="#9aa0a6" stroke={INK} strokeWidth={2.4}/></g>
        ))}
        <path d="M-290 -250 Q0 -310 290 -250 L290 -216 Q0 -276 -290 -216 Z" fill={FOREST} opacity={0.85}/>
      </g>}
      {st !== 'march' && <g>
        <rect x={-220} y={-300} width={440} height={252} fill={night ? '#46543c' : '#c9b690'} stroke={EARTH} strokeWidth={10}/>
        {[-220, -176, -132, -88, -44, 0, 44, 88, 132, 176, 220].map((sx, i) => (
          <g key={i}><path d={`M${sx} -312 l9 -34 l9 34 Z`} fill={WOOD_D}/><path d={`M${sx} -36 l9 -34 l9 34 Z`} fill={WOOD_D}/></g>
        ))}
        <path d="M-220 -174 h440 M0 -300 v252" stroke={night ? '#5d6b4a' : EARTH} strokeWidth={16}/>
        {[[-168, -262], [-84, -262], [84, -262], [168, -262], [-168, -104], [-84, -104], [84, -104], [168, -104]].map(([tx, ty], i) => (
          <g key={i}><path d={`M${tx - 34} ${ty + 30} L${tx} ${ty - 26} L${tx + 34} ${ty + 30} Z`} fill={CANVAS} stroke={WOOD_D} strokeWidth={3}/></g>
        ))}
        <path d="M-52 -146 L0 -224 L52 -146 Z" fill={RED} stroke={RED_D} strokeWidth={3.4}/>
        <g transform="translate(0 -252)"><Eagle r={30} fill={GOLD}/></g>
        {[[-220, -174], [220, -174], [0, -300], [0, -48]].map(([gx, gy], i) => (
          <rect key={i} x={gx - 17} y={gy - 17} width={34} height={34} fill={WOOD} stroke={WOOD_D} strokeWidth={3}/>
        ))}
      </g>}
      {st === 'sleeping' && <g>
        {[[-150, -196], [150, -196], [-150, -84], [150, -84]].map(([fx, fy], i) => (
          <g key={i}><circle cx={fx} cy={fy} r={15} fill="#e8862e" opacity={0.9}/><circle cx={fx} cy={fy} r={7} fill={GOLD}/></g>
        ))}
        <circle cx={238} cy={-306} r={24} fill="#f2ead8"/>
      </g>}
      {st === 'attacked' && <g>
        {[[-268, -240], [-268, -140], [268, -240], [268, -140], [-120, -330], [120, -330]].map(([ax, ay], i) => (
          <g key={i}><rect x={ax - 8} y={ay - 44} width={16} height={44} fill={FOREST_D}/><circle cx={ax} cy={ay - 56} r={11} fill="#d9a06b" stroke={INK} strokeWidth={2.2}/><path d={`M${ax + 10} ${ay - 70} l26 -34`} stroke={WOOD_D} strokeWidth={5}/></g>
        ))}
        <circle cx={238} cy={-306} r={24} fill="#f2a65a"/>
      </g>}
      {st === 'held' && <g>
        {[[-268, -174], [268, -174], [0, -338], [0, -14]].map(([ax, ay], i) => (
          <g key={i} transform={`translate(${ax} ${ay})`}><rect x={-9} y={-52} width={18} height={52} fill={RED}/><circle cx={0} cy={-66} r={12} fill="#eec39a" stroke={INK} strokeWidth={2.4}/><path d="M-15 -78 h30 l-15 -17 Z" fill="#9aa0a6" stroke={INK} strokeWidth={2.4}/></g>
        ))}
        <path d="M-300 -320 Q0 -360 300 -320" stroke={GOLD} strokeWidth={5} fill="none" opacity={0.8}/>
      </g>}
      {st === 'dawn' && <g>
        <circle cx={238} cy={-296} r={34} fill={GOLD}/>
        <path d="M-290 -24 Q0 -64 290 -24" stroke={RIVER} strokeWidth={14} fill="none" opacity={0.85}/>
      </g>}
    </g>;
  }
  if (p.k === 'palisade_ca') {
    // Rampart and palisade section resting on its ground line: ditch in
    // front, earth bank, sharpened stakes, fighting step behind.
    return <g>
      <ellipse cx={0} cy={5} rx={300} ry={10} fill="#000" opacity={0.16}/>
      <path d="M-300 0 L-210 -44 L210 -44 L300 0 Z" fill={MOSS}/>
      <path d="M-280 0 L-190 -120 L190 -120 L280 0 Z" fill={EARTH} stroke={WOOD_D} strokeWidth={4}/>
      {[-220, -165, -110, -55, 0, 55, 110, 165, 220].map((sx, i) => (
        <path key={i} d={`M${sx - 15} -104 L${sx} ${-252 - (i % 2) * 22} L${sx + 15} -104 Z`} fill={i % 2 ? WOOD : '#8a6f4e'} stroke={WOOD_D} strokeWidth={3.4}/>
      ))}
      <path d="M-248 -158 h496" stroke={WOOD_D} strokeWidth={12}/>
      <path d="M-300 8 Q0 -26 300 8 L300 26 Q0 -6 -300 26 Z" fill={FOREST_D} opacity={0.55}/>
    </g>;
  }
  if (p.k === 'tents_ca') {
    // Row of legionary marching tents (contubernia leather tents).
    return <g>
      <ellipse cx={0} cy={5} rx={290} ry={10} fill="#000" opacity={0.16}/>
      {[-196, 0, 196].map((tx, i) => (
        <g key={i}>
          <path d={`M${tx - 104} 0 L${tx} ${-168 - (i === 1 ? 26 : 0)} L${tx + 104} 0 Z`} fill={i === 1 ? CANVAS : CANVAS_D} stroke={WOOD_D} strokeWidth={4}/>
          <path d={`M${tx - 26} 0 L${tx} ${-92 - (i === 1 ? 16 : 0)} L${tx + 26} 0 Z`} fill={DARK}/>
          <path d={`M${tx} ${-168 - (i === 1 ? 26 : 0)} v-30`} stroke={WOOD_D} strokeWidth={6}/>
        </g>
      ))}
    </g>;
  }
  if (p.k === 'wagon_ca') {
    // Baggage wagon: timber bed, canvas load, two big spoked wheels.
    // t:'stuck' tilts the load and sinks a wheel in mud.
    const stuck = p.t === 'stuck';
    return <g>
      <ellipse cx={0} cy={6} rx={220} ry={11} fill="#000" opacity={0.16}/>
      <g transform={stuck ? 'rotate(-4 0 -90)' : undefined}>
        <rect x={-176} y={-150} width={352} height={58} fill={WOOD} stroke={WOOD_D} strokeWidth={4.4}/>
        <path d="M-156 -150 Q-120 -238 0 -244 Q120 -238 156 -150 Z" fill={CANVAS_D} stroke={WOOD_D} strokeWidth={3.6}/>
        <path d="M-176 -104 h352 M-120 -150 v58 M0 -150 v58 M120 -150 v58" stroke={WOOD_D} strokeWidth={4}/>
        <path d="M176 -118 l96 26" stroke={WOOD_D} strokeWidth={10}/>
      </g>
      {[-118, 118].map((wx, i) => (
        <g key={i}><circle cx={wx} cy={-52} r={52} fill="none" stroke={WOOD_D} strokeWidth={11}/><circle cx={wx} cy={-52} r={11} fill={WOOD_D}/>{[0, 60, 120].map((a) => (
          <path key={a} d={`M${wx - 46} -52 h92`} stroke={WOOD_D} strokeWidth={6} transform={`rotate(${a} ${wx} -52)`}/>
        ))}</g>
      ))}
      {stuck && <path d="M-210 4 Q-110 -34 0 -6 Q120 -38 210 4 L210 22 L-210 22 Z" fill={MOSS} opacity={0.85}/>}
    </g>;
  }
  if (p.k === 'framea_ca') {
    // Bundle of Germanic spears (frameae) planted in the ground.
    return <g>
      <ellipse cx={0} cy={5} rx={110} ry={9} fill="#000" opacity={0.16}/>
      {[-64, -32, 0, 32, 64].map((sx, i) => (
        <g key={i} transform={`rotate(${(i - 2) * 6} ${sx} 0)`}>
          <path d={`M${sx} 0 V-300`} stroke={WOOD_D} strokeWidth={9}/>
          <path d={`M${sx - 13} -296 L${sx} -362 L${sx + 13} -296 Z`} fill="#9aa0a6" stroke={INK} strokeWidth={2.6}/>
        </g>
      ))}
      <path d="M-78 -120 h156" stroke={RED_D} strokeWidth={8}/>
    </g>;
  }
  if (p.k === 'eagle_ca') {
    // Legionary eagle standard (aquila) on its pole.
    return <g>
      <ellipse cx={0} cy={5} rx={80} ry={9} fill="#000" opacity={0.16}/>
      <rect x={-6} y={-300} width={12} height={300} fill={WOOD_D}/>
      <rect x={-44} y={-196} width={88} height={20} fill={RED} stroke={RED_D} strokeWidth={3}/>
      <g transform="translate(0 -318)"><Eagle r={86} fill={GOLD}/></g>
      <circle cx={0} cy={-238} r={17} fill="none" stroke={GOLD} strokeWidth={7}/>
    </g>;
  }
  if (p.k === 'causeway_ca') {
    // Pontes longi: timber causeway planks over swamp.
    // t:'broken' drops the middle span into the water.
    const broken = p.t === 'broken';
    return <g>
      <ellipse cx={0} cy={8} rx={300} ry={11} fill="#000" opacity={0.16}/>
      <path d="M-300 16 Q0 -14 300 16 L300 44 Q0 16 -300 44 Z" fill={MOSS} opacity={0.9}/>
      {[-262, -196, -130, -64, 2, 68, 134, 200, 262].map((px, i) => {
        const dropped = broken && i >= 3 && i <= 5;
        return <rect key={i} x={px - 30} y={dropped ? -6 + (i - 3) * 10 : -58} width={60} height={20} fill={i % 2 ? WOOD : '#8a6f4e'} stroke={WOOD_D} strokeWidth={3.2} transform={dropped ? `rotate(${(i - 4) * 9} ${px} -40)` : undefined}/>;
      })}
      {[-240, -80, 80, 240].map((px, i) => (
        <path key={i} d={`M${px} -38 v52 M${px + 26} -38 v52`} stroke={WOOD_D} strokeWidth={10}/>
      ))}
      {[-180, -20, 160].map((rx, i) => (
        <path key={i} d={`M${rx} 20 q6 -52 -6 -84 M${rx + 22} 20 q-4 -44 8 -72`} stroke={FOREST} strokeWidth={6} fill="none"/>
      ))}
    </g>;
  }
  if (p.k === 'watchfire_ca') {
    return <g>
      <ellipse cx={0} cy={5} rx={120} ry={10} fill="#000" opacity={0.16}/>
      {[-70, -24, 24, 70].map((lx, i) => (
        <path key={i} d={`M${lx} 0 L${-lx * 0.4} -34`} stroke={WOOD_D} strokeWidth={15}/>
      ))}
      <path d="M0 -168 Q52 -96 30 -40 Q14 -6 0 -6 Q-16 -8 -32 -42 Q-54 -98 0 -168 Z" fill="#e8862e"/>
      <path d="M0 -112 Q30 -70 16 -36 Q6 -14 0 -14 Q-8 -16 -18 -38 Q-30 -72 0 -112 Z" fill={GOLD}/>
      <circle cx={-36} cy={-196} r={7} fill="#e8862e" opacity={0.85}/>
      <circle cx={30} cy={-232} r={6} fill={GOLD} opacity={0.85}/>
    </g>;
  }
  if (p.k === 'banner_ca') {
    // t:'rome' red banner with gold eagle; t:'cherusci' dark green banner
    // with a pale spear-head mark (invented heraldry, labelled as such).
    const st = p.t ?? 'rome';
    return <g>
      <ellipse cx={0} cy={4} rx={70} ry={8} fill="#000" opacity={0.16}/>
      <rect x={-5} y={-330} width={10} height={330} fill={WOOD_D}/>
      <path d="M5 -330 Q120 -306 196 -322 L196 -196 Q104 -178 5 -200 Z" fill={st === 'rome' ? RED : FOREST} stroke={INK} strokeWidth={3.4}/>
      {st === 'rome' && <g transform="translate(98 -262)"><Eagle r={52} fill={GOLD}/></g>}
      {st === 'cherusci' && <g><path d="M98 -312 L122 -252 L98 -206 L74 -252 Z" fill="#e8dcc0"/><path d="M98 -206 v34" stroke="#e8dcc0" strokeWidth={8}/></g>}
    </g>;
  }
  return null;
};
export const CAECINA_PROPS = ['camp_ca', 'palisade_ca', 'tents_ca', 'wagon_ca', 'framea_ca', 'eagle_ca', 'causeway_ca', 'watchfire_ca', 'banner_ca'];
export const isCaecinaProp = (k: string) => CAECINA_PROPS.includes(k);

// ── BACKDROPS ────────────────────────────────────────────────────────────
export type CaecinaBgKind = 'forestnight_ca' | 'camp_ca_bg' | 'causeway_ca_bg' | 'rhine_ca' | 'teutoburg_ca' | 'tent_ca' | 'dawn_ca' | 'swamp_ca';
export const CaecinaBg: React.FC<{bg: CaecinaBgKind; f: number; cx: number; seed: string}> = (props) => (
  <g>
    <defs>
      <linearGradient id="ca-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#8fb8d8"/>
        <stop offset="100%" stopColor="#f2e2bc"/>
      </linearGradient>
      <linearGradient id="ca-night" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#16222e"/>
        <stop offset="100%" stopColor="#33512e"/>
      </linearGradient>
      <linearGradient id="ca-dawn" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#5a6e9e"/>
        <stop offset="62%" stopColor="#e8a65a"/>
        <stop offset="100%" stopColor="#f2d8a0"/>
      </linearGradient>
    </defs>
    <rect x={-40} y={0} width={2000} height={700} fill={props.bg === 'forestnight_ca' || props.bg === 'tent_ca' ? 'url(#ca-night)' : props.bg === 'dawn_ca' ? 'url(#ca-dawn)' : 'url(#ca-sky)'}/>
    <rect x={-40} y={700} width={2000} height={380} fill={CAECINA_GROUND[props.bg] ?? '#7a6244'}/>
    <CaecinaArt {...props}/>
  </g>
);

const Pines: React.FC<{y: number; dark?: boolean}> = ({y, dark}) => (
  <g>{[60, 300, 540, 780, 1020, 1260, 1500, 1740].map((tx, i) => (
    <g key={i}>
      <rect x={tx + 52} y={y - 90} width={22} height={110} fill={WOOD_D}/>
      <path d={`M${tx} ${y - 70} L${tx + 63} ${y - 330 - (i % 3) * 46} L${tx + 126} ${y - 70} Z`} fill={dark ? FOREST_D : FOREST}/>
      <path d={`M${tx + 18} ${y - 180} L${tx + 63} ${y - 360 - (i % 3) * 46} L${tx + 108} ${y - 180} Z`} fill={dark ? '#1a2c18' : '#3f6338'}/>
    </g>
  ))}</g>
);
const TentRow: React.FC<{x: number; y: number; n: number}> = ({x, y, n}) => (
  <g>{Array.from({length: n}, (_, i) => (
    <g key={i}><path d={`M${x + i * 230} ${y} L${x + i * 230 + 92} ${y - 150} L${x + i * 230 + 184} ${y} Z`} fill={i % 2 ? CANVAS_D : CANVAS} stroke={WOOD_D} strokeWidth={3.4}/><path d={`M${x + i * 230 + 68} ${y} L${x + i * 230 + 92} ${y - 80} L${x + i * 230 + 116} ${y} Z`} fill={DARK}/></g>
  ))}</g>
);
const RampartLine: React.FC<{y: number}> = ({y}) => (
  <g>
    <path d={`M-40 ${y} L1960 ${y} L1960 ${y + 66} L-40 ${y + 66} Z`} fill={EARTH}/>
    {[40, 220, 400, 580, 760, 940, 1120, 1300, 1480, 1660, 1840].map((sx, i) => (
      <path key={i} d={`M${sx} ${y + 8} L${sx + 26} ${y - 128 - (i % 2) * 20} L${sx + 52} ${y + 8} Z`} fill={i % 2 ? WOOD : '#8a6f4e'} stroke={WOOD_D} strokeWidth={3}/>
    ))}
    <path d={`M-40 ${y - 44} h2000`} stroke={WOOD_D} strokeWidth={11}/>
  </g>
);

const CaecinaArt: React.FC<{bg: CaecinaBgKind; f: number; cx: number; seed: string}> = ({bg: kind}) => {
  if (kind === 'forestnight_ca') {
    return <g>
      <circle cx={1640} cy={140} r={56} fill="#f2ead8"/>
      <circle cx={1618} cy={126} r={48} fill="#16222e"/>
      <Pines y={720} dark/>
      {[320, 900, 1480].map((fx, i) => (
        <g key={i}><circle cx={fx} cy={806} r={17} fill="#e8862e" opacity={0.9}/><circle cx={fx} cy={806} r={8} fill={GOLD}/></g>
      ))}
    </g>;
  }
  if (kind === 'camp_ca_bg') {
    // Inside the marching camp: rampart behind, tent rows, headquarters
    // tent centre. Actors stage on the camp street in front.
    return <g>
      <Pines y={560}/>
      <RampartLine y={560}/>
      <TentRow x={80} y={760} n={3}/>
      <TentRow x={1180} y={760} n={3}/>
      <path d="M800 770 L960 540 L1120 770 Z" fill={RED} stroke={RED_D} strokeWidth={4}/>
      <path d="M912 770 L960 660 L1008 770 Z" fill={DARK}/>
      <g transform="translate(960 496)"><Eagle r={44} fill={GOLD}/></g>
    </g>;
  }
  if (kind === 'causeway_ca_bg' || kind === 'swamp_ca') {
    return <g>
      <Pines y={600}/>
      <path d="M-40 700 Q480 640 960 700 Q1440 760 1960 700 L1960 1080 L-40 1080 Z" fill={MOSS}/>
      {[180, 620, 1080, 1520].map((px, i) => (
        <ellipse key={i} cx={px} cy={800 + (i % 2) * 90} rx={210} ry={34} fill={RIVER_D} opacity={0.75}/>
      ))}
      {kind === 'causeway_ca_bg' && <g>
        <path d="M-40 860 L1960 760 L1960 830 L-40 940 Z" fill={WOOD}/>
        {[120, 420, 720, 1020, 1320, 1620].map((px, i) => (
          <path key={i} d={`M${px} ${852 - i * 15} v92 M${px + 44} ${850 - i * 15} v92`} stroke={WOOD_D} strokeWidth={13}/>
        ))}
      </g>}
      {[260, 760, 1260, 1700].map((rx, i) => (
        <path key={i} d={`M${rx} 760 q8 -84 -8 -132 M${rx + 34} 760 q-6 -70 12 -112`} stroke={FOREST} strokeWidth={7} fill="none"/>
      ))}
    </g>;
  }
  if (kind === 'rhine_ca') {
    // The Rhine: water band surface y694, far bank wooded hills, timber
    // bridge silhouette. Actors stage on the near-bank quay band below.
    return <g>
      <path d="M-40 694 L-40 480 Q520 380 1040 470 Q1520 550 1960 470 L1960 694 Z" fill={FOREST}/>
      <Pines y={620}/>
      <rect x={-40} y={694} width={2000} height={150} fill={RIVER}/>
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M-40 ${728 + i * 38} q240 -18 480 0 q240 18 480 0 q240 -18 480 0 q240 18 520 0`} stroke={RIVER_D} strokeWidth={5} fill="none" opacity={0.55}/>
      ))}
      <path d="M240 694 L1680 694 L1680 664 L240 664 Z" fill={WOOD_D}/>
      {[360, 640, 920, 1200, 1480].map((px, i) => (
        <path key={i} d={`M${px} 664 v-72 M${px} 592 l90 72`} stroke={WOOD_D} strokeWidth={11}/>
      ))}
      <circle cx={300} cy={128} r={54} fill={GOLD} opacity={0.9}/>
    </g>;
  }
  if (kind === 'teutoburg_ca') {
    return <g>
      <path d="M-40 700 L320 430 Q960 330 1600 430 L1960 700 Z" fill="#6b7a52"/>
      <Pines y={660}/>
      <path d="M-40 700 Q480 648 960 700 Q1440 752 1960 700 L1960 1080 L-40 1080 Z" fill="#7a7a52"/>
      {[520, 960, 1400].map((mx, i) => (
        <path key={i} d={`M${mx - 130} 760 Q${mx} 668 ${mx + 130} 760 Z`} fill={EARTH} stroke={WOOD_D} strokeWidth={3.4}/>
      ))}
    </g>;
  }
  if (kind === 'tent_ca') {
    // Command tent interior at night: canvas walls, lamp glow, map table.
    return <g>
      <rect x={-40} y={0} width={2000} height={700} fill="#3a3226"/>
      <path d="M-40 700 L960 60 L1960 700 Z" fill="#574a34"/>
      <path d="M960 60 V700" stroke={WOOD_D} strokeWidth={14}/>
      {[420, 1500].map((lx, i) => (
        <g key={i}><path d={`M${lx} 210 v70`} stroke={WOOD_D} strokeWidth={6}/><circle cx={lx} cy={318} r={34} fill="#e8862e" opacity={0.92}/><circle cx={lx} cy={318} r={16} fill={GOLD}/></g>
      ))}
      <rect x={660} y={600} width={600} height={34} fill={WOOD} stroke={WOOD_D} strokeWidth={4}/>
      <path d="M700 634 v86 M1220 634 v86" stroke={WOOD_D} strokeWidth={13}/>
      <rect x={760} y={548} width={400} height={54} fill="#e8d5a8" stroke={WOOD_D} strokeWidth={3}/>
      <path d="M790 586 Q960 548 1130 584" stroke={RIVER} strokeWidth={7} fill="none"/>
    </g>;
  }
  if (kind === 'dawn_ca') {
    // Battlefield at dawn: rampart across the middle, sun rising behind
    // the treeline, mist band over the swamp.
    return <g>
      <circle cx={960} cy={560} r={120} fill={GOLD} opacity={0.95}/>
      <Pines y={640} dark/>
      <RampartLine y={640}/>
      <path d="M-40 820 Q480 776 960 820 Q1440 864 1960 820 L1960 900 Q1440 856 960 900 Q480 944 -40 900 Z" fill="#f2ead8" opacity={0.34}/>
    </g>;
  }
  return null;
};
export const isCaecinaBg = (k: string): k is CaecinaBgKind => ['forestnight_ca', 'camp_ca_bg', 'causeway_ca_bg', 'rhine_ca', 'teutoburg_ca', 'tent_ca', 'dawn_ca', 'swamp_ca'].includes(k);
export const CAECINA_GROUND: Partial<Record<CaecinaBgKind, string>> = {
  forestnight_ca: '#2e3a2c', camp_ca_bg: '#8a744e', causeway_ca_bg: '#5d6b4a', rhine_ca: '#9a7b52',
  teutoburg_ca: '#7a7a52', tent_ca: '#5d4630', dawn_ca: '#6b6244', swamp_ca: '#5d6b4a',
};
