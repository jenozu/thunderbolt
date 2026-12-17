import {readFileSync,realpathSync,statSync,mkdirSync,openSync,writeFileSync,fsyncSync,closeSync,renameSync,unlinkSync} from 'node:fs';
import {resolve,relative,isAbsolute,dirname,sep} from 'node:path';
import {createHash,randomUUID} from 'node:crypto';
import {snapshot} from './engine.mjs';
function readBounded(p,max=16000000){const st=statSync(p);if(!st.isFile()||st.size>max)throw Error('Unsafe or oversized file');return readFileSync(p,'utf8')}
export function loadFixture(p){return snapshot(JSON.parse(readBounded(p,2000000)))}
export function loadHarness(root,c){
 const base=realpathSync(root);
 function read(p,optional=false){try{const f=realpathSync(resolve(base,p)),r=relative(base,f);if(r==='..'||r.startsWith('..'+sep)||isAbsolute(r)||!statSync(f).isFile()||statSync(f).size>1000000)throw Error('Unsafe file');return readFileSync(f,'utf8')}catch(e){if(optional&&e.code==='ENOENT')return '';throw e}}
 const prd=read('.taskmaster/docs/prd.md'),raw=read('.taskmaster/tasks/tasks.json'),memory=read('.claude/rules/memory.md',true),parking=read('.taskmaster/docs/parking-lot.md',true),manual=read('.taskmaster/docs/manual-checks.md',true);
 const data=JSON.parse(raw).master,m=data.metadata;
 const tasks=data.tasks.flatMap(t=>[{id:String(t.id),title:t.title,status:t.status,dependencies:t.dependencies.map(String),human:t.human===true,queued:t.queued===true},...(t.subtasks??[]).map(u=>({id:t.id+'.'+u.id,title:u.title,status:u.status,dependencies:(u.dependencies??[]).map(d=>typeof d==='number'?t.id+'.'+d:String(d)).concat(t.dependencies.map(String)),human:t.human===true||u.human===true,queued:t.queued===true}))]);
 const hash=x=>createHash('sha256').update(x).digest('hex');
 return snapshot({version:1,project:c.project,release:c.release,revision:hash(JSON.stringify([prd,raw,memory,parking,manual,c.project,c.release,c.objective??null,c.criteria??[],c.blockers??[]])),prdRevision:hash(prd),observedAt:c.observedAt,objective:m.goal||c.objective,goals:[m.goal||c.objective],nonGoals:Array.isArray(m.non_goals)?m.non_goals:m.non_goals?[m.non_goals]:[],criteria:c.criteria??[],milestones:m.phases??[],tasks,blockers:c.blockers??[],decisions:[],deferred:parking?[parking]:[],evidence:manual?[manual]:[],activeTask:tasks.find(t=>t.status==='in-progress')?.id??null,preferences:{},sourceNotes:{prd,memory}});
}
export function loadState(p){try{const x=JSON.parse(readBounded(p));if(!x||typeof x!=='object'||Array.isArray(x)||x.version!==1)throw Error('Invalid state');return x}catch(e){if(e.code==='ENOENT')return undefined;throw Error('Unreadable state; restore manually')}}
export function saveState(p,s){p=resolve(p);const serialized=JSON.stringify(s,null,2);if(Buffer.byteLength(serialized)>16000000)throw Error('State storage limit');const old=loadState(p);if(old!==undefined&&old.project!==s.project)throw Error('State belongs to another project');mkdirSync(dirname(p),{recursive:true,mode:0o700});const tmp=p+'.'+randomUUID()+'.tmp';let fd;try{fd=openSync(tmp,'wx',0o600);writeFileSync(fd,serialized);fsyncSync(fd);closeSync(fd);fd=undefined;renameSync(tmp,p)}finally{if(fd!==undefined)closeSync(fd);try{unlinkSync(tmp)}catch(e){if(e.code!=='ENOENT')throw e}}}

function canonical(p){p=resolve(p);try{return realpathSync(p)}catch(e){if(e.code!=='ENOENT')throw e;const parent=dirname(p);if(parent===p)throw e;return resolve(canonical(parent),relative(parent,p))}}
export function validateStatePath(p,{root,inputs=[]}={}){const path=canonical(p);for(const input of inputs){if(path===canonical(input))throw Error('State must not overwrite input')}if(root){const r=relative(realpathSync(root),path);if(r===''||(!isAbsolute(r)&&r!=='..'&&!r.startsWith('..'+sep)))throw Error('Keep state outside the Harness project')}return path}
