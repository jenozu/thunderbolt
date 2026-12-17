import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as M from '../src/studio-model.js';
const raw=fs.readFileSync(new URL('../src/studio-opportunities.md',import.meta.url),'utf8');
const items=M.parseCatalog(raw),flag=items.find(o=>o.id==='cs-01');
const fake=()=>{let v=null;return {getItem:()=>v,setItem:(_,x)=>{v=x}}};
test('42 stable and distinct editorial opportunities; validated source keys and formats',()=>{assert.equal(items.length,42);assert.equal(new Set(items.map(o=>o.id)).size,42);assert.match(flag.title,/Existing AI Subscriptions/);assert.match(flag.objective,/leave conclusion open/);assert.ok(items.every(o=>M.score(o)>=5&&M.score(o)<=13));assert.throws(()=>M.parseCatalog(raw+'\n'+raw.split('\n').find(x=>x.startsWith('| cs-01'))));});
test('search and intersected filters; bookmarks and personal priority',()=>{assert.ok(M.filterIdeas(items,{query:'ACP'}).some(o=>o.id===flag.id));assert.ok(M.filterIdeas(items,{format:'Tutorial',level:'Intermediate'}).every(o=>o.formats.includes('Tutorial')&&o.level==='Intermediate'));assert.deepEqual(M.filterIdeas(items,{bookmark:true,priority:'Low'},{[flag.id]:{bookmark:true,priority:'Low'}}).map(o=>o.id),[flag.id]);});
test('format-specific frameworks and source-aware copy prompts',()=>{for(const fmt of Object.keys(M.FORMATS)){const b=M.brief(flag,{format:fmt,audience:'Test audience',tone:'Neutral'});assert.match(b,/Test audience/);assert.match(b,/deterministic template/);for(const heading of M.FORMATS[fmt])assert.ok(b.includes(heading));assert.ok(b.includes(M.SOURCES.acp));assert.match(M.prompt(flag,{format:fmt}),/ACP is not a billing entitlement/);}assert.match(M.brief(flag,{format:'Tutorial'}),/UNVERIFIED/);});
test('starter inventory, eight series and calendar refer to real topics',()=>{assert.equal(M.SERIES.length,8);for(const s of M.SERIES)assert.ok(s[3].every(id=>items.some(o=>o.id===id)));for(const [id,format] of M.SEEDS)assert.ok(items.some(o=>o.id===id)&&M.FORMATS[format]);assert.equal(new Set(M.CALENDAR.map(x=>x[0])).size,4);for(const [,id,f] of M.CALENDAR)assert.ok(items.some(o=>o.id===id)&&M.FORMATS[f]);});
test('draft lifecycle, research, schedule, portfolio, derivative and backup',()=>{const d=M.newDraft(flag,{format:'Article'},'draft-one','2026-12-16T00:00:00Z');const child=M.newDraft(flag,{format:'Video',parent:d.id},'draft-two');const data={...M.fresh(),drafts:[{...d,notes:'Research note',claims:'Unverified claim',production:'2026-12-17',portfolio:true},child]};assert.deepEqual(M.validate(JSON.parse(JSON.stringify(data))),data);assert.throws(()=>M.move(d,'Approved for publication',true));const ready={...d,evidence:'Personally tested',checks:[...M.CHECKS]};assert.throws(()=>M.move(ready,'Ready for portfolio',false));assert.equal(M.move(ready,'Ready for portfolio',true).stage,'Ready for portfolio');assert.throws(()=>M.validate({...data,drafts:[{...d,stage:'Approved for publication'}]}));assert.throws(()=>M.validate({...data,drafts:[{...d,parent:child.id},{...child,parent:d.id}]}));assert.throws(()=>M.validate({...data,drafts:[child]}));});
test('personal ideas, corrupt storage and incompatible imports',()=>{const storage=fake(),personal=M.personalIdea('Synthetic','Question','Objective');const data={...M.fresh(),personal:[personal]};storage.setItem(M.KEY,JSON.stringify(data));assert.deepEqual(M.load(storage).data,data);storage.setItem(M.KEY,'{broken');const recovered=M.load(storage);assert.match(recovered.warning,/recovery required/);assert.equal(recovered.raw,'{broken');assert.equal(storage.getItem(M.KEY),'{broken');assert.throws(()=>M.validate({...M.fresh(),version:99}));});

test('strict calendar dates, same-topic derivatives and nonempty approved drafts',()=>{
 const d=M.newDraft(flag,{format:'Article'},'draft-root','2026-12-16T00:00:00Z');
 const child=M.newDraft(items.find(o=>o.id!=='cs-01'),{format:'Video',parent:d.id},'draft-other');
 const state={...M.fresh(),drafts:[d]};
 assert.throws(()=>M.validate({...state,drafts:[{...d,production:'2027-02-30'}]}));
 assert.doesNotThrow(()=>M.validate({...state,drafts:[{...d,production:'2028-02-29'}]}));
 assert.throws(()=>M.validate({...state,drafts:[d,child]}));
 const reviewed={...d,evidence:'Personally tested',checks:[...M.CHECKS],body:'   '};
 assert.throws(()=>M.move(reviewed,'Approved for publication',true));
 assert.throws(()=>M.validate({...state,drafts:[{...reviewed,stage:'Approved for publication'}]}));
});
