import React from 'react';
import {INK} from './world';
import type {PropT} from './world';

// ── AI PACK (2026-12-26) ─────────────────────────────────────────────────
// "How AI Learned to Imitate Us" documentary. Device: THE VIDEO-CALL GRID
// (videocall_ai real/fake/family). Colour grammar: trust amber/paper,
// machine cyan, danger/fake red, proven green, scenario amber, not-AI grey.
// Headline prop typesets ONLY verified real headlines (exact text, outlet,
// date) — see real-headlines.md; exact screenshot pins preferred at ship.

const CYAN = '#22d3ee', RED = '#dc2626', GREEN = '#16a34a', AMBER = '#f59e0b';
const BRASS = '#c9972e', BRASS_D = '#8a6a1e', PAPER = '#f7f2df';
const SKINS = ['#eec39b', '#c98a5a', '#8a5a3a', '#f0d2b6'];
const SHIRTS = ['#2b4a8e', '#b03a2e', '#0f766e', '#6a5a9e'];
const shadow = (w: number) => <ellipse cx={0} cy={8} rx={w} ry={12} fill="#000" opacity={0.16} />;
const label = (t: string) => (
  <text x={0} y={52} textAnchor="middle" fontSize={29} fontWeight={800} fill={INK}>{t}</text>
);

export const AiProp: React.FC<{p: PropT; f: number; d?: number; seed: string}> = ({p}) => {
  if (p.k === 'videocall_ai') {
  const fake = p.t === 'fake'; const fam = p.t === 'family';
  const faces = [[-180,-470],[180,-470],[-180,-190],[180,-190]];
  return <g>{shadow(380)}
    <rect x={-380} y={-640} width={760} height={620} rx={26} fill="#101826" stroke="#2b3a55" strokeWidth={6}/>
    {faces.map(([fx,fy],i)=>(<g key={i}>
      <rect x={fx-160} y={fy-120} width={320} height={250} rx={16} fill={fake&&i<3?'#3a1626':'#1d2c44'} stroke={fake&&i<3?RED:CYAN} strokeWidth={4}/>
      <circle cx={fx} cy={fy-30} r={52} fill={SKINS[i%4]}/>
      <path d={`M${fx-72} ${fy+104} q72 -86 144 0 Z`} fill={SHIRTS[i%4]}/>
      <circle cx={fx-19} cy={fy-42} r={6} fill={INK}/><circle cx={fx+19} cy={fy-42} r={6} fill={INK}/>
      <path d={`M${fx-20} ${fy-6} q20 ${fake&&i<3?-14:14} 40 0`} stroke={INK} strokeWidth={5} fill="none"/>
      {fake&&i<3&&<g>{[-70,-24,22,68].map((gy,j)=><rect key={j} x={fx-160} y={fy+gy} width={320} height={13} fill={RED} opacity={0.55}/>)}</g>}
      <rect x={fx-160} y={fy+96} width={150} height={34} fill="#000" opacity={0.65}/>
      <text x={fx-148} y={fy+120} fontSize={21} fontWeight={700} fill="#fff">{fake&&i<3?'NOT REAL':fam&&i===3?'YOU':'ON CALL'}</text>
    </g>))}
    <circle cx={-52} cy={-58} r={24} fill={RED}/><rect x={8} y={-82} width={54} height={48} rx={12} fill="#33415e"/>
    {label(fake?'EVERY FACE WAS FAKE':'THE VIDEO CALL')}
  </g>;
  }
  if (p.k === 'smartphone_ai') {
  return <g>{shadow(220)}
    <rect x={-150} y={-620} width={300} height={600} rx={38} fill="#101826" stroke="#2b3a55" strokeWidth={7}/>
    <rect x={-128} y={-566} width={256} height={470} rx={18} fill="#16263f"/>
    <circle cx={0} cy={-452} r={58} fill={SKINS[1]}/>
    <path d="M-78 -318 q78 -92 156 0 Z" fill={SHIRTS[1]}/>
    {[-44,-22,0,22,44].map((wx,i)=>(<rect key={i} x={wx-7} y={-268-Math.abs(44-Math.abs(wx))*0.9} width={14} height={56+Math.abs(44-Math.abs(wx))*1.8} rx={7} fill={CYAN}/>))}
    <text x={0} y={-150} textAnchor="middle" fontSize={27} fontWeight={800} fill="#fff">VOICE CLONED</text>
    <circle cx={0} cy={-62} r={25} fill={RED}/>
    {label('SECONDS OF AUDIO IS ENOUGH')}
  </g>;
  }
  if (p.k === 'brass_engine') {
  return <g>{shadow(380)}
    {[-210,0,210].map((gx,i)=>(<g key={i}>
      <circle cx={gx} cy={-300-(i%2)*90} r={118-(i%2)*24} fill="none" stroke={BRASS} strokeWidth={34} strokeDasharray="26 17"/>
      <circle cx={gx} cy={-300-(i%2)*90} r={34} fill={BRASS_D}/>
      {[0,60,120].map((a,j)=><path key={j} d={`M${gx-92*Math.cos(a*Math.PI/180)} ${-300-(i%2)*90-92*Math.sin(a*Math.PI/180)} L${gx+92*Math.cos(a*Math.PI/180)} ${-300-(i%2)*90+92*Math.sin(a*Math.PI/180)}`} stroke={BRASS_D} strokeWidth={15}/>)}
    </g>))}
    <rect x={-330} y={-128} width={660} height={108} fill="#6b4a26" stroke={INK} strokeWidth={4}/>
    {Array.from({length:11},(_,i)=><rect key={i} x={-300+i*58} y={-102} width={34} height={54} fill={PAPER}/>)}
    {label('THE ANALYTICAL ENGINE, IN BRASS')}
  </g>;
  }
  if (p.k === 'punchcard_ai') {
  return <g>{shadow(340)}
    <rect x={-320} y={-470} width={640} height={430} rx={16} fill={PAPER} stroke={INK} strokeWidth={5}/>
    {Array.from({length:6},(_,r)=>Array.from({length:10},(_,c)=>(
      <circle key={`${r}-${c}`} cx={-258+c*57} cy={-402+r*62} r={15} fill={(r*7+c*3)%4===0?INK:'#d8c9a3'}/>)))}
    <path d="M-320 -470 h640" stroke={RED} strokeWidth={14}/>
    {label('INSTRUCTIONS ON PUNCHED CARDS')}
  </g>;
  }
  if (p.k === 'enigma_ai') {
  return <g>{shadow(340)}
    <rect x={-320} y={-470} width={640} height={450} rx={20} fill="#3a2c1c" stroke={INK} strokeWidth={6}/>
    {[-190,0,190].map((rx,i)=>(<g key={i}><circle cx={rx} cy={-378} r={72} fill="#57432a" stroke={BRASS} strokeWidth={8}/>
      <text x={rx} y={-356} textAnchor="middle" fontSize={52} fontWeight={800} fill={PAPER}>{'ABC'[i]}</text></g>))}
    {Array.from({length:3},(_,r)=>Array.from({length:8},(_,c)=>(
      <circle key={`${r}-${c}`} cx={-238+c*68} cy={-238+r*72} r={19} fill={(r+c)%5===0?'#ffd34d':'#241a10'} stroke={BRASS_D} strokeWidth={3}/>)))}
    {label('ENIGMA: CODE BY ROTOR')}
  </g>;
  }
  if (p.k === 'eniac_ai') {
  return <g>{shadow(390)}
    <rect x={-390} y={-620} width={780} height={600} fill="#26303c" stroke={INK} strokeWidth={6}/>
    {Array.from({length:5},(_,r)=>Array.from({length:9},(_,c)=>(
      <g key={`${r}-${c}`}><rect x={-348+c*82} y={-584+r*104} width={58} height={82} rx={24} fill={(r*3+c)%4===0?'#ffb347':'#7a4a26'} opacity={0.95}/>
      <circle cx={-319+c*82} cy={-556+r*104} r={13} fill="#ffe2a8"/></g>)))}
    {[-260,-80,110,280].map((cx,i)=><path key={i} d={`M${cx} -70 q40 46 96 20`} stroke={i%2?RED:CYAN} strokeWidth={11} fill="none"/>)}
    {label('ENIAC: A ROOM OF VACUUM TUBES')}
  </g>;
  }
  if (p.k === 'perceptron_ai') {
  return <g>{shadow(360)}
    {[-300,-300,-300].map((x,i)=>(<g key={i}><circle cx={x} cy={-470+i*170} r={44} fill={CYAN}/><path d={`M${x+44} ${-470+i*170} L-70 -300`} stroke={INK} strokeWidth={6}/></g>))}
    <circle cx={0} cy={-300} r={78} fill={AMBER} stroke={INK} strokeWidth={5}/>
    <text x={0} y={-282} textAnchor="middle" fontSize={44} fontWeight={800} fill={INK}>Σ</text>
    <path d="M78 -300 h190" stroke={INK} strokeWidth={8}/><path d="M268 -300 l-34 -20 v40 Z" fill={INK}/>
    <rect x={282} y={-348} width={130} height={96} rx={14} fill={GREEN}/>
    <text x={347} y={-288} textAnchor="middle" fontSize={34} fontWeight={800} fill="#fff">YES?</text>
    {label('THE PERCEPTRON LEARNS BY GUESSING')}
  </g>;
  }
  if (p.k === 'chatwindow_ai') {
  const gpt = p.t === 'gpt';
  return <g>{shadow(360)}
    <rect x={-360} y={-600} width={720} height={580} rx={24} fill="#f4f6f8" stroke={INK} strokeWidth={6}/>
    <rect x={-360} y={-600} width={720} height={74} rx={24} fill={gpt?'#0f766e':'#5b4a8a'}/>
    <text x={-322} y={-550} fontSize={34} fontWeight={800} fill="#fff">{gpt?'CHATGPT':'ELIZA'}</text>
    <rect x={-322} y={-486} width={420} height={86} rx={24} fill="#dbe7f5"/>
    <text x={-292} y={-432} fontSize={29} fill={INK}>{gpt?'Write my essay...':'I feel sad today.'}</text>
    <rect x={-96} y={-366} width={418} height={112} rx={24} fill={gpt?'#d7f0e8':'#e6def5'}/>
    <text x={-66} y={-316} fontSize={29} fill={INK}>{gpt?'Of course. Here is...':'Why do you feel sad?'}</text>
    <rect x={-322} y={-150} width={500} height={62} rx={30} fill="#fff" stroke="#b9c4d0" strokeWidth={4}/>
    {[0,1,2].map(i=><circle key={i} cx={-262+i*44} cy={-119} r={11} fill="#8aa0b8"/>)}
    {label(gpt?'FLUENT, CONFIDENT, SOMETIMES WRONG':'IT UNDERSTOOD NOTHING')}
  </g>;
  }
  if (p.k === 'ruletree_ai') {
  return <g>{shadow(370)}
    <rect x={-150} y={-620} width={300} height={92} rx={16} fill={AMBER} stroke={INK} strokeWidth={5}/>
    <text x={0} y={-562} textAnchor="middle" fontSize={36} fontWeight={800} fill={INK}>IF symptom A</text>
    {[-240,240].map((bx,i)=>(<g key={i}><path d={`M0 -528 L${bx} -428`} stroke={INK} strokeWidth={7}/>
      <rect x={bx-150} y={-428} width={300} height={92} rx={16} fill={i?RED:CYAN} stroke={INK} strokeWidth={5}/>
      <text x={bx} y={-370} textAnchor="middle" fontSize={33} fontWeight={800} fill="#fff">{i?'THEN diagnosis C':'AND test B'}</text>
      <path d={`M${bx} -336 L${bx} -240`} stroke={INK} strokeWidth={7}/>
      <rect x={bx-130} y={-240} width={260} height={84} rx={16} fill="#e8edf2" stroke={INK} strokeWidth={5}/>
      <text x={bx} y={-186} textAnchor="middle" fontSize={31} fontWeight={800} fill={INK}>{i?'CRACKS HERE':'RULE 4,096'}</text></g>))}
    <path d="M240 -240 l-34 70 l52 26 l-30 66" stroke={RED} strokeWidth={9} fill="none"/>
    {label('EXPERT SYSTEMS: RULES, THEN BRITTLE')}
  </g>;
  }
  if (p.k === 'chessboard_ai') {
  return <g>{shadow(340)}
    {Array.from({length:8},(_,r)=>Array.from({length:8},(_,c)=>(
      <rect key={`${r}-${c}`} x={-320+c*80} y={-640+r*80} width={80} height={80} fill={(r+c)%2?'#7a4a26':'#ecd9b0'}/>)))}
    <text x={-120} y={-196} textAnchor="middle" fontSize={150} fill={INK}>♞</text>
    <text x={128} y={-428} textAnchor="middle" fontSize={150} fill="#fff" stroke={INK} strokeWidth={2}>♜</text>
    <path d="M-120 -260 L88 -420" stroke={RED} strokeWidth={10} strokeDasharray="18 14"/>
    {label('DEEP BLUE SEARCHED. IT DID NOT LEARN.')}
  </g>;
  }
  if (p.k === 'neuralnet_ai') {
  const back = p.t === 'backprop';
  const layers = [[-320,3],[-110,5],[110,5],[320,2]];
  const pos = layers.map(([lx,n])=>Array.from({length:n},(_,i)=>[lx,-300+(i-(n-1)/2)*128]));
  return <g>{shadow(380)}
    {pos.slice(0,-1).map((layer,li)=>layer.map(([x1,y1],i)=>pos[li+1].map(([x2,y2],j)=>(
      <path key={`${li}-${i}-${j}`} d={`M${x1} ${y1} L${x2} ${y2}`} stroke={back?RED:CYAN} strokeWidth={3} opacity={0.55}/>))))}
    {pos.flat().map(([x,y],i)=><circle key={i} cx={x} cy={y} r={34} fill={i%3?AMBER:CYAN} stroke={INK} strokeWidth={4}/>)}
    {back&&<path d="M300 -170 Q0 -60 -300 -170" stroke={RED} strokeWidth={10} fill="none" markerEnd="url(#arr)"/>}
    {label(back?'ERROR FLOWS BACKWARDS':'LAYERS LEARN FEATURES')}
  </g>;
  }
  if (p.k === 'gpu_ai') {
  return <g>{shadow(340)}
    <rect x={-300} y={-560} width={600} height={480} rx={24} fill="#17351f" stroke={INK} strokeWidth={6}/>
    <rect x={-190} y={-470} width={380} height={300} rx={18} fill="#101826" stroke={GREEN} strokeWidth={6}/>
    <text x={0} y={-300} textAnchor="middle" fontSize={74} fontWeight={800} fill={GREEN}>GPU</text>
    {Array.from({length:4},(_,r)=>Array.from({length:6},(_,c)=>(
      <rect key={`${r}-${c}`} x={-262+c*92} y={-128+r*0} width={58} height={34} fill={GREEN} opacity={0.85}/>)))}
    {[-240,-120,0,120,240].map((px,i)=><path key={i} d={`M${px} -560 v-58 M${px} -80 v58`} stroke={BRASS} strokeWidth={14}/>)}
    {label('GAMING CHIPS, PARALLEL ARITHMETIC')}
  </g>;
  }
  if (p.k === 'imagenet_ai') {
  const cols=['#e07b2a','#3a9e8a','#2b4a8e','#b03a2e','#6a5a9e','#c9972e'];
  return <g>{shadow(380)}
    {Array.from({length:3},(_,r)=>Array.from({length:5},(_,c)=>(
      <g key={`${r}-${c}`}><rect x={-360+c*148} y={-620+r*150} width={132} height={132} rx={12} fill={cols[(r*5+c)%6]}/>
      <circle cx={-294+c*148} cy={-566+r*150} r={26} fill="#fff" opacity={0.85}/>
      <rect x={-344+c*148} y={-522+r*150} width={100} height={22} fill="#000" opacity={0.45}/></g>)))}
    <rect x={-360} y={-142} width={720} height={54} fill="#101826"/>
    <rect x={-360} y={-142} width={720*0.153} height={54} fill={GREEN}/>
    <text x={0} y={-104} textAnchor="middle" fontSize={30} fontWeight={800} fill="#fff">ERROR 15.3% — THE CHASM</text>
    {label('IMAGENET: MILLIONS OF LABELLED PHOTOS')}
  </g>;
  }
  if (p.k === 'goboard_ai') {
  return <g>{shadow(340)}
    <rect x={-340} y={-660} width={680} height={640} fill="#dcb26a" stroke={INK} strokeWidth={6}/>
    {Array.from({length:10},(_,i)=>(<g key={i}>
      <path d={`M${-300+i*67} -620 v560`} stroke={INK} strokeWidth={3}/>
      <path d={`M-300 ${-620+i*62} h600`} stroke={INK} strokeWidth={3}/></g>))}
    {[[0,1],[2,3],[4,2],[6,5],[3,7],[7,8],[8,4],[1,6]].map(([c,r],i)=>(
      <circle key={i} cx={-300+c*67} cy={-620+r*62} r={27} fill={i%2?'#fff':INK} stroke={INK} strokeWidth={3}/>))}
    <circle cx={-300+5*67} cy={-620+4*62} r={40} fill="none" stroke={RED} strokeWidth={9}/>
    <circle cx={-300+5*67} cy={-620+4*62} r={27} fill={INK}/>
    <text x={118} y={-330} fontSize={36} fontWeight={800} fill={RED}>MOVE 37</text>
    {label('ALPHAGO: THE MOVE NO HUMAN WOULD PLAY')}
  </g>;
  }
  if (p.k === 'attention_ai') {
  const words=['The','machine','learned','to','imitate','us'];
  return <g>{shadow(390)}
    {words.map((w,i)=>(<g key={i}><rect x={-390+i*134} y={-300} width={122} height={84} rx={14} fill={i===4?AMBER:'#dbe7f5'} stroke={INK} strokeWidth={4}/>
      <text x={-329+i*134} y={-246} textAnchor="middle" fontSize={30} fontWeight={800} fill={INK}>{w}</text></g>))}
    {[[0,4],[1,4],[2,5],[4,5],[1,2]].map(([a,b],i)=>(
      <path key={i} d={`M${-329+a*134} -300 Q${(-329+a*134-329+b*134)/2} ${-520-Math.abs(b-a)*36} ${-329+b*134} -300`} stroke={i%2?CYAN:RED} strokeWidth={7} fill="none" opacity={0.85}/>))}
    {label('ATTENTION: WHICH WORDS MATTER TO WHICH')}
  </g>;
  }
  if (p.k === 'agent_ai') {
  return <g>{shadow(370)}
    <rect x={-370} y={-600} width={740} height={560} rx={22} fill="#f4f6f8" stroke={INK} strokeWidth={6}/>
    <rect x={-370} y={-600} width={740} height={66} rx={22} fill="#26303c"/>
    {[-318,-262,-206].map((cx,i)=><circle key={i} cx={cx} cy={-567} r={15} fill={[RED,AMBER,GREEN][i]}/>)}
    {['BOOK','CODE','BROWSE','BUY'].map((t,i)=>(<g key={i}>
      <rect x={-320+(i%2)*330} y={-470+Math.floor(i/2)*180} width={300} height={140} rx={18} fill={i%2?'#d7f0e8':'#dbe7f5'} stroke={INK} strokeWidth={4}/>
      <text x={-170+(i%2)*330} y={-384+Math.floor(i/2)*180} textAnchor="middle" fontSize={40} fontWeight={800} fill={INK}>{t}</text></g>))}
    <path d="M150 -190 l54 118 l-42 -14 l-24 58 l-34 -14 l24 -58 l-40 8 Z" fill={INK}/>
    {label('AGENTS ACT, NOT JUST ANSWER')}
  </g>;
  }
  if (p.k === 'headline_ai') {
  const lines = (p.tx ?? 'REAL HEADLINE').split('|');
  const stamp = p.t ?? 'proven';
  const sc = stamp==='proven'?GREEN:stamp==='scenario'?AMBER:stamp==='notai'?'#6b7280':RED;
  return <g>{shadow(390)}
    <rect x={-390} y={-640} width={780} height={620} fill="#f7f2df" stroke={INK} strokeWidth={6}/>
    <rect x={-390} y={-640} width={780} height={16} fill={INK}/>
    {lines.map((ln,i)=>(<text key={i} x={0} y={-520+i*76} textAnchor="middle" fontSize={i===0?30:58} fontWeight={800} fill={i===0?'#6b7280':INK}>{ln}</text>))}
    {[-300,-180,-60,60,180].map((ly,i)=><rect key={i} x={-330} y={ly} width={660-(i%3)*120} height={20} fill="#c9c2ab"/>)}
    <g transform="rotate(-8 220 -120)"><rect x={60} y={-168} width={320} height={86} fill="none" stroke={sc} strokeWidth={9}/>
    <text x={220} y={-110} textAnchor="middle" fontSize={44} fontWeight={800} fill={sc}>{stamp.toUpperCase()}</text></g>
    {label('REAL HEADLINE, REAL OUTLET, REAL DATE')}
  </g>;
  }
  if (p.k === 'departureboard_ai') {
  const rows=[['LONDON','ON TIME',GREEN],['NEW YORK','CANCELLED',RED],['CHICAGO','CANCELLED',RED],['ATLANTA','DELAYED',AMBER],['DALLAS','CANCELLED',RED]];
  return <g>{shadow(380)}
    <rect x={-380} y={-620} width={760} height={600} rx={18} fill="#101826" stroke={INK} strokeWidth={6}/>
    <text x={-330} y={-548} fontSize={40} fontWeight={800} fill="#ffd34d">DEPARTURES</text>
    {rows.map(([city,st,c],i)=>(<g key={i}>
      <rect x={-340} y={-500+i*92} width={680} height={76} fill="#1d2c44"/>
      <text x={-312} y={-450+i*92} fontSize={36} fontWeight={800} fill="#fff">{city}</text>
      <text x={312} y={-450+i*92} textAnchor="end" fontSize={36} fontWeight={800} fill={c}>{st}</text></g>))}
    {label('ONE BAD FILE GROUNDS A CONTINENT')}
  </g>;
  }
  if (p.k === 'trading_ai') {
  return <g>{shadow(380)}
    <rect x={-380} y={-620} width={760} height={560} rx={18} fill="#0d1520" stroke={INK} strokeWidth={6}/>
    {[0,1,2,3].map(i=><path key={i} d={`M-340 ${-520+i*110} h680`} stroke="#26303c" strokeWidth={4}/>)}
    <path d="M-340 -470 L-200 -440 L-80 -486 L40 -420 L130 -560 L210 -300 L300 -340 L340 -320" stroke={RED} strokeWidth={11} fill="none"/>
    {Array.from({length:9},(_,i)=>(<rect key={i} x={-330+i*76} y={-190-(i%4)*26} width={44} height={90+(i%4)*26} fill={i>4?RED:GREEN} opacity={0.9}/>))}
    {label('MACHINES TRADING WITH MACHINES')}
  </g>;
  }
  if (p.k === 'datacenter_ai') {
  return <g>{shadow(390)}
    {[-300,-100,100,300].map((rx,i)=>(<g key={i}>
      <rect x={rx-82} y={-600} width={164} height={580} fill="#16263f" stroke={CYAN} strokeWidth={4}/>
      {Array.from({length:7},(_,r)=>(<g key={r}><rect x={rx-62} y={-562+r*78} width={124} height={52} fill="#1d2c44"/>
        <circle cx={rx+38} cy={-536+r*78} r={9} fill={(r+i)%3?GREEN:AMBER}/></g>))}</g>))}
    {label('FACTORIES OF COGNITION')}
  </g>;
  }
  if (p.k === 'feed_ai') {
  return <g>{shadow(300)}
    <rect x={-190} y={-640} width={380} height={620} rx={36} fill="#101826" stroke="#2b3a55" strokeWidth={7}/>
    {[0,1,2,3].map(i=>(<g key={i}><rect x={-158} y={-584+i*140} width={316} height={118} rx={16} fill={i===1?'#3a1626':'#1d2c44'}/>
      <circle cx={-104} cy={-525+i*140} r={30} fill={SKINS[i%4]}/>
      <rect x={-56} y={-552+i*140} width={180} height={20} fill="#8aa0b8"/>
      <rect x={-56} y={-516+i*140} width={130} height={20} fill="#5b718c"/>
      {i===1&&<text x={104} y={-508} textAnchor="middle" fontSize={27} fontWeight={800} fill={RED}>FAKE</text>}</g>))}
    {label('THE ALGORITHM CHOSE WHAT YOU SEE')}
  </g>;
  }
  if (p.k === 'ballot_ai') {
  return <g>{shadow(320)}
    <path d="M-240 -120 h480 l-44 120 h-392 Z" fill="#2b4a8e" stroke={INK} strokeWidth={6}/>
    <rect x={-196} y={-24} width={392} height={24} fill={INK}/>
    <rect x={-110} y={-470} width={220} height={340} fill={PAPER} stroke={INK} strokeWidth={5} transform="rotate(-6)"/>
    <path d="M-62 -330 l44 52 l96 -118" stroke={RED} strokeWidth={17} fill="none"/>
    {[-44,-22,0,22,44].map((wx,i)=>(<rect key={i} x={190+wx-6} y={-430-Math.abs(44-Math.abs(wx))} width={12} height={70+Math.abs(44-Math.abs(wx))*2} rx={6} fill={RED}/>))}
    <text x={190} y={-300} textAnchor="middle" fontSize={30} fontWeight={800} fill={RED}>FAKE VOICE?</text>
    {label('EVIDENCE ITSELF CAN BE FORGED')}
  </g>;
  }
  if (p.k === 'drone_ai') {
  return <g>{shadow(300)}
    <rect x={-110} y={-430} width={220} height={110} rx={44} fill="#26303c" stroke={INK} strokeWidth={5}/>
    <circle cx={0} cy={-338} r={34} fill={RED}/><circle cx={0} cy={-338} r={15} fill={INK}/>
    {[-260,260].map((ax,i)=>(<g key={i}><path d={`M${ax<0?-90:90} -400 L${ax} -470`} stroke={INK} strokeWidth={16}/>
      <ellipse cx={ax} cy={-482} rx={118} ry={17} fill="#8aa0b8" opacity={0.85}/></g>))}
    <text x={0} y={-540} textAnchor="middle" fontSize={92} fontWeight={800} fill={RED}>?</text>
    {label('DECISIONS AT MACHINE SPEED')}
  </g>;
  }
  if (p.k === 'winter_ai') {
  return <g>{shadow(360)}
    <path d="M-340 -140 L-160 -300 L-20 -230 L150 -430 L330 -520" stroke={CYAN} strokeWidth={12} fill="none"/>
    <path d="M150 -430 L330 -180" stroke={RED} strokeWidth={12} strokeDasharray="20 14"/>
    {Array.from({length:26},(_,i)=>(<text key={i} x={-350+(i*97)%700} y={-580+(i*61)%430} fontSize={40} fill="#bcd8ee">✳</text>))}
    <rect x={-70} y={-250} width={56} height={220} rx={28} fill="#dbe7f5" stroke={INK} strokeWidth={5}/>
    <rect x={-56} y={-120} width={28} height={76} fill={CYAN}/>
    <circle cx={-42} cy={-8} r={42} fill={CYAN} stroke={INK} strokeWidth={5}/>
    {label('THE AI WINTER: FUNDING FREEZES')}
  </g>;
  }
  if (p.k === 'timeline_ai') {
  const marks=[['1830s','BRASS'],['1950','TURING'],['1956','DARTMOUTH'],['2012','ALEXNET'],['2017','ATTENTION'],['2022','CHATGPT']];
  return <g>{shadow(400)}
    <path d="M-400 -300 h800" stroke={INK} strokeWidth={10}/>
    {marks.map(([yr,tx],i)=>{const x=-360+i*144; return (<g key={i}>
      <circle cx={x} cy={-300} r={24} fill={i===5?RED:AMBER} stroke={INK} strokeWidth={4}/>
      <text x={x} y={-356} textAnchor="middle" fontSize={31} fontWeight={800} fill={INK}>{yr}</text>
      <text x={x} y={-226} textAnchor="middle" fontSize={23} fontWeight={800} fill="#5b4a2a">{tx}</text></g>);})}
    {label('TWO CENTURIES IN ONE LINE')}
  </g>;
  }
  if (p.k === 'checklist_ai') {
  const n = p.n ?? 7;
  const rules=['CODE WORD','CALL BACK','NO URGENT TRANSFER','BANK FRICTION','PASSKEYS','BRIEF PARENTS','FIRST HOUR'];
  return <g>{shadow(340)}
    <rect x={-330} y={-650} width={660} height={630} rx={22} fill={PAPER} stroke={INK} strokeWidth={6}/>
    <text x={0} y={-584} textAnchor="middle" fontSize={42} fontWeight={800} fill={INK}>PROTECT YOUR FAMILY</text>
    {rules.map((r,i)=>(<g key={i} opacity={i<n?1:0.28}>
      <rect x={-282} y={-540+i*72} width={44} height={44} rx={10} fill={i<n?GREEN:'#c9c2ab'}/>
      {i<n&&<path d={`M-274 ${-518+i*72} l14 16 l28 -34`} stroke="#fff" strokeWidth={9} fill="none"/>}
      <text x={-214} y={-506+i*72} fontSize={36} fontWeight={800} fill={INK}>{`${i+1}. ${r}`}</text></g>))}
    {label('SEVEN RULES. DO THEM TODAY.')}
  </g>;
  }
  if (p.k === 'codeword_ai') {
  return <g>{shadow(340)}
    <path d="M-330 -560 h500 v250 h-330 l-90 96 v-96 h-80 Z" fill="#d7f0e8" stroke={INK} strokeWidth={6}/>
    <text x={-80} y={-446} textAnchor="middle" fontSize={52} fontWeight={800} fill={INK}>CODE WORD?</text>
    <text x={-80} y={-376} textAnchor="middle" fontSize={34} fontWeight={700} fill="#0f766e">SAY IT, OR I HANG UP</text>
    <circle cx={238} cy={-210} r={74} fill="none" stroke={AMBER} strokeWidth={30}/>
    <path d="M292 -158 L410 -40 M356 -94 l54 8 M390 -60 l50 4" stroke={AMBER} strokeWidth={30}/>
    {label('THE FAMILY CODE WORD')}
  </g>;
  }
  if (p.k === 'passkey_ai') {
  return <g>{shadow(300)}
    <path d="M0 -620 L250 -530 V-280 Q250 -90 0 10 Q-250 -90 -250 -280 V-530 Z" fill="#0f766e" stroke={INK} strokeWidth={6}/>
    <circle cx={0} cy={-400} r={74} fill="none" stroke="#fff" strokeWidth={30}/>
    <path d="M52 -348 L150 -250 M104 -296 l52 4 M132 -268 l48 4" stroke="#fff" strokeWidth={30}/>
    {label('PASSKEYS: NOTHING TO PHISH')}
  </g>;
  }
  if (p.k === 'bankapp_ai') {
  return <g>{shadow(260)}
    <rect x={-190} y={-620} width={380} height={600} rx={36} fill="#101826" stroke="#2b3a55" strokeWidth={7}/>
    <rect x={-156} y={-566} width={312} height={470} rx={18} fill="#f4f6f8"/>
    <text x={0} y={-500} textAnchor="middle" fontSize={34} fontWeight={800} fill={INK}>TRANSFER</text>
    <text x={0} y={-420} textAnchor="middle" fontSize={58} fontWeight={800} fill={RED}>$25,600,000</text>
    <rect x={-126} y={-366} width={252} height={76} rx={38} fill={AMBER}/>
    <text x={0} y={-316} textAnchor="middle" fontSize={32} fontWeight={800} fill={INK}>DELAY + CHECK</text>
    <path d="M0 -250 l74 28 v74 q0 74 -74 108 q-74 -34 -74 -108 v-74 Z" fill="#0f766e"/>
    <path d="M-34 -176 l26 28 l48 -58" stroke="#fff" strokeWidth={14} fill="none"/>
    {label('FRICTION SAVES SAVINGS')}
  </g>;
  }
  if (p.k === 'waveform_ai') {
  return <g>{shadow(380)}
    {[-1,1].map((s,row)=>(<g key={row}>
      {Array.from({length:17},(_,i)=>{const h=44+Math.abs(Math.sin(i*1.7))*150; return (
        <rect key={i} x={-368+i*44} y={(row<0?-470:-190)-h/2} width={24} height={h} rx={12} fill={row<0?GREEN:RED}/>);})}
      <text x={-392} y={row<0?-580:-300} fontSize={32} fontWeight={800} fill={row<0?GREEN:RED}>{row<0?'REAL VOICE':'CLONED VOICE'}</text></g>))}
    {label('SAME VOICE. ONE IS A MACHINE.')}
  </g>;
  }
  if (p.k === 'stamp_ai') {
  const st = p.t ?? 'proven';
  const conf = {proven:[GREEN,'PROVEN'],believed:[AMBER,'BELIEVED'],scenario:[AMBER,'SCENARIO'],notai:['#6b7280','NOT AI']}[st] ?? [GREEN,'PROVEN'];
  return <g>{shadow(320)}
    <g transform="rotate(-7)">
      <rect x={-330} y={-430} width={660} height={210} fill="none" stroke={conf[0]} strokeWidth={16}/>
      <text x={0} y={-286} textAnchor="middle" fontSize={104} fontWeight={800} fill={conf[0]}>{conf[1]}</text>
    </g>
    {label('WE LABEL WHAT WE KNOW')}
  </g>;
  }
  return null;
};
export const AI_PROPS = ['videocall_ai', 'smartphone_ai', 'brass_engine', 'punchcard_ai', 'enigma_ai', 'eniac_ai', 'perceptron_ai', 'chatwindow_ai', 'ruletree_ai', 'chessboard_ai', 'neuralnet_ai', 'gpu_ai', 'imagenet_ai', 'goboard_ai', 'attention_ai', 'agent_ai', 'headline_ai', 'departureboard_ai', 'trading_ai', 'datacenter_ai', 'feed_ai', 'ballot_ai', 'drone_ai', 'winter_ai', 'timeline_ai', 'checklist_ai', 'codeword_ai', 'passkey_ai', 'bankapp_ai', 'waveform_ai', 'stamp_ai'];
export const isAiProp = (k: string) => AI_PROPS.includes(k);

// ── BACKDROPS ────────────────────────────────────────────────────────────
export type AiBgKind = 'victorian_ai' | 'bletchley_ai' | 'eniac_room_ai' | 'campus_ai' | 'lab_ai' | 'chesshall_ai' | 'serverroom_ai' | 'office_ai' | 'airport_ai' | 'tradingfloor_ai' | 'kitchen_night_ai' | 'citynight_ai' | 'courtroom_ai' | 'home_day_ai';
export const AiBg: React.FC<{bg: AiBgKind; f: number; cx: number; seed: string}> = ({bg}) => {
  if (bg === 'victorian_ai') return (<g>
    <rect width={1920} height={1080} fill="#3a2c1c"/>
    <rect y={760} width={1920} height={320} fill="#57432a"/>
    {[220,760,1300].map((wx,i)=>(<g key={i}><rect x={wx} y={110} width={340} height={500} fill="#e8d9a8" opacity={0.9}/>
      <path d={`M${wx+170} 110 v500 M${wx} 360 h340`} stroke="#6b4a26" strokeWidth={14}/></g>))}
    {[420,960,1500].map((lx,i)=>(<g key={i}><path d={`M${lx} 0 v120`} stroke={INK} strokeWidth={8}/><circle cx={lx} cy={150} r={42} fill="#ffd34d" opacity={0.9}/></g>))}
  </g>);
  if (bg === 'bletchley_ai') return (<g>
    <rect width={1920} height={1080} fill="#2c3326"/>
    <rect y={780} width={1920} height={300} fill="#4a4232"/>
    <rect x={560} y={90} width={800} height={460} fill="#d8c9a3"/>
    {Array.from({length:6},(_,i)=><path key={i} d={`M560 ${170+i*64} h800`} stroke="#a89468" strokeWidth={4}/>)}
    {[240,1520].map((wx,i)=>(<g key={i}><rect x={wx} y={130} width={260} height={380} fill="#141a12"/>
      <rect x={wx} y={130} width={260} height={60} fill="#0c0f0a"/></g>))}
  </g>);
  if (bg === 'eniac_room_ai') return (<g>
    <rect width={1920} height={1080} fill="#26303c"/>
    <rect y={800} width={1920} height={280} fill="#39434e"/>
    {Array.from({length:8},(_,i)=>(<g key={i}><rect x={60+i*232} y={90} width={196} height={640} fill="#1d2733" stroke="#0f766e" strokeWidth={3}/>
      {Array.from({length:6},(_,r)=><circle key={r} cx={110+i*232} cy={160+r*96} r={17} fill={(i+r)%3?'#ffb347':'#7a4a26'}/>)}</g>))}
  </g>);
  if (bg === 'campus_ai') return (<g>
    <rect width={1920} height={1080} fill="#bcd8ee"/>
    <rect y={700} width={1920} height={380} fill="#6a9a4a"/>
    <rect x={560} y={260} width={800} height={440} fill="#e8dcc0"/>
    <path d="M520 260 L960 90 L1400 260 Z" fill="#8a4b3a"/>
    <rect x={900} y={60} width={120} height={190} fill="#f2ead8"/><path d="M880 60 L960 -30 L1040 60 Z" fill="#2c4a3a"/>
    {[680,860,1040,1220].map((wx,i)=><rect key={i} x={wx} y={380} width={90} height={150} fill="#2b4a8e"/>)}
    {[180,1620].map((tx,i)=>(<g key={i}><rect x={tx-16} y={520} width={32} height={240} fill="#6b4a26"/><circle cx={tx} cy={440} r={130} fill="#4f7f3f"/></g>))}
  </g>);
  if (bg === 'lab_ai') return (<g>
    <rect width={1920} height={1080} fill="#dfe7ee"/>
    <rect y={790} width={1920} height={290} fill="#9fb2c4"/>
    <rect x={180} y={90} width={760} height={500} fill="#ffffff" stroke="#8aa0b8" strokeWidth={6}/>
    {Array.from({length:7},(_,i)=><path key={i} d={`M230 ${170+i*58} h${420+(i%3)*90}`} stroke="#5b718c" strokeWidth={9}/>)}
    <rect x={1120} y={90} width={620} height={400} fill="#101826"/>
    {Array.from({length:6},(_,i)=><path key={i} d={`M1170 ${160+i*52} h${300+(i%4)*60}`} stroke={CYAN} strokeWidth={10}/>)}
  </g>);
  if (bg === 'chesshall_ai') return (<g>
    <rect width={1920} height={1080} fill="#241a2e"/>
    <rect y={800} width={1920} height={280} fill="#3a2a44"/>
    <path d="M960 0 L520 800 h880 Z" fill="#ffd34d" opacity={0.16}/>
    {[240,560,1280,1600].map((cx,i)=>(<g key={i}><rect x={cx-40} y={180} width={80} height={620} fill="#57432a"/>
      <circle cx={cx} cy={150} r={34} fill="#ffd34d"/></g>))}
  </g>);
  if (bg === 'serverroom_ai') return (<g>
    <rect width={1920} height={1080} fill="#0d1520"/>
    <rect y={830} width={1920} height={250} fill="#16263f"/>
    {Array.from({length:7},(_,i)=>(<g key={i}><rect x={50+i*268} y={70} width={220} height={720} fill="#101826" stroke={CYAN} strokeWidth={3}/>
      {Array.from({length:8},(_,r)=><circle key={r} cx={220+i*268} cy={140+r*82} r={10} fill={(i+r)%4?GREEN:AMBER}/>)}</g>))}
  </g>);
  if (bg === 'office_ai') return (<g>
    <rect width={1920} height={1080} fill="#c8d6e2"/>
    <rect y={790} width={1920} height={290} fill="#7a8a9a"/>
    {[120,620,1120].map((wx,i)=>(<g key={i}><rect x={wx} y={70} width={440} height={560} fill="#eaf3fb"/>
      <path d={`M${wx+220} 70 v560 M${wx} 350 h440`} stroke="#8aa0b8" strokeWidth={12}/></g>))}
    <rect x={1420} y={120} width={400} height={280} fill="#101826"/>
    <text x={1620} y={282} textAnchor="middle" fontSize={44} fontWeight={800} fill={CYAN}>VIDEO CALL</text>
  </g>);
  if (bg === 'airport_ai') return (<g>
    <rect width={1920} height={1080} fill="#bcd8ee"/>
    <rect y={760} width={1920} height={320} fill="#8a939c"/>
    {[0,1,2,3].map(i=><rect key={i} x={80+i*470} y={80} width={410} height={520} fill="#eaf3fb" stroke="#8aa0b8" strokeWidth={8}/>)}
    <path d="M1250 470 l340 -90 l-60 60 l120 30 l-16 44 l-150 -6 l-70 66 l-40 -8 l34 -74 l-158 22 Z" fill="#f4f6f8" stroke={INK} strokeWidth={5}/>
  </g>);
  if (bg === 'tradingfloor_ai') return (<g>
    <rect width={1920} height={1080} fill="#0d1520"/>
    <rect y={800} width={1920} height={280} fill="#26303c"/>
    {Array.from({length:4},(_,i)=>(<g key={i}><rect x={70+i*462} y={70} width={420} height={300} fill="#101826" stroke="#2b3a55" strokeWidth={5}/>
      <path d={`M${100+i*462} ${300-(i%2)*70} l90 -60 l80 40 l90 -110 l80 30`} stroke={i%2?RED:GREEN} strokeWidth={9} fill="none"/></g>))}
    <rect x={70} y={430} width={1780} height={64} fill="#101826"/>
    <text x={110} y={474} fontSize={38} fontWeight={800} fill="#ffd34d">MARKETS  ·  ALGORITHMS  ·  SPEED  ·  RISK</text>
  </g>);
  if (bg === 'kitchen_night_ai') return (<g>
    <rect width={1920} height={1080} fill="#1c2433"/>
    <rect y={790} width={1920} height={290} fill="#33302a"/>
    <rect x={1320} y={90} width={420} height={470} fill="#0d1520"/>
    <circle cx={1620} cy={200} r={52} fill="#f2ead8"/>
    {[0,1,2].map(i=><rect key={i} x={120+i*330} y={110} width={290} height={300} fill="#4a3a2a"/>)}
    <rect x={420} y={640} width={1080} height={60} fill="#6b4a26"/>
    <circle cx={960} cy={180} r={90} fill="#ffd34d" opacity={0.28}/><circle cx={960} cy={180} r={34} fill="#ffd34d"/>
  </g>);
  if (bg === 'citynight_ai') return (<g>
    <rect width={1920} height={1080} fill="#0d1520"/>
    {Array.from({length:9},(_,i)=>{const h=420+((i*137)%330); return (<g key={i}>
      <rect x={30+i*212} y={1080-h} width={180} height={h} fill="#16263f"/>
      {Array.from({length:12},(_,w)=><rect key={w} x={56+i*212+(w%3)*52} y={1120-h+Math.floor(w/3)*92} width={32} height={44} fill={(i+w)%3?'#ffd34d':'#26303c'} opacity={0.92}/>)}</g>);})}
    <circle cx={1700} cy={130} r={56} fill="#f2ead8"/>
  </g>);
  if (bg === 'courtroom_ai') return (<g>
    <rect width={1920} height={1080} fill="#4a3626"/>
    <rect y={800} width={1920} height={280} fill="#6b4a26"/>
    {[300,760,1220,1620].map((cx,i)=><rect key={i} x={cx-55} y={90} width={110} height={710} fill="#d9c9a0"/>)}
    <rect x={560} y={560} width={800} height={240} fill="#57432a"/>
    <circle cx={960} cy={250} r={96} fill="none" stroke="#e8c14a" strokeWidth={14}/>
    <path d="M960 250 v-62 M960 250 l44 30" stroke="#e8c14a" strokeWidth={12}/>
  </g>);
  if (bg === 'home_day_ai') return (<g>
    <rect width={1920} height={1080} fill="#f2e3c2"/>
    <rect y={790} width={1920} height={290} fill="#c9a15a"/>
    {[180,1180].map((wx,i)=>(<g key={i}><rect x={wx} y={90} width={560} height={520} fill="#eaf3fb"/>
      <path d={`M${wx+280} 90 v520 M${wx} 350 h560`} stroke="#b89b62" strokeWidth={14}/>
      <circle cx={wx+430} cy={190} r={48} fill="#ffd34d"/></g>))}
    <rect x={520} y={660} width={880} height={54} fill="#8a5a33"/>
  </g>);
  return null;
};
export const isAiBg = (k: string): k is AiBgKind => ['victorian_ai', 'bletchley_ai', 'eniac_room_ai', 'campus_ai', 'lab_ai', 'chesshall_ai', 'serverroom_ai', 'office_ai', 'airport_ai', 'tradingfloor_ai', 'kitchen_night_ai', 'citynight_ai', 'courtroom_ai', 'home_day_ai'].includes(k);
export const AI_GROUND: Partial<Record<AiBgKind, string>> = {
victorian_ai: '#57432a', bletchley_ai: '#4a4232', eniac_room_ai: '#39434e', campus_ai: '#6a9a4a', lab_ai: '#9fb2c4', chesshall_ai: '#3a2a44', serverroom_ai: '#16263f', office_ai: '#7a8a9a', airport_ai: '#8a939c', tradingfloor_ai: '#26303c', kitchen_night_ai: '#33302a', citynight_ai: '#16263f', courtroom_ai: '#6b4a26', home_day_ai: '#c9a15a'
};
