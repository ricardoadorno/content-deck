import { test } from 'node:test';
import assert from 'node:assert/strict';
import { defaults, validateSettings } from '../../src/modules/settings/model.ts';
import { createSettingsOperations } from '../../src/modules/settings/operations.ts';
import type { Signal } from '../../src/modules/settings/operations.ts';
import type { Settings } from '../../src/modules/settings/model.ts';
function fixture() {
  let stored: unknown; const signals: Signal[] = []; let fail = false;
  const ops = createSettingsOperations({ read: async () => stored, write: async (value: Settings) => { if(fail)throw Error('PRIVATE_PAYLOAD'); stored=structuredClone(value); }, emit: s=>signals.push(s) });
  return { ops, signals, stored:()=>stored, fail:()=>{fail=true;}, corrupt:()=>{stored={theme:'invalid'};} };
}
test('defaults and validation',()=>{assert.deepEqual(validateSettings({...defaults,workspaceName:'  Studio  '}),{...defaults,workspaceName:'Studio'});for(const v of [null,{}, {...defaults,workspaceName:' '},{...defaults,workspaceName:'a'.repeat(61)},{...defaults,theme:'wrong'},{...defaults,density:'wrong'}])assert.throws(()=>validateSettings(v));});
test('load default without write, save, reload and reset',async()=>{const f=fixture();assert.deepEqual(await f.ops.load(),{ok:true,value:defaults});assert.equal(f.stored(),undefined);const value={...defaults,workspaceName:'Research',theme:'dark'};assert.deepEqual(await f.ops.save(value),{ok:true,value});assert.deepEqual(await f.ops.load(),{ok:true,value});assert.deepEqual(await f.ops.reset(),{ok:true,value:defaults});assert.deepEqual(f.stored(),defaults);});
test('invalid input cannot mutate state',async()=>{const f=fixture();await f.ops.save(defaults);assert.deepEqual(await f.ops.save({...defaults,theme:'bad'}),{ok:false,reason:'invalid'});assert.deepEqual(f.stored(),defaults);assert.equal(f.signals.at(-1)?.outcome,'rejected');});
test('storage failure preserves old value and emits no false success or private data',async()=>{const f=fixture();await f.ops.save(defaults);f.fail();assert.deepEqual(await f.ops.save({...defaults,workspaceName:'PRIVATE_NAME'}),{ok:false,reason:'storage'});assert.deepEqual(f.stored(),defaults);const s=f.signals.at(-1)!;assert.equal(s.outcome,'failure');assert.equal(s.operation,'save');assert.ok(s.durationMs>=0);assert.ok(s.operationId);assert.deepEqual(Object.keys(s).sort(),['durationMs','operation','operationId','outcome']);assert.doesNotMatch(JSON.stringify(s),/PRIVATE/);});
test('corrupt stored data is not overwritten',async()=>{const f=fixture();f.corrupt();assert.deepEqual(await f.ops.load(),{ok:false,reason:'storage'});assert.deepEqual(f.stored(),{theme:'invalid'});assert.equal(f.signals.at(-1)?.outcome,'failure');});
test('diagnostic failure does not alter committed result',async()=>{let stored:unknown;const ops=createSettingsOperations({read:async()=>stored,write:async v=>{stored=v;},emit:()=>{throw Error('sink');}});assert.deepEqual(await ops.save(defaults),{ok:true,value:defaults});assert.deepEqual(stored,defaults);});
