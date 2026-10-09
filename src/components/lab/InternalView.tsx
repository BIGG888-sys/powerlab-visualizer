import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { equipment, type EquipmentId, type Part } from '@/lib/lab/equipment';

type Props={id:EquipmentId; battery:boolean};
export function InternalView({id,battery}:Props){
 const item=equipment[id]; const [selected,setSelected]=useState(0); const [closed,setClosed]=useState(true);
 const stroke='var(--primary)', copper='var(--art-copper)', metal='var(--art-metal)', dark='var(--art-dark)';
 const pick=(index:number)=>setSelected(index);
 const clickable=(index:number)=>({onClick:()=>pick(index),onKeyDown:(e:React.KeyboardEvent)=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(index)}},role:'button',tabIndex:0,'aria-label':item.parts[index]?.name,className:`internal-part ${selected===index?'part-selected':''}`});
 const isBreaker=id==='mcb'||id==='mccb';
 const labels=(names:string[])=>names.map((name,i)=><text key={name} x={26+i*100} y="205" className="cutaway-label">{name}</text>);
 const selectedPart:Part|undefined=item.parts[selected];
 return <div>
 <div className="cutaway-stage">
 <svg viewBox="0 0 360 240" className="cutaway" aria-label={`${item.name} simplified internal construction`}>
 <defs><marker id={`arrow-${id}`} markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0 6 3 0 6" fill={stroke}/></marker></defs>
 {id==='transformer'&&<g>
 <g {...clickable(0)}><path d="M68 36h224v136H68Z M93 59v90h174V59Z" fill={metal} fillRule="evenodd" stroke="var(--art-silver)" strokeWidth="2"/><path d="M178 43v119" stroke="var(--art-shadow)" strokeWidth="19"/>{Array.from({length:5},(_,i)=><path key={i} d={`M${72+i*3} 40h${216-i*6}v${128-i*6}H${72+i*3}Z`} fill="none" stroke="var(--art-shadow)" strokeWidth=".5"/>)}</g>
 <g {...clickable(1)}>{Array.from({length:12},(_,i)=><path key={i} d={`M56 ${66+i*5}c-6-4-5-8 22-8s27 4 20 8`} fill="none" stroke={copper} strokeWidth="4"/>)}<path d="M58 65V28H32m26 91v33H32" stroke={copper} fill="none" strokeWidth="3"/></g>
 <g {...clickable(2)}>{Array.from({length:7},(_,i)=><path key={i} d={`M260 ${76+i*7}c-6-5-5-10 22-10s26 5 18 10`} fill="none" stroke="var(--art-amber)" strokeWidth="5"/>)}<path d="M261 76V28h61m-61 98v32h61" stroke="var(--art-amber)" fill="none" strokeWidth="3"/></g>
 <g {...clickable(3)}><path d="M80 48h200v112H80Z" fill="none" stroke={stroke} strokeWidth="2" strokeDasharray="5 7" className="flux-animation"/><path d="M147 48h28" markerEnd={`url(#arrow-${id})`} stroke={stroke}/><path d="M224 160h-28" markerEnd={`url(#arrow-${id})`} stroke={stroke}/></g>
 <text x="43" y="193" className="cutaway-label">PRIMARY</text><text x="252" y="193" className="cutaway-label">SECONDARY</text><text x="122" y="220" className="cutaway-note">Alternating magnetic flux</text>
 </g>}
 {isBreaker&&<g>
 <path d="M44 25h270v166H44Z" fill="var(--panel)" stroke={metal} strokeWidth="2"/>
 <g {...clickable(item.parts.length-1)}><rect x="62" y="36" width="27" height="20" rx="2" fill={metal}/><rect x="272" y="160" width="27" height="20" rx="2" fill={metal}/><circle cx="75" cy="46" r="5" fill={dark}/><circle cx="285" cy="170" r="5" fill={dark}/></g>
 <path d="M75 56v65h55m44 0h34v47h64" stroke={copper} fill="none" strokeWidth="5"/>
 <g {...clickable(0)}><circle cx="133" cy="121" r="6" fill={copper}/></g>
 <g {...clickable(1)}><path d={closed?'M133 121 180 81':'M153 148 180 81'} stroke="var(--art-silver)" strokeWidth="6"/><circle cx="180" cy="81" r="6" fill={metal}/></g>
 <g {...clickable(2)}><path d="M180 81 211 64 241 82" fill="none" stroke={metal} strokeWidth="4"/><path d="m212 67 3-9 3 11 3-10 3 11 3-9" fill="none" stroke="var(--art-silver)" strokeWidth="2"/></g>
 <g {...clickable(3)}><path d="M208 169c23-14 23-23 13-38" fill="none" stroke="var(--art-amber)" strokeWidth="5"/></g>
 <g {...clickable(id==='mcb'?4:3)}>{Array.from({length:6},(_,i)=><ellipse key={i} cx={255+i*6} cy="142" rx="5" ry="12" fill="none" stroke={copper} strokeWidth="2"/>)}<path d="M253 142h37" stroke={metal} strokeWidth="3"/></g>
 <g {...clickable(isBreaker&&id==='mcb'?5:4)}>{Array.from({length:6},(_,i)=><path key={i} d={`M${105+i*6} 64v29`} stroke={metal} strokeWidth="4"/>)}</g>
 {closed&&<path d="M75 56v65h58l47-40" fill="none" stroke="var(--energized)" strokeWidth="2" strokeDasharray="4 6" className="flux-animation"/>}
 <text x="58" y="216" className="cutaway-label">{closed?'CONTACTS CLOSED — PATH COMPLETE':'CONTACTS OPEN — PATH INTERRUPTED'}</text>
 </g>}
 {id==='generator'&&<g>
 <g {...clickable(0)}><path d="M32 73h123v80H32Z" fill={metal} stroke="var(--art-silver)"/>{Array.from({length:4},(_,i)=><g key={i}><rect x={43+i*26} y="55" width="20" height="48" rx="2" fill="var(--art-shadow)"/><path d={`M${53+i*26} 98v30`} stroke="var(--art-silver)" strokeWidth="4"/></g>)}<path d="M39 143h111" stroke={dark} strokeWidth="8"/></g>
 <g {...clickable(1)}><path d="M137 125h80" stroke="var(--art-silver)" strokeWidth="11"/><path d="M162 123h33" stroke={stroke} strokeWidth="2" strokeDasharray="4 5" className="flux-animation"/></g>
 <g {...clickable(3)}><circle cx="262" cy="119" r="56" fill={dark} stroke={metal} strokeWidth="7"/>{Array.from({length:12},(_,i)=><rect key={i} x="256" y="62" width="12" height="22" rx="3" fill={copper} transform={`rotate(${i*30} 262 119)`}/>)}</g>
 <g {...clickable(2)}><g className="fan-rotation" transform-origin="262 119"><path d="M248 87h28v64h-28Z" fill="var(--art-breaker)"/><path d="M248 87h28v32h-28Z" fill="var(--art-ceramic-light)"/><text x="257" y="107" fontSize="12" fill="var(--art-white)">N</text><text x="258" y="141" fontSize="12" fill="var(--art-white)">S</text></g><circle cx="262" cy="119" r="7" fill="var(--art-silver)"/></g>
 <text x="43" y="201" className="cutaway-label">DIESEL ENGINE</text><text x="225" y="201" className="cutaway-label">ALTERNATOR</text><text x="37" y="228" className="cutaway-note">Fuel energy → rotation → electrical output</text>
 </g>}
 {id==='ups'&&<g>
 <path d="M10 94h341" stroke={stroke} strokeWidth="2" strokeDasharray="5 6" className="flux-animation"/>
 <g {...clickable(0)}><rect x="38" y="64" width="77" height="60" rx="3" fill="var(--panel)" stroke={battery?metal:stroke}/><text x="54" y="86" className="cutaway-label">AC → DC</text><text x="49" y="108" className="cutaway-note">Rectifier</text></g>
 <g {...clickable(1)}><path d="M118 92h65m-37-10v24m9-24v24" stroke={copper} strokeWidth="3"/><text x="130" y="51" className="cutaway-label">DC LINK</text></g>
 <g {...clickable(2)}><rect x="188" y="64" width="78" height="60" rx="3" fill="var(--panel)" stroke={stroke}/><text x="204" y="86" className="cutaway-label">DC → AC</text><text x="205" y="108" className="cutaway-note">Inverter</text></g>
 <g {...clickable(3)}><path d="M152 102v57" stroke={battery?'var(--art-amber)':copper} strokeWidth="3" strokeDasharray={battery?'5 5':undefined} className={battery?'flux-animation':''}/><rect x="109" y="161" width="89" height="41" rx="3" fill="var(--panel)" stroke="var(--art-amber)"/><path d="M119 183h12m-6-6v12m40-6h12" stroke="var(--art-amber)" strokeWidth="2"/><text x="117" y="226" className="cutaway-label">BATTERY</text></g>
 <g {...clickable(4)}><path d="M268 94h62" stroke="var(--energized)" strokeWidth="3"/><text x="283" y="76" className="cutaway-label">AC OUT</text></g>
 </g>}
 {(id==='switchboard'||id==='distribution')&&<g>
 <rect x="33" y="22" width="293" height="182" rx="4" fill="var(--panel)" stroke={metal} strokeWidth="2"/>
 <g {...clickable(0)}><path d="M65 5v44" stroke={copper} strokeWidth="4"/><rect x="53" y="45" width="27" height="32" fill={metal}/><rect x="61" y="53" width="10" height="16" fill={dark}/></g>
 <g {...clickable(id==='switchboard'?1:2)}>{Array.from({length:3},(_,i)=><path key={i} d={`M65 ${86+i*10}h232`} stroke={copper} strokeWidth="5"/>)}<path d="M81 87h195" stroke={stroke} strokeDasharray="6 8" className="flux-animation" strokeWidth="2"/></g>
 <g {...clickable(id==='switchboard'?2:1)}>{Array.from({length:5},(_,i)=><g key={i}><path d={`M${86+i*46} 106v23`} stroke={copper} strokeWidth="3"/><rect x={76+i*46} y="128" width="24" height="37" fill="var(--art-white)"/><rect x={83+i*46} y="138" width="10" height="15" fill={dark}/><path d={`M${88+i*46} 165v30`} stroke={stroke} strokeWidth="2"/></g>)}</g>
 <g {...clickable(id==='switchboard'?3:3)}><path d="M49 187h256" stroke="var(--art-ceramic-light)" strokeWidth="4"/></g>
 {id==='distribution'&&<g {...clickable(4)}><path d="M49 199h256" stroke="var(--earth)" strokeWidth="4"/></g>}
 {labels(['INCOMING','BUSBARS','FEEDERS'])}
 </g>}
 {id==='ats'&&<g>
 <g {...clickable(0)}><path d="M50 39v74h91" fill="none" stroke={stroke} strokeWidth="4"/><text x="19" y="24" className="cutaway-label">NORMAL</text></g>
 <g {...clickable(1)}><path d="M303 39v74h-91" fill="none" stroke="var(--art-amber)" strokeWidth="4"/><text x="260" y="24" className="cutaway-label">GENERATOR</text></g>
 <g {...clickable(2)}><circle cx="175" cy="156" r="6" fill={metal}/><path d="M175 156 141 113" stroke="var(--art-silver)" strokeWidth="5"/><circle cx="141" cy="113" r="5" fill={stroke}/><circle cx="211" cy="113" r="5" fill="var(--art-amber)"/><path d="M129 87Q177 55 226 87" stroke={metal} fill="none" strokeDasharray="4 4"/><text x="131" y="66" className="cutaway-label">INTERLOCK</text></g>
 <g {...clickable(3)}><path d="M175 156v58" stroke="var(--energized)" strokeWidth="4"/><text x="199" y="203" className="cutaway-label">ESSENTIAL OUTPUT</text></g>
 </g>}
 {id==='cable'&&<g>
 <g {...clickable(4)}><circle cx="158" cy="111" r="85" fill={dark} stroke={metal} strokeWidth="3"/></g>
 <g {...clickable(3)}><circle cx="158" cy="111" r="75" fill="var(--art-silver)" stroke={dark} strokeWidth="4" strokeDasharray="3 4"/></g>
 <g {...clickable(2)}><circle cx="158" cy="111" r="66" fill="var(--art-shadow)"/></g>
 {([[132,85],[183,85],[132,137],[183,137]] as const).map(([x,y],i)=><g key={i}><g {...clickable(1)}><circle cx={x} cy={y} r="24" fill={['var(--art-ceramic)','var(--art-metal)','var(--art-breaker)','var(--earth)'][i]}/></g><g {...clickable(0)}><circle cx={x} cy={y} r="13" fill={copper}/>{Array.from({length:7},(_,j)=><circle key={j} cx={x+Math.cos(j)*6} cy={y+Math.sin(j)*6} r="2" fill="var(--art-amber)"/>)}</g></g>)}<text x="83" y="225" className="cutaway-label">LAYERED CABLE CROSS-SECTION</text>
 </g>}
 {id==='earth'&&<g>
 <g {...clickable(1)}><rect x="43" y="43" width="101" height="107" rx="3" fill={metal}/><rect x="63" y="65" width="65" height="43" fill={dark}/><circle cx="132" cy="139" r="5" fill={copper}/><text x="58" y="175" className="cutaway-label">ENCLOSURE</text></g>
 <g {...clickable(0)}><path d="M132 139h75v-34h46" stroke="var(--earth)" strokeWidth="5" fill="none"/><path d="M132 139h75v-34h46" stroke="var(--art-amber)" strokeWidth="2" strokeDasharray="6 8" fill="none"/></g>
 <g {...clickable(2)}><rect x="253" y="79" width="62" height="52" fill={copper}/><path d="M282 132v31m-18 0h36m-30 8h24m-18 8h12" stroke="var(--earth)" strokeWidth="3"/></g><text x="39" y="218" className="cutaway-note">No normal load current in protective earth</text>
 </g>}
 {['utility','lighting','fan','essential'].includes(id)&&<g>
 {item.parts.map((p,i)=><g key={p.name} {...clickable(i)}><rect x="55" y={28+i*56} width="249" height="40" rx="3" fill="var(--panel)" stroke={i===selected?stroke:metal}/><text x="72" y={52+i*56} className="cutaway-label">{p.name}</text></g>)}
 </g>}
 </svg>
 </div>
 {isBreaker&&<div className="contact-control"><span>Isolated contact demonstration</span><div className="segmented"><Button size="sm" variant="ghost" className={closed?'active':''} onClick={()=>setClosed(true)}>Closed</Button><Button size="sm" variant="ghost" className={!closed?'active':''} onClick={()=>setClosed(false)}>Open</Button></div></div>}
 <p className="section-eyebrow mt-5 mb-2">INTERNAL ELEMENTS</p>
 <div className="part-list">{item.parts.map((p,i)=><Button key={p.name} variant="ghost" className={i===selected?'part-button active':'part-button'} onClick={()=>pick(i)}><span className="part-number">{String(i+1).padStart(2,'0')}</span>{p.name}</Button>)}</div>
 {selectedPart&&<div className="part-explanation"><h4>{selectedPart.name}</h4><p>{selectedPart.description}</p></div>}
 </div>;
}
