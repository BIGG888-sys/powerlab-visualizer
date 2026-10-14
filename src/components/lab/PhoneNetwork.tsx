import { equipment, getPowerState, type EquipmentId, type SupplyPhase } from '@/lib/lab/equipment';
import { EquipmentArt } from './EquipmentArt';

type Props = { phase: SupplyPhase; selected: EquipmentId | null; onSelect: (id: EquipmentId) => void };
const nodes: { id: EquipmentId; x: number; y: number; name: string }[] = [
  { id: 'utility', x: 180, y: 100, name: 'Utility supply' },
  { id: 'transformer', x: 180, y: 300, name: 'Transformer' },
  { id: 'mccb', x: 180, y: 500, name: 'Incoming MCCB' },
  { id: 'switchboard', x: 180, y: 700, name: 'LV switchboard' },
  { id: 'distribution', x: 90, y: 920, name: 'Distribution board' },
  { id: 'lighting', x: 90, y: 1140, name: 'Lighting' },
  { id: 'mcb', x: 270, y: 1140, name: 'Fan circuit MCB' },
  { id: 'fan', x: 270, y: 1360, name: 'Ventilation fan' },
  { id: 'generator', x: 90, y: 1610, name: 'Standby generator' },
  { id: 'ats', x: 270, y: 1610, name: 'Transfer (ATS)' },
  { id: 'ups', x: 270, y: 1830, name: 'UPS' },
  { id: 'essential', x: 270, y: 2050, name: 'Essential load' },
];

export function PhoneNetwork({ phase, selected, onSelect }: Props) {
  const power = getPowerState(phase);
  const powered = (id: EquipmentId) => id === 'ups' || id === 'essential' ? power.essential : id === 'generator' ? power.generator : id === 'ats' ? power.ats : power.normal;
  const line = (d: string, on: boolean, ids: EquipmentId[], kind = 'normal') => (
    <g className={`connection ${on ? 'energized' : ''} ${kind} ${selected && ids.includes(selected) ? 'connection-selected' : ''}`}>
      <path d={d} className="connection-base" />
      {on && <path d={d} className="energy-pulse" />}
    </g>
  );
  return <div className="network-workspace phone-workspace">
    <div className="canvas-heading"><div><span className="section-eyebrow">LIVE SYSTEM VISUALISATION</span><h1>Facility power network</h1><p className="phone-network-tip">Follow the connections down. Tap equipment to look inside.</p></div></div>
    <svg className="phone-network" viewBox="0 0 360 2250" aria-label="Fictional electrical network, arranged vertically for phones">
      <g className="network-zones"><text x="16" y="20">NORMAL POWER DISTRIBUTION</text><path d="M16 1500h328"/><text x="16" y="1525">ESSENTIAL POWER & CONTINUITY</text></g>
      {line('M180 155V235', power.normal, ['utility','transformer'])}
      {line('M180 355V435', power.normal, ['transformer','mccb'])}
      {line('M180 555V635', power.normal, ['mccb','switchboard'])}
      {line('M180 755V820H90V855', power.normal, ['switchboard','distribution'])}
      {line('M90 975V1075', power.normal, ['distribution','lighting'])}
      {line('M150 940H270V1075', power.normal, ['distribution','mcb'])}
      {line('M270 1195V1295', power.normal, ['mcb','fan'])}
      {line('M240 720H345V1570H330', power.normal, ['switchboard','ats'])}
      {line('M150 1630H210', power.generator, ['generator','ats'], 'backup')}
      {line('M270 1665V1765', power.ats, ['ats','ups'], 'essential')}
      {line('M270 1885V1985', power.essential, ['ups','essential'], 'essential')}
      <g className="path-annotation"><text x="283" y="1000">NORMAL</text><text x="283" y="1016">TO ATS</text><text x="153" y="1617">ALTERNATE</text><text x="280" y="1740">AC INPUT</text><text x="280" y="1960">AC OUTPUT</text></g>
      {nodes.map(({id,x,y,name}) => {
        const on = powered(id);
        const state = id === 'generator' ? power.generator ? 'RUNNING' : phase === 'starting' ? 'STARTING' : 'STANDBY' : id === 'ups' ? power.battery ? 'BATTERY SUPPORT' : 'ONLINE' : id === 'ats' ? phase === 'starting' ? 'TRANSFERRING' : power.normal ? 'NORMAL SOURCE' : 'GENERATOR SOURCE' : on ? 'ENERGISED' : 'INACTIVE';
        return <g key={id} className={`equipment-node ${selected === id ? 'selected' : ''}`} role="button" tabIndex={0} aria-label={`Inspect ${equipment[id].name}: ${state}`} onClick={() => onSelect(id)} onKeyDown={e => { if(e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(id); } }}>
          <rect className="node-hit-area" x={x-70} y={y-75} width="140" height="205" rx="8"/>
          <rect className="node-selection" x={x-70} y={y-75} width="140" height="205" rx="8"/>
          <svg x={x-65} y={y-65} width="130" height="110" viewBox="0 0 200 170"><EquipmentArt id={id} powered={on} running={id === 'generator' && power.generator}/></svg>
          <rect x={x-68} y={y+54} width="136" height="70" fill="var(--background)" pointerEvents="none"/>
          <text className="node-tag" x={x} y={y+70} textAnchor="middle">{equipment[id].tag}</text>
          <text className="node-name" x={x} y={y+91} textAnchor="middle">{name}</text>
          <text className={`node-state ${on ? 'on' : ''}`} x={x} y={y+113} textAnchor="middle">{state}</text>
        </g>;
      })}
    </svg>
    <div className="phone-network-utilities"><button onClick={() => onSelect('cable')}>Cable construction</button><button onClick={() => onSelect('earth')}>Protective earthing</button></div>
    <p className="phone-network-tip phone-earth-note">Protective earthing bonds equipment enclosures. It carries no normal load current.</p>
  </div>;
}

