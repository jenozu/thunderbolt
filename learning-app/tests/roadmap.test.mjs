import test from 'node:test';
import assert from 'node:assert/strict';
import {loadContent} from '../build.mjs';
import {FEATURE_SECTIONS,parseFeature,validateRoadmap} from '../roadmap.mjs';
import {assignmentBrief,createRoadmap,filterFeatures} from '../src/roadmap.js';
const d=loadContent().roadmap;
const copy=()=>structuredClone(d);

test('official inventory matches the recorded snapshot',()=>{
 const by=q=>d.features.filter(f=>f.quarter===q).map(f=>f.title);
 assert.deepEqual(by('2026-Q4'),['Enterprise admin']);
 assert.deepEqual(by('2027-Q1'),['Token and cost tracking','Mini apps that follow your work','Temporary chats and retention controls','Create your own agents','Choose where your agent works','Switch between workspaces','Background agents','Computer use']);
 assert.deepEqual(by('2027-Q2'),['Automatic command review','Skills and synced settings in the terminal app','Mini app marketplace','Thunderbolt Cloud']);
 assert.equal(d.features.filter(f=>f.priority).length,9);
});
test('every feature has all sections and open research is flagged',()=>{
 for(const f of d.features)assert.deepEqual(f.sections.map(s=>s.title),FEATURE_SECTIONS);
 assert.ok(d.features.some(f=>f.sections.some(s=>s.open)));
 assert.throws(()=>parseFeature('## Wrong\nText','x'),/standard headings/);
});
test('validation rejects unsupported or unevidenced status',()=>{
 let x=copy();x.features[0].quarter='2030-Q1';assert.throws(()=>validateRoadmap(x),/unknown quarter/);
 x=copy();x.features[0].progress.R3='complete';assert.throws(()=>validateRoadmap(x),/needs evidence/);
 x=copy();x.evidence[0].visibility='public';assert.throws(()=>validateRoadmap(x),/EV-001/);
 x=copy();x.capabilities[0].roadmap=['missing'];assert.throws(()=>validateRoadmap(x),/HP-01/);
});
test('filters combine',()=>{
 assert.equal(filterFeatures(d.features,{quarter:'2027-Q2',priority:true}).length,1);
 assert.deepEqual(filterFeatures(d.features,{q:'RM-10'}).map(f=>f.id),['automatic-command-review']);
 assert.equal(filterFeatures(d.features,{state:'no-foundation'})[0].id,'computer-use');
});
test('all routes render, unknown routes do not, and briefs use stable references',()=>{
 const r=createRoadmap({data:d,copy(){}});
 for(const v of ['','/timeline','/features','/architecture','/harness','/prototypes','/education','/evidence','/progress',...d.features.map(f=>'/feature/'+f.id)])assert.match(r.render('roadmap'+v),/<h1>/,v);
 assert.equal(r.render('roadmap/nope'),'');assert.equal(r.render('roadmap/feature/nope'),'');assert.equal(r.render('roadmap/constructor'),'');
 assert.match(assignmentBrief(d.features.find(f=>f.id==='automatic-command-review'),d),/^# W12 \/ RM-10 \/ R2/);
});
