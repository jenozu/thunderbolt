import {readFileSync,realpathSync,statSync,mkdirSync,openSync,writeFileSync,fsyncSync,closeSync,renameSync,unlinkSync} from 'node:fs';
import {resolve,relative,isAbsolute,dirname,sep} from 'node:path';
import {createHash,randomUUID} from 'node:crypto';
import {snapshot} from './engine.mjs';
export function loadFixture(p){return snapshot(JSON.parse(readFileSync(p,'utf8')))}
export function loadHarness(root,c){
 const base=realpathSync(root);
 function read(p,optional=false){try{const f=realpathSync(resolve(base,p)),r=relative(base,f);if(r==='..'||r.startsWith('..'+sep)||isAbsolute(r)||!statSync(f).isFile()||statSync(f).size>1000000)throw Error('Unsafe file');return readFileSync(f,'utf8')}catch(e){if(optional&&e.code==='ENOENT')return '';throw e}}
 const prd=read('.taskmaster/docs/prd.md'),raw=read('.taskmaster/tasks/tasks.json'),memory=read('.claude/rules/memory.md',true),parking=read('.taskmaster/docs/parking-lot.md',true),manual=read('.taskmaster/docs/manual-checks.md',true);
 const data=JSON.parse(raw).master,m=data.metadata;
 const tasks=data.tasks.flatMap(t=>[{id:String(t.id),title:t.title,status:t.status,dependencies:t.dependencies.map(String),human:t.human===true,queued:t.queued===true},...(t.subtasks??[]).map(u=>({id:t.id+'.'+u.id,title:u.title,status:u.status,dependencies:(u.dependencies??[]).map(d=>typeof d==='number'?t.id+'.'+d:String(d)).concat(t.dependencies.map(String)),human:t.human===true||u.human===true,queued:t.queued===true}))]);
 const hash=x=>createHash('sha256').update(x).digest('hex');
 return snapshot({version:1,project:c.project,release:c.release,revision:hash(JSON.stringify([prd,raw,memory,parking,manual])),prdRevision:hash(prd),observedAt:c.observedAt,objective:m.goal||c.objective,goals:[m.goal||c.objective],nonGoals:Array.isArray(m.non_goals)?m.non_goals:m.non_goals?[m.non_goals]:[],criteria:c.criteria??[],milestones:m.phases??[],tasks,blockers:c.blockers??[],decisions:[],deferred:parking?[parking]:[],evidence:manual?[manual]:[],activeTask:tasks.find(t=>t.status==='in-progress')?.id??null,preferences:{},sourceNotes:{prd,memory}});
}
export function loadState(p){try{return JSON.parse(readFileSync(p,'utf8'))}catch(e){if(e.code==='ENOENT')return undefined;throw Error('Unreadable state; restore manually')}}
export function saveState(p,s){p=resolve(p);mkdirSync(dirname(p),{recursive:true,mode:0o700});const tmp=p+'.'+randomUUID()+'.tmp';let fd;try{fd=openSync(tmp,'wx',0o600);writeFileSync(fd,JSON.stringify(s,null,2));fsyncSync(fd);closeSync(fd);fd=undefined;renameSync(tmp,p)}finally{if(fd!==undefined)closeSync(fd);try{unlinkSync(tmp)}catch(e){if(e.code!=='ENOENT')throw e}}}
