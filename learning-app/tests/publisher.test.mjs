import test from 'node:test';import assert from 'node:assert/strict';
import * as P from '../src/publisher-model.js';
import * as M from '../src/studio-model.js';
const now='2026-12-16T15:00:00.000Z',future='2026-12-17T15:00:00.000Z';
const make=(source=null)=>P.newPost({id:'post-test',title:'Synthetic post',body:'An educational takeaway',now,timeZone:'America/Toronto',source});
test('standalone posts require review and explicit manual transitions',()=>{
 const p=P.editPost(make(),{scheduledAt:future},now);
 assert.throws(()=>P.transition(p,'schedule',{confirmed:true,now}));
 assert.throws(()=>P.transition(p,'approve',{now}));
 const approved=P.transition(p,'approve',{confirmed:true,now});
 const queued=P.transition(approved,'schedule',{confirmed:true,now});
 assert.equal(queued.status,'Scheduled manually');assert.equal(P.due(queued,Date.parse(now)),false);assert.equal(P.due(queued,Date.parse(future)),true);
 assert.equal(P.editPost(queued,{body:'Changed'},now).status,'Draft');
 assert.equal(P.editPost(queued,{body:queued.body},now).status,'Scheduled manually');
 assert.throws(()=>P.transition(queued,'publish',{confirmed:true,now}));
 const recorded=P.transition(queued,'publish',{confirmed:true,now,postUrl:'https://example.com/post'});
 assert.equal(recorded.status,'Published (recorded)');assert.throws(()=>P.editPost(recorded,{body:'changed'}));
});
test('source snapshot gate prevents stale or unapproved content',()=>{
 const d={id:'draft-test',updated:now,stage:'Drafting'},p=make(d);
 assert.throws(()=>P.transition(p,'approve',{confirmed:true,now,drafts:[d]}));
 const reviewed={...d,stage:'Approved for publication'};
 assert.equal(P.transition(p,'approve',{confirmed:true,now,drafts:[reviewed]}).status,'Approved');
 assert.throws(()=>P.transition(p,'approve',{confirmed:true,now,drafts:[{...reviewed,updated:future}]}));
 assert.equal(P.sourceState(p,[]),'Source unavailable');
});
test('native schedule is a manual record and cannot be edited locally',()=>{
 const approved=P.transition(P.editPost(make(),{scheduledAt:future},now),'approve',{confirmed:true,now});
 const native=P.transition(approved,'native',{confirmed:true,now});
 assert.equal(native.status,'Scheduled on platform');assert.throws(()=>P.editPost(native,{body:'new'}));assert.equal(P.transition(native,'cancel',{confirmed:true,now}).status,'Cancelled');
 assert.throws(()=>P.transition({...approved,scheduledAt:now},'schedule',{confirmed:true,now}));
});
test('old Studio backups migrate without losing drafts, malformed posts rejected',()=>{
 const old={version:1,personal:[],overrides:{},drafts:[]};
 assert.deepEqual(M.validate(old).posts,[]);const p=make();assert.deepEqual(M.validate({...old,posts:[p]}).posts,[p]);
 assert.throws(()=>M.validate({...old,posts:[p,p]}));assert.throws(()=>M.validate({...old,posts:[{...p,status:'Published (recorded)'}]}));
 assert.throws(()=>M.validate({...old,posts:[{...p,channel:'unsupported'}]}));
 assert.throws(()=>M.validate({...old,posts:[{...p,timeZone:'invalid/zone'}]}));
});
test('calendar uses exact instants, filters and privacy-safe reminder export',()=>{
 const approved=P.transition(P.editPost(make(),{scheduledAt:future},now),'approve',{confirmed:true,now});
 const p=P.transition(approved,'schedule',{confirmed:true,now});
 assert.equal(P.postDay(p,'America/Toronto'),'2026-12-17');assert.equal(P.monthDays('2026-12').filter(Boolean).length,31);
 assert.equal(P.filterPosts([p],{status:'Due'},Date.parse(future)).length,1);assert.equal(P.filterPosts([p],{channel:'Instagram'}).length,0);
 const ics=P.calendarExport([p],now);assert.match(ics,/DTSTART:20261217T150000Z/);assert.match(ics,/BEGIN:VALARM/);assert.ok(!ics.includes(p.body));assert.ok(!ics.includes(p.title));
 assert.throws(()=>P.parseLocalDateTime('2026-02-31T12:00'));assert.equal(P.parseLocalDateTime(P.localDateTime(future)),future);
});

test('a duplicated stale snapshot still requires source review',()=>{
 const d={id:'draft-test',updated:now,stage:'Approved for publication'};
 const original=make(d), variant=P.newPost({id:'post-variant',title:'Variant',body:original.body,now,source:{id:original.sourceDraftId,updated:original.sourceUpdatedAt}});
 assert.throws(()=>P.transition(variant,'approve',{confirmed:true,now,drafts:[]}));
 assert.throws(()=>P.transition(variant,'approve',{confirmed:true,now,drafts:[{...d,updated:future}]}));
});
