import { useRef, useState } from 'react';
import { Minus, Plus, Scan, Hand, Cable, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { equipment, getPowerState, type EquipmentId, type SupplyPhase } from '@/lib/lab/equipment';
import { EquipmentArt } from './EquipmentArt';
import { useIsMobile } from '@/hooks/use-mobile';
import { PhoneNetwork } from './PhoneNetwork';

type Props={phase:SupplyPhase;selected:EquipmentId|null;onSelect:(id:EquipmentId)=>void;resetKey:number};
type Node={id:EquipmentId;x:number;y:number;w:number;size?:number};
const nodes:Node[]=[{id:'utility',x:88,y:161,w:130},{id:'transformer',x:278,y:155,w:165},{id:'mccb',x:442,y:167,w:91,size:100},{id:'switchboard',x:612,y:153,w:190},{id:'distribution',x:838,y:152,w:152},{id:'lighting',x:1044,y:117,w:131},{id:'mcb',x:943,y:305,w:70,size:87},{id:'fan',x:1053,y:305,w:125},{id:'generator',x:289,y:508,w:212},{id:'ats',x:613,y:508,w:147},{id:'ups',x:842,y:508,w:147},{id:'essential',x:1053,y:508,w:147}];
export function NetworkCanvas(props:Props){return <Canvas key={props.resetKey} {...props}/>}
function Canvas({phase,selected,onSelect}:Props){
 const mobile=useIsMobile(); const power=getPowerState(phase); const [zoom,setZoom]=useState(1);const [offset,setOffset]=useState({x:0,y:0}); const pointers=useRef(new Map<number,{x:number;y:number}>());const distance=useRef(0);const last=useRef({x:0,y:0}); const dragged=useRef(false);
 const energised=(id:EquipmentId)=>id==='essential'||id==='ups'?true:id==='generator'?power.generator:id==='ats'?power.ats:power.normal;
 const line=(d:string,on:boolean,kind='normal',related:EquipmentId[]=[])=> <g className={`connection ${on?'energized':''} ${kind} ${selected&&related.includes(selected)?'connection-selected':''}`}><path d={d} className="connection-base"/>{on&&<path d={d} className="energy-pulse"/>}</g>;
 const start=(e:React.PointerEvent<SVGSVGElement>)=>{pointers.current.set(e.pointerId,{x:e.clientX,y:e.clientY});last.current={x:e.clientX,y:e.clientY};dragged.current=false;if(pointers.current.size===2){const [a,b]=[...pointers.current.values()];if(a&&b)distance.current=Math.hypot(a.x-b.x,a.y-b.y)}};
 const move=(e:React.PointerEvent<SVGSVGElement>)=>{if(!pointers.current.has(e.pointerId))return;e.currentTarget.setPointerCapture(e.pointerId);const prior=pointers.current.get(e.pointerId);pointers.current.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pointers.current.size===2){const [a,b]=[...pointers.current.values()];if(!a||!b)return;const dist=Math.hypot(a.x-b.x,a.y-b.y);if(distance.current>0)setZoom(z=>Math.min(2.4,Math.max(.65,z*dist/distance.current)));distance.current=dist;dragged.current=true;}else if(prior){const dx=e.clientX-last.current.x,dy=e.clientY-last.current.y;if(Math.abs(dx)+Math.abs(dy)>2)dragged.current=true;const rect=e.currentTarget.getBoundingClientRect();setOffset(o=>({x:o.x+dx*1160/rect.width,y:o.y+dy*760/rect.height}));last.current={x:e.clientX,y:e.clientY}}};
 if(mobile)return <PhoneNetwork phase={phase} selected={selected} onSelect={onSelect}/>;
 return <div className="network-workspace">
 <div className="canvas-heading"><div><span className="section-eyebrow">LIVE SYSTEM VISUALISATION</span><h1>Facility power network<span className="live-indicator"><span/>LIVE</span></h1></div><span className="canvas-version">NETWORK 01 <span>/</span> RADIAL DISTRIBUTION</span></div>
 <div className="network-viewport">
 <svg className="network-svg" viewBox="0 0 1160 760" aria-label="Interactive fictional electrical power network" onPointerDown={start} onPointerMove={move} onPointerUp={e=>{pointers.current.delete(e.pointerId)}} onPointerCancel={e=>pointers.current.delete(e.pointerId)} onWheel={e=>{setZoom(z=>Math.min(2.4,Math.max(.65,z+(e.deltaY<0?.08:-.08))))}}>
 <defs><pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".65" fill="var(--grid)"/></pattern></defs><rect width="1160" height="760" fill="url(#grid)"/>
 <g transform={`translate(${offset.x} ${offset.y}) translate(580 380) scale(${zoom}) translate(-580 -380)`}>
 <g className="network-zones"><path d="M34 60h1090"/><text x="36" y="44">01</text><text x="65" y="44">NORMAL POWER DISTRIBUTION</text><text x="861" y="44" className="zone-note">UTILITY → FINAL CIRCUITS</text><path d="M195 421h929"/><text x="197" y="404">02</text><text x="226" y="404">ESSENTIAL POWER & CONTINUITY</text><text x="872" y="404" className="zone-note">ALTERNATE SUPPLY BRANCH</text></g>
 {line('M136 180H213',power.normal,'normal',['utility','transformer'])}
 {line('M338 183H410',power.normal,'normal',['transformer','mccb'])}
 {line('M474 183H545',power.normal,'normal',['mccb','switchboard'])}
 {line('M684 183H784',power.normal,'normal',['switchboard','distribution'])}
 {line('M890 180H933Q946 180 946 165V149Q946 132 965 132H996',power.normal,'normal',['distribution','lighting'])}
 {line('M885 196H906Q921 196 921 211V326H925',power.normal,'normal',['distribution','mcb'])}
 {line('M970 326H1005',power.normal,'normal',['mcb','fan'])}
 {line('M648 223V319Q648 344 623 344H565Q549 344 549 365V527H562',power.normal,'normal',['switchboard','ats'])}
 {line('M370 535H562',power.generator,'backup',['generator','ats'])}
 {line('M661 535H788',power.ats,'essential',['ats','ups'])}
 {line('M890 535H1003',true,'essential',['ups','essential'])}
 <g className="path-annotation"><text x="154" y="171">AC</text><text x="703" y="172">LV FEEDER</text><text x="397" y="524" className={power.generator?'backup-text':''}>ALTERNATE AC</text><text x="699" y="524">AC INPUT</text><text x="917" y="524">AC OUTPUT</text><text x="552" y="371">NORMAL INPUT</text></g>
 {nodes.map(n=>{const item=equipment[n.id],on=energised(n.id),size=n.size||n.w;return <g key={n.id} role="button" tabIndex={0} aria-label={`Inspect ${item.name}`} className={`equipment-node ${selected===n.id?'selected':''}`} onClick={()=>{if(!dragged.current)onSelect(n.id)}} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();onSelect(n.id)}}}>
 <rect className="node-hit-area" x={n.x-n.w/2-12} y={n.y-80} width={n.w+24} height="208" rx="8"/>
 <rect className="node-selection" x={n.x-n.w/2-7} y={n.y-69} width={n.w+14} height="145" rx="6"/>
 <svg x={n.x-size/2} y={n.y-80} width={size} height={size*.85} viewBox="0 0 200 170"><EquipmentArt id={n.id} powered={on} running={power.generator&&n.id==='generator'}/></svg>
 <text className="node-tag" x={n.x} y={n.y+87} textAnchor="middle">{item.tag}</text><text className="node-name" x={n.x} y={n.y+107} textAnchor="middle">{n.id==='mccb'?'Incoming MCCB':n.id==='mcb'?'MCB':n.id==='ats'?'Automatic transfer':n.id==='essential'?'Essential equipment':n.id==='generator'?'Standby generator':item.name}</text>
 <g transform={`translate(${n.x} ${n.y+126})`}><circle cx={n.id==='generator'?-26:-30} cy="-3" r="2.5" fill={on?'var(--energized)':phase==='starting'&&n.id==='generator'?'var(--transitional)':'var(--inactive)'}/><text textAnchor="middle" className={`node-state ${on?'on':''}`}>{n.id==='generator'?(power.generator?'RUNNING':phase==='starting'?'STARTING':'STANDBY'):n.id==='ups'?(power.battery?'BATTERY':'ONLINE'):n.id==='ats'?(phase==='starting'?'TRANSFERRING':power.normal?'NORMAL':'ALTERNATE'):(on?'ENERGISED':'INACTIVE')}</text></g>
 </g>})}
 <g className="earth-line"><path d="M278 682h775M278 661v21m335-21v21m229-21v21m211-21v21M613 682v23m-13 0h26m-20 7h14m-10 7h6"/><text x="300" y="701">PROTECTIVE EARTHING · ENCLOSURE BONDING</text><text x="787" y="701">NO NORMAL LOAD CURRENT</text></g>
 </g>
 </svg>
 <div className="canvas-tools"><Button variant="ghost" size="icon" title="Zoom in" aria-label="Zoom in" onClick={()=>setZoom(z=>Math.min(2.4,z+.15))}><Plus/></Button><span>{Math.round(zoom*100)}%</span><Button variant="ghost" size="icon" title="Zoom out" aria-label="Zoom out" onClick={()=>setZoom(z=>Math.max(.65,z-.15))}><Minus/></Button><div className="tool-divider"/><Button variant="ghost" size="icon" title="Fit network" aria-label="Fit network" onClick={()=>{setZoom(1);setOffset({x:0,y:0})}}><Scan/></Button></div>
 <div className="canvas-utilities"><Button variant="ghost" size="sm" onClick={()=>onSelect('cable')}><Cable/>Cable construction</Button><Button variant="ghost" size="sm" onClick={()=>onSelect('earth')}><ShieldCheck/>Protective earthing</Button><Hand size={14} className="pan-icon"/></div>
 </div>
 </div>;
}
