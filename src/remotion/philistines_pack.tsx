import React from 'react';
import {INK} from './world';
import type {PropT} from './world';

// ── PHILISTINES PACK (2026-12-22) ────────────────────────────────────────
// For "Who Were the Philistines?" Device: THE PENTAPOLIS BOARD
// (pentapolis_ph states: arrival / five / war / vassal / gone) — a coastal
// board with five city towers (Gaza, Ashkelon, Ashdod, Ekron, Gath) whose
// banners light, darken under empire, then fade while the name remains.
// Colours: sea #2f6f9e, sand #e8d5a8, bichrome red #a03a2a / black #2b2b30
// on white slip #f2ead8, bronze #b07a3a, olive #5d6b4a.
// Every backdrop paints a FULL-FRAME BASE first (sky + PHILISTINES_GROUND
// to y1080). Water backdrop (harbour_ph) puts the surface at y694; the
// Sea Peoples ship prop is staged ONLY on harbour_ph.
// No animals staged. Feathered headdress is drawn as a prop/look motif
// from the Medinet Habu reliefs; no portrait of any Philistine survives.

const SEA = '#2f6f9e', SEA_D = '#1f4f73', SAND = '#e8d5a8', SAND_D = '#c9b690';
const RED = '#a03a2a', BLACK = '#2b2b30', SLIP = '#f2ead8', GOLD = '#e8c14a';
const BRONZE = '#b07a3a', WOOD = '#7a6248', WOOD_D = '#5d4630', OLIVE = '#5d6b4a';
const STONE = '#b8a888', STONE_D = '#8a7a5e', EARTH = '#8a744e';

const CityTower: React.FC<{x: number; y: number; lit: boolean; label: string}> = ({x, y, lit, label}) => (
  <g>
    <rect x={x - 34} y={y - 120} width={68} height={120} fill={lit ? STONE : '#9a8a72'} stroke={WOOD_D} strokeWidth={3.4}/>
    {[-34, -12, 10].map((cx, i) => <rect key={i} x={x + cx} y={y - 142} width={20} height={24} fill={lit ? STONE : '#9a8a72'} stroke={WOOD_D} strokeWidth={3}/>)}
    <rect x={x - 12} y={y - 56} width={24} height={56} fill={BLACK}/>
    <path d={`M${x} ${y - 142} v-52`} stroke={WOOD_D} strokeWidth={6}/>
    <path d={`M${x} ${y - 194} l52 16 l-52 16 Z`} fill={lit ? RED : '#6e6252'} stroke={INK} strokeWidth={2.4}/>
    <text x={x} y={y + 34} textAnchor="middle" fontSize={25} fontWeight={700} fill={INK}>{label}</text>
  </g>
);

// ── PROPS ────────────────────────────────────────────────────────────────
export const PhilistinesProp: React.FC<{p: PropT; f: number; d?: number; seed: string}> = ({p}) => {
  if (p.k === 'pentapolis_ph') {
    // THE DEVICE: coastal board, sea on the left, five labelled cities.
    const st = p.t ?? 'five';
    const lit = st !== 'gone';
    return <g>
      <ellipse cx={0} cy={8} rx={330} ry={12} fill="#000" opacity={0.16}/>
      <path d="M-330 0 L-318 -360 Q0 -388 318 -360 L330 0 Q0 18 -330 0 Z" fill={st === 'gone' ? '#d8c8a4' : SAND} stroke={WOOD_D} strokeWidth={6}/>
      <path d="M-330 0 L-318 -360 Q-210 -374 -150 -362 L-140 0 Q-240 12 -330 0 Z" fill={SEA}/>
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M-312 ${-70 - i * 78} q42 -16 84 0 q42 16 84 0`} stroke={SLIP} strokeWidth={5} fill="none" opacity={0.65}/>)}
      <path d="M-96 -330 Q40 -210 30 -60" stroke={WOOD} strokeWidth={20} fill="none" opacity={0.8}/>
      <CityTower x={-58} y={-252} lit={lit} label="ASHDOD"/>
      <CityTower x={-72} y={-96} lit={lit} label="ASHKELON"/>
      <CityTower x={-40} y={44} lit={lit} label="GAZA"/>
      <CityTower x={150} y={-238} lit={lit} label="EKRON"/>
      <CityTower x={168} y={-84} lit={lit} label="GATH"/>
      {st === 'arrival' && <g>
        <path d="M-286 -300 q60 34 128 10 l-22 44 q-52 16 -96 -8 Z" fill={WOOD_D}/>
        <path d="M-228 -292 v-104" stroke={WOOD_D} strokeWidth={8}/>
        <path d="M-228 -396 q64 34 0 84 Z" fill={SLIP} stroke={RED} strokeWidth={4}/>
        <path d="M-150 -250 l74 40 M-150 -196 l74 40" stroke={RED} strokeWidth={7}/>
      </g>}
      {st === 'war' && <g>
        {[[-58, -252], [150, -238], [168, -84]].map(([fx, fy], i) => (
          <g key={i}><circle cx={fx + 52} cy={fy - 150} r={17} fill="#e8862e"/><circle cx={fx + 52} cy={fy - 150} r={8} fill={GOLD}/></g>
        ))}
        <path d="M286 -330 L196 -196 M286 -120 L216 -40" stroke={BLACK} strokeWidth={8}/>
      </g>}
      {st === 'vassal' && <g>
        <path d="M-318 -360 Q0 -388 318 -360 L318 -318 Q0 -346 -318 -318 Z" fill={BLACK} opacity={0.72}/>
        <text x={0} y={-330} textAnchor="middle" fontSize={30} fontWeight={800} fill={GOLD}>EMPIRE</text>
      </g>}
      {st === 'gone' && <g>
        <text x={70} y={-316} textAnchor="middle" fontSize={44} fontWeight={800} fill={RED}>PHILISTIA</text>
        <path d="M-60 -292 h260" stroke={RED} strokeWidth={5}/>
      </g>}
    </g>;
  }
  if (p.k === 'ship_ph') {
    // Sea Peoples ship, bird-head prow after Medinet Habu. Water bg only.
    return <g>
      <ellipse cx={0} cy={10} rx={250} ry={12} fill="#000" opacity={0.18}/>
      <path d="M-240 -6 Q0 64 240 -6 L196 -74 Q0 -34 -196 -74 Z" fill={WOOD_D} stroke={INK} strokeWidth={3.4}/>
      <path d="M196 -74 q64 -58 44 -128 q44 26 22 76 q-14 40 -66 52" fill={WOOD} stroke={INK} strokeWidth={3.4}/>
      <circle cx={238} cy={-176} r={9} fill={BLACK}/>
      <path d="M-196 -74 q-44 -34 -36 -88" stroke={WOOD} strokeWidth={16} fill="none"/>
      <path d="M0 -66 v-230" stroke={WOOD_D} strokeWidth={11}/>
      <path d="M-118 -282 h236 l-26 132 h-184 Z" fill={SLIP} stroke={RED} strokeWidth={5}/>
      <path d="M-118 -216 h224" stroke={RED} strokeWidth={7}/>
      {[-150, -80, 80, 150].map((ox, i) => <path key={i} d={`M${ox} -40 l${ox < 0 ? -34 : 34} 52`} stroke={WOOD_D} strokeWidth={8}/>)}
      {[-120, -40, 40, 120].map((mx, i) => (
        <g key={i}><rect x={mx - 9} y={-128} width={18} height={58} fill={RED}/><circle cx={mx} cy={-142} r={13} fill="#d9a06b" stroke={INK} strokeWidth={2.4}/></g>
      ))}
    </g>;
  }
  if (p.k === 'pottery_ph') {
    // Bichrome ware: red/black on white slip, bird looking back, spirals.
    return <g>
      <ellipse cx={0} cy={6} rx={230} ry={11} fill="#000" opacity={0.16}/>
      {[-150, 0, 150].map((vx, i) => (
        <g key={i}>
          <path d={`M${vx - 62} 0 q-30 -96 8 -150 q-16 -26 6 -44 h76 q22 18 6 44 q38 54 8 150 Z`} fill={SLIP} stroke={INK} strokeWidth={3.4}/>
          <path d={`M${vx - 58} -118 h116 M${vx - 64} -64 h128`} stroke={BLACK} strokeWidth={6}/>
          <path d={`M${vx - 40} -92 q40 -26 80 0 q-40 22 -80 0`} fill="none" stroke={RED} strokeWidth={6}/>
          <circle cx={vx + 22} cy={-96} r={7} fill={BLACK}/>
          <path d={`M${vx - 30} -34 q30 -20 60 0`} stroke={RED} strokeWidth={6} fill="none"/>
        </g>
      ))}
    </g>;
  }
  if (p.k === 'dagon_ph') {
    // Temple statue on a plinth: robed figure, fish-tail base motif drawn
    // as carved scales (later tradition; narration labels the god older).
    return <g>
      <ellipse cx={0} cy={6} rx={170} ry={11} fill="#000" opacity={0.16}/>
      <rect x={-130} y={-64} width={260} height={64} fill={STONE} stroke={WOOD_D} strokeWidth={4}/>
      <path d="M-64 -64 q-14 -150 22 -228 l84 0 q36 78 22 228 Z" fill={BRONZE} stroke={INK} strokeWidth={3.6}/>
      <circle cx={0} cy={-336} r={42} fill={BRONZE} stroke={INK} strokeWidth={3.6}/>
      <path d="M-44 -366 q44 -40 88 0 l-10 -44 h-68 Z" fill={GOLD} stroke={INK} strokeWidth={3}/>
      <path d="M-40 -220 q40 26 80 0 M-44 -160 q44 28 88 0 M-46 -104 q46 28 92 0" stroke={WOOD_D} strokeWidth={6} fill="none"/>
      <path d="M-42 -268 q-64 30 -58 96 M42 -268 q64 30 58 96" stroke={BRONZE} strokeWidth={24} fill="none"/>
    </g>;
  }
  if (p.k === 'iron_ph') {
    // Smith's bench: anvil, blades, hammer. Skilled, not a monopoly.
    return <g>
      <ellipse cx={0} cy={6} rx={240} ry={11} fill="#000" opacity={0.16}/>
      <rect x={-210} y={-92} width={420} height={34} fill={WOOD} stroke={WOOD_D} strokeWidth={4}/>
      <path d="M-180 -58 v58 M180 -58 v58" stroke={WOOD_D} strokeWidth={16}/>
      <path d="M-70 -92 h150 l-24 -44 h-96 Z" fill={BLACK}/>
      <path d="M-120 -150 l190 -22 l14 20 l-196 30 Z" fill="#9aa0a6" stroke={INK} strokeWidth={3}/>
      <path d="M96 -196 l74 64" stroke={WOOD_D} strokeWidth={14}/>
      <rect x={150} y={-214} width={64} height={36} fill={BLACK} transform="rotate(38 182 -196)"/>
      <circle cx={-168} cy={-128} r={18} fill="#e8862e"/><circle cx={-168} cy={-128} r={8} fill={GOLD}/>
    </g>;
  }
  if (p.k === 'ark_ph') {
    // The Ark as carried in the biblical account (labelled tradition).
    return <g>
      <ellipse cx={0} cy={8} rx={250} ry={11} fill="#000" opacity={0.16}/>
      <path d="M-260 -54 h520" stroke={WOOD_D} strokeWidth={13}/>
      <rect x={-150} y={-196} width={300} height={142} fill={GOLD} stroke={WOOD_D} strokeWidth={5}/>
      <rect x={-168} y={-226} width={336} height={34} fill="#c99a2e" stroke={WOOD_D} strokeWidth={4}/>
      {[-92, 92].map((wx, i) => (
        <g key={i}><circle cx={wx} cy={-262} r={24} fill={GOLD} stroke={WOOD_D} strokeWidth={3.4}/>
        <path d={`M${wx} -252 q${wx < 0 ? -84 : 84} -66 ${wx < 0 ? -118 : 118} -6 q${wx < 0 ? 58 : -58} 18 ${wx < 0 ? 118 : -118} 34`} fill={GOLD} stroke={WOOD_D} strokeWidth={3.4}/></g>
      ))}
    </g>;
  }
  if (p.k === 'inscription_ph') {
    // Ekron dedicatory block: five lines of script (abstract strokes).
    return <g>
      <ellipse cx={0} cy={6} rx={220} ry={11} fill="#000" opacity={0.16}/>
      <rect x={-200} y={-280} width={400} height={280} rx={14} fill={STONE} stroke={STONE_D} strokeWidth={6}/>
      {[0, 1, 2, 3, 4].map((r) => (
        <g key={r}>{[-150, -96, -42, 12, 66, 120].map((cx, i) => (
          <path key={i} d={`M${cx} ${-226 + r * 46} v30 M${cx} ${-226 + r * 46} h26 M${cx + 26} ${-226 + r * 46} v${(i + r) % 2 ? 30 : 16}`} stroke={BLACK} strokeWidth={6} fill="none"/>
        ))}</g>
      ))}
    </g>;
  }
  if (p.k === 'feather_ph') {
    // Feathered/reed headdress motif from Medinet Habu captives, on a stand.
    return <g>
      <ellipse cx={0} cy={6} rx={150} ry={10} fill="#000" opacity={0.16}/>
      <path d="M0 0 v-120" stroke={WOOD_D} strokeWidth={14}/>
      <circle cx={0} cy={-196} r={58} fill="#d9a06b" stroke={INK} strokeWidth={3.4}/>
      {[-72, -44, -16, 14, 42, 70].map((fx, i) => (
        <path key={i} d={`M${fx * 0.62} -238 q${fx * 0.5} -118 ${fx} -196 q30 92 -6 196`} fill={i % 2 ? RED : GOLD} stroke={INK} strokeWidth={2.6}/>
      ))}
      <path d="M-62 -224 q62 -34 124 0 l-6 30 q-56 -26 -112 0 Z" fill={BLACK}/>
    </g>;
  }
  if (p.k === 'banner_ph') {
    const t = p.t ?? 'philistine';
    const cloth = t === 'egypt' ? GOLD : t === 'assyria' ? BLACK : RED;
    return <g>
      <ellipse cx={0} cy={6} rx={120} ry={10} fill="#000" opacity={0.16}/>
      <path d="M0 0 v-380" stroke={WOOD_D} strokeWidth={13}/>
      <path d="M0 -380 h216 l-34 58 l34 58 h-216 Z" fill={cloth} stroke={INK} strokeWidth={3.4}/>
      {t === 'philistine' && <g><circle cx={86} cy={-322} r={30} fill="none" stroke={SLIP} strokeWidth={7}/><path d="M62 -322 q24 -22 48 0" stroke={SLIP} strokeWidth={7} fill="none"/></g>}
      {t === 'egypt' && <circle cx={86} cy={-322} r={28} fill={RED} stroke={INK} strokeWidth={3}/>}
      {t === 'assyria' && <path d="M40 -322 h92 M86 -356 v68" stroke={GOLD} strokeWidth={9}/>}
    </g>;
  }
  return null;
};
export const PHILISTINES_PROPS = ['pentapolis_ph', 'ship_ph', 'pottery_ph', 'dagon_ph', 'iron_ph', 'ark_ph', 'inscription_ph', 'feather_ph', 'banner_ph'];
export const isPhilistinesProp = (k: string) => PHILISTINES_PROPS.includes(k);

// ── BACKDROPS ────────────────────────────────────────────────────────────
export type PhilistinesBgKind = 'harbour_ph' | 'city_ph' | 'temple_ph' | 'workshop_ph' | 'plain_ph' | 'dig_ph' | 'coast_ph' | 'court_ph';
export const PhilistinesBg: React.FC<{bg: PhilistinesBgKind; f: number; cx: number; seed: string}> = (props) => (
  <g>
    <defs>
      <linearGradient id="ph-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#8fc3e0"/>
        <stop offset="100%" stopColor="#f2e2bc"/>
      </linearGradient>
      <linearGradient id="ph-dusk" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#5a6e9e"/>
        <stop offset="62%" stopColor="#e8a65a"/>
        <stop offset="100%" stopColor="#f2d8a0"/>
      </linearGradient>
    </defs>
    <rect x={-40} y={0} width={2000} height={700} fill={props.bg === 'coast_ph' ? 'url(#ph-dusk)' : 'url(#ph-sky)'}/>
    <rect x={-40} y={700} width={2000} height={380} fill={PHILISTINES_GROUND[props.bg] ?? '#c9b690'}/>
    <PhilistinesArt {...props}/>
  </g>
);

const Houses: React.FC<{y: number}> = ({y}) => (
  <g>{[40, 330, 620, 1180, 1470, 1760].map((hx, i) => (
    <g key={i}>
      <rect x={hx} y={y - 190 - (i % 3) * 36} width={240} height={190 + (i % 3) * 36} fill={i % 2 ? SAND : '#dcc493'} stroke={WOOD_D} strokeWidth={3.6}/>
      <rect x={hx + 88} y={y - 104} width={58} height={104} fill={BLACK}/>
      <rect x={hx + 26} y={y - 158 - (i % 3) * 36} width={44} height={44} fill="#8ec9ee" stroke={WOOD_D} strokeWidth={3}/>
      <rect x={hx + 164} y={y - 158 - (i % 3) * 36} width={44} height={44} fill="#8ec9ee" stroke={WOOD_D} strokeWidth={3}/>
    </g>
  ))}</g>
);
const Columns: React.FC<{y: number}> = ({y}) => (
  <g>{[140, 470, 800, 1130, 1460, 1790].map((cx, i) => (
    <g key={i}><rect x={cx - 42} y={y - 470} width={84} height={470} fill={STONE} stroke={STONE_D} strokeWidth={4}/>
    <rect x={cx - 58} y={y - 512} width={116} height={44} fill={STONE_D}/></g>
  ))}<rect x={-40} y={y - 576} width={2000} height={66} fill={STONE_D}/></g>
);

const PhilistinesArt: React.FC<{bg: PhilistinesBgKind; f: number; cx: number; seed: string}> = ({bg: kind}) => {
  if (kind === 'harbour_ph') {
    // Water surface y694; quay band below for actors. Ship prop only here.
    return <g>
      <path d="M-40 694 L-40 520 Q520 440 1040 510 Q1520 570 1960 510 L1960 694 Z" fill={OLIVE}/>
      <Houses y={600}/>
      <rect x={-40} y={694} width={2000} height={150} fill={SEA}/>
      {[0, 1, 2].map((i) => <path key={i} d={`M-40 ${728 + i * 38} q240 -18 480 0 q240 18 480 0 q240 -18 480 0 q240 18 520 0`} stroke={SEA_D} strokeWidth={5} fill="none" opacity={0.55}/>)}
      <rect x={-40} y={844} width={2000} height={236} fill="#9a7b52"/>
      <circle cx={300} cy={128} r={54} fill={GOLD} opacity={0.9}/>
    </g>;
  }
  if (kind === 'city_ph') {
    return <g>
      <path d="M-40 700 L320 470 Q960 380 1600 470 L1960 700 Z" fill="#b8a878"/>
      <Houses y={720}/>
      <path d="M860 720 v-300 h200 v300" fill={STONE} stroke={WOOD_D} strokeWidth={5}/>
      <path d="M920 720 v-150 q40 -44 80 0 v150 Z" fill={BLACK}/>
    </g>;
  }
  if (kind === 'temple_ph') {
    return <g>
      <rect x={-40} y={0} width={2000} height={700} fill="#4a3a28"/>
      <Columns y={760}/>
      {[420, 1500].map((lx, i) => (
        <g key={i}><circle cx={lx} cy={330} r={36} fill="#e8862e" opacity={0.92}/><circle cx={lx} cy={330} r={17} fill={GOLD}/></g>
      ))}
    </g>;
  }
  if (kind === 'workshop_ph') {
    return <g>
      <rect x={-40} y={0} width={2000} height={700} fill="#6e5638"/>
      {[180, 700, 1220, 1740].map((kx, i) => (
        <g key={i}><path d={`M${kx - 120} 720 q0 -190 120 -230 q120 40 120 230 Z`} fill="#9a6a44" stroke={WOOD_D} strokeWidth={4}/>
        <ellipse cx={kx} cy={660} rx={52} ry={40} fill="#e8862e"/></g>
      ))}
      <path d="M-40 250 h2000" stroke={WOOD_D} strokeWidth={18}/>
    </g>;
  }
  if (kind === 'plain_ph') {
    return <g>
      <path d="M-40 700 L420 500 Q960 430 1500 500 L1960 700 Z" fill="#a8a06a"/>
      {[240, 700, 1240, 1680].map((tx, i) => (
        <g key={i}><rect x={tx} y={600} width={20} height={110} fill={WOOD_D}/><circle cx={tx + 10} cy={570} r={74} fill={OLIVE}/></g>
      ))}
      <circle cx={1640} cy={140} r={56} fill={GOLD}/>
    </g>;
  }
  if (kind === 'dig_ph') {
    // Excavation: trench steps, stone walls, spoil heaps, shade cloth.
    return <g>
      <path d="M-40 700 L1960 700 L1960 1080 L-40 1080 Z" fill={EARTH}/>
      {[0, 1, 2].map((i) => <rect key={i} x={120 + i * 90} y={720 + i * 86} width={1680 - i * 180} height={70} fill={i % 2 ? '#9a7a52' : '#7a6244'} stroke={WOOD_D} strokeWidth={3.4}/>)}
      {[300, 760, 1220, 1620].map((sx, i) => (
        <g key={i}><rect x={sx} y={640} width={190} height={76} fill={STONE} stroke={STONE_D} strokeWidth={4}/></g>
      ))}
      <path d="M240 640 L420 430 L1500 430 L1680 640" stroke={WOOD_D} strokeWidth={12} fill="none"/>
      <path d="M420 430 h1080 l60 84 h-1200 Z" fill={SLIP} opacity={0.85}/>
    </g>;
  }
  if (kind === 'coast_ph') {
    return <g>
      <circle cx={960} cy={560} r={118} fill={GOLD} opacity={0.95}/>
      <rect x={-40} y={600} width={2000} height={170} fill={SEA}/>
      {[0, 1].map((i) => <path key={i} d={`M-40 ${648 + i * 52} q240 -16 480 0 q240 16 480 0 q240 -16 480 0 q240 16 520 0`} stroke={SLIP} strokeWidth={5} fill="none" opacity={0.6}/>)}
      <path d="M-40 770 Q620 720 1960 790 L1960 1080 L-40 1080 Z" fill={SAND}/>
    </g>;
  }
  if (kind === 'court_ph') {
    return <g>
      <rect x={-40} y={0} width={2000} height={700} fill="#3a3a44"/>
      <Columns y={740}/>
      <rect x={760} y={470} width={400} height={270} fill="#5e1f18" stroke={GOLD} strokeWidth={5}/>
      <circle cx={960} cy={380} r={64} fill={GOLD} stroke={WOOD_D} strokeWidth={4}/>
    </g>;
  }
  return null;
};
export const isPhilistinesBg = (k: string): k is PhilistinesBgKind => ['harbour_ph', 'city_ph', 'temple_ph', 'workshop_ph', 'plain_ph', 'dig_ph', 'coast_ph', 'court_ph'].includes(k);
export const PHILISTINES_GROUND: Partial<Record<PhilistinesBgKind, string>> = {
  harbour_ph: '#9a7b52', city_ph: '#c9b690', temple_ph: '#6b5440', workshop_ph: '#8a6a44',
  plain_ph: '#b8a878', dig_ph: '#8a744e', coast_ph: '#e8d5a8', court_ph: '#8a7a5e',
};
