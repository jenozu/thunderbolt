export const KEY='thunderbolt-learning-v1';
export const empty=()=>({version:1,theme:'system',completed:{},positions:{},last:null,answers:{},notes:[],vocabulary:{}});
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const str=x=>typeof x==='string';
const id=x=>str(x)&&/^[a-zA-Z0-9./-]+$/.test(x)&&!['__proto__','constructor','prototype'].includes(x);
const time=x=>str(x)&&Number.isFinite(Date.parse(x));
const map=(x,fn)=>obj(x)&&Object.entries(x).every(([k,v])=>id(k)&&fn(v));
export const videoStages=['Idea identified','Research and fact-checking','Personal understanding','Hands-on verification','Script and storyboard','Recording and editing','Review-ready'];
export const categories=['Technical concept','Question','Product observation','Marketing opportunity','Article idea','Personal reflection','Testing observation','Video idea'];
export function validate(x){
 if(!obj(x))throw Error('Invalid backup');
 if(x.version===0)x={...empty(),...x,version:1};
 if(x.docVisits!==undefined&&(!Array.isArray(x.docVisits)||x.docVisits.length>30||!x.docVisits.every(id)))throw Error('Invalid documentation history');
 if(x.version!==1||!['system','light','dark'].includes(x.theme)||!map(x.completed,time)||!map(x.positions,v=>Number.isFinite(v)&&v>=0)||!(x.last===null||id(x.last))||!map(x.answers,v=>obj(v)&&['draft','answered','submitted','reviewed'].includes(v.status)&&map(v.values,str))||!Array.isArray(x.notes)||!x.notes.every(n=>obj(n)&&id(n.id)&&str(n.title)&&str(n.body)&&categories.includes(n.category)&&(n.stage===undefined||(n.category==='Video idea'&&videoStages.includes(n.stage)))&&str(n.scope)&&time(n.created)&&time(n.modified))||new Set(x.notes.map(n=>n.id)).size!==x.notes.length)throw Error('Invalid or unsupported learning data');
 if(x.vocabulary!==undefined&&!map(x.vocabulary,v=>obj(v)&&['unfamiliar','learning','familiar','mastered'].includes(v.status)&&typeof v.bookmarked==='boolean'&&str(v.note)))throw Error('Invalid vocabulary data');
 return x.vocabulary===undefined?{...x,vocabulary:{}}:x;
}
export function load(storage){try{const raw=storage.getItem(KEY);return {data:raw?validate(JSON.parse(raw)):empty(),warning:''};}catch{return {data:empty(),warning:'Saved data could not be read. It has not been overwritten; export or reset deliberately before saving.'};}}
export function save(storage,data){storage.setItem(KEY,JSON.stringify(validate(data)));}
export function toggle(data,id){const completed={...data.completed};if(Object.hasOwn(completed,id))delete completed[id];else completed[id]=new Date().toISOString();return {...data,completed};}
export function progress(lessons,data){const total=lessons.length,done=lessons.filter(l=>Object.hasOwn(data.completed,l.id)).length;return {done,total,percent:total?Math.round(done/total*100):0,complete:total>0&&done===total};}
export function answer(data,exercise,q,value){const old=data.answers[exercise.id]||{values:{},status:'draft'},values={...old.values,[q]:value};return {...data,answers:{...data.answers,[exercise.id]:{values,status:exercise.questions.every(p=>values[p.id]?.trim())?'answered':'draft'}}};}
export function review(data,exercise,status){const old=data.answers[exercise.id];if(!old||!exercise.questions.every(q=>old.values[q.id]?.trim())||!['answered','submitted','reviewed'].includes(status))throw Error('Answer all questions first');return {...data,answers:{...data.answers,[exercise.id]:{...old,status}}};}
export function putNote(data,n){const existing=data.notes.find(x=>x.id===n.id), now=new Date().toISOString();const note={...n,created:existing?.created||now,modified:now};return validate({...data,notes:[note,...data.notes.filter(x=>x.id!==n.id)]});}
export const removeNote=(data,id)=>({...data,notes:data.notes.filter(n=>n.id!==id)});
export const searchNotes=(data,q)=>data.notes.filter(n=>[n.title,n.body,n.category,n.scope].join(' ').toLowerCase().includes(q.toLowerCase()));
export const noteMarkdown=n=>'# '+n.title+'\n\nCategory: '+n.category+'\nScope: '+n.scope+'\nUpdated: '+n.modified+'\n\n'+n.body+'\n';
export const exerciseMarkdown=(x,data)=>'# Instructor review — '+x.title+'\n\nPlease review my own answers and suggest improvements without advancing the curriculum.\n\n'+x.questions.map(q=>'## '+q.id+'. '+q.text+'\n\n'+(data.answers[x.id]?.values[q.id]||'(Not answered)')).join('\n\n')+'\n';

export const vocabularyEntry=(data,id)=>Object.hasOwn(data.vocabulary||{},id)?data.vocabulary[id]:{status:'unfamiliar',bookmarked:false,note:''};
export function setVocabulary(data,id,patch){return validate({...data,vocabulary:{...data.vocabulary,[id]:{...vocabularyEntry(data,id),...patch}}});}
