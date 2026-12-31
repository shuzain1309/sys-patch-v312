import React from 'react';
import {INK} from './world';
import type {PropT} from './world';

// UKRAINE PACK (2026-12-31). Device: THE MAP THAT WOULD NOT DIE (map_ua states rus/mongol/cossack/empire/today).
const GOLD = '#e8c14a', RED = '#a63a2e', BLUE = '#2b4a8e', GREEN = '#2e7a4a', GREEN_D = '#1e5a34';
const STONE = '#c9bda6', STONE_D = '#9a8a6e', WOOD = '#7a5a38', WOOD_D = '#5a4028', PAPER = '#f2ead8', SEA = '#2f7f9e', SAND = '#e3c98f';
const WheatStalk: React.FC<{x:number;y:number;s?:number}> = ({x,y,s=1}) => (<g stroke={GREEN_D} strokeWidth={16*s} strokeLinecap="round" fill="none">
  <path d={`M${x} ${y} V${y-190*s}`}/><path d={`M${x} ${y-110*s} h${-52*s} v${-58*s}`}/><path d={`M${x} ${y-140*s} h${52*s} v${-70*s}`}/></g>);
const HouseShape: React.FC<{x:number;y:number;w?:number;c?:string}> = ({x,y,w=520,c=RED}) => (<g>
  <rect x={x-w/2} y={y-190} width={w} height={190} fill="#f0e2c4" stroke={STONE_D} strokeWidth={4}/>
  <path d={`M${x-w/2-50} ${y-190} L${x} ${y-330} L${x+w/2+50} ${y-190} Z`} fill={c} stroke={WOOD_D} strokeWidth={5} strokeLinejoin="round"/>
  <rect x={x-40} y={y-135} width={80} height={135} fill={WOOD_D}/>
  {[-0.32,0.32].map((t,i)=><rect key={i} x={x+t*w-32} y={y-145} width={64} height={72} fill={GOLD} opacity={0.9} stroke={WOOD_D} strokeWidth={4}/>)}</g>);
const FlagUa: React.FC<{x:number;y:number}> = ({x,y}) => (<g><rect x={x-5} y={y-330} width={10} height={330} fill={WOOD_D}/>
  <rect x={x+5} y={y-330} width={64} height={116} fill={BLUE}/><rect x={x+69} y={y-330} width={64} height={116} fill={BLUE}/><rect x={x+133} y={y-330} width={64} height={116} fill={BLUE}/>
  <circle cx={x+101} cy={y-272} r={20} fill={GOLD} stroke={WOOD_D} strokeWidth={3}/></g>);
const FlagEmpire: React.FC<{x:number;y:number}> = ({x,y}) => (<g><rect x={x-5} y={y-330} width={10} height={330} fill={WOOD_D}/>
  {[0,1,2,3].map(i=><rect key={i} x={x+5} y={y-330+i*29} width={192} height={29} fill={i%2?PAPER:RED}/>)}
  <rect x={x+5} y={y-330} width={82} height={58} fill={BLUE}/></g>);

export const UkraineProp: React.FC<{p:PropT;f:number;d?:number;seed:string}> = ({p}) => {
  if (p.k==='map_ua') { const st=p.t??'today';
    const conf:Record<string,{label:string;sub:string}>={rus:{label:'KYIVAN RUS',sub:'ONE OF EUROPE LARGEST STATES'},mongol:{label:'1240: KYIV FALLS',sub:'THE MAP SHATTERS'},cossack:{label:'THE COSSACK HETMANATE',sub:'1648: A STATE RETURNS'},empire:{label:'DIVIDED BY EMPIRES',sub:'POLAND, RUSSIA, AUSTRIA'},today:{label:'UKRAINE TODAY',sub:'THE MAP THAT WOULD NOT DIE'}};
    const e=conf[st]??conf.today; const north = st==='rus'?BLUE:st==='cossack'?GOLD:st==='empire'?RED:BLUE;
    return <g><ellipse cx={0} cy={10} rx={390} ry={13} fill="#000" opacity={0.16}/>
      <rect x={-380} y={-520} width={760} height={456} fill={PAPER} stroke={STONE_D} strokeWidth={6}/>
      <path d="M-340 -470 L-60 -500 L180 -470 L330 -430 L300 -330 L90 -300 L-200 -320 L-340 -380 Z" fill={north} opacity={0.9}/>
      <path d="M-200 -320 L90 -300 L300 -330 L240 -220 L60 -150 L-90 -170 L-190 -240 Z" fill={GOLD}/>
      <path d="M-90 -170 L60 -150 L40 -90 L-40 -90 Z" fill={BLUE}/>
      <circle cx={-10} cy={-205} r={13} fill={RED} stroke={PAPER} strokeWidth={4}/>
      <text x={18} y={-196} fontSize={25} fontWeight={800} fill={INK}>KYIV</text>
      {st!=='rus'?<g><circle cx={150} cy={-345} r={11} fill={RED} stroke={PAPER} strokeWidth={4}/><text x={172} y={-336} fontSize={23} fontWeight={800} fill={INK}>DNIPRO RIVER</text></g>:null}
      <text x={0} y={52} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>{e.label}</text>
      <text x={0} y={92} textAnchor="middle" fontSize={24} fontWeight={700} fill={RED}>{e.sub}</text></g>; }
  if (p.k==='cathedral_ua') return <g><ellipse cx={0} cy={10} rx={370} ry={13} fill="#000" opacity={0.16}/>
    <rect x={-340} y={-260} width={680} height={260} fill={STONE} stroke={STONE_D} strokeWidth={5}/>
    <path d="M-120 -260 q120 -150 240 0 Z" fill={STONE} stroke={STONE_D} strokeWidth={5}/>
    <rect x={-46} y={-170} width={92} height={170} fill={WOOD_D}/><circle cx={0} cy={-300} r={30} fill={PAPER} stroke={STONE_D} strokeWidth={4}/>
    {[-260,260].map((x,i)=><rect key={i} x={x-34} y={-190} width={68} height={92} fill={WOOD_D}/>)}
    <WheatStalk x={-390} y={0} s={0.8}/><text x={0} y={52} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>SAINT SOPHIA, KYIV</text></g>;
  if (p.k==='cannon_ua') return <g><ellipse cx={0} cy={10} rx={360} ry={13} fill="#000" opacity={0.16}/>
    <path d="M-300 -210 L300 -300 L320 -238 L-280 -140 Z" fill="#3a3a44" stroke={INK} strokeWidth={5}/>
    <circle cx={-120} cy={-86} r={86} fill="none" stroke={WOOD_D} strokeWidth={20}/><circle cx={150} cy={-86} r={86} fill="none" stroke={WOOD_D} strokeWidth={20}/>
    {[-120,150].map((x,i)=><circle key={i} cx={x} cy={-86} r={20} fill={WOOD_D}/>)}
    {[0,1,2].map(i=><circle key={i} cx={300+i*8} cy={-34-i*44} r={30} fill="#2b2b33"/>)}
    <text x={0} y={52} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>COSSACK ARTILLERY</text></g>;
  if (p.k==='treaty_ua') return <g><ellipse cx={0} cy={10} rx={310} ry={12} fill="#000" opacity={0.16}/>
    <rect x={-240} y={-480} width={480} height={470} fill={PAPER} stroke={STONE_D} strokeWidth={6}/>
    <text x={0} y={-405} textAnchor="middle" fontSize={36} fontWeight={800} fill={INK}>PEREIASLAV</text>
    <text x={0} y={-358} textAnchor="middle" fontSize={26} fontWeight={700} fill={RED}>1654: THE FATEFUL PACT</text>
    {[0,1,2,3].map(i=><path key={i} d={`M-190 ${-300+i*52} h${380-(i%2)*70}`} stroke="#8a7a5e" strokeWidth={9} strokeLinecap="round"/>)}
    <circle cx={140} cy={-80} r={54} fill={RED} stroke="#7a241c" strokeWidth={5}/><text x={140} y={-68} textAnchor="middle" fontSize={28} fontWeight={800} fill={PAPER}>1654</text>
    <text x={0} y={52} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>EVERY EMPIRE. STILL UKRAINE.</text></g>;
  if (p.k==='wheat_ua') return <g><ellipse cx={0} cy={10} rx={340} ry={13} fill="#000" opacity={0.16}/>
    <path d="M-320 0 L-180 -260 L180 -260 L320 0 Z" fill={SAND} stroke={STONE_D} strokeWidth={5}/>
    {[-180,-60,70,190].map((x,i)=><circle key={i} cx={x} cy={-90-(i%2)*70} r={42} fill={GOLD} stroke="#b8860b" strokeWidth={6}/>)}
    <text x={0} y={-330} textAnchor="middle" fontSize={38} fontWeight={800} fill={INK}>THE BLACK EARTH</text>
    <text x={0} y={52} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>WHEAT THAT FED EMPIRES</text></g>;
  if (p.k==='cossack_ua') return <g><ellipse cx={0} cy={10} rx={370} ry={13} fill="#000" opacity={0.16}/>
    <path d="M-300 -170 q300 -190 600 0 l-40 90 h-520 Z" fill={PAPER} stroke={STONE_D} strokeWidth={5}/>
    <rect x={-320} y={-90} width={640} height={54} fill={WOOD}/>
    {[-210,210].map((x,i)=><g key={i}><circle cx={x} cy={-30} r={62} fill="none" stroke={WOOD_D} strokeWidth={16}/><circle cx={x} cy={-30} r={16} fill={WOOD_D}/></g>)}
    <WheatStalk x={370} y={0} s={0.7}/><text x={0} y={72} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>COSSACKS RODE THE STEPPE</text></g>;
  if (p.k==='fort_ua') return <g><ellipse cx={0} cy={10} rx={380} ry={13} fill="#000" opacity={0.16}/>
    <path d="M-370 0 L-300 -210 L300 -210 L370 0 Z" fill={GREEN_D}/>
    <rect x={-330} y={-300} width={660} height={96} fill={STONE} stroke={STONE_D} strokeWidth={5}/>
    {Array.from({length:11},(_,i)=><rect key={i} x={-330+i*62} y={-342} width={40} height={46} fill={STONE} stroke={STONE_D} strokeWidth={4}/>)}
    <FlagUa x={-60} y={-300}/><rect x={-48} y={-210} width={96} height={210} fill={WOOD_D}/>
    <text x={0} y={52} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>THE ZAPOROZHIAN SICH</text></g>;
  if (p.k==='flag_ua') return <g><ellipse cx={0} cy={10} rx={370} ry={13} fill="#000" opacity={0.16}/>
    <rect x={-380} y={-64} width={760} height={64} fill={STONE} stroke={STONE_D} strokeWidth={5}/>
    <FlagUa x={-260} y={-64}/><FlagEmpire x={90} y={-64}/>
    <text x={0} y={52} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>BLUE OVER GOLD</text></g>;
  if (p.k==='river_ua') return <g><ellipse cx={0} cy={10} rx={340} ry={13} fill="#000" opacity={0.16}/>
    <WheatStalk x={-160} y={0} s={1.5}/><WheatStalk x={130} y={0} s={1.1}/><circle cx={250} cy={-300} r={64} fill={GOLD}/>
    <text x={0} y={52} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>THE DNIPRO, UKRAINE SPINE</text></g>;
  return null;
};
export const UKRAINE_PROPS = ['map_ua','cathedral_ua','cannon_ua','treaty_ua','wheat_ua','cossack_ua','fort_ua','flag_ua','river_ua'];
export const isUkraineProp = (k:string) => UKRAINE_PROPS.includes(k);
export type UkraineBgKind = 'kyiv_ua'|'steppe_ua'|'coast_ua'|'field_ua'|'city_ua'|'harbor_ua'|'plain_ua';
export const UkraineBg: React.FC<{bg:UkraineBgKind;f:number;cx:number;seed:string}> = ({bg}) => {
  const sky=(c1='#a8d4e8',c2='#c9b06a')=><g><rect width={1920} height={1080} fill={c1}/><rect y={540} width={1920} height={540} fill={c2}/><circle cx={1640} cy={145} r={72} fill="#f2d98a"/></g>;
  if (bg==='kyiv_ua'||bg==='city_ua') return <g>{sky('#9fc8dc','#8a9a68')}
    {[140,480,1400,1740].map((hx,i)=><HouseShape key={i} x={hx} y={780+(i%2)*50} w={370}/>)}
    <g><rect x={850} y={330} width={220} height={430} fill={STONE} stroke={STONE_D} strokeWidth={5}/><path d="M820 330 L960 180 L1100 330 Z" fill={RED}/><rect x={928} y={460} width={64} height={110} fill={GOLD}/><rect x={928} y={620} width={64} height={140} fill={WOOD_D}/></g>
    <rect y={770} width={1920} height={310} fill="#7a9455"/><WheatStalk x={110} y={1030} s={1.1}/><WheatStalk x={1830} y={1030} s={1.1}/></g>;
  if (bg==='coast_ua'||bg==='harbor_ua') return <g>{sky('#a8dcec','#e3d3a4')}<rect y={540} width={1920} height={350} fill={SEA}/>
    {[0,1,2].map(i=><path key={i} d={`M-40 ${620+i*82} q300 -24 600 0 q300 24 600 0 q300 -24 760 0`} stroke={PAPER} strokeWidth={6} fill="none" opacity={0.55}/>)}
    <path d="M-40 890 Q700 815 1960 905 L1960 1080 L-40 1080 Z" fill="#e3d3a4"/><path d="M1250 540 L1430 300 L1610 540 Z" fill={GREEN_D}/></g>;
  if (bg==='steppe_ua'||bg==='plain_ua') return <g>{sky('#bfe0ee','#e3c98f')}
    <path d="M-40 640 Q600 540 1200 630 Q1600 680 1960 620 L1960 1080 L-40 1080 Z" fill="#dcb878"/>
    <path d="M-40 850 Q700 770 1960 860 L1960 1080 L-40 1080 Z" fill="#cfa85e"/>
    <WheatStalk x={200} y={930} s={1.3}/><WheatStalk x={1720} y={910} s={1.15}/></g>;
  return <g>{sky('#a8d4e8','#a8a860')}<path d="M-40 630 Q600 530 1200 620 Q1600 670 1960 610 L1960 1080 L-40 1080 Z" fill="#9a9a58"/>
    <path d="M-40 830 Q700 750 1960 850 L1960 1080 L-40 1080 Z" fill="#828a4e"/><WheatStalk x={190} y={920} s={1.2}/><WheatStalk x={1750} y={900} s={1.1}/></g>;
};
export const isUkraineBg = (k:string): k is UkraineBgKind => ['kyiv_ua','steppe_ua','coast_ua','field_ua','city_ua','harbor_ua','plain_ua'].includes(k);
export const UKRAINE_GROUND: Partial<Record<UkraineBgKind,string>> = {kyiv_ua:'#7a9455',steppe_ua:'#cfa85e',coast_ua:'#e3d3a4',field_ua:'#828a4e',city_ua:'#7a9455',harbor_ua:'#e3d3a4',plain_ua:'#cfa85e'};
