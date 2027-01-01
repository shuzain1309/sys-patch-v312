import React from 'react';
import {INK} from './world';
import type {PropT} from './world';

// PHOENICIA PACK (2027-01-01). Device: THE 22 LETTERS (stele_ph / map_ph states cities/colonies/alphabet/empire/legacy).
const GOLD = '#e8c14a', PURPLE = '#6a2a6e', PURPLE_D = '#4a1c52', BLUE = '#2b4a8e', SEA = '#2f7f9e';
const STONE = '#c9bda6', STONE_D = '#9a8a6e', WOOD = '#7a5a38', WOOD_D = '#5a4028', PAPER = '#f2ead8', SAND = '#e3c98f', RED = '#a63a2e';
const Cedar: React.FC<{x:number;y:number;s?:number}> = ({x,y,s=1}) => (<g>
  <rect x={x-10*s} y={y-120*s} width={20*s} height={120*s} fill={WOOD_D}/>
  {[0,1,2].map(i=><path key={i} d={`M${x-(150-i*38)*s} ${y-(110+i*80)*s} L${x} ${y-(230+i*80)*s} L${x+(150-i*38)*s} ${y-(110+i*80)*s} Z`} fill="#2e6a4a" stroke="#1e4a32" strokeWidth={4*s} strokeLinejoin="round"/>)}</g>);
const HouseShape: React.FC<{x:number;y:number;w?:number;c?:string}> = ({x,y,w=520,c=RED}) => (<g>
  <rect x={x-w/2} y={y-190} width={w} height={190} fill="#f0e2c4" stroke={STONE_D} strokeWidth={4}/>
  <path d={`M${x-w/2-50} ${y-190} L${x} ${y-330} L${x+w/2+50} ${y-190} Z`} fill={c} stroke={WOOD_D} strokeWidth={5} strokeLinejoin="round"/>
  <rect x={x-40} y={y-135} width={80} height={135} fill={WOOD_D}/>
  {[-0.32,0.32].map((t,i)=><rect key={i} x={x+t*w-32} y={y-145} width={64} height={72} fill={GOLD} opacity={0.9} stroke={WOOD_D} strokeWidth={4}/>)}</g>);
const ShipShape: React.FC<{x:number;y:number;s?:number}> = ({x,y,s=1}) => (<g>
  <path d={`M${x-330*s} ${y-120*s} Q${x} ${y+10*s} ${x+330*s} ${y-120*s} L${x+270*s} ${y-40*s} Q${x} ${y+40*s} ${x-270*s} ${y-40*s} Z`} fill={WOOD} stroke={WOOD_D} strokeWidth={6*s}/>
  <path d={`M${x+330*s} ${y-120*s} q${60*s} ${-70*s} ${20*s} ${-130*s}`} stroke={WOOD_D} strokeWidth={14*s} fill="none" strokeLinecap="round"/>
  <rect x={x-8*s} y={y-430*s} width={16*s} height={330*s} fill={WOOD_D}/>
  <path d={`M${x-190*s} ${y-420*s} h380*s v190*s q-190*s 50*s -380*s 0 Z`} fill={PURPLE} stroke={PURPLE_D} strokeWidth={5*s}/>
  <circle cx={x} cy={y-320*s} r={42*s} fill={GOLD}/></g>);

export const PhoeniciaProp: React.FC<{p:PropT;f:number;d?:number;seed:string}> = ({p}) => {
  if (p.k==='map_ph') { const st=p.t??'cities';
    const conf:Record<string,{label:string;sub:string}>={cities:{label:'TYRE, SIDON, BYBLOS',sub:'CITY STATES, NOT ONE EMPIRE'},colonies:{label:'COLONIES ACROSS THE SEA',sub:'CARTHAGE, CADIZ, MOTYA'},alphabet:{label:'22 LETTERS SAIL WEST',sub:'GREECE ADDS THE VOWELS'},empire:{label:'EMPIRES CLOSE IN',sub:'ASSYRIA, BABYLON, PERSIA'},legacy:{label:'THE LETTERS OUTLIVE THEM',sub:'EVERY ALPHABET SINCE'}};
    const e=conf[st]??conf.cities;
    return <g><ellipse cx={0} cy={10} rx={390} ry={13} fill="#000" opacity={0.16}/>
      <rect x={-380} y={-520} width={760} height={456} fill={PAPER} stroke={STONE_D} strokeWidth={6}/>
      <path d="M-340 -470 L340 -470 L340 -300 Q120 -240 -80 -300 Q-260 -350 -340 -300 Z" fill={SEA} opacity={0.85}/>
      <path d="M-340 -300 Q-260 -350 -80 -300 Q120 -240 340 -300 L340 -110 L-340 -110 Z" fill={SAND}/>
      <path d="M120 -470 L300 -470 L340 -300 Q240 -330 170 -380 Z" fill={PURPLE} opacity={0.9}/>
      {[[250,-360,'TYRE'],[215,-405,'SIDON'],[150,-445,'BYBLOS'],[-250,-330,'CARTHAGE'],[-320,-420,'CADIZ']].map(([cx,cy,t],i)=><g key={i}><circle cx={cx as number} cy={cy as number} r={11} fill={RED} stroke={PAPER} strokeWidth={4}/><text x={(cx as number)+16} y={(cy as number)+8} fontSize={21} fontWeight={800} fill={INK}>{t}</text></g>)}
      <text x={0} y={52} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>{e.label}</text>
      <text x={0} y={92} textAnchor="middle" fontSize={24} fontWeight={700} fill={PURPLE}>{e.sub}</text></g>; }
  if (p.k==='ship_ph') return <g><ellipse cx={0} cy={10} rx={370} ry={13} fill="#000" opacity={0.16}/>
    <ShipShape x={0} y={-40}/>
    <text x={0} y={52} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>THE PURPLE SAILS OF TYRE</text></g>;
  if (p.k==='stele_ph') return <g><ellipse cx={0} cy={10} rx={320} ry={13} fill="#000" opacity={0.16}/>
    <path d="M-230 0 V-400 Q0 -520 230 -400 V0 Z" fill={STONE} stroke={STONE_D} strokeWidth={6}/>
    <text x={0} y={-390} textAnchor="middle" fontSize={34} fontWeight={800} fill={INK}>THE 22 LETTERS</text>
    {['ALEPH = OX','BETH = HOUSE','GIMEL = CAMEL','DALETH = DOOR'].map((t,i)=><text key={i} x={0} y={-310+i*66} textAnchor="middle" fontSize={30} fontWeight={800} fill={PURPLE}>{t}</text>)}
    <text x={0} y={52} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>ONE SIGN, ONE SOUND</text></g>;
  if (p.k==='dye_ph') return <g><ellipse cx={0} cy={10} rx={340} ry={13} fill="#000" opacity={0.16}/>
    <path d="M-260 0 L-200 -300 H200 L260 0 Z" fill={STONE} stroke={STONE_D} strokeWidth={5}/>
    <ellipse cx={0} cy={-300} rx={200} ry={34} fill={PURPLE}/>
    {[-150,-50,60,160].map((x,i)=><circle key={i} cx={x} cy={-120-(i%2)*70} r={40} fill={PURPLE_D} stroke={GOLD} strokeWidth={5}/>)}
    <text x={0} y={-390} textAnchor="middle" fontSize={38} fontWeight={800} fill={INK}>TYRIAN PURPLE</text>
    <text x={0} y={52} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>THOUSANDS OF SNAILS, ONE ROBE</text></g>;
  if (p.k==='temple_ph') return <g><ellipse cx={0} cy={10} rx={370} ry={13} fill="#000" opacity={0.16}/>
    <rect x={-340} y={-260} width={680} height={260} fill={STONE} stroke={STONE_D} strokeWidth={5}/>
    <path d="M-400 -260 L0 -420 L400 -260 Z" fill={PURPLE} stroke={PURPLE_D} strokeWidth={5} strokeLinejoin="round"/>
    {[-260,-130,0,130,260].map((x,i)=><rect key={i} x={x-30} y={-260} width={60} height={260} fill="#e8dcc0" stroke={STONE_D} strokeWidth={4}/>)}
    <rect x={-46} y={-170} width={92} height={170} fill={WOOD_D}/>
    <text x={0} y={52} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>CEDAR FOR A KINGS TEMPLE</text></g>;
  if (p.k==='fort_ph') return <g><ellipse cx={0} cy={10} rx={380} ry={13} fill="#000" opacity={0.16}/>
    <path d="M-370 0 L-300 -160 L300 -160 L370 0 Z" fill={SEA}/>
    <rect x={-300} y={-300} width={600} height={150} fill={STONE} stroke={STONE_D} strokeWidth={5}/>
    {Array.from({length:10},(_,i)=><rect key={i} x={-300+i*62} y={-342} width={40} height={46} fill={STONE} stroke={STONE_D} strokeWidth={4}/>)}
    <ShipShape x={-40} y={-300} s={0.55}/>
    <text x={0} y={52} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>ISLAND TYRE, WALLS IN THE SEA</text></g>;
  if (p.k==='cedar_ph') return <g><ellipse cx={0} cy={10} rx={340} ry={13} fill="#000" opacity={0.16}/>
    <Cedar x={-170} y={0} s={1.25}/><Cedar x={90} y={0} s={1.6}/><Cedar x={300} y={0} s={1.0}/>
    <text x={0} y={52} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>CEDARS OF LEBANON</text></g>;
  if (p.k==='glass_ph') return <g><ellipse cx={0} cy={10} rx={330} ry={13} fill="#000" opacity={0.16}/>
    {[-190,0,190].map((x,i)=><g key={i}><path d={`M${x-70} 0 L${x-46} -300 Q${x} -350 ${x+46} -300 L${x+70} 0 Z`} fill={[SEA,PURPLE,GOLD][i]} opacity={0.85} stroke={STONE_D} strokeWidth={5}/><rect x={x-26} y={-380} width={52} height={70} fill={STONE}/></g>)}
    <text x={0} y={52} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>GLASS, IVORY, BRONZE</text></g>;
  if (p.k==='coin_ph') return <g><ellipse cx={0} cy={10} rx={340} ry={13} fill="#000" opacity={0.16}/>
    <circle cx={-140} cy={-210} r={170} fill={GOLD} stroke="#b8860b" strokeWidth={8}/>
    <ShipShape x={-140} y={-160} s={0.42}/>
    <circle cx={190} cy={-190} r={140} fill="#d8c9a8" stroke={STONE_D} strokeWidth={8}/>
    <text x={190} y={-170} textAnchor="middle" fontSize={44} fontWeight={800} fill={PURPLE}>22</text>
    <text x={0} y={52} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>CARTHAGE, HEIR OF TYRE</text></g>;
  return null;
};
export const PHOENICIA_PROPS = ['map_ph','ship_ph','stele_ph','dye_ph','temple_ph','fort_ph','cedar_ph','glass_ph','coin_ph'];
export const isPhoeniciaProp = (k:string) => PHOENICIA_PROPS.includes(k);
export type PhoeniciaBgKind = 'tyre_ph'|'coast_ph'|'harbor_ph'|'city_ph'|'plain_ph'|'field_ph'|'cedarbg_ph';
export const PhoeniciaBg: React.FC<{bg:PhoeniciaBgKind;f:number;cx:number;seed:string}> = ({bg}) => {
  const sky=(c1='#a8d4e8',c2='#c9b06a')=><g><rect width={1920} height={1080} fill={c1}/><rect y={540} width={1920} height={540} fill={c2}/><circle cx={1640} cy={145} r={72} fill="#f2d98a"/></g>;
  if (bg==='tyre_ph'||bg==='city_ph') return <g>{sky('#9fc8dc','#8a9a68')}
    {[140,480,1400,1740].map((hx,i)=><HouseShape key={i} x={hx} y={780+(i%2)*50} w={370} c={PURPLE}/>)}
    <g><rect x={850} y={330} width={220} height={430} fill={STONE} stroke={STONE_D} strokeWidth={5}/><path d="M820 330 L960 180 L1100 330 Z" fill={PURPLE}/><rect x={928} y={460} width={64} height={110} fill={GOLD}/><rect x={928} y={620} width={64} height={140} fill={WOOD_D}/></g>
    <rect y={770} width={1920} height={310} fill="#c9b06a"/><Cedar x={110} y={1030} s={0.9}/><Cedar x={1830} y={1030} s={0.9}/></g>;
  if (bg==='coast_ph'||bg==='harbor_ph') return <g>{sky('#a8dcec','#e3d3a4')}<rect y={540} width={1920} height={350} fill={SEA}/>
    {[0,1,2].map(i=><path key={i} d={`M-40 ${620+i*82} q300 -24 600 0 q300 24 600 0 q300 -24 760 0`} stroke={PAPER} strokeWidth={6} fill="none" opacity={0.55}/>)}
    <path d="M-40 890 Q700 815 1960 905 L1960 1080 L-40 1080 Z" fill="#e3d3a4"/><path d="M1250 540 L1430 300 L1610 540 Z" fill="#2e6a4a"/></g>;
  if (bg==='cedarbg_ph') return <g>{sky('#bfe0ee','#7a9455')}
    <path d="M-40 640 Q600 540 1200 630 Q1600 680 1960 620 L1960 1080 L-40 1080 Z" fill="#5a7a44"/>
    <Cedar x={220} y={900} s={1.5}/><Cedar x={1700} y={880} s={1.3}/><Cedar x={960} y={760} s={1.0}/></g>;
  if (bg==='plain_ph') return <g>{sky('#bfe0ee','#e3c98f')}
    <path d="M-40 640 Q600 540 1200 630 Q1600 680 1960 620 L1960 1080 L-40 1080 Z" fill="#dcb878"/>
    <path d="M-40 850 Q700 770 1960 860 L1960 1080 L-40 1080 Z" fill="#cfa85e"/></g>;
  return <g>{sky('#a8d4e8','#a8a860')}<path d="M-40 630 Q600 530 1200 620 Q1600 670 1960 610 L1960 1080 L-40 1080 Z" fill="#9a9a58"/>
    <path d="M-40 830 Q700 750 1960 850 L1960 1080 L-40 1080 Z" fill="#828a4e"/></g>;
};
export const isPhoeniciaBg = (k:string): k is PhoeniciaBgKind => ['tyre_ph','coast_ph','harbor_ph','city_ph','plain_ph','field_ph','cedarbg_ph'].includes(k);
export const PHOENICIA_GROUND: Partial<Record<PhoeniciaBgKind,string>> = {tyre_ph:'#c9b06a',coast_ph:'#e3d3a4',harbor_ph:'#e3d3a4',city_ph:'#c9b06a',plain_ph:'#cfa85e',field_ph:'#828a4e',cedarbg_ph:'#5a7a44'};
