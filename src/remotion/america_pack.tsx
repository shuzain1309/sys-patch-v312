import React from 'react';
import {INK} from './world';
import type {PropT} from './world';

// AMERICA PACK (2027-01-02). Device: THE MAP OF MANY NATIONS (map_am states nations/cahokia/maya/aztec/inca/legacy).
const GOLD = '#e8c14a', TEAL = '#1e7a6e', TEAL_D = '#14524a', RED = '#a63a2e', GREEN = '#3f7a3a';
const STONE = '#c9bda6', STONE_D = '#9a8a6e', WOOD = '#7a5a38', WOOD_D = '#5a4028', PAPER = '#f2ead8', SAND = '#e3c98f', LAKE = '#2f7f9e';
const Pine: React.FC<{x:number;y:number;s?:number}> = ({x,y,s=1}) => (<g>
  <rect x={x-9*s} y={y-110*s} width={18*s} height={110*s} fill={WOOD_D}/>
  {[0,1,2].map(i=><path key={i} d={`M${x-(140-i*36)*s} ${y-(100+i*76)*s} L${x} ${y-(215+i*76)*s} L${x+(140-i*36)*s} ${y-(100+i*76)*s} Z`} fill="#2e6a4a" stroke="#1e4a32" strokeWidth={4*s} strokeLinejoin="round"/>)}</g>);
const StepPyramid: React.FC<{x:number;y:number;w?:number;c?:string}> = ({x,y,w=560,c=STONE}) => (<g>
  {[0,1,2,3].map(i=><rect key={i} x={x-w/2+i*w*0.11} y={y-(i+1)*62} width={w-i*w*0.22} height={62} fill={c} stroke={STONE_D} strokeWidth={4}/>)}
  <rect x={x-70} y={y-330} width={140} height={86} fill={c} stroke={STONE_D} strokeWidth={4}/>
  <rect x={x-26} y={y-310} width={52} height={66} fill={WOOD_D}/>
  <path d={`M${x-46} ${y} L${x-18} ${y-248} H${x+18} L${x+46} ${y} Z`} fill="#e8dcc0" stroke={STONE_D} strokeWidth={3}/></g>);
const MoundShape: React.FC<{x:number;y:number;w?:number}> = ({x,y,w=640}) => (<g>
  <path d={`M${x-w/2} ${y} L${x-w*0.28} ${y-200} H${x+w*0.28} L${x+w/2} ${y} Z`} fill="#8a9a58" stroke="#5a6a38" strokeWidth={5} strokeLinejoin="round"/>
  <rect x={x-110} y={y-330} width={220} height={130} fill={WOOD} stroke={WOOD_D} strokeWidth={5}/>
  <path d={`M${x-150} ${y-330} L${x} ${y-430} L${x+150} ${y-330} Z`} fill="#a86a3a" stroke={WOOD_D} strokeWidth={5} strokeLinejoin="round"/>
  <rect x={x-32} y={y-290} width={64} height={90} fill={WOOD_D}/></g>);

export const AmericaProp: React.FC<{p:PropT;f:number;d?:number;seed:string}> = ({p}) => {
  if (p.k==='map_am') { const st=p.t??'nations';
    const conf:Record<string,{label:string;sub:string}>={nations:{label:'MANY NATIONS, NOT ONE EMPIRE',sub:'CAHOKIA, MAYA, AZTEC, INCA'},cahokia:{label:'CAHOKIA ON THE MISSISSIPPI',sub:'A CITY OF MOUNDS'},maya:{label:'MAYA CITY STATES',sub:'TIKAL, PALENQUE, CHICHEN ITZA'},aztec:{label:'TENOCHTITLAN ON THE LAKE',sub:'CAPITAL OF THE MEXICA'},inca:{label:'TAWANTINSUYU',sub:'THE INCA ROAD EMPIRE'},legacy:{label:'1492 CHANGED EVERYTHING',sub:'BUT IT DID NOT START THE STORY'}};
    const e=conf[st]??conf.nations;
    return <g><ellipse cx={0} cy={10} rx={390} ry={13} fill="#000" opacity={0.16}/>
      <rect x={-380} y={-540} width={760} height={476} fill={PAPER} stroke={STONE_D} strokeWidth={6}/>
      <path d="M-330 -500 L-120 -520 L60 -460 L150 -380 L60 -330 L-40 -360 L-160 -320 L-300 -380 Z" fill={GOLD} opacity={0.9}/>
      <path d="M-60 -330 L90 -350 L150 -300 L60 -250 L-40 -280 Z" fill={TEAL} opacity={0.9}/>
      <path d="M60 -250 L170 -270 L230 -170 L170 -90 L90 -120 L40 -190 Z" fill={RED} opacity={0.88}/>
      {[[60,-410,'CAHOKIA'],[30,-300,'MAYA'],[-30,-320,'AZTEC'],[120,-180,'INCA']].map(([cx,cy,t],i)=><g key={i}><circle cx={cx as number} cy={cy as number} r={11} fill={RED} stroke={PAPER} strokeWidth={4}/><text x={(cx as number)+16} y={(cy as number)+8} fontSize={21} fontWeight={800} fill={INK}>{t}</text></g>)}
      <text x={0} y={52} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>{e.label}</text>
      <text x={0} y={92} textAnchor="middle" fontSize={24} fontWeight={700} fill={TEAL_D}>{e.sub}</text></g>; }
  if (p.k==='mound_am') return <g><ellipse cx={0} cy={10} rx={370} ry={13} fill="#000" opacity={0.16}/>
    <MoundShape x={0} y={0}/>
    <text x={0} y={52} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>MONKS MOUND, CAHOKIA</text></g>;
  if (p.k==='pyramid_am') return <g><ellipse cx={0} cy={10} rx={350} ry={13} fill="#000" opacity={0.16}/>
    <StepPyramid x={0} y={0}/>
    <text x={0} y={52} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>MAYA PYRAMID CITIES</text></g>;
  if (p.k==='tenochtitlan_am') return <g><ellipse cx={0} cy={10} rx={380} ry={13} fill="#000" opacity={0.16}/>
    <path d="M-370 0 Q0 -70 370 0 L370 0 L-370 0 Z" fill={LAKE}/>
    <StepPyramid x={-60} y={-40} w={460}/>
    <rect x={-150} y={-470} width={74} height={100} fill={STONE} stroke={STONE_D} strokeWidth={4}/>
    <rect x={30} y={-470} width={74} height={100} fill={STONE} stroke={STONE_D} strokeWidth={4}/>
    <path d="M-370 -6 H370" stroke={WOOD_D} strokeWidth={14}/>
    {[[-300],[300]].map(([cx],i)=><path key={i} d={`M${cx-70} -34 Q${cx} 6 ${cx+70} -34 L${cx+46} -12 Q${cx} 12 ${cx-46} -12 Z`} fill={WOOD} stroke={WOOD_D} strokeWidth={4}/>)}
    <text x={0} y={52} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>TENOCHTITLAN, CITY ON A LAKE</text></g>;
  if (p.k==='inca_am') return <g><ellipse cx={0} cy={10} rx={370} ry={13} fill="#000" opacity={0.16}/>
    {[0,1,2,3,4].map(i=><g key={i}><rect x={-340+i*46} y={-70-i*66} width={680-i*92} height={66} fill={i%2?'#7a9455':'#8aa860'} stroke="#5a6a38" strokeWidth={4}/><rect x={-340+i*46} y={-70-i*66} width={680-i*92} height={16} fill={STONE}/></g>)}
    <rect x={-90} y={-520} width={180} height={110} fill={STONE} stroke={STONE_D} strokeWidth={5}/>
    <path d="M-120 -520 L0 -610 L120 -520 Z" fill="#a86a3a" stroke={WOOD_D} strokeWidth={5} strokeLinejoin="round"/>
    <text x={0} y={52} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>INCA TERRACES IN THE ANDES</text></g>;
  if (p.k==='codex_am') return <g><ellipse cx={0} cy={10} rx={340} ry={13} fill="#000" opacity={0.16}/>
    <rect x={-320} y={-430} width={640} height={430} fill={PAPER} stroke={STONE_D} strokeWidth={6}/>
    {[0,1,2].map(r=>[0,1,2,3].map(c=><g key={`${r}-${c}`}><rect x={-280+c*150} y={-390+r*140} width={120} height={110} fill={[GOLD,TEAL,RED,GREEN][(r+c)%4]} opacity={0.85}/><circle cx={-220+c*150} cy={-350+r*140} r={24} fill={PAPER}/></g>))}
    <text x={0} y={52} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>WRITTEN BOOKS OF THE MAYA</text></g>;
  if (p.k==='calendar_am') return <g><ellipse cx={0} cy={10} rx={320} ry={13} fill="#000" opacity={0.16}/>
    <circle cx={0} cy={-250} r={230} fill={STONE} stroke={STONE_D} strokeWidth={8}/>
    <circle cx={0} cy={-250} r={160} fill="#e8dcc0" stroke={STONE_D} strokeWidth={5}/>
    <circle cx={0} cy={-250} r={78} fill={GOLD} stroke="#b8860b" strokeWidth={5}/>
    {Array.from({length:12},(_,i)=><circle key={i} cx={Math.cos(i*Math.PI/6)*195} cy={-250+Math.sin(i*Math.PI/6)*195} r={20} fill={TEAL}/>)}
    <text x={0} y={52} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>CALENDARS OLDER THAN EMPIRES</text></g>;
  if (p.k==='cliff_am') return <g><ellipse cx={0} cy={10} rx={370} ry={13} fill="#000" opacity={0.16}/>
    <path d="M-370 0 V-460 H370 V0 L250 0 V-300 H-250 V0 Z" fill="#c98e5e" stroke="#9a6a3a" strokeWidth={5}/>
    {[-180,-60,60,180].map((x,i)=><g key={i}><rect x={x-52} y={-260} width={104} height={150} fill="#e0b890" stroke={WOOD_D} strokeWidth={4}/><rect x={x-18} y={-210} width={36} height={100} fill={WOOD_D}/></g>)}
    <text x={0} y={52} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>CLIFF HOMES OF THE PUEBLO</text></g>;
  if (p.k==='canoe_am') return <g><ellipse cx={0} cy={10} rx={370} ry={13} fill="#000" opacity={0.16}/>
    <path d="M-350 -80 Q0 40 350 -80 L270 -10 Q0 70 -270 -10 Z" fill={WOOD} stroke={WOOD_D} strokeWidth={6}/>
    {[-180,0,180].map((x,i)=><g key={i}><circle cx={x} cy={-170} r={34} fill="#c98e5e"/><rect x={x-30} y={-140} width={60} height={90} fill={[TEAL,RED,GOLD][i]}/></g>)}
    <path d="M-370 24 q180 -26 370 0 q190 26 370 0" stroke={LAKE} strokeWidth={10} fill="none"/>
    <text x={0} y={92} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>TRADE BY RIVER AND CANOE</text></g>;
  return null;
};
export const AMERICA_PROPS = ['map_am','mound_am','pyramid_am','tenochtitlan_am','inca_am','codex_am','calendar_am','cliff_am','canoe_am'];
export const isAmericaProp = (k:string) => AMERICA_PROPS.includes(k);
export type AmericaBgKind = 'lake_am'|'jungle_am'|'andes_am'|'moundbg_am'|'cliffbg_am'|'plain_am'|'city_am';
export const AmericaBg: React.FC<{bg:AmericaBgKind;f:number;cx:number;seed:string}> = ({bg}) => {
  const sky=(c1='#a8d4e8',c2='#c9b06a')=><g><rect width={1920} height={1080} fill={c1}/><rect y={540} width={1920} height={540} fill={c2}/><circle cx={1640} cy={145} r={72} fill="#f2d98a"/></g>;
  if (bg==='lake_am'||bg==='city_am') return <g>{sky('#9fc8dc','#8a9a68')}<rect y={600} width={1920} height={480} fill={LAKE}/>
    {[0,1,2].map(i=><path key={i} d={`M-40 ${680+i*110} q300 -24 600 0 q300 24 600 0 q300 -24 760 0`} stroke={PAPER} strokeWidth={6} fill="none" opacity={0.5}/>)}
    <StepPyramid x={300} y={640} w={430}/><StepPyramid x={1620} y={650} w={380} c="#d8c9a8"/>
    <path d="M-40 900 Q700 840 1960 910 L1960 1080 L-40 1080 Z" fill="#e3d3a4"/></g>;
  if (bg==='jungle_am') return <g>{sky('#a8dcec','#3f7a3a')}
    <path d="M-40 620 Q600 520 1200 610 Q1600 660 1960 600 L1960 1080 L-40 1080 Z" fill="#2e6a4a"/>
    <StepPyramid x={960} y={760} w={520} c="#d8c9a8"/>
    <Pine x={180} y={1010} s={1.5}/><Pine x={1740} y={1000} s={1.4}/><Pine x={420} y={900} s={1.0}/><Pine x={1520} y={890} s={1.0}/></g>;
  if (bg==='andes_am') return <g>{sky('#b8d8ee','#8a9a68')}
    <path d="M-40 1080 L420 380 L760 1080 Z" fill="#6a7a5a"/><path d="M560 1080 L1050 300 L1500 1080 Z" fill="#7a8a62"/><path d="M1250 1080 L1620 440 L1960 1080 Z" fill="#5a6a4e"/>
    <path d="M970 420 L1050 300 L1130 420 L1080 460 L1050 430 L1020 460 Z" fill="#ffffff"/>
    {[0,1,2].map(i=><rect key={i} x={180+i*60} y={860-i*70} width={560-i*120} height={44} fill="#7a9455" stroke="#5a6a38" strokeWidth={4}/>)}</g>;
  if (bg==='cliffbg_am') return <g>{sky('#f0c98a','#c98e5e')}
    <path d="M-40 1080 V520 H560 V1080 Z" fill="#b87a4a"/><path d="M1320 1080 V460 H1960 V1080 Z" fill="#a86a3a"/>
    <path d="M-40 900 Q700 830 1960 910 L1960 1080 L-40 1080 Z" fill="#dcb878"/></g>;
  if (bg==='moundbg_am') return <g>{sky('#bfe0ee','#7a9455')}
    <path d="M-40 640 Q600 540 1200 630 Q1600 680 1960 620 L1960 1080 L-40 1080 Z" fill="#6a8a4e"/>
    <MoundShape x={330} y={860} w={520}/><MoundShape x={1620} y={880} w={460}/>
    <Pine x={960} y={820} s={0.9}/></g>;
  if (bg==='plain_am') return <g>{sky('#bfe0ee','#e3c98f')}
    <path d="M-40 640 Q600 540 1200 630 Q1600 680 1960 620 L1960 1080 L-40 1080 Z" fill="#dcb878"/>
    <path d="M-40 850 Q700 770 1960 860 L1960 1080 L-40 1080 Z" fill="#cfa85e"/></g>;
  return <g>{sky('#a8d4e8','#a8a860')}<path d="M-40 630 Q600 530 1200 620 Q1600 670 1960 610 L1960 1080 L-40 1080 Z" fill="#9a9a58"/>
    <path d="M-40 830 Q700 750 1960 850 L1960 1080 L-40 1080 Z" fill="#828a4e"/></g>;
};
export const isAmericaBg = (k:string): k is AmericaBgKind => ['lake_am','jungle_am','andes_am','moundbg_am','cliffbg_am','plain_am','city_am'].includes(k);
export const AMERICA_GROUND: Partial<Record<AmericaBgKind,string>> = {lake_am:'#e3d3a4',jungle_am:'#2e6a4a',andes_am:'#7a8a62',moundbg_am:'#6a8a4e',cliffbg_am:'#dcb878',plain_am:'#cfa85e',city_am:'#e3d3a4'};
