// Validates and renders research/thunderbolt-roadmap, the canonical source for the Roadmap section.
import fs from 'node:fs';
import path from 'node:path';

export const FEATURE_SECTIONS=['Plain-language explanation','User problems addressed','Practical use cases','Existing Thunderbolt capabilities','Relevant competing implementations','Technical feasibility','Proposed architecture','Dependencies and prerequisites','Security, privacy and permissions','User experience considerations','Master Harness connections','Implementation phases','Acceptance criteria','Testing and verification','Prototype and demonstration opportunities','Education and onboarding','Research notes, sources and open questions'];
export const PAGES={introduction:'INTRODUCTION.md',baseline:'UPSTREAM_BASELINE.md',architecture:'ARCHITECTURE.md',harness:'HARNESS_OPPORTUNITIES.md',prototypes:'PROTOTYPES.md',education:'EDUCATION.md',method:'METHODOLOGY.md'};
const STATUSES=['not-started','in-progress','review','complete'];
const MATURITY=['implemented-tested','implemented-config','prototype-isolated','reference-only','specified'];
const VISIBILITY=['internal','candidate','approved'];
const ensure=(ok,msg)=>{if(!ok)throw Error('Roadmap: '+msg);};
const text=v=>typeof v==='string'&&v.trim().length>0;
const date=v=>/^\d{4}-\d{2}-\d{2}$/.test(v)&&!Number.isNaN(Date.parse(v));

export function parseFeature(md,label){
 const parts=md.replace(/\r\n/g,'\n').split(/^## /m).slice(1).map(p=>{const at=p.indexOf('\n');return {title:p.slice(0,at).trim(),body:p.slice(at+1).trim()};});
 ensure(parts.length===FEATURE_SECTIONS.length&&parts.every((p,i)=>p.title===FEATURE_SECTIONS[i]),label+' must use the standard headings in order');
 ensure(parts.every(p=>p.body),label+' has an empty section');
 return parts.map(p=>({...p,open:p.body.startsWith('Needs investigation.')}));
}

export function validateRoadmap(d){
 ensure(d.schema===1,'unsupported schema');
 ensure(/^https:\/\//.test(d.meta?.officialSource||'')&&date(d.meta.retrieved),'official source and retrieval date are required');
 const unique=(items,key,label)=>{ensure(Array.isArray(items)&&items.length,label+' missing');const s=new Set(items.map(i=>i[key]));ensure(s.size===items.length&&items.every(i=>text(i[key])),label+' duplicate or missing '+key);return s;};
 const quarters=unique(d.quarters,'id','quarters'),phases=unique(d.phases,'id','phases'),ids=unique(d.features,'id','features');
 unique(d.features,'ref','features');unique(d.evidence,'id','evidence');unique(d.capabilities,'id','capabilities');
 for(const f of d.features){
  ensure(/^[a-z0-9-]+$/.test(f.id)&&/^RM-\d{2,}$/.test(f.ref)&&text(f.title)&&text(f.summary)&&typeof f.priority==='boolean',f.id+' has invalid metadata');
  ensure(quarters.has(f.quarter),f.id+' has an unknown quarter');
  ensure(d.upstreamStates[f.upstream?.state]&&text(f.upstream.note),f.id+' has an invalid upstream state');
  ensure(Object.entries(f.progress).every(([p,s])=>phases.has(p)&&STATUSES.includes(s)),f.id+' has invalid progress');
  ensure(phases.has(f.next?.phase)&&text(f.next.title),f.id+' needs a next assignment');
  ensure(f.related.every(r=>ids.has(r)&&r!==f.id),f.id+' has an unknown related feature');
  for(const [p,s] of Object.entries(f.progress))if(s==='complete'||s==='review')ensure(d.evidence.some(e=>e.phase===p&&(e.features.includes('*')||e.features.includes(f.id))),f.id+' '+p+' needs evidence');
 }
 for(const e of d.evidence)ensure(text(e.title)&&text(e.ref)&&date(e.date)&&phases.has(e.phase)&&VISIBILITY.includes(e.visibility)&&e.features.every(x=>x==='*'||ids.has(x)),e.id+' is invalid');
 for(const c of d.capabilities)ensure(MATURITY.includes(c.maturity)&&c.files.length&&c.roadmap.length&&c.roadmap.every(x=>ids.has(x))&&['name','repo','value','adaptation','limits'].every(k=>text(c[k])),c.id+' is invalid');
 return d;
}

export function loadRoadmap(base,render,asset){
 const dir=path.join(base,'research','thunderbolt-roadmap'),read=f=>fs.readFileSync(path.join(dir,f),'utf8').replace(/\r\n/g,'\n');
 const data=validateRoadmap(JSON.parse(read('roadmap.json')));
 const route={introduction:'#roadmap',method:'#roadmap/progress',baseline:'#roadmap/features'};
 const known=new Map([...Object.entries(PAGES).map(([id,f])=>[path.join(dir,f),route[id]||'#roadmap/'+id]),...data.features.map(f=>[path.join(dir,'features',f.id+'.md'),'#roadmap/feature/'+f.id])]);
 const html=(md,file)=>render(md,path.join(dir,file),asset,known,base).html;
 const pages=Object.fromEntries(Object.entries(PAGES).map(([id,f])=>[id,html(read(f).replace(/^# .+\n/,''),f)]));
 const files=fs.readdirSync(path.join(dir,'features')).filter(f=>f.endsWith('.md'));
 ensure(files.length===data.features.length,'feature pages and inventory do not match');
 const features=[...data.features].sort((a,b)=>a.order-b.order).map(f=>{
  const file='features/'+f.id+'.md';
  return {...f,sections:parseFeature(read(file),f.id).map(s=>({title:s.title,open:s.open,html:html(s.body,file)}))};
 });
 return {...data,features,pages};
}
