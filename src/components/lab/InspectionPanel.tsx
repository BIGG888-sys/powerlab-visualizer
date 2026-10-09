import { useState } from 'react';
import { ArrowDown, Box, Layers, Network, X, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { equipment, type EquipmentId, type SupplyPhase, getPowerState } from '@/lib/lab/equipment';
import { EquipmentArt } from './EquipmentArt';
import { InternalView } from './InternalView';

type Props={id:EquipmentId;phase:SupplyPhase;onClose:()=>void};
export function InspectionPanel({id,phase,onClose}:Props){
 const [view,setView]=useState<'external'|'internal'|'network'>('external'); const [expanded,setExpanded]=useState(false);
 const item=equipment[id], power=getPowerState(phase);
 const powered=['essential','ups','earth','cable'].includes(id)?true:id==='generator'?power.generator:id==='ats'?power.ats:power.normal;
 return <aside className={`inspection-panel ${expanded?'sheet-expanded':''}`} aria-label="Component inspection">
 <div className="sheet-handle"><Button variant="ghost" size="icon" title={expanded?'Collapse inspection':'Expand inspection'} aria-label={expanded?'Collapse inspection':'Expand inspection'} onClick={()=>setExpanded(!expanded)}><ChevronUp className={expanded?'rotate-180':''}/></Button></div>
 <div className="inspection-heading"><span className="section-eyebrow">COMPONENT INSPECTION</span><Button variant="ghost" size="icon" onClick={onClose} aria-label="Close inspection" title="Close inspection"><X/></Button></div>
 <div className="inspection-title"><span className="equipment-tag">{item.tag}</span><h2>{item.name}</h2><p>{item.type}</p></div>
 <div className="inspection-tabs" role="tablist" aria-label="Inspection views">{([{key:'external',name:'External',icon:Box},{key:'internal',name:'Internal',icon:Layers},{key:'network',name:'Network',icon:Network}] as const).map(t=><Button key={t.key} role="tab" aria-selected={view===t.key} variant="ghost" className={view===t.key?'active':''} onClick={()=>setView(t.key)}><t.icon/>{t.name}</Button>)}</div>
 <div className="inspection-content" role="tabpanel">
 {view==='external'&&<><div className="external-art"><EquipmentArt id={id} powered={powered} running={power.generator} large/><div className="art-caption">REPRESENTATIVE EQUIPMENT · NOT TO SCALE</div></div><div className="component-status"><span className={`status-dot ${powered?'on':''}`}/>{id==='earth'?'Protective bonding connection':id==='generator'?(power.generator?'Alternate source running':phase==='starting'?'Establishing alternate supply':'Standby · not supplying'):id==='ups'?(power.battery?'Battery continuity':'Online · double conversion'):(powered?'Supply available':'Supply unavailable')}</div></>}
 {view==='internal'&&<InternalView key={id} id={id} battery={power.battery}/>}
 {view==='network'&&<div className="relationship"><p className="section-eyebrow">UPSTREAM</p><div>{item.upstream}</div><ArrowDown/><div className="selected-relationship">{item.name}</div><ArrowDown/><p className="section-eyebrow">DOWNSTREAM</p><div>{item.downstream}</div><p className="relationship-description">{item.connection}</p></div>}
 <div className="engineering-content"><section><h3>{view==='internal'?'How does it work?':'What is it?'}</h3><p>{view==='internal'?item.principle:item.definition}</p></section>
 {[
 ['What does it look like?',item.appearance],['What is inside it?',item.inside],['How does it work?',item.principle],['Why is it necessary?',item.purpose],['How does it connect?',item.connection]
 ].filter(([title])=>!(view==='internal'&&title==='How does it work?')).map(([title,text])=><details key={title}><summary>{title}</summary><p>{text}</p></details>)}
 <div className="remember"><span className="section-eyebrow">KEY ENGINEERING CONCEPT</span><p>{item.remember}</p></div></div>
 <p className="panel-disclaimer">Simplified educational representation. Not for equipment selection, installation or real-world operation.</p>
 </div>
 </aside>;
}
