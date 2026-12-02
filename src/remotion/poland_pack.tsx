import React from 'react';
import {INK} from './world';
import type {PropT} from './world';

// ── POLAND PACK (2026-12-02) ────────────────────────────────────────────────
// For "Why Did Poland Vanish From the Map for 123 Years?" (the Polish-
// Lithuanian Commonwealth, Vienna 1683, the three partitions, the 123
// years, the return of 1918). Device: THE MAP THAT VANISHED — the map_pl
// prop carries the story's state via p.t: 'whole' (the Commonwealth in
// Polish red with a gold edge) → 'cut1' (the 1772 slices in the three
// powers' colours eating in) → 'cut2' (the 1793 rump) → 'gone' (an empty
// frame, a ghost outline) → 'back' (the 1918 shape, fresh red).
// Partition colours match the library geo regions exactly: Russia
// #c0392b, Prussia #4a5a6a, Austria #7a4a7d; the Commonwealth #c8433c.
// Every backdrop paints a FULL-FRAME BASE first (sky gradient + its
// POLAND_GROUND colour to y1080) — the Alexander black-scene lesson.
// Placement realism is authored in the script: the treaty sheet rests
// ON the treaty-room table (top y796), the constitution rests ON its
// lectern, documents and goods sit on surfaces, ships only in the
// gdansk_pl water band (694-790, quay below).
//
// HORSE CONSTRUCTION (Bruce, 2026-12-01 — the flipped-stomach defect):
// the hussar's horse is the Alexander pack's HorseBody, redrawn
// 2026-11-27 and reused verbatim below as HorsePl: ONE closed
// silhouette path whose underside sags DOWNWARD between the legs
// (belly lowest around y-102..-110 against hips at y-118), jointed
// legs whose tops sit inside the body zone. The kit 'horse' prop (an
// ellipse blob) was code-read and is NOT used. The body path was
// rasterised and column-checked before this pack shipped: 352 belly
// columns, 0 void, belly below the leg-top line (animal_check.py).

const RED = '#c8433c', RED_D = '#9e2f2a', GOLD = '#e8c14a', GOLD_D = '#b8892f';
const RUS = '#c0392b', PRU = '#4a5a6a', AUS = '#7a4a7d';
const WOOD = '#7a6248', WOOD_D = '#5d4630', PARCH = '#e8d5a8', PARCH_D = '#c9ae74';
const STEEL = '#9aa2ac', STEEL_D = '#6e767f', WHITE = '#f2ead8', DARK = '#33302c';
const STONE = '#a89a80', STONE_D = '#877a62';

// ── THE HORSE (Alexander HorseBody, verbatim construction) ─────────────────
const HorsePl: React.FC<{coat: string; mane: string; cloth?: boolean; rim?: string}> = ({coat, mane, cloth, rim}) => {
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
    {rim && <path d="M-140 -201 Q-60 -217 96 -231 Q128 -259 166 -295" fill="none" stroke={rim} strokeWidth={4} opacity={0.85}/>}
    <Leg hip={-112} knee={-103} foot={-99} upper={15}/>
    <Leg hip={97} knee={101} foot={103} upper={15}/>
    {cloth && <g>
      <path d="M-40 -222 L64 -224 L56 -150 L-32 -148 Z" fill={RED} stroke={INK} strokeWidth={3}/>
      <circle cx={12} cy={-186} r={15} fill={WHITE} stroke={INK} strokeWidth={2.2}/>
      <path d="M4 -196 L20 -186 L4 -176 L7 -186 Z" fill={RED_D}/>
    </g>}
    <path d="M196 -252 Q216 -264 238 -238" fill="none" stroke={GOLD_D} strokeWidth={4.5}/>
    <circle cx={207} cy={-263} r={4.6} fill={INK}/>
    <ellipse cx={240} cy={-226} rx={3.6} ry={2.6} fill={INK} transform="rotate(-32 240 -226)"/>
  </g>
  );
};
// The wings: two feathered frames rising behind the rider, the hussar's
// signature. Drawn as one component so hussar_pl and wings_pl share it.
const Wings: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[-1, 1].map((sgn) => (
      <g key={sgn} transform={`scale(${sgn},1)`}>
        <path d="M0 0 Q26 -150 58 -236" stroke={WOOD_D} strokeWidth={7} fill="none" strokeLinecap="round"/>
        {[-216, -186, -156, -126, -96, -66].map((fy, i) => (
          <path key={i} d={`M${14 + i * 6} ${fy + 60} Q${58 + i * 4} ${fy + 18} ${44 + i * 5} ${fy - 26}`} stroke={WHITE} strokeWidth={9} fill="none" strokeLinecap="round"/>
        ))}
        {[-216, -186, -156, -126, -96, -66].map((fy, i) => (
          <path key={i} d={`M${14 + i * 6} ${fy + 60} Q${58 + i * 4} ${fy + 18} ${44 + i * 5} ${fy - 26}`} stroke={INK} strokeWidth={2} fill="none" opacity={0.35}/>
        ))}
      </g>
    ))}
  </g>
);

// ── PROPS ───────────────────────────────────────────────────────────────────
export const PolandProp: React.FC<{p: PropT; f: number; d?: number; seed: string}> = ({p}) => {
  if (p.k === 'map_pl') {
    // THE DEVICE: the Commonwealth map on a framed easel board. The
    // silhouette is schematic (the geo scenes carry the true borders);
    // its states are the story: whole → cut1 → cut2 → gone → back.
    const cw = '#c8433c';
    const shape = "M-218 -238 L-140 -252 L-52 -242 L44 -250 L124 -228 L168 -192 L182 -138 L148 -104 L172 -56 L104 -40 L36 -66 L-14 -34 L-92 -50 L-164 -40 L-212 -74 L-228 -134 L-218 -190 Z";
    const shape1918 = "M-120 -218 L-40 -230 L52 -222 L118 -196 L138 -140 L110 -84 L128 -44 L52 -30 L-30 -44 L-96 -32 L-132 -80 L-142 -150 L-120 -218 Z";
    return <g>
      <ellipse cx={0} cy={5} rx={300} ry={12} fill="#000" opacity={0.16}/>
      <path d="M-190 0 L-160 -44 M190 0 L160 -44" stroke={WOOD_D} strokeWidth={13} strokeLinecap="round"/>
      <rect x={-268} y={-292} width={536} height={252} rx={10} fill={PARCH} stroke={WOOD_D} strokeWidth={10}/>
      <rect x={-268} y={-292} width={536} height={252} rx={10} fill="none" stroke={GOLD_D} strokeWidth={2.6}/>
      {p.t !== 'gone' && p.t !== 'back' && <path d={shape} fill={p.t === 'whole' ? cw : '#d8c49a'} stroke={INK} strokeWidth={3}/>}
      {p.t === 'back' && <path d={shape1918} fill={cw} stroke={INK} strokeWidth={3}/>}
      {p.t === 'gone' && <path d={shape} fill="none" stroke={INK} strokeWidth={2.2} strokeDasharray="7 8" opacity={0.45}/>}
      {(p.t === 'cut1' || p.t === 'cut2') && <g stroke={INK} strokeWidth={2.6}>
        <path d="M-218 -238 L-140 -252 L-120 -190 L-160 -120 L-212 -74 L-228 -134 L-218 -190 Z" fill={PRU} opacity={0.92}/>
        <path d="M44 -250 L124 -228 L168 -192 L182 -138 L148 -104 L172 -56 L104 -40 L60 -120 L30 -190 Z" fill={RUS} opacity={0.92}/>
        <path d="M-164 -40 L-92 -50 L-14 -34 L36 -66 L60 -30 L-20 -8 L-120 -12 Z" fill={AUS} opacity={0.92}/>
      </g>}
      {p.t === 'cut2' && <g stroke={INK} strokeWidth={2.6}>
        <path d="M-160 -120 L-120 -190 L30 -190 L60 -120 L36 -66 L-14 -34 L-92 -50 L-140 -80 Z" fill="none" stroke={INK} strokeWidth={3} strokeDasharray="2 7" opacity={0.6}/>
      </g>}
      {p.t === 'whole' && <path d={shape} fill="none" stroke={GOLD} strokeWidth={3.4}/>}
      {p.t === 'back' && <path d={shape1918} fill="none" stroke={GOLD} strokeWidth={3.4}/>}
    </g>;
  }
  if (p.k === 'hussar_pl') {
    // A winged hussar at the charge or at rest: the verified horse,
    // the wings behind the rider, a rider in half-armour with a
    // leopard-skin shoulder, lance couched (t:'charge') or upright.
    const charge = p.t === 'charge';
    return <g>
      <ellipse cx={0} cy={6} rx={215} ry={13} fill="#000" opacity={0.16}/>
      <g transform="scale(0.92)"><HorsePl coat="#5d4630" mane="#2e2119" cloth rim="#8a7d68"/></g>
      <Wings x={-16} y={-196} s={0.92}/>
      <g>
        <path d="M-6 -238 L30 -196 L26 -146" fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round"/>
        <path d="M-6 -238 L30 -196 L26 -146" fill="none" stroke="#54423a" strokeWidth={9} strokeLinecap="round"/>
        <path d="M-16 -262 L20 -262 L24 -182 L-12 -180 Z" fill={STEEL} stroke={INK} strokeWidth={3}/>
        <path d="M-16 -262 L20 -262 L22 -224 L-14 -224 Z" fill={STEEL_D} opacity={0.55}/>
        <path d="M-14 -258 Q-30 -226 -22 -196 L-8 -206 Q-16 -232 -10 -254 Z" fill="#c9973f" stroke={INK} strokeWidth={2.2}/>
        <circle cx={2} cy={-284} r={17} fill="#eec39a" stroke={INK} strokeWidth={2.4}/>
        <path d="M-15 -288 Q2 -312 19 -288 L19 -278 Q2 -292 -15 -278 Z" fill={STEEL_D} stroke={INK} strokeWidth={2.4}/>
        <path d="M2 -284 L2 -268" stroke={STEEL_D} strokeWidth={4}/>
        <path d="M14 -248 L44 -214" stroke="#7a4a2e" strokeWidth={9} strokeLinecap="round"/>
        {charge
          ? <g><line x1={36} y1={-206} x2={252} y2={-178} stroke={WOOD} strokeWidth={6} strokeLinecap="round"/><path d="M252 -178 l24 3 l-20 11 Z" fill={STEEL} stroke={INK} strokeWidth={1.8}/><path d="M120 -193 L120 -168 L152 -180 L120 -193 Z" fill={WHITE} stroke={INK} strokeWidth={1.8}/><path d="M120 -193 L136 -186 L120 -180 Z" fill={RED}/></g>
          : <g><line x1={44} y1={-214} x2={58} y2={-420} stroke={WOOD} strokeWidth={6} strokeLinecap="round"/><path d="M58 -420 l6 24 l-14 -8 Z" fill={STEEL} stroke={INK} strokeWidth={1.8}/><path d="M58 -398 L58 -366 L88 -382 L58 -398 Z" fill={WHITE} stroke={INK} strokeWidth={1.8}/><path d="M58 -398 L73 -390 L58 -382 Z" fill={RED}/></g>}
      </g>
    </g>;
  }
  if (p.k === 'wings_pl') {
    // The winged back-frame alone, mounted on a display stand in a
    // manor or armoury: the visual signature, examinable.
    return <g>
      <ellipse cx={0} cy={5} rx={150} ry={10} fill="#000" opacity={0.15}/>
      <path d="M-60 0 L-30 -58 M60 0 L30 -58" stroke={WOOD_D} strokeWidth={10} strokeLinecap="round"/>
      <rect x={-84} y={-66} width={168} height={14} fill={WOOD} stroke={INK} strokeWidth={2.6}/>
      <Wings x={0} y={-58} s={1.25}/>
      <path d="M-40 -64 L40 -64 L34 -96 L-34 -96 Z" fill={STEEL} stroke={INK} strokeWidth={2.8}/>
    </g>;
  }
  if (p.k === 'scythe_pl') {
    // War scythes on a rack: peasant blades reset upright on their
    // poles, the Raclawice weapon. Two crossed, one leaning.
    return <g>
      <ellipse cx={0} cy={5} rx={170} ry={10} fill="#000" opacity={0.15}/>
      <rect x={-150} y={-26} width={300} height={16} fill={WOOD} stroke={INK} strokeWidth={2.8}/>
      <path d="M-120 -10 L-104 -120 M120 -10 L104 -120" stroke={WOOD_D} strokeWidth={9} strokeLinecap="round"/>
      {[-86, 0, 86].map((x, i) => (
        <g key={i} transform={`rotate(${i === 1 ? 0 : i === 0 ? -7 : 7} ${x} -16)`}>
          <line x1={x} y1={-16} x2={x} y2={-252} stroke={WOOD} strokeWidth={8} strokeLinecap="round"/>
          <path d={`M${x} -252 L${x} -308 Q${x + 44} -300 ${x + 52} -262 L${x + 12} -262 L${x + 6} -252 Z`} fill={STEEL} stroke={INK} strokeWidth={2.6}/>
        </g>
      ))}
    </g>;
  }
  if (p.k === 'constitution_pl') {
    // The Constitution of 3 May 1791: a bound document resting ON a
    // lectern, its seal hanging on a ribbon, quill beside it.
    return <g>
      <ellipse cx={0} cy={5} rx={140} ry={10} fill="#000" opacity={0.15}/>
      <path d="M-16 0 L-8 -104 M16 0 L8 -104" stroke={WOOD_D} strokeWidth={11} strokeLinecap="round"/>
      <path d="M-96 -104 L96 -104 L82 -122 L-82 -122 Z" fill={WOOD} stroke={INK} strokeWidth={3}/>
      <g transform="rotate(-4)">
        <rect x={-78} y={-196} width={156} height={86} rx={5} fill={WHITE} stroke={INK} strokeWidth={3.2}/>
        <path d="M0 -196 V-110" stroke={INK} strokeWidth={2.2}/>
        {[-168, -152, -136].map((y, i) => <path key={i} d={`M-66 ${y} H-10 M10 ${y} H66`} stroke={INK} strokeWidth={2.2} opacity={0.55}/>)}
        <path d="M28 -110 L36 -84 L44 -110" stroke={RED} strokeWidth={5} fill="none"/>
        <circle cx={36} cy={-80} r={11} fill={RED_D} stroke={INK} strokeWidth={2.4}/>
        <path d="M58 -122 Q84 -140 92 -118 Q76 -112 62 -112 Z" fill={WHITE} stroke={INK} strokeWidth={2.2}/>
      </g>
    </g>;
  }
  if (p.k === 'treaty_pl') {
    // A partition treaty sheet: a large parchment ON the treaty-room
    // table (authored to rest at the table's top line), three seals
    // for three powers, three signature flourishes.
    return <g>
      <g transform="rotate(-2)">
        <rect x={-150} y={-64} width={300} height={128} rx={6} fill={PARCH} stroke={INK} strokeWidth={3.2}/>
        {[-36, -16, 4].map((y, i) => <path key={i} d={`M-128 ${y} H96`} stroke={INK} strokeWidth={2.4} opacity={0.55}/>)}
        {[-104, -8, 88].map((x, i) => (
          <g key={i}>
            <path d={`M${x} 22 q10 14 22 2 q-12 -8 -22 -2`} stroke={INK} strokeWidth={2.2} fill="none"/>
            <circle cx={x + 12} cy={44} r={12} fill={[RUS, PRU, AUS][i]} stroke={INK} strokeWidth={2.4}/>
          </g>
        ))}
      </g>
    </g>;
  }
  if (p.k === 'polonium_pl') {
    // The named element: a small glowing vial in a laboratory stand,
    // its paper label tied on — the sample rests IN the stand's ring.
    return <g>
      <ellipse cx={0} cy={5} rx={90} ry={8} fill="#000" opacity={0.15}/>
      <path d="M-52 0 L-40 -58 M52 0 L40 -58" stroke={WOOD_D} strokeWidth={8} strokeLinecap="round"/>
      <rect x={-58} y={-66} width={116} height={12} fill={WOOD} stroke={INK} strokeWidth={2.6}/>
      <circle cx={0} cy={-60} r={17} fill="none" stroke={INK} strokeWidth={3}/>
      <path d="M-11 -146 L-9 -66 L9 -66 L11 -146 Z" fill="#cfe4ee" stroke={INK} strokeWidth={2.8} opacity={0.85}/>
      <path d="M-9 -96 L9 -96 L9 -66 L-9 -66 Z" fill="#8fd0a8" opacity={0.9}/>
      <rect x={-13} y={-156} width={26} height={12} fill={WOOD_D} stroke={INK} strokeWidth={2.2}/>
      <path d="M13 -140 Q44 -128 40 -102" stroke={INK} strokeWidth={2} fill="none"/>
      <rect x={28} y={-104} width={52} height={30} rx={3} fill={WHITE} stroke={INK} strokeWidth={2.2} transform="rotate(6 54 -89)"/>
    </g>;
  }
  if (p.k === 'border_post_pl') {
    // A partition border post: striped in the ruling power's colours
    // (p.t: 'ru' red-white-green era Russian post read as green-white,
    // 'pr' black-white, 'at' black-yellow, 'pl' white-red), a small
    // iron plate, standing in the field it divided.
    const cols = p.t === 'pr' ? ['#2b2b2b', WHITE] : p.t === 'at' ? ['#2b2b2b', GOLD] : p.t === 'pl' ? [WHITE, RED] : ['#2e6e3e', WHITE];
    return <g>
      <ellipse cx={0} cy={5} rx={80} ry={8} fill="#000" opacity={0.15}/>
      <path d="M-17 0 L-14 -238 L0 -262 L14 -238 L17 0 Z" fill={cols[0]} stroke={INK} strokeWidth={3.2}/>
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M${-16 + i * 0.8} ${-52 - i * 48} L${16 - i * 0.8} ${-52 - i * 48} L${15 - i} ${-76 - i * 48} L${-15 + i} ${-76 - i * 48} Z`} fill={cols[1]} opacity={0.95}/>
      ))}
      <rect x={-24} y={-168} width={48} height={36} rx={4} fill={STEEL} stroke={INK} strokeWidth={2.6}/>
      <circle cx={0} cy={-150} r={8} fill={WHITE} stroke={INK} strokeWidth={2}/>
    </g>;
  }
  if (p.k === 'flag_pl') {
    // The white-over-red of Poland on a tall pole; raised, it is the
    // 1918 beat. (Lowering/raising is authored with move in the script.)
    return <g>
      <ellipse cx={0} cy={5} rx={70} ry={8} fill="#000" opacity={0.15}/>
      <rect x={-30} y={-6} width={60} height={10} rx={4} fill={STONE_D} stroke={INK} strokeWidth={2.4}/>
      <line x1={0} y1={0} x2={0} y2={-330} stroke={WOOD_D} strokeWidth={8} strokeLinecap="round"/>
      <circle cx={0} cy={-336} r={7} fill={GOLD} stroke={INK} strokeWidth={2.2}/>
      <path d="M4 -326 L118 -318 L112 -276 L4 -282 Z" fill={WHITE} stroke={INK} strokeWidth={2.8}/>
      <path d="M4 -282 L112 -276 L106 -236 L4 -240 Z" fill={RED} stroke={INK} strokeWidth={2.8}/>
    </g>;
  }
  if (p.k === 'eagle_pl') {
    // The white eagle board: a crowned white eagle on a red shield,
    // the arms of Poland, painted on a wooden board on a stand.
    return <g>
      <ellipse cx={0} cy={5} rx={130} ry={10} fill="#000" opacity={0.15}/>
      <path d="M-70 0 L-44 -40 M70 0 L44 -40" stroke={WOOD_D} strokeWidth={10} strokeLinecap="round"/>
      <path d="M-78 -236 L78 -236 L78 -110 Q78 -52 0 -34 Q-78 -52 -78 -110 Z" fill={RED} stroke={GOLD_D} strokeWidth={5}/>
      <path d="M0 -196 Q-8 -168 -30 -152 Q-52 -138 -66 -142 Q-50 -118 -28 -114 Q-46 -100 -34 -84 Q-16 -96 -6 -78 L-2 -100 Q0 -78 6 -96 Q16 -112 30 -100 Q40 -118 26 -128 Q48 -124 58 -142 Q40 -140 24 -156 Q6 -172 0 -196 Z" fill={WHITE} stroke={INK} strokeWidth={2.4}/>
      <path d="M-16 -204 L-10 -222 L0 -208 L10 -222 L16 -204 Z" fill={GOLD} stroke={INK} strokeWidth={2.2}/>
      <circle cx={0} cy={-168} r={4.4} fill={GOLD_D}/>
    </g>;
  }
  return null;
};
export const POLAND_PROPS = ['map_pl', 'hussar_pl', 'wings_pl', 'scythe_pl', 'constitution_pl', 'treaty_pl', 'polonium_pl', 'border_post_pl', 'flag_pl', 'eagle_pl'];
export const isPolandProp = (k: string) => POLAND_PROPS.includes(k);

// ── BACKDROPS ───────────────────────────────────────────────────────────────
// FULL-FRAME BASE first: sky gradient y 0-700, the backdrop's
// POLAND_GROUND colour y 700-1080, scenery on top. Interiors paint
// their own full frame. Staging surfaces: treatyroom_pl's long table
// top is y796 (documents rest at y798); lab_pl's benches top y796;
// sejm_pl's benches seat deputies at feet y990 behind the bench line;
// gdansk_pl water band 694-790 (surface 694, a kit ship's origin
// y≈716), quay ground below 790.
export type PolandBgKind = 'wawel_pl' | 'sejm_pl' | 'warsaw_pl' | 'vienna_pl' | 'grunwald_pl' | 'manor_pl' | 'border_pl' | 'school_pl' | 'treatyroom_pl' | 'station_pl' | 'lab_pl' | 'gdansk_pl';
export const PolandBg: React.FC<{bg: PolandBgKind; f: number; cx: number; seed: string}> = (props) => (
  <g>
    <defs>
      <linearGradient id="pol-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#8fb0d8"/>
        <stop offset="100%" stopColor="#f0e2bc"/>
      </linearGradient>
    </defs>
    <rect x={-40} y={0} width={2000} height={700} fill="url(#pol-sky)"/>
    <rect x={-40} y={700} width={2000} height={380} fill={POLAND_GROUND[props.bg] ?? '#8a9a6a'}/>
    <PolandArt {...props}/>
  </g>
);
const PolandArt: React.FC<{bg: PolandBgKind; f: number; cx: number; seed: string}> = ({bg: kind}) => {
  if (kind === 'wawel_pl') {
    // Krakow: Wawel hill above the Vistula — the castle, the
    // cathedral's towers, the royal hill of the old capital.
    return <g>
      <path d="M-40 640 Q300 470 760 452 Q1240 470 1960 560 L1960 700 L-40 700 Z" fill="#7d9b5e"/>
      <path d="M240 520 L260 420 L420 420 L436 520 Z" fill={STONE} stroke={INK} strokeWidth={3}/>
      <rect x={452} y={392} width={54} height={128} fill={STONE_D} stroke={INK} strokeWidth={2.8}/>
      <path d="M452 392 L479 348 L506 392 Z" fill="#4a4238" stroke={INK} strokeWidth={2.6}/>
      <rect x={540} y={430} width={150} height={90} fill={STONE} stroke={INK} strokeWidth={3}/>
      <path d="M532 430 L615 384 L698 430 Z" fill="#8a4a3a" stroke={INK} strokeWidth={2.8}/>
      <rect x={716} y={372} width={30} height={148} fill={STONE_D} stroke={INK} strokeWidth={2.6}/>
      <path d="M716 372 L731 322 L746 372 Z" fill="#3e5d43" stroke={INK} strokeWidth={2.4}/>
      <rect x={762} y={404} width={24} height={116} fill={STONE_D} stroke={INK} strokeWidth={2.4}/>
      <path d="M762 404 L774 362 L786 404 Z" fill={GOLD_D} stroke={INK} strokeWidth={2.2}/>
      <path d="M180 560 L180 470 M150 470 H210" stroke={INK} strokeWidth={3}/>
      <path d="M-40 668 Q480 640 980 662 Q1480 682 1960 656 L1960 724 L-40 724 Z" fill="#4d7cae"/>
      <path d="M-40 668 Q480 640 980 662 Q1480 682 1960 656" stroke="#bcd8ee" strokeWidth={4} fill="none"/>
      {[1240, 1420, 1620].map((x, i) => (
        <g key={i}>
          <rect x={x} y={560} width={110} height={80} fill={i % 2 ? '#b59a6e' : '#a5875c'} stroke={INK} strokeWidth={2.6}/>
          <path d={`M${x - 8} 560 L${x + 55} 522 L${x + 118} 560 Z`} fill="#7a4a3a" stroke={INK} strokeWidth={2.4}/>
        </g>
      ))}
    </g>;
  }
  if (kind === 'sejm_pl') {
    // The Sejm chamber in the Royal Castle: two long bench rows
    // facing a central aisle, the marshal's dais and the throne at
    // the far end, tall windows, columns. Deputies sit ON the
    // benches (authored in the script at the bench line).
    return <g>
      <rect x={-40} y={0} width={2000} height={1080} fill="#5d4630"/>
      <rect x={-40} y={0} width={2000} height={700} fill="#77572f"/>
      {[140, 420, 700, 980, 1260, 1540].map((x, i) => (
        <g key={i}>
          <rect x={x} y={70} width={150} height={400} fill="#2e3440" stroke={INK} strokeWidth={3.2}/>
          <rect x={x} y={70} width={150} height={400} fill="#ffe9a8" opacity={0.16}/>
          <path d={`M${x + 75} 70 V470 M${x} 270 H${x + 150}`} stroke={INK} strokeWidth={2.8}/>
        </g>
      ))}
      <rect x={806} y={300} width={308} height={400} fill="#6e2a26" stroke={INK} strokeWidth={3.4}/>
      <path d="M806 300 L960 236 L1114 300 Z" fill={GOLD_D} stroke={INK} strokeWidth={3}/>
      <rect x={906} y={420} width={108} height={150} fill="#8a2f2a" stroke={INK} strokeWidth={3}/>
      <path d="M906 420 L960 384 L1014 420 Z" fill={GOLD_D} stroke={INK} strokeWidth={2.6}/>
      {[0, 1].map((side) => (
        <g key={side}>
          {[0, 1, 2].map((r) => (
            <g key={r}>
              <rect x={side ? 1180 + r * 30 : 120 - r * 30} y={640 + r * 88} width={side ? 560 : 560} height={30} fill={WOOD} stroke={INK} strokeWidth={3}/>
              <path d={`M${side ? 1210 + r * 30 : 150 - r * 30} ${670 + r * 88} L${side ? 1226 + r * 30 : 166 - r * 30} ${736 + r * 88} M${side ? 1690 + r * 30 : 660 - r * 30} ${670 + r * 88} L${side ? 1674 + r * 30 : 644 - r * 30} ${736 + r * 88}`} stroke={WOOD_D} strokeWidth={8}/>
            </g>
          ))}
        </g>
      ))}
      <path d="M830 1080 L900 700 L1020 700 L1090 1080" fill="#8a2f2a"/>
    </g>;
  }
  if (kind === 'warsaw_pl') {
    // Warsaw: the Royal Castle, Sigismund's Column, and the Old
    // Town's painted houses around the castle square.
    return <g>
      <rect x={1180} y={300} width={430} height={400} fill="#b5764f" stroke={INK} strokeWidth={3.4}/>
      <path d="M1180 300 L1395 236 L1610 300 Z" fill="#5d6e46" stroke={INK} strokeWidth={3}/>
      <rect x={1330} y={180} width={64} height={130} fill="#a5875c" stroke={INK} strokeWidth={3}/>
      <path d="M1330 180 L1362 132 L1394 180 Z" fill="#4a4238" stroke={INK} strokeWidth={2.6}/>
      <rect x={1350} y={330} width={44} height={70} fill="#2e3440" stroke={INK} strokeWidth={2.4}/>
      {[1230, 1440, 1530].map((x, i) => <rect key={i} x={x} y={380} width={38} height={56} fill="#2e3440" stroke={INK} strokeWidth={2.2}/>)}
      <rect x={880} y={330} width={26} height={370} fill={STONE} stroke={INK} strokeWidth={3}/>
      <path d="M866 330 L893 296 L920 330 Z" fill={STONE_D} stroke={INK} strokeWidth={2.6}/>
      <circle cx={893} cy={282} r={13} fill={GOLD_D} stroke={INK} strokeWidth={2.2}/>
      <path d="M893 268 L893 244 M881 256 L905 256" stroke={GOLD_D} strokeWidth={4}/>
      {[120, 340, 560].map((x, i) => (
        <g key={i}>
          <rect x={x} y={470} width={150} height={230} fill={['#c9a86a', '#b5764f', '#a8b08a'][i]} stroke={INK} strokeWidth={3}/>
          <path d={`M${x - 8} 470 L${x + 75} 424 L${x + 158} 470 Z`} fill="#7a4a3a" stroke={INK} strokeWidth={2.6}/>
          {[0, 1, 2].map((r) => <rect key={r} x={x + 24 + r * 44} y={520} width={28} height={44} fill="#2e3440" stroke={INK} strokeWidth={2}/>)}
        </g>
      ))}
      <path d="M-40 700 H1960" stroke={INK} strokeWidth={3}/>
    </g>;
  }
  if (kind === 'vienna_pl') {
    // Vienna, 1683: the walled city and Saint Stephen's spire inside
    // the walls, the wooded Kahlenberg at the left, the Ottoman camp
    // on the plain at the right, the Danube beyond.
    return <g>
      <path d="M-40 700 L-40 380 Q300 300 560 420 L620 700 Z" fill="#4f7f3f"/>
      <path d="M-40 470 Q260 396 520 486" stroke="#3e6e35" strokeWidth={26} fill="none" opacity={0.6}/>
      <path d="M-40 560 Q280 486 540 570" stroke="#3e6e35" strokeWidth={22} fill="none" opacity={0.5}/>
      <rect x={760} y={520} width={560} height={180} fill={STONE} stroke={INK} strokeWidth={3.4}/>
      {[800, 980, 1160].map((x, i) => (
        <g key={i}>
          <rect x={x} y={462} width={64} height={238} fill={STONE_D} stroke={INK} strokeWidth={3}/>
          <path d={`M${x - 6} 462 L${x + 32} 420 L${x + 70} 462 Z`} fill="#4a4238" stroke={INK} strokeWidth={2.6}/>
        </g>
      ))}
      <rect x={1004} y={300} width={52} height={240} fill={STONE_D} stroke={INK} strokeWidth={3}/>
      <path d="M1004 300 L1030 176 L1056 300 Z" fill="#37474f" stroke={INK} strokeWidth={2.8}/>
      <path d="M1030 176 L1030 140 M1020 152 L1040 152" stroke={GOLD_D} strokeWidth={4}/>
      {[820, 900, 1120, 1220].map((x, i) => (
        <g key={i}>
          <rect x={x} y={586} width={70} height={66} fill="#b59a6e" stroke={INK} strokeWidth={2.4}/>
          <path d={`M${x - 6} 586 L${x + 35} 556 L${x + 76} 586 Z`} fill="#7a4a3a" stroke={INK} strokeWidth={2.2}/>
        </g>
      ))}
      {[1420, 1580, 1740].map((x, i) => (
        <g key={i}>
          <path d={`M${x} 700 L${x + 44} 596 L${x + 88} 700 Z`} fill="#e8e0cc" stroke={INK} strokeWidth={2.8}/>
          <path d={`M${x + 44} 596 L${x + 44} 700`} stroke={INK} strokeWidth={2.2}/>
          <path d={`M${x + 44} 596 L${x + 44} 560`} stroke={WOOD_D} strokeWidth={4}/>
          <path d={`M${x + 44} 560 L${x + 76} 570 L${x + 44} 580 Z`} fill={RUS} stroke={INK} strokeWidth={1.8}/>
        </g>
      ))}
      <path d="M-40 700 H1960" stroke={INK} strokeWidth={3}/>
    </g>;
  }
  if (kind === 'grunwald_pl') {
    // The field of Grunwald, 1410: open meadow, a distant forest
    // wall, two banner poles, a low rise for the commanders.
    return <g>
      <rect x={-40} y={520} width={2000} height={180} fill="#3e6e35"/>
      {Array.from({length: 14}, (_, i) => (
        <path key={i} d={`M${i * 145 - 30} 540 L${i * 145 + 6} 452 L${i * 145 + 42} 540 Z`} fill="#33592c"/>
      ))}
      <path d="M-40 700 Q600 640 1100 676 Q1600 706 1960 680 L1960 760 L-40 760 Z" fill="#86bb5f"/>
      <line x1={420} y1={1010} x2={420} y2={700} stroke={WOOD_D} strokeWidth={9} strokeLinecap="round"/>
      <path d="M420 700 L420 616 L512 646 L420 676 Z" fill={WHITE} stroke={INK} strokeWidth={2.6}/>
      <path d="M420 700 L466 646 L420 676 Z" fill={RED}/>
      <line x1={1520} y1={1010} x2={1520} y2={716} stroke={WOOD_D} strokeWidth={9} strokeLinecap="round"/>
      <path d="M1520 716 L1520 640 L1596 664 L1520 690 Z" fill="#2b2b2b" stroke={INK} strokeWidth={2.6}/>
      <path d="M1548 652 L1556 678 L1536 666 Z" fill={WHITE}/>
    </g>;
  }
  if (kind === 'manor_pl') {
    // A szlachta manor: white walls, a columned porch, dark roof,
    // linden trees and a fence — the noble world that ran the
    // Commonwealth and would not tax itself.
    return <g>
      <rect x={560} y={400} width={800} height={300} fill="#efe9db" stroke={INK} strokeWidth={3.4}/>
      <path d="M520 400 L960 300 L1400 400 Z" fill="#4a4238" stroke={INK} strokeWidth={3.2}/>
      {[640, 840, 1040, 1240].map((x, i) => <rect key={i} x={x} y={330} width={26} height={370} fill="#e2dccb" stroke={INK} strokeWidth={2.6}/>)}
      <rect x={520} y={318} width={880} height={22} fill="#e2dccb" stroke={INK} strokeWidth={2.6}/>
      <rect x={906} y={520} width={108} height={180} fill="#5d4630" stroke={INK} strokeWidth={3}/>
      {[620, 740, 1120, 1240].map((x, i) => <rect key={i} x={x} y={470} width={52} height={80} fill="#2e3440" stroke={INK} strokeWidth={2.4}/>)}
      {[180, 1620].map((x, i) => (
        <g key={i}>
          <path d={`M${x} 700 L${x} 520`} stroke={WOOD_D} strokeWidth={13} strokeLinecap="round"/>
          <circle cx={x} cy={452} r={86} fill="#4f7f3f" stroke={INK} strokeWidth={2.6}/>
          <circle cx={x - 52} cy={492} r={54} fill="#5d8f47"/>
          <circle cx={x + 52} cy={492} r={54} fill="#5d8f47"/>
        </g>
      ))}
      <path d="M-40 760 H620 M1300 760 H1960" stroke={WOOD_D} strokeWidth={8}/>
      {[80, 260, 440, 1400, 1580, 1760].map((x, i) => <path key={i} d={`M${x} 716 V800`} stroke={WOOD_D} strokeWidth={7}/>)}
      <path d="M700 1080 L880 706 L1040 706 L1220 1080" fill="#b3986c"/>
    </g>;
  }
  if (kind === 'border_pl') {
    // A partition border in the fields: one road, three posts of
    // three powers receding along it, flat land to the horizon.
    return <g>
      <rect x={-40} y={560} width={2000} height={140} fill="#a8b08a"/>
      <path d="M760 1080 L920 700 L1000 700 L1160 1080" fill="#b3986c"/>
      <path d="M920 700 L960 560 L980 560 L1000 700" fill="#bfa87c"/>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path key={i} d={`M${120 + i * 300} ${640 + (i % 2) * 26} q40 -14 84 0`} stroke="#5d7a35" strokeWidth={4} fill="none" opacity={0.6}/>
      ))}
      <g transform="translate(700,1010) scale(0.94)">
        <path d="M-17 0 L-14 -238 L0 -262 L14 -238 L17 0 Z" fill="#2b2b2b" stroke={INK} strokeWidth={3.2}/>
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-16 + i * 0.8} ${-52 - i * 48} L${16 - i * 0.8} ${-52 - i * 48} L${15 - i} ${-76 - i * 48} L${-15 + i} ${-76 - i * 48} Z`} fill={WHITE}/>)}
      </g>
      <g transform="translate(1240,990) scale(0.8)">
        <path d="M-17 0 L-14 -238 L0 -262 L14 -238 L17 0 Z" fill={RUS} stroke={INK} strokeWidth={3.2}/>
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-16 + i * 0.8} ${-52 - i * 48} L${16 - i * 0.8} ${-52 - i * 48} L${15 - i} ${-76 - i * 48} L${-15 + i} ${-76 - i * 48} Z`} fill="#2e6e3e"/>)}
      </g>
      <g transform="translate(985,760) scale(0.42)">
        <path d="M-17 0 L-14 -238 L0 -262 L14 -238 L17 0 Z" fill="#2b2b2b" stroke={INK} strokeWidth={3.2}/>
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-16 + i * 0.8} ${-52 - i * 48} L${16 - i * 0.8} ${-52 - i * 48} L${15 - i} ${-76 - i * 48} L${-15 + i} ${-76 - i * 48} Z`} fill={GOLD}/>)}
      </g>
    </g>;
  }
  if (kind === 'school_pl') {
    // A nineteenth-century Polish schoolroom: bench rows, a stove,
    // a wall map, books kept in Polish under three foreign crowns.
    return <g>
      <rect x={-40} y={0} width={2000} height={1080} fill="#6b5136"/>
      <rect x={-40} y={0} width={2000} height={700} fill="#86643f"/>
      <rect x={120} y={80} width={210} height={380} fill="#2e3440" stroke={INK} strokeWidth={3.2}/>
      <path d="M225 80 V460 M120 270 H330" stroke={INK} strokeWidth={2.8}/>
      <rect x={760} y={110} width={400} height={280} fill={PARCH} stroke={INK} strokeWidth={3.4}/>
      <path d="M820 320 L860 190 L940 160 L1040 190 L1090 300 L1000 350 L880 356 Z" fill={RED} opacity={0.75} stroke={INK} strokeWidth={2.6}/>
      <rect x={1420} y={150} width={300} height={420} fill="#3c342a" stroke={INK} strokeWidth={3.2}/>
      {[0, 1, 2, 3].map((r) => (
        <g key={r}>
          <rect x={1440} y={176 + r * 98} width={260} height={10} fill={WOOD_D}/>
          {Array.from({length: 6}, (_, i) => <rect key={i} x={1452 + i * 42} y={140 + r * 98} width={26} height={38} fill={[RED_D, '#4a5a6a', '#7a4a7d', '#8a6f4d'][((i + r) % 4)]} stroke={INK} strokeWidth={1.6}/>)}
        </g>
      ))}
      <rect x={520} y={470} width={90} height={230} fill="#3a3a3a" stroke={INK} strokeWidth={3}/>
      <path d="M565 470 L565 356" stroke="#2b2b2b" strokeWidth={16}/>
      <circle cx={565} cy={540} r={17} fill="#ff8a3a" opacity={0.85}/>
      {[240, 700, 1160].map((x, i) => (
        <g key={i}>
          <rect x={x} y={800} width={400} height={32} fill={WOOD} stroke={INK} strokeWidth={3}/>
          <path d={`M${x + 26} 832 L${x + 42} 908 M${x + 374} 832 L${x + 358} 908`} stroke={WOOD_D} strokeWidth={9}/>
          <rect x={x + 66} y={762} width={86} height={40} rx={4} fill={RED_D} stroke={INK} strokeWidth={2.4}/>
          <rect x={x + 226} y={762} width={86} height={40} rx={4} fill="#4a5a6a" stroke={INK} strokeWidth={2.4}/>
        </g>
      ))}
    </g>;
  }
  if (kind === 'treatyroom_pl') {
    // A treaty room in one of the three capitals: tall windows, a
    // long table (top y796) with three chairs behind it — the maps
    // and treaties rest ON the table (props authored at y798).
    return <g>
      <rect x={-40} y={0} width={2000} height={1080} fill="#4c4438"/>
      <rect x={-40} y={0} width={2000} height={700} fill="#5d5344"/>
      {[150, 500, 850, 1200, 1550].map((x, i) => (
        <g key={i}>
          <rect x={x} y={60} width={170} height={430} fill="#2e3440" stroke={INK} strokeWidth={3.2}/>
          <rect x={x} y={60} width={170} height={430} fill="#ffe9a8" opacity={0.13}/>
          <path d={`M${x + 85} 60 V490 M${x} 275 H${x + 170}`} stroke={INK} strokeWidth={2.8}/>
        </g>
      ))}
      {[430, 960, 1490].map((x, i) => (
        <g key={i}>
          <path d={`M${x - 56} 796 L${x - 44} 640 L${x + 44} 640 L${x + 56} 796 Z`} fill="#6e2a26" stroke={INK} strokeWidth={3}/>
          <rect x={x - 50} y={586} width={100} height={58} rx={10} fill="#8a2f2a" stroke={INK} strokeWidth={3}/>
        </g>
      ))}
      <rect x={240} y={796} width={1440} height={38} fill={WOOD} stroke={INK} strokeWidth={3.4}/>
      <path d="M290 834 L306 950 M1630 834 L1614 950" stroke={WOOD_D} strokeWidth={12}/>
      <path d="M960 120 L960 190" stroke={INK} strokeWidth={4}/>
      {[-70, 0, 70].map((dx, i) => <circle key={i} cx={960 + dx} cy={206} r={15} fill="#ffd98a" opacity={0.9}/>)}
    </g>;
  }
  if (kind === 'station_pl') {
    // Warsaw station, November 1918: the platform, a locomotive
    // at the right under the canopy, the city beyond — the return.
    return <g>
      <path d="M-40 240 L1960 240 L1960 330 L-40 330 Z" fill="#37474f"/>
      {[100, 500, 900, 1300, 1700].map((x, i) => <path key={i} d={`M${x} 330 L${x} 700`} stroke="#37474f" strokeWidth={14}/>)}
      <rect x={1120} y={430} width={640} height={190} rx={26} fill="#2b2b2b" stroke={INK} strokeWidth={3.4}/>
      <rect x={1650} y={356} width={90} height={120} fill="#2b2b2b" stroke={INK} strokeWidth={3.2}/>
      <path d="M1690 356 L1690 300" stroke="#2b2b2b" strokeWidth={20}/>
      <rect x={1180} y={470} width={90} height={60} fill="#ffd98a" stroke={INK} strokeWidth={2.6}/>
      <rect x={1300} y={470} width={90} height={60} fill="#ffd98a" stroke={INK} strokeWidth={2.6}/>
      {[1230, 1420, 1610].map((x, i) => <circle key={i} cx={x} cy={648} r={37} fill="#1f1f1f" stroke={INK} strokeWidth={3}/>)}
      <path d="M1560 430 Q1600 330 1700 316 Q1640 380 1652 430 Z" fill="#e8e4da" opacity={0.55}/>
      <rect x={120} y={420} width={300} height={280} fill="#a5875c" stroke={INK} strokeWidth={3.2}/>
      <path d="M104 420 L270 356 L436 420 Z" fill="#5d4630" stroke={INK} strokeWidth={3}/>
      {[160, 250, 330].map((x, i) => <rect key={i} x={x} y={480} width={44} height={64} fill="#2e3440" stroke={INK} strokeWidth={2.2}/>)}
      <path d="M-40 700 H1960" stroke={INK} strokeWidth={3.4}/>
      <path d="M-40 760 H1960 M-40 830 H1960" stroke={INK} strokeWidth={3} opacity={0.4}/>
    </g>;
  }
  if (kind === 'lab_pl') {
    // A Paris laboratory, 1898: long benches (top y796), shelves of
    // jars and glass, one tall window — the Curies' shed, kept plain.
    return <g>
      <rect x={-40} y={0} width={2000} height={1080} fill="#43403a"/>
      <rect x={-40} y={0} width={2000} height={700} fill="#554f45"/>
      <rect x={140} y={70} width={230} height={480} fill="#2e3440" stroke={INK} strokeWidth={3.2}/>
      <rect x={140} y={70} width={230} height={480} fill="#ffe9a8" opacity={0.12}/>
      <path d="M255 70 V550 M140 310 H370" stroke={INK} strokeWidth={2.8}/>
      <rect x={1180} y={120} width={560} height={400} fill="#3c342a" stroke={INK} strokeWidth={3.2}/>
      {[0, 1, 2].map((r) => (
        <g key={r}>
          <rect x={1200} y={166 + r * 118} width={520} height={10} fill={WOOD_D}/>
          {Array.from({length: 7}, (_, i) => (
            <g key={i}>
              <rect x={1222 + i * 72} y={118 + r * 118} width={34} height={50} rx={7} fill={i % 3 ? '#7d94a6' : '#8fae6a'} stroke={INK} strokeWidth={2} opacity={0.9}/>
              <rect x={1232 + i * 72} y={108 + r * 118} width={14} height={12} fill={WOOD_D} stroke={INK} strokeWidth={1.6}/>
            </g>
          ))}
        </g>
      ))}
      <rect x={300} y={796} width={1000} height={36} fill={WOOD} stroke={INK} strokeWidth={3.2}/>
      <path d="M340 832 L356 940 M1260 832 L1244 940" stroke={WOOD_D} strokeWidth={11}/>
      <rect x={520} y={742} width={120} height={56} rx={6} fill="#6e6250" stroke={INK} strokeWidth={2.6}/>
      <rect x={900} y={750} width={90} height={48} rx={6} fill="#54423a" stroke={INK} strokeWidth={2.6}/>
    </g>;
  }
  if (kind === 'gdansk_pl') {
    // Gdansk: the great Crane over the Motlawa, granaries along the
    // quay, the water band where the grain ships ride (694-790),
    // the quay below it where the porters stand.
    return <g>
      <rect x={-40} y={470} width={2000} height={224} fill="#8a7150"/>
      {[80, 300, 1180, 1420, 1660].map((x, i) => (
        <g key={i}>
          <rect x={x} y={520} width={170} height={174} fill={i % 2 ? '#a5875c' : '#977950'} stroke={INK} strokeWidth={3}/>
          <path d={`M${x - 8} 520 L${x + 85} 452 L${x + 178} 520 Z`} fill="#5d4630" stroke={INK} strokeWidth={2.8}/>
          {[0, 1, 2].map((r) => <rect key={r} x={x + 30 + r * 48} y={560} width={28} height={40} fill="#2e3440" stroke={INK} strokeWidth={2}/>)}
        </g>
      ))}
      <g>
        <path d="M560 694 L580 420 L760 420 L780 694 Z" fill="#6e5136" stroke={INK} strokeWidth={3.4}/>
        <path d="M580 420 L670 340 L760 420 Z" fill="#4a3826" stroke={INK} strokeWidth={3}/>
        <rect x={636} y={470} width={68} height={90} fill="#2e2620" stroke={INK} strokeWidth={2.6}/>
        <path d="M670 560 L670 660" stroke={INK} strokeWidth={5}/>
        <circle cx={670} cy={672} r={13} fill="none" stroke={INK} strokeWidth={4}/>
      </g>
      <rect x={-40} y={694} width={2000} height={96} fill="#3f7ea6"/>
      <path d="M-40 694 H1960" stroke="#bfe0f2" strokeWidth={5}/>
      {[724, 756].map((y, i) => <path key={i} d={`M-40 ${y} Q480 ${y - 12} 980 ${y} Q1480 ${y + 10} 1960 ${y}`} stroke="#2f6484" strokeWidth={4} fill="none" opacity={0.6}/>)}
      <rect x={-40} y={790} width={2000} height={290} fill="#9a8a68"/>
      <path d="M-40 790 H1960" stroke={INK} strokeWidth={3.4}/>
    </g>;
  }
  return null;
};
export const isPolandBg = (k: string): k is PolandBgKind => ['wawel_pl', 'sejm_pl', 'warsaw_pl', 'vienna_pl', 'grunwald_pl', 'manor_pl', 'border_pl', 'school_pl', 'treatyroom_pl', 'station_pl', 'lab_pl', 'gdansk_pl'].includes(k);
export const POLAND_GROUND: Partial<Record<PolandBgKind, string>> = {
  wawel_pl: '#7d9b5e', sejm_pl: '#5d4630', warsaw_pl: '#9096a0', vienna_pl: '#a8b08a',
  grunwald_pl: '#86bb5f', manor_pl: '#86bb5f', border_pl: '#a8b08a', school_pl: '#6b5136',
  treatyroom_pl: '#4c4438', station_pl: '#6e6250', lab_pl: '#43403a', gdansk_pl: '#9a8a68',
};
