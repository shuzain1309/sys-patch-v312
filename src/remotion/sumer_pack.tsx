import React from 'react';
import {INK} from './world';
import type {PropT} from './world';

// ── SUMER PACK (2026-12-01) ─────────────────────────────────────────────────
// For "Why the First Civilisation Vanished in 20 Minutes" (Sumer, to the
// 19th/20th-century rediscovery). Device: THE TABLET — the tablet_sum prop
// carries the story's state via p.t: 'tokens' (counting marks) → 'picture'
// (pictographs) → 'wedges' (full cuneiform) → 'epic' (the poem, gold edge)
// → 'silent' (cracked, grey, unread). Every backdrop paints a FULL-FRAME
// BASE first (sky gradient + its SUMER_GROUND colour to y1080) — the
// Alexander black-scene lesson. Placement realism is authored in the
// script: tablets and files rest ON desks, the reed boat sits IN the
// water bands of marsh_sum / river_sum, animals stand on the ground line.
//
// ANIMAL CONSTRUCTION (Bruce, 2026-12-01 — the flipped-stomach defect):
// every animal below is built the same verified way: legs are drawn
// FIRST as strokes rising into the body zone, then the body is ONE
// closed path filled solid, its outline running back → rump →
// underside → a belly curve that sags DOWNWARD (toward the ground)
// between the legs → chest → neck → head → back. The belly segment
// never arcs up into the body, the outline never crosses itself, and
// the body fill covers the leg tops, so the stomach is a solid part
// of the animal with no void. The three body paths were rasterised
// and column-checked before this pack shipped (see the production's
// hidden_files/build/animal_check.py + stills).

const CLAY = '#c9a06a', CLAY_D = '#a87f4f', BRICK = '#b59a6e', BRICK_D = '#8a7150';
const REED = '#6f9e4f', REED_DRY = '#cbb26a', WATER = '#3f7ea6', WATER_D = '#2f6484';
const GOLD = '#e8c14a', LAPIS = '#2b5fb4', WOOD = '#7a6248', WOOD_D = '#5d4630';
const WHITE = '#f2ead8', SAND = '#d9c49a', DARK = '#3a3230';

// ── shared scenery helpers ──────────────────────────────────────────────────
const Palm: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M0 0 Q12 -110 6 -205" stroke={WOOD_D} strokeWidth={11} fill="none" strokeLinecap="round"/>
    {[-72, -36, 0, 36, 72].map((a, i) => (
      <path key={i} d={`M6 -205 Q${a} -252 ${a * 1.7} -212`} stroke="#3e6e35" strokeWidth={8} fill="none" strokeLinecap="round"/>
    ))}
    <circle cx={-8} cy={-196} r={10} fill="#8a5a33"/>
    <circle cx={12} cy={-190} r={9} fill="#8a5a33"/>
  </g>
);
const ReedBed: React.FC<{x: number; y: number; s: number; c?: string}> = ({x, y, s, c}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[-46, -26, -6, 14, 34].map((dx, i) => (
      <path key={i} d={`M${dx} 0 Q${dx + 6} -88 ${dx + (i % 2 ? 14 : -8)} -138`} stroke={c ?? REED} strokeWidth={6} fill="none" strokeLinecap="round"/>
    ))}
    <ellipse cx={-20} cy={-140} rx={7} ry={16} fill={REED_DRY}/>
    <ellipse cx={22} cy={-132} rx={7} ry={15} fill={REED_DRY}/>
  </g>
);
const MudHouse: React.FC<{x: number; y: number; s: number; c?: string}> = ({x, y, s, c}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-95} y={-118} width={190} height={118} fill={c ?? BRICK} stroke={INK} strokeWidth={3}/>
    <rect x={-104} y={-132} width={208} height={16} fill={c ?? BRICK_D} stroke={INK} strokeWidth={2.6}/>
    <rect x={-16} y={-72} width={34} height={72} fill={WOOD_D} stroke={INK} strokeWidth={2.4}/>
    <rect x={44} y={-96} width={30} height={30} fill={DARK} stroke={INK} strokeWidth={2.2}/>
    <path d="M-95 -44 H95 M-95 -82 H95" stroke={INK} strokeWidth={1.4} opacity={0.25}/>
  </g>
);

// ── ANIMALS (solid-belly construction — see the header note) ───────────────
// Legs helper: two pairs of legs as INK-underlined strokes, tops at
// y=-98 (inside the body zone, covered by the body fill drawn after).
const Legs: React.FC<{coat: string; rear: number; front: number; w?: number}> = ({coat, rear, front, w}) => (
  <g>
    <path d={`M${rear} -98 L${rear - 4} -4 M${rear + 24} -98 L${rear + 26} -4 M${front} -98 L${front - 2} -4 M${front + 24} -98 L${front + 28} -4`} stroke={INK} strokeWidth={(w ?? 13) + 4} strokeLinecap="round"/>
    <path d={`M${rear} -98 L${rear - 4} -4 M${rear + 24} -98 L${rear + 26} -4 M${front} -98 L${front - 2} -4 M${front + 24} -98 L${front + 28} -4`} stroke={coat} strokeWidth={w ?? 13} strokeLinecap="round"/>
  </g>
);
// An ox of Sumer: heavy taurine bull, crescent horns, no zebu hump.
const Ox: React.FC<{coat: string}> = ({coat}) => (
  <g>
    <ellipse cx={0} cy={5} rx={150} ry={10} fill="#000" opacity={0.15}/>
    <Legs coat={coat} rear={-84} front={54} w={14}/>
    <path d="M-104 -128 Q-118 -96 -112 -48" stroke={coat} strokeWidth={9} fill="none" strokeLinecap="round"/>
    <path d="M-112 -52 L-104 -30 L-118 -28 Z" fill={DARK}/>
    <path d="M-106 -140 Q-60 -156 4 -154 Q58 -152 88 -138 Q104 -130 106 -114 L100 -92 Q96 -82 84 -80 Q40 -72 0 -74 Q-52 -76 -88 -84 Q-102 -88 -106 -104 Q-110 -124 -106 -140 Z" fill={coat} stroke={INK} strokeWidth={3.4}/>
    <path d="M92 -146 Q104 -168 128 -166 L150 -156 Q158 -152 154 -142 L146 -122 Q142 -112 128 -112 L104 -114 Q92 -128 92 -146 Z" fill={coat} stroke={INK} strokeWidth={3.2}/>
    <path d="M100 -164 Q92 -192 70 -198 M126 -168 Q128 -196 146 -204" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round"/>
    <path d="M94 -140 Q80 -146 74 -136 Q82 -128 96 -130 Z" fill={coat} stroke={INK} strokeWidth={2.4}/>
    <circle cx={126} cy={-140} r={4.4} fill={INK}/>
    <path d="M112 -112 Q118 -100 130 -100" stroke={INK} strokeWidth={2.6} fill="none"/>
  </g>
);
// A donkey: smaller, longer ears, a dark stripe along the back.
const Donkey: React.FC<{coat: string}> = ({coat}) => (
  <g>
    <ellipse cx={0} cy={5} rx={118} ry={9} fill="#000" opacity={0.15}/>
    <Legs coat={coat} rear={-66} front={42} w={10}/>
    <path d="M-88 -118 Q-100 -88 -96 -44" stroke={coat} strokeWidth={7} fill="none" strokeLinecap="round"/>
    <path d="M-96 -48 L-89 -28 L-102 -26 Z" fill={DARK}/>
    <path d="M-88 -126 Q-44 -140 8 -138 Q50 -136 74 -124 Q88 -116 89 -100 L84 -80 Q80 -71 68 -69 Q28 -62 0 -63 Q-44 -64 -74 -71 Q-86 -74 -89 -90 Q-92 -108 -88 -126 Z" fill={coat} stroke={INK} strokeWidth={3.2}/>
    <path d="M-84 -128 Q-30 -140 66 -126" stroke={DARK} strokeWidth={5} fill="none" opacity={0.55}/>
    <path d="M78 -132 Q88 -152 108 -152 L128 -144 Q135 -141 132 -132 L126 -114 Q122 -105 110 -105 L86 -106 Q76 -118 78 -132 Z" fill={coat} stroke={INK} strokeWidth={3}/>
    <path d="M86 -150 L82 -180 L94 -178 L98 -152 Z" fill={coat} stroke={INK} strokeWidth={2.4}/>
    <path d="M102 -152 L104 -182 L115 -178 L112 -150 Z" fill={coat} stroke={INK} strokeWidth={2.4}/>
    <circle cx={110} cy={-130} r={3.8} fill={INK}/>
  </g>
);
// A sheep: scalloped wool along the BACK only; the belly line is one
// smooth solid curve, exactly as the ox and the donkey.
const Sheep: React.FC<{coat: string; wool: string}> = ({coat, wool}) => (
  <g>
    <ellipse cx={0} cy={5} rx={104} ry={8} fill="#000" opacity={0.14}/>
    <Legs coat={coat} rear={-58} front={36} w={8}/>
    <path d="M-76 -112 Q-86 -84 -82 -46" stroke={coat} strokeWidth={6} fill="none" strokeLinecap="round"/>
    <path d="M-80 -116 Q-70 -130 -54 -126 Q-48 -140 -32 -136 Q-24 -148 -8 -143 Q2 -152 16 -144 Q30 -150 40 -138 Q56 -140 62 -126 Q76 -122 76 -106 L72 -84 Q68 -74 54 -72 Q16 -66 -16 -67 Q-52 -68 -70 -74 Q-80 -78 -82 -94 Q-84 -106 -80 -116 Z" fill={wool} stroke={INK} strokeWidth={3.2}/>
    <path d="M66 -118 Q76 -134 94 -132 L110 -124 Q116 -121 113 -112 L107 -96 Q103 -88 92 -88 L72 -90 Q64 -102 66 -118 Z" fill={coat} stroke={INK} strokeWidth={2.8}/>
    <path d="M74 -128 Q64 -134 58 -126 Q64 -118 76 -120 Z" fill={coat} stroke={INK} strokeWidth={2.2}/>
    <circle cx={94} cy={-114} r={3.4} fill={INK}/>
  </g>
);

// ── PROPS ───────────────────────────────────────────────────────────────────
export const SumerProp: React.FC<{p: PropT; f: number; d?: number; seed: string}> = ({p}) => {
  if (p.k === 'tablet_sum') {
    // THE DEVICE: a clay tablet on its low fired-clay stand. p.t states:
    // 'tokens' counting marks · 'picture' pictographs · 'wedges' full
    // cuneiform · 'epic' the poem (gold edge) · 'silent' cracked + grey.
    const silent = p.t === 'silent';
    const clay = silent ? '#8d8578' : CLAY;
    const clayD = silent ? '#6f695e' : CLAY_D;
    return <g>
      <ellipse cx={0} cy={5} rx={130} ry={9} fill="#000" opacity={0.16}/>
      <path d="M-78 0 L-58 -34 M78 0 L58 -34" stroke={clayD} strokeWidth={13} strokeLinecap="round"/>
      <rect x={-96} y={-196} width={192} height={168} rx={16} fill={clay} stroke={INK} strokeWidth={3.6}/>
      <rect x={-96} y={-196} width={192} height={168} rx={16} fill="none" stroke={clayD} strokeWidth={7}/>
      {p.t === 'epic' && <rect x={-96} y={-196} width={192} height={168} rx={16} fill="none" stroke={GOLD} strokeWidth={4}/>}
      {p.t === 'tokens' && <g fill={clayD} stroke={INK} strokeWidth={2}>
        <circle cx={-52} cy={-152} r={11}/><circle cx={-14} cy={-152} r={11}/><circle cx={24} cy={-152} r={11}/>
        <path d="M52 -164 L64 -140 L40 -140 Z"/><rect x={-58} y={-112} width={22} height={22} rx={5}/>
        <circle cx={6} cy={-101} r={11}/><path d="M44 -112 L56 -88 L32 -88 Z"/><rect x={-58} y={-66} width={22} height={22} rx={5}/>
      </g>}
      {p.t === 'picture' && <g stroke={INK} strokeWidth={2.6} fill="none">
        <path d="M-70 -158 Q-52 -172 -34 -158 Q-52 -146 -70 -158 Z"/><circle cx={-52} cy={-158} r={3.4} fill={INK}/>
        <path d="M8 -168 L8 -140 M-4 -154 L20 -154 M2 -168 Q14 -178 22 -166" />
        <path d="M52 -140 Q64 -168 76 -140 M58 -140 Q64 -156 70 -140"/>
        <path d="M-70 -108 Q-40 -96 -10 -108 M-70 -88 Q-40 -76 -10 -88"/>
        <path d="M30 -104 L62 -104 L54 -76 L38 -76 Z"/><path d="M38 -104 L38 -118 M54 -104 L54 -118"/>
      </g>}
      {(p.t === 'wedges' || p.t === 'epic') && <g stroke={INK} strokeWidth={2.4}>
        {[-162, -128, -94, -60].map((y, r) => (
          <g key={r}>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <path key={i} d={`M${-74 + i * 30} ${y} l7 10 l-13 0 Z`} fill={INK} opacity={0.75}/>
            ))}
            <line x1={-80} y1={y + 22} x2={80} y2={y + 22} stroke={clayD} strokeWidth={2}/>
          </g>
        ))}
      </g>}
      {silent && <g stroke={INK} strokeWidth={2.6} fill="none" opacity={0.7}>
        <path d="M-40 -196 L-18 -128 L-44 -60 L-26 -28"/>
        <path d="M38 -196 L22 -140 L48 -84"/>
      </g>}
    </g>;
  }
  if (p.k === 'tokens_sum') {
    // The counting kit that came before writing: a clay envelope
    // (bulla) split open, its tokens spilled on the ground before it.
    return <g>
      <ellipse cx={0} cy={5} rx={120} ry={9} fill="#000" opacity={0.15}/>
      <path d="M-34 -108 Q-76 -96 -74 -52 Q-72 -12 -30 0 L-16 0 Q-34 -50 -34 -108 Z" fill={CLAY} stroke={INK} strokeWidth={3.2}/>
      <path d="M34 -108 Q76 -96 74 -52 Q72 -12 30 0 L16 0 Q34 -50 34 -108 Z" fill={CLAY} stroke={INK} strokeWidth={3.2}/>
      <path d="M-34 -108 Q0 -122 34 -108 Q18 -88 0 -90 Q-18 -88 -34 -108 Z" fill={CLAY_D} stroke={INK} strokeWidth={3}/>
      <g fill={CLAY_D} stroke={INK} strokeWidth={2.2}>
        <circle cx={-58} cy={-8} r={11}/><circle cx={-22} cy={-6} r={9}/><circle cx={16} cy={-7} r={11}/>
        <path d="M48 -18 L60 4 L36 4 Z"/><rect x={62} y={-14} width={19} height={19} rx={4}/>
      </g>
      <g stroke={INK} strokeWidth={2} opacity={0.65}>
        <circle cx={-52} cy={-58} r={9} fill="none"/><path d="M28 -70 L38 -50 L18 -50 Z" fill="none"/>
      </g>
    </g>;
  }
  if (p.k === 'ziggurat_sum') {
    // The stepped terrace: three baked-brick tiers, triple stair to
    // the shrine on top. Grows well (grow from the base).
    return <g>
      <ellipse cx={0} cy={6} rx={300} ry={13} fill="#000" opacity={0.15}/>
      <path d="M-250 0 L-218 -78 L218 -78 L250 0 Z" fill={BRICK} stroke={INK} strokeWidth={3.4}/>
      <path d="M-168 -78 L-142 -152 L142 -152 L168 -78 Z" fill={BRICK} stroke={INK} strokeWidth={3.2}/>
      <path d="M-94 -152 L-74 -222 L74 -222 L94 -152 Z" fill={BRICK} stroke={INK} strokeWidth={3}/>
      <rect x={-44} y={-282} width={88} height={60} fill={WHITE} stroke={INK} strokeWidth={3.2}/>
      <path d="M-56 -282 L0 -308 L56 -282 Z" fill={BRICK_D} stroke={INK} strokeWidth={3}/>
      <rect x={-11} y={-262} width={22} height={40} fill={DARK}/>
      <path d="M-16 0 L0 -78 L16 0 Z" fill={BRICK_D} stroke={INK} strokeWidth={2.4}/>
      <path d="M-13 -78 L0 -152 L13 -78 Z" fill={BRICK_D} stroke={INK} strokeWidth={2.2}/>
      <path d="M-10 -152 L0 -222 L10 -152 Z" fill={BRICK_D} stroke={INK} strokeWidth={2}/>
      <path d="M-250 -26 H250 M-168 -104 H168 M-94 -178 H94" stroke={INK} strokeWidth={1.5} opacity={0.28}/>
      {[-196, -120, 120, 196].map((x, i) => <rect key={i} x={x} y={-58} width={15} height={24} fill={DARK} opacity={0.75}/>)}
    </g>;
  }
  if (p.k === 'reed_boat_sum') {
    // A mashuf: a long canoe of bound reeds, both ends rising. The
    // hull art spans y -64..+16 about the origin — author the origin
    // ON the water surface so the hull sits IN the water band.
    return <g>
      <path d="M-190 14 Q0 30 190 14" stroke={WATER_D} strokeWidth={5} fill="none" opacity={0.6}/>
      <path d="M-196 -34 Q-160 8 -96 14 L96 14 Q160 8 196 -34 L178 -44 Q150 -6 92 -2 L-92 -2 Q-150 -6 -178 -44 Z" fill={REED_DRY} stroke={INK} strokeWidth={3.2}/>
      <path d="M-150 -16 Q0 2 150 -16" stroke={INK} strokeWidth={2.2} fill="none" opacity={0.5}/>
      {[-140, -84, -28, 28, 84, 140].map((x, i) => (
        <path key={i} d={`M${x} -30 Q${x + 6} -8 ${x} 10`} stroke={WOOD_D} strokeWidth={5} fill="none"/>
      ))}
      <path d="M-196 -34 Q-208 -58 -188 -66 Q-176 -50 -178 -36 Z" fill={REED_DRY} stroke={INK} strokeWidth={2.6}/>
      <path d="M196 -34 Q208 -58 188 -66 Q176 -50 178 -36 Z" fill={REED_DRY} stroke={INK} strokeWidth={2.6}/>
    </g>;
  }
  if (p.k === 'ox_sum') return <Ox coat="#a5825c"/>;
  if (p.k === 'ox_white_sum') return <Ox coat="#ddd3bc"/>;
  if (p.k === 'donkey_sum') return <Donkey coat="#9a8d7c"/>;
  if (p.k === 'sheep_sum') return <Sheep coat="#8a715a" wool="#e6dcc4"/>;
  if (p.k === 'plough_sum') {
    // The seed plough: a yoked ox pair, the share biting a furrow.
    return <g>
      <path d="M-330 2 Q0 12 330 2" stroke={WOOD_D} strokeWidth={4} fill="none" opacity={0.55}/>
      {[-262, -88, 88, 262].map((x, i) => <path key={i} d={`M${x} 0 Q${x + 30} -12 ${x + 62} -2`} stroke={WOOD_D} strokeWidth={3.4} fill="none" opacity={0.45}/>)}
      <g transform="translate(-148,-4) scale(0.92)"><Ox coat="#a5825c"/></g>
      <g transform="translate(148,-4) scale(0.92)"><Ox coat="#977950"/></g>
      <path d="M-238 -128 L238 -128" stroke={WOOD_D} strokeWidth={9} strokeLinecap="round"/>
      <path d="M0 -126 L-58 -16" stroke={WOOD} strokeWidth={10} strokeLinecap="round"/>
      <path d="M-58 -16 L-88 0 L-52 2 Z" fill={DARK}/>
      <path d="M0 -126 L26 -196" stroke={WOOD} strokeWidth={8} strokeLinecap="round"/>
    </g>;
  }
  if (p.k === 'wagon_sum') {
    // A four-wheeled wagon of the Standard-of-Ur kind, ox-drawn.
    return <g>
      <g transform="translate(238,-4) scale(0.9)"><Ox coat="#a5825c"/></g>
      <path d="M118 -118 L-40 -104" stroke={WOOD_D} strokeWidth={8} strokeLinecap="round"/>
      <rect x={-268} y={-168} width={216} height={66} fill={WOOD} stroke={INK} strokeWidth={3.2}/>
      <rect x={-268} y={-182} width={216} height={16} fill={WOOD_D} stroke={INK} strokeWidth={2.6}/>
      <path d="M-252 -102 L-238 -34 M-84 -102 L-70 -34" stroke={WOOD_D} strokeWidth={7}/>
      {[-222, -116].map((x, i) => (
        <g key={i}>
          <circle cx={x} cy={-32} r={34} fill={WOOD_D} stroke={INK} strokeWidth={3.4}/>
          <circle cx={x} cy={-32} r={10} fill={WOOD} stroke={INK} strokeWidth={2.4}/>
          <path d={`M${x - 30} -32 H${x + 30} M${x} -62 V-2`} stroke={INK} strokeWidth={3}/>
        </g>
      ))}
      <g fill={CLAY}>
        <path d="M-238 -182 Q-226 -214 -202 -212 Q-186 -210 -188 -182 Z" stroke={INK} strokeWidth={2.6}/>
        <path d="M-168 -182 Q-156 -218 -130 -215 Q-114 -212 -118 -182 Z" stroke={INK} strokeWidth={2.6}/>
      </g>
    </g>;
  }
  if (p.k === 'seal_sum') {
    // A cylinder seal and the strip of clay it has rolled: the same
    // little scene repeated along the strip, in reverse.
    return <g>
      <ellipse cx={0} cy={5} rx={170} ry={9} fill="#000" opacity={0.14}/>
      <rect x={-168} y={-58} width={212} height={62} rx={8} fill={CLAY} stroke={INK} strokeWidth={3}/>
      <g stroke={INK} strokeWidth={2.2} fill="none" opacity={0.8}>
        {[-140, -88, -36].map((x, i) => (
          <g key={i}>
            <path d={`M${x} -14 L${x} -38 M${x} -38 L${x + 10} -30 M${x} -24 L${x + 12} -20`}/>
            <circle cx={x + 22} cy={-40} r={6}/>
            <path d={`M${x + 16} -14 L${x + 26} -32 L${x + 34} -14`}/>
          </g>
        ))}
      </g>
      <g transform="translate(96,-30)">
        <rect x={-24} y={-52} width={48} height={104} rx={20} fill={LAPIS} stroke={INK} strokeWidth={3.2}/>
        <rect x={-24} y={-52} width={48} height={16} rx={8} fill={GOLD} stroke={INK} strokeWidth={2.2}/>
        <rect x={-24} y={36} width={48} height={16} rx={8} fill={GOLD} stroke={INK} strokeWidth={2.2}/>
        <g stroke={WHITE} strokeWidth={2} fill="none" opacity={0.85}>
          <path d="M-8 22 L-8 -18 M-8 -18 L2 -10 M-8 -4 L4 0"/>
          <circle cx={10} cy={-24} r={4.4}/>
        </g>
      </g>
    </g>;
  }
  if (p.k === 'lyre_sum') {
    // The bull-headed lyre of the Royal Cemetery: a golden bull's
    // head over a tall soundbox, lapis beard, shell inlay strip.
    return <g>
      <ellipse cx={0} cy={5} rx={110} ry={9} fill="#000" opacity={0.15}/>
      <path d="M-52 0 L-44 -150 M52 0 L44 -150" stroke={WOOD_D} strokeWidth={11} strokeLinecap="round"/>
      <rect x={-58} y={-196} width={116} height={52} fill={WOOD} stroke={INK} strokeWidth={3.2}/>
      <g fill={WHITE} stroke={INK} strokeWidth={2}>
        <rect x={-48} y={-188} width={26} height={36}/><rect x={-13} y={-188} width={26} height={36}/><rect x={22} y={-188} width={26} height={36}/>
      </g>
      <path d="M-30 -196 Q-40 -252 -16 -268 L-6 -244 Q-22 -238 -18 -214 Z" fill={GOLD} stroke={INK} strokeWidth={3}/>
      <path d="M30 -196 Q40 -252 16 -268 L6 -244 Q22 -238 18 -214 Z" fill={GOLD} stroke={INK} strokeWidth={3}/>
      <path d="M-26 -206 Q0 -224 26 -206 L20 -168 Q0 -158 -20 -168 Z" fill={GOLD} stroke={INK} strokeWidth={3.2}/>
      <circle cx={-11} cy={-190} r={4} fill={INK}/><circle cx={11} cy={-190} r={4} fill={INK}/>
      <path d="M-14 -166 Q0 -138 14 -166 L10 -128 Q0 -120 -10 -128 Z" fill={LAPIS} stroke={INK} strokeWidth={2.6}/>
      {[-148, -128, -108].map((y, i) => <line key={i} x1={-40} y1={y} x2={40} y2={y} stroke={GOLD} strokeWidth={2.4}/>)}
    </g>;
  }
  if (p.k === 'granary_sum') {
    // A domed mud granary: the city's savings account in clay.
    return <g>
      <ellipse cx={0} cy={5} rx={130} ry={9} fill="#000" opacity={0.15}/>
      <path d="M-92 0 L-92 -96 Q-92 -178 0 -186 Q92 -178 92 -96 L92 0 Z" fill={BRICK} stroke={INK} strokeWidth={3.4}/>
      <path d="M-92 -52 H92 M-84 -104 H84 M-60 -148 H60" stroke={INK} strokeWidth={1.6} opacity={0.3}/>
      <rect x={-17} y={-56} width={34} height={56} fill={WOOD_D} stroke={INK} strokeWidth={2.6}/>
      <path d="M-30 -186 Q0 -214 30 -186 Q0 -172 -30 -186 Z" fill={REED_DRY} stroke={INK} strokeWidth={2.6}/>
      <path d="M-128 0 Q-118 -26 -96 -30 L-96 0 Z" fill={CLAY} stroke={INK} strokeWidth={2.6}/>
    </g>;
  }
  if (p.k === 'reed_hut_sum') {
    // A marsh house of bound reeds, arched like the mudhif still
    // built in the southern marshes today.
    return <g>
      <ellipse cx={0} cy={5} rx={190} ry={10} fill="#000" opacity={0.14}/>
      <path d="M-168 0 Q-168 -168 0 -184 Q168 -168 168 0 Z" fill={REED_DRY} stroke={INK} strokeWidth={3.4}/>
      {[-120, -60, 0, 60, 120].map((x, i) => (
        <path key={i} d={`M${x} 0 Q${x * 0.82} -150 ${x * 0.35} -178`} stroke={INK} strokeWidth={2} fill="none" opacity={0.35}/>
      ))}
      <path d="M-168 -52 Q0 -86 168 -52" stroke={INK} strokeWidth={2.2} fill="none" opacity={0.4}/>
      <path d="M-168 -108 Q0 -140 168 -108" stroke={INK} strokeWidth={2.2} fill="none" opacity={0.4}/>
      <rect x={-26} y={-92} width={52} height={92} fill={DARK} stroke={INK} strokeWidth={2.6}/>
    </g>;
  }
  if (p.k === 'palm_sum') return <Palm x={0} y={0} s={1.15}/>;
  return null;
};
export const SUMER_PROPS = ['tablet_sum', 'tokens_sum', 'ziggurat_sum', 'reed_boat_sum', 'ox_sum', 'ox_white_sum', 'donkey_sum', 'sheep_sum', 'plough_sum', 'wagon_sum', 'seal_sum', 'lyre_sum', 'granary_sum', 'reed_hut_sum', 'palm_sum'];
export const isSumerProp = (k: string) => SUMER_PROPS.includes(k);

// ── BACKDROPS ───────────────────────────────────────────────────────────────
// FULL-FRAME BASE first (the Alexander lesson): sky gradient y 0-700,
// the backdrop's SUMER_GROUND colour y 700-1080, scenery on top.
// WATER BANDS (vessels sit IN these, hulls at the surface line):
// marsh_sum — mud bank y 740-806, water y 806-1080, surface 806
// (boat origin y≈838); river_sum — water y 640-1080, surface 640
// (boat origin y≈800), quay strip along the bottom edge y 980-1080
// (figures stand on it at y≈1005, water behind them).
export type SumerBgKind = 'marsh_sum' | 'fields_sum' | 'uruk_sum' | 'zigplain_sum' | 'temple_sum' | 'edubba_sum' | 'river_sum' | 'ruins_sum' | 'dig_sum' | 'museum_sum';
export const SumerBg: React.FC<{bg: SumerBgKind; f: number; cx: number; seed: string}> = (props) => (
  <g>
    <defs>
      <linearGradient id="sum-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#7ba3cf"/>
        <stop offset="100%" stopColor="#eee0ba"/>
      </linearGradient>
    </defs>
    <rect x={-40} y={0} width={2000} height={700} fill="url(#sum-sky)"/>
    <rect x={-40} y={700} width={2000} height={380} fill={SUMER_GROUND[props.bg] ?? '#a08a5e'}/>
    <SumerArt {...props}/>
  </g>
);
const SumerArt: React.FC<{bg: SumerBgKind; f: number; cx: number; seed: string}> = ({bg: kind}) => {
  if (kind === 'marsh_sum') {
    // The southern marshes where the two rivers slow: reed beds,
    // arched reed houses, and a foreground of open water.
    return <g>
      <rect x={-40} y={560} width={2000} height={150} fill="#7d9b6a"/>
      <path d="M-40 640 Q480 610 980 636 Q1480 660 1960 632 L1960 720 L-40 720 Z" fill={WATER} opacity={0.75}/>
      <ReedBed x={240} y={700} s={1.5}/><ReedBed x={560} y={712} s={1.2}/><ReedBed x={1420} y={706} s={1.4}/><ReedBed x={1700} y={716} s={1.1}/>
      <g transform="translate(880,706) scale(0.94)">
        <path d="M-168 0 Q-168 -168 0 -184 Q168 -168 168 0 Z" fill={REED_DRY} stroke={INK} strokeWidth={3.4}/>
        {[-120, -60, 0, 60, 120].map((x, i) => <path key={i} d={`M${x} 0 Q${x * 0.82} -150 ${x * 0.35} -178`} stroke={INK} strokeWidth={2} fill="none" opacity={0.35}/>)}
        <rect x={-26} y={-92} width={52} height={92} fill={DARK} stroke={INK} strokeWidth={2.6}/>
      </g>
      <g transform="translate(1180,712) scale(0.66)">
        <path d="M-168 0 Q-168 -168 0 -184 Q168 -168 168 0 Z" fill={REED_DRY} stroke={INK} strokeWidth={3.4}/>
        <rect x={-26} y={-92} width={52} height={92} fill={DARK} stroke={INK} strokeWidth={2.6}/>
      </g>
      <Palm x={120} y={712} s={0.95}/><Palm x={1820} y={718} s={0.85}/>
      <rect x={-40} y={740} width={2000} height={66} fill="#7a6a48"/>
      <path d="M-40 806 H1960" stroke={INK} strokeWidth={3}/>
      <rect x={-40} y={806} width={2000} height={274} fill={WATER}/>
      <path d="M-40 806 H1960" stroke="#bfe0f2" strokeWidth={4}/>
      {[860, 920, 990].map((y, i) => <path key={i} d={`M-40 ${y} Q480 ${y - 16} 980 ${y} Q1480 ${y + 14} 1960 ${y}`} stroke={WATER_D} strokeWidth={4} fill="none" opacity={0.65}/>)}
      <ReedBed x={90} y={880} s={0.8}/><ReedBed x={1830} y={920} s={0.9}/>
    </g>;
  }
  if (kind === 'fields_sum') {
    // The watered plain: canal grid, green barley blocks, palms, and
    // a city with its ziggurat on the horizon.
    return <g>
      <rect x={-40} y={520} width={2000} height={180} fill="#c9b183"/>
      <g opacity={0.85}>
        <rect x={1180} y={470} width={420} height={150} fill={BRICK}/>
        <path d="M1240 470 L1266 408 L1350 408 L1376 470 Z" fill={BRICK_D}/>
        <rect x={1282} y={366} width={52} height={42} fill={WHITE} stroke={INK} strokeWidth={2}/>
        <MudHouse x={1120} y={622} s={0.62}/><MudHouse x={1660} y={626} s={0.7}/>
      </g>
      <path d="M-40 760 L1960 712 L1960 756 L-40 806 Z" fill={WATER}/>
      <path d="M560 700 L700 1080 L772 1080 L646 700 Z" fill={WATER}/>
      <path d="M1300 700 L1240 1080 L1312 1080 L1380 700 Z" fill={WATER_D}/>
      {[716, 790, 880, 990].map((y, i) => <path key={i} d={`M-40 ${y} H1960`} stroke="#5d7a35" strokeWidth={3} opacity={0.5}/>)}
      <path d="M-40 850 Q600 830 1240 856 M-40 950 Q700 928 1960 956" stroke="#4d662c" strokeWidth={3.4} fill="none" opacity={0.55}/>
      <Palm x={300} y={790} s={1.05}/><Palm x={920} y={760} s={0.9}/><Palm x={1560} y={800} s={1.1}/><Palm x={1760} y={900} s={0.95}/>
    </g>;
  }
  if (kind === 'uruk_sum') {
    // Uruk: the great wall, towers and a gate, house roofs behind it,
    // the Eanna terrace rising at the left.
    return <g>
      <g>
        <path d="M60 640 L96 470 L330 470 L366 640 Z" fill={BRICK}/>
        <path d="M120 470 L142 396 L284 396 L306 470 Z" fill={BRICK_D}/>
        <rect x={188} y={344} width={50} height={52} fill={WHITE} stroke={INK} strokeWidth={2.4}/>
        <path d="M176 344 L213 318 L250 344 Z" fill={BRICK_D} stroke={INK} strokeWidth={2.2}/>
      </g>
      <MudHouse x={560} y={560} s={0.85}/><MudHouse x={820} y={545} s={0.95}/><MudHouse x={1120} y={552} s={0.8}/><MudHouse x={1420} y={548} s={0.9}/><MudHouse x={1700} y={558} s={0.78}/>
      <rect x={-40} y={560} width={2000} height={140} fill={BRICK_D} stroke={INK} strokeWidth={3.4}/>
      {[300, 700, 1080, 1460, 1800].map((x, i) => (
        <g key={i}>
          <rect x={x - 42} y={492} width={84} height={208} fill={BRICK} stroke={INK} strokeWidth={3}/>
          <path d={`M${x - 52} 492 H${x + 52} M${x - 52} 492 L${x} 462 L${x + 52} 492`} stroke={INK} strokeWidth={3} fill={BRICK}/>
          <rect x={x - 9} y={540} width={18} height={34} fill={DARK}/>
        </g>
      ))}
      <path d="M880 700 L896 596 Q960 566 1024 596 L1040 700 Z" fill="#5d4630" stroke={INK} strokeWidth={3.2}/>
      <path d="M-40 700 H1960" stroke={INK} strokeWidth={3}/>
      <path d="M700 1080 L900 706 L1030 706 L1230 1080" fill="#b3986c"/>
      <path d="M880 1080 L946 706 M1050 1080 L986 706" stroke={INK} strokeWidth={2.4} opacity={0.4}/>
    </g>;
  }
  if (kind === 'zigplain_sum') {
    // Ur: the Great Ziggurat on its plain, precinct wall, palms.
    return <g>
      <rect x={-40} y={600} width={2000} height={100} fill="#c4ab7d"/>
      <g transform="translate(660,690)">
        <path d="M-330 0 L-286 -104 L286 -104 L330 0 Z" fill={BRICK} stroke={INK} strokeWidth={3.6}/>
        <path d="M-222 -104 L-188 -204 L188 -204 L222 -104 Z" fill={BRICK} stroke={INK} strokeWidth={3.4}/>
        <path d="M-126 -204 L-100 -298 L100 -298 L126 -204 Z" fill={BRICK} stroke={INK} strokeWidth={3.2}/>
        <rect x={-58} y={-376} width={116} height={78} fill={WHITE} stroke={INK} strokeWidth={3.4}/>
        <path d="M-72 -376 L0 -410 L72 -376 Z" fill={BRICK_D} stroke={INK} strokeWidth={3}/>
        <rect x={-14} y={-346} width={28} height={52} fill={DARK}/>
        <path d="M-20 0 L0 -104 L20 0 Z M-15 -104 L0 -204 L15 -104 Z M-11 -204 L0 -298 L11 -204 Z" fill={BRICK_D} stroke={INK} strokeWidth={2.2}/>
        <path d="M-330 -34 H330 M-222 -138 H222 M-126 -238 H126" stroke={INK} strokeWidth={1.6} opacity={0.3}/>
      </g>
      <rect x={-40} y={676} width={2000} height={26} fill={BRICK_D}/>
      {[120, 420, 1560, 1840].map((x, i) => <rect key={i} x={x} y={622} width={54} height={80} fill={BRICK} stroke={INK} strokeWidth={2.6}/>)}
      <Palm x={240} y={760} s={1.1}/><Palm x={1420} y={780} s={1.15}/><Palm x={1700} y={730} s={0.9}/>
      <path d="M760 1080 L900 706 L1030 706 L1180 1080" fill="#b3986c"/>
    </g>;
  }
  if (kind === 'temple_sum') {
    // A temple courtyard: recessed-niche facade, altar, offerings.
    return <g>
      <rect x={-40} y={330} width={2000} height={370} fill={BRICK} stroke={INK} strokeWidth={3.6}/>
      {[140, 420, 700, 980, 1260, 1540].map((x, i) => (
        <g key={i}>
          <rect x={x} y={386} width={120} height={314} fill={BRICK_D}/>
          <rect x={x + 18} y={404} width={84} height={296} fill={BRICK}/>
          <rect x={x + 36} y={422} width={48} height={278} fill={i === 3 ? DARK : BRICK_D}/>
        </g>
      ))}
      <rect x={-40} y={300} width={2000} height={34} fill={BRICK_D} stroke={INK} strokeWidth={3}/>
      <path d="M820 700 L848 596 L1072 596 L1100 700 Z" fill={SAND} stroke={INK} strokeWidth={3.2}/>
      <rect x={836} y={566} width={248} height={32} fill={SAND} stroke={INK} strokeWidth={3}/>
      <path d="M960 566 Q946 522 960 486 Q974 522 960 566 Z" fill="#ff8a3a" stroke={INK} strokeWidth={2.4}/>
      <path d="M470 700 L486 622 L574 622 L590 700 Z" fill={CLAY} stroke={INK} strokeWidth={2.8}/>
      <path d="M1330 700 L1346 622 L1434 622 L1450 700 Z" fill={CLAY} stroke={INK} strokeWidth={2.8}/>
      <circle cx={530} cy={606} r={17} fill={GOLD} stroke={INK} strokeWidth={2.2}/>
      <circle cx={1390} cy={606} r={17} fill={GOLD} stroke={INK} strokeWidth={2.2}/>
    </g>;
  }

  if (kind === 'edubba_sum') {
    // The tablet house: benches, tablet baskets, shelves of tablets.
    return <g>
      <rect x={-40} y={0} width={2000} height={1080} fill="#6d5136"/>
      <rect x={-40} y={0} width={2000} height={700} fill="#86643f"/>
      {[300, 700, 1100, 1500].map((x, i) => (
        <g key={i}>
          <path d={`M${x} 60 L${x + 90} 60 L${x + 130} 700 L${x - 40} 700 Z`} fill="#ffe9a8" opacity={0.13}/>
          <rect x={x} y={60} width={90} height={210} fill={DARK}/>
          <rect x={x} y={60} width={90} height={210} fill="none" stroke={INK} strokeWidth={3}/>
        </g>
      ))}
      <rect x={1300} y={330} width={480} height={220} fill={BRICK_D} stroke={INK} strokeWidth={3}/>
      {[0, 1, 2, 3].map((r) => (
        <g key={r}>
          <rect x={1320} y={356 + r * 50} width={440} height={10} fill={WOOD_D}/>
          {Array.from({length: 9}, (_, i) => <rect key={i} x={1332 + i * 48} y={330 + r * 50} width={30} height={28} fill={CLAY} stroke={INK} strokeWidth={1.8}/>)}
        </g>
      ))}
      {[260, 800, 1240].map((x, i) => (
        <g key={i}>
          <rect x={x} y={790} width={380} height={34} fill={WOOD} stroke={INK} strokeWidth={3}/>
          <path d={`M${x + 24} 824 L${x + 40} 900 M${x + 356} 824 L${x + 340} 900`} stroke={WOOD_D} strokeWidth={9}/>
          <rect x={x + 60} y={736} width={104} height={56} rx={8} fill={CLAY} stroke={INK} strokeWidth={2.6}/>
          <rect x={x + 210} y={736} width={104} height={56} rx={8} fill={CLAY_D} stroke={INK} strokeWidth={2.6}/>
        </g>
      ))}
      {[120, 620, 1560].map((x, i) => (
        <g key={i}>
          <path d={`M${x} 900 L${x + 16} 800 L${x + 124} 800 L${x + 140} 900 Z`} fill={REED_DRY} stroke={INK} strokeWidth={2.8}/>
          <rect x={x + 34} y={762} width={72} height={44} rx={7} fill={CLAY} stroke={INK} strokeWidth={2.4}/>
        </g>
      ))}
    </g>;
  }
  if (kind === 'river_sum') {
    // The river at a city landing: far bank above, open water, and a
    // stone quay along the bottom edge of the frame.
    return <g>
      <rect x={-40} y={470} width={2000} height={170} fill="#8fae6a"/>
      <MudHouse x={330} y={640} s={0.8}/><MudHouse x={700} y={632} s={0.95}/><MudHouse x={1560} y={636} s={0.85}/>
      <Palm x={120} y={640} s={1}/><Palm x={1080} y={636} s={0.9}/><Palm x={1800} y={642} s={1.05}/>
      <rect x={-40} y={640} width={2000} height={440} fill={WATER}/>
      <path d="M-40 640 H1960" stroke="#bfe0f2" strokeWidth={5}/>
      {[716, 790, 866].map((y, i) => <path key={i} d={`M-40 ${y} Q480 ${y - 15} 980 ${y} Q1480 ${y + 13} 1960 ${y}`} stroke={WATER_D} strokeWidth={4.4} fill="none" opacity={0.6}/>)}
      <rect x={-40} y={980} width={2000} height={100} fill="#9a8a68"/>
      <path d="M-40 980 H1960" stroke={INK} strokeWidth={3.4}/>
      {[200, 620, 1040, 1460].map((x, i) => <path key={i} d={`M${x} 980 V1080`} stroke={INK} strokeWidth={2.2} opacity={0.4}/>)}
      <path d="M420 980 L420 928 M1500 980 L1500 928" stroke={WOOD_D} strokeWidth={10}/>
    </g>;
  }
  if (kind === 'ruins_sum') {
    // The forgotten city: wall stubs, fallen drums, drifting sand.
    return <g>
      <rect x={-40} y={560} width={2000} height={140} fill="#cbb384"/>
      <path d="M120 700 L150 520 L430 520 L452 700 Z" fill={BRICK} stroke={INK} strokeWidth={3.2}/>
      <path d="M150 520 L210 520 L196 612 L164 612 Z" fill="#cbb384"/>
      <path d="M1180 700 L1206 470 L1470 470 L1496 700 Z" fill={BRICK_D} stroke={INK} strokeWidth={3.2}/>
      <path d="M1240 470 L1300 380 L1366 470 Z" fill={BRICK} stroke={INK} strokeWidth={3}/>
      {[560, 660, 760].map((x, i) => (
        <g key={i} transform={`rotate(${i * 7 - 6} ${x} 950)`}>
          <rect x={x - 44} y={918} width={88} height={58} rx={26} fill={SAND} stroke={INK} strokeWidth={3}/>
        </g>
      ))}
      <g transform="translate(1560,930)">
        <path d="M-66 0 Q-78 -84 -30 -108 Q30 -124 58 -84 Q78 -40 62 0 Z" fill={SAND} stroke={INK} strokeWidth={3.2}/>
        <circle cx={-16} cy={-64} r={5} fill={INK}/><circle cx={26} cy={-70} r={5} fill={INK}/>
        <path d="M-30 -108 Q0 -140 44 -114" stroke={INK} strokeWidth={3.4} fill="none"/>
      </g>
      <path d="M-40 900 Q500 850 1000 896 Q1500 936 1960 884 L1960 1080 L-40 1080 Z" fill="#d9c49a"/>
      <path d="M-40 990 Q600 950 1960 1000" stroke={INK} strokeWidth={2.4} fill="none" opacity={0.35}/>
    </g>;
  }
  if (kind === 'dig_sum') {
    // An excavation in the 1920s: stepped trenches, spoil heaps,
    // tents, and the slow reveal of the buried city.
    return <g>
      <rect x={-40} y={520} width={2000} height={180} fill="#cbb384"/>
      <g transform="translate(1640,690) scale(0.9)">
        <path d="M-150 0 L0 -120 L150 0 Z" fill="#e8e0cc" stroke={INK} strokeWidth={3.2}/>
        <path d="M0 -120 L0 0" stroke={INK} strokeWidth={2.4}/>
        <path d="M-40 0 L0 -58 L40 0" fill={DARK}/>
      </g>
      <g>
        <rect x={180} y={620} width={1060} height={90} fill="#b3986c" stroke={INK} strokeWidth={3}/>
        <rect x={280} y={710} width={860} height={90} fill="#a5875c" stroke={INK} strokeWidth={3}/>
        <rect x={380} y={800} width={660} height={90} fill="#977950" stroke={INK} strokeWidth={3}/>
        <rect x={470} y={890} width={480} height={100} fill="#8a6c44" stroke={INK} strokeWidth={3}/>
        <path d="M560 990 L574 906 L700 906 L714 990 Z" fill={BRICK} stroke={INK} strokeWidth={2.6}/>
        <path d="M760 990 L772 912 L872 912 L886 990 Z" fill={BRICK_D} stroke={INK} strokeWidth={2.6}/>
      </g>
      <path d="M60 1080 Q140 920 300 906 Q430 920 470 1080 Z" fill="#b3986c" stroke={INK} strokeWidth={3}/>
      <path d="M1330 1080 Q1400 950 1540 940 Q1660 952 1700 1080 Z" fill="#a5875c" stroke={INK} strokeWidth={3}/>
      <path d="M1240 990 L1330 990 L1316 922 L1254 922 Z" fill={WOOD} stroke={INK} strokeWidth={2.8}/>
      <circle cx={1286} cy={1006} r={19} fill={WOOD_D} stroke={INK} strokeWidth={2.6}/>
      <path d="M1296 936 L1360 886" stroke={WOOD_D} strokeWidth={7} strokeLinecap="round"/>
    </g>;
  }
  if (kind === 'museum_sum') {
    // A museum room in London: tall windows, one long table, and
    // cabinets of tablets waiting to be read.
    return <g>
      <rect x={-40} y={0} width={2000} height={1080} fill="#4c4438"/>
      <rect x={-40} y={0} width={2000} height={700} fill="#5d5344"/>
      {[120, 420].map((x, i) => (
        <g key={i}>
          <path d={`M${x} 70 L${x + 190} 70 L${x + 260} 700 L${x - 70} 700 Z`} fill="#ffe9a8" opacity={0.1}/>
          <rect x={x} y={70} width={190} height={470} fill="#2e3440" stroke={INK} strokeWidth={3.4}/>
          <path d={`M${x + 95} 70 V540 M${x} 305 H${x + 190}`} stroke={INK} strokeWidth={3}/>
          <rect x={x} y={70} width={190} height={470} fill="#aebfd4" opacity={0.24}/>
        </g>
      ))}
      <rect x={1300} y={120} width={520} height={480} fill="#3c342a" stroke={INK} strokeWidth={3.4}/>
      {[0, 1, 2, 3, 4].map((r) => (
        <g key={r}>
          <rect x={1324} y={146 + r * 92} width={472} height={66} fill="#4c4132" stroke={INK} strokeWidth={2.2}/>
          {Array.from({length: 7}, (_, i) => <rect key={i} x={1340 + i * 64} y={158 + r * 92} width={44} height={42} rx={5} fill={CLAY} stroke={INK} strokeWidth={1.8}/>)}
        </g>
      ))}
      <rect x={380} y={796} width={900} height={36} fill={WOOD} stroke={INK} strokeWidth={3.2}/>
      <path d="M420 832 L436 940 M1240 832 L1224 940" stroke={WOOD_D} strokeWidth={11}/>
      <rect x={520} y={742} width={110} height={56} rx={8} fill={CLAY} stroke={INK} strokeWidth={2.6}/>
      <rect x={700} y={742} width={110} height={56} rx={8} fill={CLAY_D} stroke={INK} strokeWidth={2.6}/>
      <rect x={880} y={742} width={110} height={56} rx={8} fill={CLAY} stroke={INK} strokeWidth={2.6}/>
      <path d="M1060 796 L1086 700 L1130 700 L1142 796 Z" fill={DARK}/>
      <circle cx={1108} cy={686} r={17} fill="#ffd98a"/>
    </g>;
  }
  return null;
};
export const isSumerBg = (k: string): k is SumerBgKind => ['marsh_sum', 'fields_sum', 'uruk_sum', 'zigplain_sum', 'temple_sum', 'edubba_sum', 'river_sum', 'ruins_sum', 'dig_sum', 'museum_sum'].includes(k);
export const SUMER_GROUND: Partial<Record<SumerBgKind, string>> = {
  marsh_sum: '#7a6a48', fields_sum: '#6f9e4f', uruk_sum: '#a08a5e', zigplain_sum: '#cbb384',
  temple_sum: '#b3a077', edubba_sum: '#6d5136', river_sum: '#3f7ea6', ruins_sum: '#cbb384',
  dig_sum: '#bfa87c', museum_sum: '#4c4438',
};
