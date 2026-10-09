import { describe,it,expect } from 'vitest';
import {equipment,getPowerState} from './equipment';
describe('Conceptual source continuity',()=>{
 it('supplies general circuits only from normal source',()=>{expect(getPowerState('normal').normal).toBe(true);expect(getPowerState('starting').normal).toBe(false);expect(getPowerState('backup').normal).toBe(false)});
 it('bridges a disconnected ATS with the battery before alternate supply',()=>{const gap=getPowerState('starting');expect(gap.ats).toBe(false);expect(gap.generator).toBe(false);expect(gap.battery).toBe(true);expect(gap.essential).toBe(true);const backup=getPowerState('backup');expect(backup.ats).toBe(true);expect(backup.generator).toBe(true);expect(backup.battery).toBe(false);expect(backup.essential).toBe(true)});
 it('provides full engineering content and internal parts for every component',()=>{for(const item of Object.values(equipment)){expect(item.parts.length).toBeGreaterThan(2);for(const key of ['definition','appearance','inside','principle','purpose','connection','remember'] as const)expect(item[key].length).toBeGreaterThan(60)}});
});
