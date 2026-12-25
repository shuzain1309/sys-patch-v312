import React from 'react';
import {INK} from './world';
import type {PropT} from './world';

// ── CHINA PACK (2026-12-25) ──────────────────────────────────────────────
// For "How Did China Keep Rebuilding Itself for 5,000 Years?" Device: THE
// PHOENIX (phoenix_cn states: qin / han / tang / song / yuan / ming /
// qing / republic / today) — a stylised China board with a phoenix rising
// from ashes; each dynasty's banner falls, today's flies. Colours:
// imperial red #b03a2e, gold #e8c14a, jade #3a7d6b, loess #c9a15a,
// river blue #2f6f9e, paper #f2ead8.
// Every backdrop paints a FULL-FRAME BASE first (sky + CHINA_GROUND to
// y1080). river_cn keeps its water band low with a bank for actors/props.

const RED = '#b03a2e', RED_D = '#7e281e', GOLD = '#e8c14a', GOLD_D = '#c9972e';
const JADE = '#3a7d6b', JADE_D = '#26584a', LOESS = '#c9a15a', LOESS_D = '#9a7a3e';
const BLUE = '#2f6f9e', BLUE_D = '#1f4f73', PAPER = '#f2ead8', BLACK = '#2b2b30';
const STONE = '#b8a888', STONE_D = '#8a7a5c', WOOD = '#7a6248', WOOD_D = '#5d4630';
const TERRA = '#b0703f', TERRA_D = '#8a5328', RICE = '#8fbf5a';

const DYNASTY: Record<string, {c: string; label: string}> = {
  qin: {c: BLACK, label: 'QIN'}, han: {c: RED, label: 'HAN'},
  tang: {c: '#8e2a3a', label: 'TANG'}, song: {c: JADE, label: 'SONG'},
  yuan: {c: '#33516e', label: 'YUAN'}, ming: {c: '#a03a2a', label: 'MING'},
  qing: {c: '#c9972e', label: 'QING'}, republic: {c: '#2b4a8e', label: 'REPUBLIC'},
  today: {c: '#c0392b', label: 'CHINA TODAY'},
};

const Pine: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g>
    <path d={`M${x} ${y} q${10 * s} ${-70 * s} ${-4 * s} ${-130 * s}`} stroke={WOOD_D} strokeWidth={11 * s} fill="none"/>
    {[0, 1, 2].map((i) => (
      <ellipse key={i} cx={x - 4 * s} cy={y - (128 + i * 42) * s} rx={(92 - i * 22) * s} ry={26 * s}
        fill={i % 2 ? JADE : JADE_D} opacity={0.95}/>
    ))}
  </g>
);
const Roof: React.FC<{x: number; y: number; w: number; c?: string}> = ({x, y, w, c = GOLD}) => (
  <g>
    <path d={`M${x - w / 2 - 34} ${y} Q${x} ${y - 58} ${x + w / 2 + 34} ${y} L${x + w / 2 - 22} ${y + 30} L${x - w / 2 + 22} ${y + 30} Z`}
      fill={c} stroke={GOLD_D} strokeWidth={4}/>
    <path d={`M${x - w / 4} ${y - 28} h${w / 2}`} stroke={GOLD_D} strokeWidth={6}/>
  </g>
);

// ── PROPS ────────────────────────────────────────────────────────────────
export const ChinaProp: React.FC<{p: PropT; f: number; d?: number; seed: string}> = ({p}) => {
  if (p.k === 'phoenix_cn') {
    // THE DEVICE: China board, phoenix rising from ashes, dynasty banner.
    const st = p.t ?? 'today';
    const b = DYNASTY[st] ?? DYNASTY.today;
    return <g>
      <ellipse cx={0} cy={8} rx={360} ry={12} fill="#000" opacity={0.16}/>
      {/* stylised China outline board */}
      <path d="M-270 -300 L-150 -348 L-40 -322 L70 -356 L190 -318 L282 -352 L300 -250 L238 -196 L286 -130 L196 -84 L120 -120 L30 -66 L-70 -104 L-160 -58 L-238 -110 L-196 -190 L-286 -228 Z"
        fill={LOESS} stroke={LOESS_D} strokeWidth={6}/>
      <path d="M-270 -300 L-150 -348 L-40 -322 L-70 -104 L-160 -58 L-238 -110 L-196 -190 L-286 -228 Z" fill="#d9b878"/>
      <path d="M-196 -190 Q0 -150 238 -196" stroke={BLUE} strokeWidth={9} fill="none" opacity={0.8}/>
      <path d="M-160 -92 Q40 -58 196 -84" stroke={BLUE} strokeWidth={8} fill="none" opacity={0.8}/>
      {/* ashes at the base */}
      <ellipse cx={0} cy={-18} rx={210} ry={30} fill="#6e6258"/>
      <ellipse cx={-70} cy={-30} rx={110} ry={24} fill="#8a7a6a"/>
      <ellipse cx={84} cy={-28} rx={96} ry={22} fill="#5d5248"/>
      {[[-150, -16], [-60, -6], [30, -14], [120, -8], [176, -18]].map(([ax, ay], i) => (
        <circle key={i} cx={ax} cy={ay} r={7} fill={i % 2 ? GOLD : RED}/>
      ))}
      {/* phoenix rising: body, swept wings, crest, long tail plumes */}
      <path d="M0 -52 Q-16 -150 6 -226 Q30 -150 16 -52 Z" fill={RED} stroke={RED_D} strokeWidth={4}/>
      <ellipse cx={8} cy={-150} rx={34} ry={62} fill="#c84a34"/>
      <path d="M-8 -206 Q-150 -300 -268 -262 Q-170 -196 -96 -214 Q-160 -150 -226 -146 Q-110 -104 -14 -140 Z"
        fill={GOLD} stroke={GOLD_D} strokeWidth={4}/>
      <path d="M24 -206 Q160 -306 276 -262 Q176 -194 104 -216 Q168 -150 232 -146 Q116 -102 28 -140 Z"
        fill={GOLD} stroke={GOLD_D} strokeWidth={4}/>
      <path d="M-4 -196 Q-96 -258 -176 -240 Q-104 -186 -52 -192 Q-96 -146 -140 -142 Q-64 -112 -2 -138 Z" fill={RED} opacity={0.9}/>
      <path d="M22 -196 Q110 -260 188 -240 Q114 -184 62 -194 Q104 -146 150 -142 Q72 -110 24 -138 Z" fill={RED} opacity={0.9}/>
      {[-64, -26, 14, 54].map((tx, i) => (
        <path key={i} d={`M${tx / 4} -64 Q${tx} -10 ${tx * 1.5} ${-2 + (i % 2) * 10}`} stroke={i % 2 ? GOLD_D : JADE} strokeWidth={9} fill="none"/>
      ))}
      <circle cx={12} cy={-244} r={27} fill={RED} stroke={RED_D} strokeWidth={4}/>
      <path d="M36 -248 L74 -236 L38 -224 Z" fill={GOLD}/>
      <circle cx={20} cy={-250} r={5} fill={INK}/>
      {[-16, 0, 16].map((cx2, i) => (
        <path key={i} d={`M${6 + cx2} -266 q${cx2} -40 ${cx2 * 1.8} -58`} stroke={GOLD} strokeWidth={7} fill="none"/>
      ))}
      {/* dynasty banner: fallen for past states, flying for today */}
      {st === 'today' ? <g>
        <path d="M238 -96 v-196" stroke={WOOD_D} strokeWidth={9}/>
        <path d="M238 -292 q74 -16 146 0 v84 q-72 -16 -146 0 Z" fill={b.c} stroke={INK} strokeWidth={3.4}/>
        {[[268, -262], [316, -274], [334, -252], [334, -226], [316, -206]].map(([sx, sy], i) => (
          <path key={i} d={`M${sx} ${sy - (i === 0 ? 15 : 8)} l${i === 0 ? 5 : 3} ${i === 0 ? 11 : 6} h${i === 0 ? 12 : 7} l${i === 0 ? -10 : -6} ${i === 0 ? 7 : 4} l${i === 0 ? 4 : 2} ${i === 0 ? 11 : 6} l${i === 0 ? -10 : -6} ${i === 0 ? -7 : -4} l${i === 0 ? -10 : -6} ${i === 0 ? 7 : 4} l${i === 0 ? 4 : 2} ${i === 0 ? -11 : -6} l${i === 0 ? -10 : -6} ${i === 0 ? -7 : -4} h${i === 0 ? 12 : 7} Z`} fill={GOLD}/>
        ))}
      </g> : <g>
        <path d="M-330 -52 l150 40" stroke={WOOD_D} strokeWidth={9}/>
        <path d="M-300 -74 h168 v86 h-168 Z" fill={b.c} stroke={INK} strokeWidth={3.4} opacity={0.94}/>
        <text x={-216} y={-20} textAnchor="middle" fontSize={30} fontWeight={800} fill={PAPER}>{b.label}</text>
      </g>}
      <text x={0} y={48} textAnchor="middle" fontSize={30} fontWeight={800} fill={RED_D}>
        {st === 'today' ? 'IT ROSE AGAIN' : `${b.label} FELL — CHINA DID NOT`}
      </text>
    </g>;
  }
  if (p.k === 'wall_cn') {
    // Great Wall segment snaking over a ridge, watchtowers.
    return <g>
      <ellipse cx={0} cy={8} rx={340} ry={12} fill="#000" opacity={0.16}/>
      <path d="M-340 0 L-200 -92 L-40 -52 L130 -128 L340 -40 L340 0 Z" fill={JADE_D}/>
      <path d="M-340 -96 L-200 -188 L-40 -148 L130 -224 L340 -136 L340 -64 L130 -152 L-40 -76 L-200 -116 L-340 -24 Z"
        fill={STONE} stroke={STONE_D} strokeWidth={4}/>
      {[-300, -240, -120, -60, 60, 120, 240, 300].map((mx, i) => (
        <rect key={i} x={mx} y={-128 - (i % 3) * 26} width={30} height={26} fill={STONE} stroke={STONE_D} strokeWidth={3}/>
      ))}
      {[-200, 130].map((tx, i) => (
        <g key={i}>
          <rect x={tx - 48} y={i ? -330 : -294} width={96} height={112} fill={STONE} stroke={STONE_D} strokeWidth={4}/>
          <path d={`M${tx - 66} ${i ? -330 : -294} L${tx} ${i ? -386 : -350} L${tx + 66} ${i ? -330 : -294} Z`} fill={RED_D} stroke={WOOD_D} strokeWidth={4}/>
          <rect x={tx - 18} y={i ? -306 : -270} width={36} height={48} fill={BLACK}/>
        </g>
      ))}
      <text x={0} y={46} textAnchor="middle" fontSize={27} fontWeight={700} fill={INK}>THE GREAT WALL</text>
    </g>;
  }
  if (p.k === 'terracotta_cn') {
    // Row of terracotta warriors.
    return <g>
      <ellipse cx={0} cy={8} rx={320} ry={12} fill="#000" opacity={0.16}/>
      <rect x={-320} y={-26} width={640} height={26} fill={TERRA_D}/>
      {[-240, -120, 0, 120, 240].map((wx, i) => (
        <g key={i}>
          <path d={`M${wx - 42} -26 L${wx - 34} -190 h68 L${wx + 42} -26 Z`} fill={TERRA} stroke={TERRA_D} strokeWidth={4}/>
          <path d={`M${wx - 34} -190 h68 v34 h-68 Z`} fill={TERRA_D}/>
          {[0, 1, 2].map((r) => <path key={r} d={`M${wx - 30} ${-140 + r * 36} h60`} stroke={TERRA_D} strokeWidth={5}/>)}
          <path d={`M${wx - 40} -176 l-30 108 M${wx + 40} -176 l30 108`} stroke={TERRA} strokeWidth={19}/>
          <circle cx={wx} cy={-232} r={34} fill={TERRA} stroke={TERRA_D} strokeWidth={4}/>
          <path d={`M${wx - 34} -246 q34 -30 68 0 l0 -16 q-34 -22 -68 0 Z`} fill={TERRA_D}/>
          <circle cx={wx + 22} cy={-282} r={13} fill={TERRA_D}/>
          <circle cx={wx - 12} cy={-236} r={4.4} fill={INK}/><circle cx={wx + 12} cy={-236} r={4.4} fill={INK}/>
          <path d={`M${wx - 13} -212 h26`} stroke={INK} strokeWidth={4}/>
        </g>
      ))}
      <text x={0} y={46} textAnchor="middle" fontSize={27} fontWeight={700} fill={INK}>THE TERRACOTTA ARMY</text>
    </g>;
  }
  if (p.k === 'scroll_cn') {
    // Unrolled scroll with brush strokes; p.t = short label.
    const label = (p.t ?? 'HISTORY').slice(0, 18);
    return <g>
      <ellipse cx={0} cy={8} rx={300} ry={12} fill="#000" opacity={0.16}/>
      <rect x={-270} y={-330} width={540} height={300} fill={PAPER} stroke={LOESS_D} strokeWidth={4}/>
      <rect x={-296} y={-348} width={34} height={336} rx={16} fill={WOOD_D}/>
      <rect x={262} y={-348} width={34} height={336} rx={16} fill={WOOD_D}/>
      <circle cx={-279} cy={-356} r={17} fill={GOLD}/><circle cx={279} cy={-356} r={17} fill={GOLD}/>
      {[-210, -120, -30, 60, 150].map((cx2, i) => (
        <g key={i}>
          {[0, 1, 2, 3].map((r) => (
            <path key={r} d={`M${cx2} ${-282 + r * 58} h44 M${cx2 + 22} ${-296 + r * 58} v42 M${cx2 + 4} ${-262 + r * 58} q18 ${12 + ((i + r) % 3) * 7} 38 0`}
              stroke={INK} strokeWidth={7} fill="none"/>
          ))}
        </g>
      ))}
      <rect x={196} y={-104} width={52} height={52} fill={RED}/>
      <path d="M208 -92 h28 M222 -104 v40" stroke={PAPER} strokeWidth={6}/>
      <text x={0} y={46} textAnchor="middle" fontSize={29} fontWeight={800} fill={RED_D}>{label}</text>
    </g>;
  }
  if (p.k === 'canal_cn') {
    // Grand Canal: lock/bridge and a grain boat on a water band.
    return <g>
      <ellipse cx={0} cy={8} rx={340} ry={12} fill="#000" opacity={0.16}/>
      <path d="M-340 -70 h680 v70 h-680 Z" fill={BLUE}/>
      {[0, 1].map((i) => <path key={i} d={`M-340 ${-48 + i * 30} q170 -18 340 0 q170 18 340 0`} stroke={PAPER} strokeWidth={5} fill="none" opacity={0.6}/>)}
      {/* arched bridge behind */}
      <path d="M-330 -70 Q0 -252 330 -70 L330 -118 Q0 -292 -330 -118 Z" fill={STONE} stroke={STONE_D} strokeWidth={4}/>
      {[-220, -110, 0, 110, 220].map((bx, i) => (
        <path key={i} d={`M${bx} ${-158 - (2 - Math.abs(i - 2)) * 26} v-44`} stroke={STONE_D} strokeWidth={9}/>
      ))}
      <path d="M-268 -196 Q0 -306 268 -196" stroke={STONE_D} strokeWidth={9} fill="none"/>
      {/* grain boat */}
      <path d="M-210 -66 L210 -66 L158 -8 L-158 -8 Z" fill={WOOD_D}/>
      <path d="M-210 -66 L210 -66 L196 -42 L-196 -42 Z" fill={WOOD}/>
      <rect x={-120} y={-128} width={240} height={62} fill={PAPER} stroke={WOOD_D} strokeWidth={4}/>
      <path d="M-142 -128 Q0 -178 142 -128 Z" fill={RED_D}/>
      {[-80, 0, 80].map((sx, i) => (
        <path key={i} d={`M${sx - 34} -66 q34 -52 68 0 Z`} fill={LOESS} stroke={LOESS_D} strokeWidth={3.4}/>
      ))}
      <path d="M168 -66 v-150" stroke={WOOD_D} strokeWidth={9}/>
      <path d="M168 -216 h86 v48 h-86 Z" fill={RED}/>
      <text x={0} y={46} textAnchor="middle" fontSize={27} fontWeight={700} fill={INK}>THE GRAND CANAL</text>
    </g>;
  }
  if (p.k === 'pagoda_cn') {
    return <g>
      <ellipse cx={0} cy={8} rx={220} ry={11} fill="#000" opacity={0.16}/>
      <rect x={-150} y={-44} width={300} height={44} fill={STONE} stroke={STONE_D} strokeWidth={4}/>
      {[0, 1, 2, 3, 4].map((i) => {
        const w = 240 - i * 34, y = -44 - i * 86;
        return <g key={i}>
          <rect x={-w / 2} y={y - 62} width={w} height={62} fill={i % 2 ? PAPER : RED} stroke={RED_D} strokeWidth={3.6}/>
          <rect x={-24} y={y - 52} width={48} height={52} fill={BLACK}/>
          <Roof x={0} y={y - 62} w={w + 44} c={i % 2 ? JADE : GOLD}/>
        </g>;
      })}
      <path d="M0 -510 v-52" stroke={GOLD_D} strokeWidth={8}/>
      <circle cx={0} cy={-574} r={15} fill={GOLD}/>
      <Pine x={-252} y={0} s={0.95}/><Pine x={252} y={0} s={0.95}/>
    </g>;
  }
  if (p.k === 'banner_cn') {
    const st = p.t ?? 'today';
    const b = DYNASTY[st] ?? DYNASTY.today;
    return <g>
      <ellipse cx={0} cy={6} rx={150} ry={10} fill="#000" opacity={0.16}/>
      <path d="M0 0 v-400" stroke={WOOD_D} strokeWidth={13}/>
      <circle cx={0} cy={-414} r={15} fill={GOLD}/>
      <path d="M0 -400 h252 v142 h-252 Z" fill={b.c} stroke={INK} strokeWidth={3.4}/>
      <circle cx={126} cy={-329} r={46} fill="none" stroke={GOLD} strokeWidth={7}/>
      <text x={126} y={-314} textAnchor="middle" fontSize={st === 'republic' || st === 'today' ? 27 : 38} fontWeight={800} fill={PAPER}>{b.label}</text>
      {[0, 1, 2].map((i) => <path key={i} d={`M${36 + i * 90} -258 v52`} stroke={GOLD} strokeWidth={8}/>)}
    </g>;
  }
  if (p.k === 'gate_cn') {
    // Forbidden City style gate: red walls, gold double roof.
    return <g>
      <ellipse cx={0} cy={8} rx={340} ry={12} fill="#000" opacity={0.16}/>
      <rect x={-330} y={-150} width={660} height={150} fill={RED} stroke={RED_D} strokeWidth={4}/>
      {[-330, -110, 110].map((gx, i) => (
        <path key={i} d={`M${gx + 52} 0 v-88 q58 -52 116 0 v88 Z`} fill={BLACK}/>
      ))}
      <rect x={-220} y={-292} width={440} height={142} fill={RED} stroke={RED_D} strokeWidth={4}/>
      {[-150, -50, 50, 150].map((wx, i) => (
        <rect key={i} x={wx - 32} y={-266} width={64} height={88} fill={PAPER} stroke={WOOD_D} strokeWidth={3.6}/>
      ))}
      <Roof x={0} y={-292} w={520}/>
      <rect x={-160} y={-392} width={320} height={72} fill={RED} stroke={RED_D} strokeWidth={4}/>
      {[-90, 0, 90].map((wx, i) => (
        <rect key={i} x={wx - 28} y={-376} width={56} height={44} fill={PAPER} stroke={WOOD_D} strokeWidth={3.4}/>
      ))}
      <Roof x={0} y={-392} w={400}/>
      <rect x={-58} y={-322} width={116} height={40} fill={BLACK}/>
      <path d="M-40 -302 h80" stroke={GOLD} strokeWidth={7}/>
    </g>;
  }
  if (p.k === 'porcelain_cn') {
    // Blue-and-white porcelain vase.
    return <g>
      <ellipse cx={0} cy={8} rx={180} ry={11} fill="#000" opacity={0.16}/>
      <rect x={-130} y={-30} width={260} height={30} fill={WOOD_D}/>
      <path d="M-58 -30 Q-168 -110 -142 -232 Q-122 -318 -52 -348 L-52 -404 h104 L52 -348 Q122 -318 142 -232 Q168 -110 58 -30 Z"
        fill={PAPER} stroke={BLUE_D} strokeWidth={5}/>
      <path d="M-58 -404 h116 M-62 -372 h124" stroke={BLUE} strokeWidth={9}/>
      <path d="M-146 -196 Q0 -156 146 -196 M-132 -116 Q0 -80 132 -116" stroke={BLUE} strokeWidth={8} fill="none"/>
      {/* painted dragon swirl + peonies */}
      <path d="M-76 -268 q76 -64 152 0 q-30 52 -76 44 q-52 -8 -44 -46 q6 -30 40 -26" stroke={BLUE} strokeWidth={13} fill="none"/>
      <circle cx={86} cy={-282} r={17} fill={BLUE}/>
      <circle cx={92} cy={-286} r={4.4} fill={PAPER}/>
      {[[-84, -150], [0, -138], [84, -150]].map(([fx, fy], i) => (
        <g key={i}>
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx={fx} cy={fy - 20} rx={13} ry={21} fill={BLUE} opacity={0.85}
              transform={`rotate(${a} ${fx} ${fy})`}/>
          ))}
          <circle cx={fx} cy={fy} r={9} fill={GOLD}/>
        </g>
      ))}
      <text x={0} y={46} textAnchor="middle" fontSize={27} fontWeight={700} fill={INK}>BLUE-AND-WHITE PORCELAIN</text>
    </g>;
  }
  if (p.k === 'exam_cn') {
    // Examination booth / cell row.
    return <g>
      <ellipse cx={0} cy={8} rx={340} ry={12} fill="#000" opacity={0.16}/>
      <rect x={-330} y={-34} width={660} height={34} fill={STONE} stroke={STONE_D} strokeWidth={4}/>
      {[-264, -132, 0, 132, 264].map((bx, i) => (
        <g key={i}>
          <rect x={bx - 60} y={-240} width={120} height={206} fill={PAPER} stroke={WOOD_D} strokeWidth={4}/>
          <path d={`M${bx - 76} -240 L${bx} -302 L${bx + 76} -240 Z`} fill={JADE_D} stroke={JADE} strokeWidth={3.6}/>
          <rect x={bx - 38} y={-216} width={76} height={118} fill="#e8dcc0" stroke={WOOD_D} strokeWidth={3.4}/>
          <circle cx={bx} cy={-172} r={19} fill="#e8c39a" stroke={INK} strokeWidth={2.6}/>
          <path d={`M${bx - 20} -188 q20 -22 40 0 Z`} fill={BLACK}/>
          <path d={`M${bx - 30} -98 q30 -34 60 0 Z`} fill={i % 2 ? JADE : '#33516e'}/>
          <rect x={bx - 44} y={-92} width={88} height={16} fill={WOOD}/>
          <rect x={bx - 26} y={-112} width={52} height={20} fill={PAPER} stroke={LOESS_D} strokeWidth={2.6}/>
        </g>
      ))}
      <text x={0} y={46} textAnchor="middle" fontSize={27} fontWeight={700} fill={INK}>THE EXAMINATION CELLS</text>
    </g>;
  }
  return null;
};
export const CHINA_PROPS = ['phoenix_cn', 'wall_cn', 'terracotta_cn', 'scroll_cn', 'canal_cn', 'pagoda_cn', 'banner_cn', 'gate_cn', 'porcelain_cn', 'exam_cn'];
export const isChinaProp = (k: string) => CHINA_PROPS.includes(k);

// ── BACKDROPS ────────────────────────────────────────────────────────────
export type ChinaBgKind = 'loess_cn' | 'capital_cn' | 'river_cn' | 'steppe_cn' | 'village_cn' | 'city_cn';
export const ChinaBg: React.FC<{bg: ChinaBgKind; f: number; cx: number; seed: string}> = (props) => (
  <g>
    <defs>
      <linearGradient id="cn-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#9fd0e8"/>
        <stop offset="100%" stopColor="#f2ead8"/>
      </linearGradient>
      <linearGradient id="cn-dusk" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#5a6e9e"/>
        <stop offset="62%" stopColor="#e8a65a"/>
        <stop offset="100%" stopColor="#f2d8a0"/>
      </linearGradient>
    </defs>
    <rect x={-40} y={0} width={2000} height={700} fill={props.bg === 'city_cn' ? 'url(#cn-dusk)' : 'url(#cn-sky)'}/>
    <rect x={-40} y={700} width={2000} height={380} fill={CHINA_GROUND[props.bg] ?? LOESS}/>
    <ChinaArt {...props}/>
  </g>
);

const ChinaArt: React.FC<{bg: ChinaBgKind; f: number; cx: number; seed: string}> = ({bg: kind}) => {
  if (kind === 'loess_cn') {
    // Yellow River loess plain: terraced bluffs, silty river bend.
    return <g>
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M-40 ${430 + i * 92} Q620 ${356 + i * 92} 1960 ${446 + i * 92} L1960 ${540 + i * 92} Q900 ${452 + i * 92} -40 ${526 + i * 92} Z`}
          fill={i % 2 ? '#d9b878' : LOESS} opacity={0.95}/>
      ))}
      <path d="M-40 790 Q560 700 1040 800 Q1500 892 1960 800 L1960 930 Q1420 1020 960 924 Q480 830 -40 916 Z" fill="#c9972e" opacity={0.85}/>
      <path d="M-40 826 Q560 736 1040 836 Q1500 928 1960 836" stroke={PAPER} strokeWidth={6} fill="none" opacity={0.5}/>
      {[260, 760, 1320, 1740].map((tx, i) => <Pine key={i} x={tx} y={640 + (i % 2) * 60} s={0.9}/>)}
      <circle cx={1640} cy={140} r={56} fill={GOLD}/>
    </g>;
  }
  if (kind === 'capital_cn') {
    // Palace roofs skyline behind a red capital wall.
    return <g>
      {[180, 620, 1060, 1500].map((hx, i) => (
        <g key={i}>
          <rect x={hx - 170} y={430 + (i % 2) * 40} width={340} height={220} fill={RED} stroke={RED_D} strokeWidth={4}/>
          <Roof x={hx} y={430 + (i % 2) * 40} w={420}/>
          <rect x={hx - 110} y={356 + (i % 2) * 40} width={220} height={76} fill={RED} stroke={RED_D} strokeWidth={4}/>
          <Roof x={hx} y={356 + (i % 2) * 40} w={300}/>
          {[-90, 0, 90].map((wx, w) => <rect key={w} x={hx + wx - 28} y={500 + (i % 2) * 40} width={56} height={86} fill={PAPER} stroke={WOOD_D} strokeWidth={3}/>)}
        </g>
      ))}
      <rect x={-40} y={650} width={2000} height={120} fill={RED_D}/>
      {[160, 560, 960, 1360, 1760].map((gx, i) => (
        <path key={i} d={`M${gx - 58} 770 v-72 q58 -48 116 0 v72 Z`} fill={BLACK}/>
      ))}
      <path d="M-40 880 Q800 820 1960 892 L1960 1080 L-40 1080 Z" fill="#d9c9a0"/>
      <Pine x={300} y={920} s={1.1}/><Pine x={1660} y={920} s={1.1}/>
    </g>;
  }
  if (kind === 'river_cn') {
    // Yangtze: misty peaks, water band low, bank foreground for actors.
    return <g>
      <path d="M-40 660 L300 300 L620 560 L960 260 L1320 540 L1640 340 L1960 660 Z" fill={JADE_D} opacity={0.9}/>
      <path d="M300 300 L620 560 L470 660 L150 660 Z" fill={JADE}/>
      <path d="M960 260 L1320 540 L1170 660 L810 660 Z" fill="#2e6b5a"/>
      {[0, 1].map((i) => <path key={i} d={`M-40 ${400 + i * 130} Q700 ${350 + i * 130} 1960 ${416 + i * 130}`} stroke={PAPER} strokeWidth={34} fill="none" opacity={0.34}/>)}
      <rect x={-40} y={660} width={2000} height={190} fill={BLUE}/>
      {[0, 1].map((i) => <path key={i} d={`M-40 ${716 + i * 62} q300 -22 600 0 q300 22 600 0 q300 -22 760 0`} stroke={PAPER} strokeWidth={5} fill="none" opacity={0.55}/>)}
      <path d="M-40 850 Q800 806 1960 866 L1960 1080 L-40 1080 Z" fill="#7a9a6a"/>
      <Pine x={260} y={940} s={1.15}/><Pine x={1700} y={940} s={1.15}/>
      <circle cx={330} cy={130} r={54} fill={GOLD}/>
    </g>;
  }
  if (kind === 'steppe_cn') {
    // Northern frontier grassland, distant wall on the ridge.
    return <g>
      <path d="M-40 620 Q700 500 1960 620 L1960 1080 L-40 1080 Z" fill="#a8b86a"/>
      <path d="M-40 560 Q640 452 1260 530 Q1640 574 1960 530 L1960 596 Q1300 660 620 580 Q260 540 -40 620 Z" fill={STONE} opacity={0.95}/>
      {[240, 760, 1280, 1740].map((tx, i) => (
        <g key={i}>
          <rect x={tx - 44} y={452 + (i % 2) * 26} width={88} height={96} fill={STONE} stroke={STONE_D} strokeWidth={4}/>
          <path d={`M${tx - 60} ${452 + (i % 2) * 26} L${tx} ${404 + (i % 2) * 26} L${tx + 60} ${452 + (i % 2) * 26} Z`} fill={RED_D}/>
        </g>
      ))}
      {[0, 1, 2].map((i) => <path key={i} d={`M-40 ${780 + i * 96} Q900 ${716 + i * 96} 1960 ${792 + i * 96}`} stroke="#7a9a4a" strokeWidth={7} fill="none" opacity={0.7}/>)}
      {[420, 1080, 1560].map((yx, i) => (
        <g key={i}>
          <path d={`M${yx - 90} 830 L${yx} 740 L${yx + 90} 830 Z`} fill={PAPER} stroke={STONE_D} strokeWidth={3.6}/>
          <path d={`M${yx} 740 v-40`} stroke={WOOD_D} strokeWidth={6}/>
          <path d={`M${yx - 24} 830 v-52 h48 v52 Z`} fill={BLACK}/>
        </g>
      ))}
      <circle cx={1640} cy={140} r={56} fill={GOLD}/>
    </g>;
  }
  if (kind === 'village_cn') {
    // Rice terraces and a tiled-roof village.
    return <g>
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M-40 ${452 + i * 64} Q620 ${392 + i * 64} 1960 ${468 + i * 64} L1960 ${522 + i * 64} Q900 ${458 + i * 64} -40 ${514 + i * 64} Z`}
          fill={i % 2 ? RICE : JADE} opacity={0.92}/>
      ))}
      {[320, 960, 1560].map((hx, i) => (
        <g key={i}>
          <rect x={hx - 150} y={586} width={300} height={164} fill={PAPER} stroke={WOOD_D} strokeWidth={4}/>
          <Roof x={hx} y={586} w={360} c="#4a5a66"/>
          <rect x={hx - 36} y={648} width={72} height={102} fill={BLACK}/>
          <rect x={hx - 118} y={632} width={56} height={64} fill={GOLD} opacity={0.9}/>
          <rect x={hx + 62} y={632} width={56} height={64} fill={GOLD} opacity={0.9}/>
        </g>
      ))}
      <path d="M-40 850 Q800 796 1960 862 L1960 1080 L-40 1080 Z" fill="#a8c86a"/>
      {[0, 1].map((i) => <path key={i} d={`M-40 ${918 + i * 78} Q960 ${862 + i * 78} 1960 ${928 + i * 78}`} stroke={BLUE} strokeWidth={6} fill="none" opacity={0.5}/>)}
      <Pine x={140} y={800} s={1.1}/><Pine x={1820} y={800} s={1.1}/>
      <circle cx={1640} cy={140} r={56} fill={GOLD}/>
    </g>;
  }
  if (kind === 'city_cn') {
    // Modern skyline at dusk, pagoda silhouette among towers.
    return <g>
      {[60, 300, 560, 1180, 1460, 1720].map((tx, i) => (
        <g key={i}>
          <rect x={tx} y={240 + (i % 3) * 90} width={190} height={560 - (i % 3) * 90} fill={i % 2 ? '#4a5a72' : '#5d6e88'} stroke={BLACK} strokeWidth={3}/>
          {[0, 1, 2, 3, 4, 5].map((r) => [0, 1, 2].map((c) => (
            <rect key={`${r}-${c}`} x={tx + 26 + c * 56} y={286 + (i % 3) * 90 + r * 74} width={34} height={44}
              fill={(r + c + i) % 3 ? GOLD : BLUE} opacity={0.9}/>
          )))}
        </g>
      ))}
      <rect x={860} y={470} width={200} height={330} fill={RED_D}/>
      {[0, 1, 2, 3].map((i) => <Roof key={i} x={960} y={470 - i * 78} w={300 - i * 44}/>)}
      <path d="M960 158 v-58" stroke={GOLD_D} strokeWidth={8}/>
      <circle cx={960} cy={88} r={14} fill={GOLD}/>
      <rect x={-40} y={800} width={2000} height={280} fill="#6e7682"/>
      <path d="M-40 940 h2000" stroke={PAPER} strokeWidth={8} strokeDasharray="70 54" opacity={0.8}/>
      {[240, 720, 1240, 1720].map((lx, i) => (
        <g key={i}><path d={`M${lx} 880 v-130`} stroke={BLACK} strokeWidth={9}/>
        <circle cx={lx} cy={736} r={22} fill={RED}/><path d={`M${lx - 22} 736 h44`} stroke={GOLD} strokeWidth={5}/></g>
      ))}
    </g>;
  }
  return null;
};
export const isChinaBg = (k: string): k is ChinaBgKind => ['loess_cn', 'capital_cn', 'river_cn', 'steppe_cn', 'village_cn', 'city_cn'].includes(k);
export const CHINA_GROUND: Partial<Record<ChinaBgKind, string>> = {
  loess_cn: '#c9a15a', capital_cn: '#d9c9a0', river_cn: '#7a9a6a',
  steppe_cn: '#a8b86a', village_cn: '#a8c86a', city_cn: '#6e7682',
};
