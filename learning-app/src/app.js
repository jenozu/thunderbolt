import content from './content.js';
import * as S from './state.js';
import {createWordBank} from './word-bank.js';
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sessions=content.sessions,modules=sessions.flatMap(s=>s.modules),lessons=modules.flatMap(m=>m.lessons),exercises=modules.flatMap(m=>m.exercises);
const coreSessions=sessions.filter(s=>!s.optional),coreModules=coreSessions.flatMap(s=>s.modules),coreLessons=coreModules.flatMap(m=>m.lessons),coreExercises=coreModules.flatMap(m=>m.exercises);
let loaded=S.load(localStorage),data=loaded.data,blocked=Boolean(loaded.warning),route='',noteScope='general',editing=null,query='',scrollTimer,noticeTimer;
const words=createWordBank({terms:content.wordBank||[],getData:()=>data,persist,notify});
const stamp=()=>new Date().toISOString();
const moduleFor=l=>sessions.find(s=>s.id===l.session)?.modules.find(m=>m.id===l.module);
const currentLesson=()=>lessons.find(l=>l.id===data.last)||coreLessons.find(l=>!data.completed[l.id])||coreLessons[0];
const lessonHref=l=>'#lesson/'+l.id;

/* ---------- Design-system primitives ---------- */
const ICONS={
 overview:'<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="4.5" rx="1.5"/><rect x="13.5" y="11" width="7" height="9.5" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/>',
 library:'<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H10v16H5.5A1.5 1.5 0 0 1 4 18.5z"/><path d="M14 4h4.5A1.5 1.5 0 0 1 20 5.5v13a1.5 1.5 0 0 1-1.5 1.5H14z"/><path d="M10 8h4M10 12h4"/>',
 exercises:'<path d="M9 4h6M9 4a1 1 0 0 0-1 1v1h8V5a1 1 0 0 0-1-1"/><path d="M16 5h1.5A1.5 1.5 0 0 1 19 6.5v12a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 18.5v-12A1.5 1.5 0 0 1 6.5 5H8"/><path d="m9 13 2 2 4-4"/>',
 notes:'<path d="M5 4.5h10l4 4v11a.5.5 0 0 1-.5.5h-13a.5.5 0 0 1-.5-.5z"/><path d="M15 4.5v4h4M8.5 12.5h7M8.5 16h5"/>',
 articles:'<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5.9 1.2.9 2V16h5.4v-.2c0-.8.3-1.5.9-2A6 6 0 0 0 12 3z"/>',
 settings:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
 arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
 back:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
 check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',
 clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 search:'<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>',
 info:'<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8v.01"/>',
 copy:'<rect x="8.5" y="8.5" width="11" height="11" rx="1.5"/><path d="M15.5 8.5V6A1.5 1.5 0 0 0 14 4.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5"/>',
 download:'<path d="M12 4v11M7 10.5l5 5 5-5M5 19.5h14"/>',
 note:'<path d="M5 19.5h4L19.5 9a2.1 2.1 0 0 0-3-3L6 16.5z"/>',
 layers:'<path d="m12 4 8.5 4.5L12 13 3.5 8.5z"/><path d="m3.5 12.5 8.5 4.5 8.5-4.5M3.5 16.5 12 21l8.5-4.5"/>'
};
const icon=(n,cls='')=>'<svg class="i '+cls+'" viewBox="0 0 24 24" aria-hidden="true">'+ICONS[n]+'</svg>';
const lid=l=>(l.id.match(/lesson-([\d.]+)$/)||[])[1]||'';
const xid=x=>(x.id.match(/exercise-(\d+)$/)||[])[1]||'';
const num=n=>String(n).padStart(2,'0');
const readMin=l=>Math.max(1,Math.ceil(l.text.split(/\s+/).length/180));
const ago=iso=>{const s=(Date.parse(iso)-Date.now())/1000,f=new Intl.RelativeTimeFormat(undefined,{numeric:'auto',style:'short'});for(const [u,n] of [['year',31536e3],['month',2592e3],['week',604800],['day',86400],['hour',3600],['minute',60]])if(Math.abs(s)>=n)return f.format(Math.round(s/n),u);return 'just now';};
const scopeLabel=id=>id==='general'?'General learning':(lessons.find(l=>l.id===id)?.title||modules.find(m=>id.endsWith('/'+m.id))?.title||sessions.find(s=>s.id===id)?.title||id);
const pill=(text,state='')=>'<span class="pill" data-state="'+esc(state)+'">'+esc(text)+'</span>';

function notify(s){$('#notice').textContent=s;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>$('#notice').textContent='',4500);}
function persist(next,force=false){if(blocked&&!force){notify('Storage recovery required. Export or reset in Settings before saving.');return false;}try{S.save(localStorage,next);data=next;blocked=false;return true;}catch{notify('Unable to save locally. Export your backup before leaving.');return false;}}
function applyTheme(){document.documentElement.dataset.theme=data.theme;}
function btn(label,action,style='',ic=''){return '<button class="'+style+'" data-action="'+action+'">'+(ic?icon(ic,'i-sm'):'')+esc(label)+'</button>';}
function link(label,url,style='',ic='',trail=''){return '<a class="button '+style+'" href="'+esc(url)+'">'+(ic?icon(ic,'i-sm'):'')+esc(label)+(trail?icon(trail,'i-sm'):'')+'</a>';}
function meter(p){return '<progress aria-label="Lesson completion" value="'+p.done+'" max="'+Math.max(1,p.total)+'"></progress><span class="meter-label">'+p.done+' of '+p.total+' lessons · '+p.percent+'%</span>';}
function title(k,h,sub='',meta=''){return '<header class="page-head"><div><div class="eyebrow">'+k+'</div><h1>'+esc(h)+'</h1>'+(sub?'<p class="lede">'+esc(sub)+'</p>':'')+'</div>'+(meta?'<div class="meta">'+meta+'</div>':'')+'</header>';}
const searchBox=(id,label,value,ph='')=>'<div class="search-field"><label for="'+id+'">'+esc(label)+'</label><div class="search">'+icon('search','i-sm')+'<input id="'+id+'" type="search" value="'+esc(value)+'" placeholder="'+esc(ph)+'" autocomplete="off"></div></div>';
const lessonState=l=>data.completed[l.id]?'done':(currentLesson()===l?'current':'');
const lessonRow=l=>{const st=lessonState(l);return '<a class="lesson-link" href="'+lessonHref(l)+'"><span class="lid">'+lid(l)+'</span><span>'+esc(l.title)+'</span><span class="state '+(st==='done'?'done':'')+'">'+(st==='done'?icon('check')+'Complete':st==='current'?'<span class="status-dot is-current"></span>Up next':readMin(l)+' min')+'</span></a>';};

/* ---------- Navigation ---------- */
const PRIMARY=[['dashboard','Overview','overview'],['library','Learning library','library'],['exercises','Exercises','exercises'],['wordbank','Word Bank','library'],['notes','My notes','notes'],['articles','Article ideas','articles'],['ideas','Ideas Lab','articles'],['settings','Settings','settings']];
const TABS=[['dashboard','Overview','overview'],['library','Library','library'],['exercises','Practice','exercises'],['notes','Notes','notes'],['settings','Settings','settings']];
function section(){if(route.startsWith('wordbank/'))return 'wordbank';if(route.startsWith('ideas/'))return 'ideas';return route.startsWith('lesson/')?'library':route.startsWith('exercise/')?'exercises':route;}
function nav(){
 const sec=section(),counts={notes:data.notes.length,exercises:exercises.length};
 $('#nav').innerHTML='<div class="nav-group">'+PRIMARY.map(([id,label,ic])=>'<a class="nav-item" href="#'+id+'" '+(route===id||(id==='ideas'&&sec==='ideas')||(id==='wordbank'&&sec==='wordbank')?'aria-current="page"':'')+'>'+icon(ic)+'<span>'+label+'</span>'+(counts[id]!==undefined?'<span class="count">'+counts[id]+'</span>':'')+'</a>').join('')+'</div>'
 +'<div class="nav-label"><span>Current curriculum</span></div>'
 +sessions.map(s=>'<div class="tree-session">'+esc(s.title)+'</div>'+s.modules.map(m=>{const avail=m.status==='available',p=S.progress(m.lessons,data);return '<div class="tree-module '+(avail?'':'is-upcoming')+'"><span class="num">'+num(m.order)+'</span><span>'+esc(m.title)+'</span></div>'+(avail?m.lessons.map(l=>{const st=lessonState(l);return '<a class="subnav" href="'+lessonHref(l)+'" '+(route==='lesson/'+l.id?'aria-current="page"':'')+'><span class="lid">'+lid(l)+'</span><span>'+esc(l.title)+'</span><span class="status-dot '+(st==='done'?'is-done':st==='current'?'is-current':'')+'"><span class="sr-only">'+(st==='done'?'Complete':'')+'</span></span></a>';}).join(''):'');}).join('')).join('');
 $('#tabbar').innerHTML=TABS.map(([id,label,ic])=>'<a href="#'+id+'" '+(sec===id||(id==='notes'&&sec==='articles')?'aria-current="page"':'')+'>'+icon(ic)+'<span>'+label+'</span></a>').join('');
 const crumb=route.startsWith('lesson/')?'library / '+lid(lessons.find(l=>'lesson/'+l.id===route)||{id:''}):route.startsWith('exercise/')?'exercises / '+xid(exercises.find(x=>'exercise/'+x.id===route)||{id:''}):(sec==='ideas'?'ideas lab':({dashboard:'overview',articles:'article ideas'}[route]||route));
 $('#crumb').textContent=crumb;
}

/* ---------- Dashboard ---------- */
function activity(){
 const ev=[...Object.entries(data.completed).map(([id,t])=>{const l=lessons.find(x=>x.id===id);return l&&{t,cls:'t-done',html:'<span><a href="'+lessonHref(l)+'">'+esc(l.title)+'</a> <span class="what">completed</span></span>'};}),
  ...data.notes.map(n=>({t:n.modified,cls:'t-note',html:'<span><a href="#notes">'+esc(n.title)+'</a> <span class="what">'+(n.created===n.modified?'note added':'note edited')+'</span></span>'}))].filter(Boolean).sort((a,b)=>Date.parse(b.t)-Date.parse(a.t)).slice(0,6);
 return ev.length?'<ol class="timeline">'+ev.map(e=>'<li class="'+e.cls+'">'+e.html+'<time class="when" datetime="'+esc(e.t)+'">'+ago(e.t)+'</time></li>').join('')+'</ol>':'<p class="empty">No activity yet. Completing a lesson or saving a note will appear here.</p>';
}
function dashboard(){
 const l=currentLesson(),s=sessions.find(x=>x.id===l?.session)||sessions[0],m=l?moduleFor(l):null,p=S.progress(coreLessons,data),available=coreModules.filter(m=>m.status==='available'),done=available.filter(m=>S.progress(m.lessons,data).complete),answered=coreExercises.filter(x=>data.answers[x.id]).length;
 const today=new Date().toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric'});
 const steps=m?'<div class="steps" aria-label="Lessons in this module">'+m.lessons.map(x=>'<a class="step '+(data.completed[x.id]?'is-done':x===l?'is-current':'')+'" href="'+lessonHref(x)+'"><span><b>'+lid(x)+'</b><em>'+esc(x.title)+'</em></span></a>').join('')+'</div>':'';
 const segs='<div class="segments">'+coreModules.map(mm=>{const pp=S.progress(mm.lessons,data);return '<span class="seg '+(mm.status!=='available'?'is-upcoming':pp.complete?'is-done':'')+'" title="'+esc(num(mm.order)+' '+mm.title)+'">'+(mm.status==='available'&&!pp.complete&&pp.done?'<i class="w'+Math.round(pp.percent/10)*10+'"></i>':'')+'</span>';}).join('')+'</div>';
 const mrows='<div class="module-table" role="table" aria-label="Modules"><div class="mrow mrow-head" role="row"><span role="columnheader">No.</span><span class="name" role="columnheader">Module</span><span role="columnheader">Status</span><span class="bar-h" role="columnheader">Progress</span><span class="mins" role="columnheader">Time</span></div>'+modules.map(mm=>{const pp=S.progress(mm.lessons,data),av=mm.status==='available',first=mm.lessons.find(x=>!data.completed[x.id])||mm.lessons[0];const tag=av&&first?'a':'div';return '<'+tag+' class="mrow '+(av?'':'is-upcoming')+'" role="row"'+(tag==='a'?' href="'+lessonHref(first)+'"':'')+'><span class="num" role="cell">'+num(mm.order)+'</span><span class="name" role="cell">'+esc(mm.title)+'</span><span role="cell">'+(av?pill(pp.complete?'Complete':pp.done?'In progress':'Available',pp.complete?'complete':'available'):pill(mm.status))+'</span><span class="bar" role="cell"><i class="w'+(av?Math.round(pp.percent/10)*10:0)+(pp.complete?' is-full':'')+'"></i></span><span class="mins" role="cell">'+mm.minutes+' min</span></'+tag+'>';}).join('')+'</div>';
 const recent=data.notes.slice(0,4);
 return title('Workspace <b>/</b> Overview','Welcome to your learning hub','A quiet place to understand the product, one lesson at a time.',esc(today)+'<br>'+esc(s?.phase||''))
 +(blocked?'<div class="callout is-danger" role="alert"><div class="callout-title">'+icon('info','i-sm')+'Storage recovery</div><p>'+esc(loaded.warning)+' '+link('Settings','#settings','ghost')+'</p></div>':'')
 +'<div class="dash"><div class="col"><section class="panel continue gridlines" aria-labelledby="continue-title"><div><div class="eyebrow">Continue learning</div></div><div><div class="lesson-id">'+(l?'LESSON '+lid(l)+' · '+esc(m?.title||''):'')+'</div><h2 id="continue-title">'+esc(l?.title||'No lessons available')+'</h2><div class="meta"><span>'+esc(s?.title||'')+'</span>'+(l?'<span>'+icon('clock','i-sm')+readMin(l)+' min read</span><span>Lesson '+(lessons.indexOf(l)+1)+' of '+lessons.length+'</span>':'')+'</div></div>'+(s?.description?'<p class="brief">'+esc(s.description)+'</p>':'')+steps+'<div class="cta">'+(l?link('Open lesson',lessonHref(l),'primary','',"arrow"):'')+link('Browse library','#library','ghost')+'</div></section>'+'<div class="section-title"><h2>Module map</h2><a href="#library">Open library →</a></div>'+mrows+'<section class="panel" aria-labelledby="act-title"><div class="panel-head"><h2 id="act-title">Recent activity</h2><span class="meter-label">This browser</span></div>'+activity()+'</section></div><div class="col">'
 +'<section class="panel progress-panel" aria-labelledby="progress-title"><div class="panel-head"><h2 id="progress-title">Core curriculum</h2>'+pill(s?.title||'','plain')+'</div><div><div class="big-num">'+p.percent+'<small>%</small></div>'+meter(p)+'</div>'+segs+'<div class="legend"><span><i class="l-done"></i>Complete</span><span><i></i>Available</span><span><i class="l-up"></i>Upcoming</span></div><dl class="kv"><dt>Completed modules</dt><dd>'+done.length+'</dd><dt>Remaining available</dt><dd>'+(available.length-done.length)+'</dd><dt>Upcoming or draft</dt><dd>'+(coreModules.length-available.length)+'</dd><dt>Exercises started</dt><dd>'+answered+' / '+coreExercises.length+'</dd></dl><p class="small muted">Planned modules and optional Track B are excluded from core progress.</p></section>'
 +'<section class="panel" aria-labelledby="notes-title"><div class="panel-head"><h2 id="notes-title">Research notes</h2><span class="meter-label">'+data.notes.length+' saved</span></div>'+(recent.length?'<ul class="notelist">'+recent.map(n=>'<li><a href="#notes"><span class="t">'+esc(n.title)+'</span><span class="m">'+esc(n.category.toUpperCase())+' · '+ago(n.modified)+'</span></a></li>').join('')+'</ul>':'<p class="empty">No notes yet.</p>')+'<div class="quick">'+link('My notes','#notes','','notes')+link('Article ideas','#articles','ghost','articles')+'</div></section></div></div>';
}

/* ---------- Library ---------- */
function library(q=''){
 const match=(...x)=>x.join(' ').toLowerCase().includes(q.toLowerCase());
 return title('Curriculum <b>/</b> Library','Learning library','Available lessons and the roadmap for what comes next.',lessons.length+' lessons · '+modules.length+' modules')
 +'<div class="toolbar">'+searchBox('search','Search lessons',q,'Search titles and lesson content')+'</div><div id="library-results">'
 +sessions.map(s=>{const entries=s.modules.filter(m=>!q||match(m.title,s.title)||m.lessons.some(l=>match(l.title,l.text)));if(!entries.length)return '';
  return '<details class="session" open><summary><div><div class="eyebrow">'+esc(s.phase)+'</div><h2>'+esc(s.title)+'</h2><p>'+esc(s.description)+'</p></div><div>'+meter(S.progress(s.modules.flatMap(m=>m.lessons),data))+'<div class="module-meta">'+s.minutes+' MIN · '+s.modules.length+' MODULES</div></div></summary>'
  +entries.map(m=>{const av=m.status==='available',pp=S.progress(m.lessons,data);return '<section class="module '+(av?'':'is-upcoming')+'"><div class="module-num">'+num(m.order)+'</div><div class="module-body"><div class="row"><strong>'+esc(m.title)+'</strong>'+pill((av?(pp.complete?'Complete':'Available'):m.status)+' · '+m.minutes+' min',av?(pp.complete?'complete':'available'):'')+'</div>'
   +(av?m.lessons.filter(l=>!q||match(m.title,s.title,l.title,l.text)).map(lessonRow).join('')+m.exercises.map(x=>'<a class="lesson-link is-exercise" href="#exercise/'+x.id+'"><span class="lid">E'+xid(x)+'</span><span>'+esc(x.title)+'</span><span class="state">Exercise '+icon('arrow')+'</span></a>').join(''):'')+'</div></section>';}).join('')+(entries.some(m=>m.status!=='available')?'<p class="session-foot">Upcoming modules are listed for orientation. Their lessons appear here once they are published.</p>':'')+'</details>';}).join('')+'</div>';
}

/* ---------- Reader ---------- */
function lesson(l){
 const m=moduleFor(l),s=sessions.find(s=>s.id===l.session),track=s?.optional?lessons.filter(x=>sessions.find(ss=>ss.id===x.session)?.optional):coreLessons,i=track.indexOf(l),done=!!data.completed[l.id],last=m.lessons.at(-1)===l,prev=track[i-1],next=track[i+1];
 const pager='<div class="pager">'+(prev?'<a href="'+lessonHref(prev)+'"><span class="dir">← Previous</span><span class="ttl">'+esc(prev.title)+'</span></a>':'<a href="#library"><span class="dir">← Library</span><span class="ttl">All lessons</span></a>')+(next?'<a class="next primary-next" href="'+lessonHref(next)+'"><span class="dir">Next lesson →</span><span class="ttl">'+esc(next.title)+'</span></a>':'<a class="next" href="#library"><span class="dir">Back to library</span><span class="ttl">Module overview</span></a>')+'</div>';
 const rail='<aside class="rail" aria-label="Lesson outline">'+(l.heads.length?'<div><h2>On this page</h2>'+l.heads.map(h=>'<a href="#'+h.id+'" data-section="'+h.id+'">'+esc(h.title)+'</a>').join('')+'</div>':'')+'<div><h2>'+esc(num(m.order)+' · '+m.title)+'</h2>'+m.lessons.map(x=>'<a class="'+(x===l?'is-current':'')+'" href="'+lessonHref(x)+'"><span class="lid">'+lid(x)+'</span><span>'+esc(x.title)+'</span>'+(data.completed[x.id]?icon('check','i-sm done'):'')+'</a>').join('')+'</div><div class="rail-stat"><span>'+S.progress(m.lessons,data).done+' / '+m.lessons.length+' complete in module</span></div></aside>';
 return '<div class="reader-wrap"><article class="reader"><div class="reading-meter"><progress id="reading" aria-label="Reading position" max="100" value="0"></progress></div><header class="reader-head"><div class="breadcrumb"><a href="#library">'+esc(s.title)+'</a><span class="sep">/</span><span>'+esc(num(m.order)+' '+m.title)+'</span></div><h1>'+esc(l.title)+'</h1><div class="reader-meta"><span class="lnum">LESSON '+lid(l)+'</span><span>'+(i+1)+' of '+lessons.length+' in library</span><span>'+icon('clock','i-sm')+readMin(l)+' min reading</span>'+(done?'<span class="done">'+icon('check','i-sm')+'Complete</span>':'')+'</div>'
 +(l.heads.length?'<details class="toc"><summary>On this page</summary>'+l.heads.map(h=>'<a href="#'+h.id+'" data-section="'+h.id+'">'+esc(h.title)+'</a>').join('')+'</details>':'')+'</header>'
 +'<div class="prose">'+l.body+'</div>'
 +(last&&m.discussion?'<details class="discussion"><summary>'+icon('layers')+'Optional discussion notes</summary><div class="prose">'+m.discussion.body+'</div></details>':'')
 +'<div class="reader-actions">'+'<button class="primary" data-action="complete" data-done="'+done+'">'+icon(done?'check':'check','i-sm')+esc(done?'Completed — undo':'Mark lesson complete')+'</button>'+btn('Add a note','lesson-note','ghost','note')+'</div>'
 +(last?m.exercises.map(x=>'<div class="exercise-cta"><div><div class="eyebrow">Exercise E'+xid(x)+'</div><h3>'+esc(x.title)+'</h3><p>Write your own answers before advancing.</p></div>'+link('Open exercise','#exercise/'+x.id,'','',"arrow")+'</div>').join(''):'')
 +pager+'</article>'+rail+'</div>';
}

/* ---------- Exercises ---------- */
const STATUSES=['draft','answered','submitted','reviewed'];
function exerciseList(){return title('Practice <b>/</b> Exercises','Exercises','Your answers stay in this browser. Review is performed by your instructor, not automatically.')+'<div class="ex-list">'+exercises.map(x=>{const a=data.answers[x.id],m=moduleFor(x);return '<div class="ex-item"><span class="ex-id">E'+xid(x)+'</span><div><h3>'+esc(x.title)+'</h3><p>'+esc((m?num(m.order)+' · '+m.title:''))+' · '+x.questions.length+' questions</p></div>'+pill(a?.status||'Not started',a?.status||'')+link('Open exercise','#exercise/'+x.id,'','',"arrow")+'</div>';}).join('')+'</div>';}
function track(st){const k=STATUSES.indexOf(st);return '<div class="status-track" aria-hidden="true">'+STATUSES.map((s,i)=>'<span class="'+(i<k?'is-on':i===k?'is-on is-now':'')+'">'+s+'</span>').join('')+'</div>';}
function exercise(x){const a=data.answers[x.id]||{values:{},status:'draft'};return '<article class="reader"><header class="reader-head"><div class="breadcrumb"><a href="#exercises">Exercises</a><span class="sep">/</span><span>E'+xid(x)+'</span></div><h1>'+esc(x.title)+'</h1><p class="muted">Your original responses are saved locally as you type.</p></header><div class="prose">'+x.body+'</div>'
 +'<div class="answers-head"><h2>Your answers</h2><span id="exercise-status" class="pill" data-state="'+esc(a.status)+'">'+esc(a.status)+'</span></div><div id="track">'+track(a.status)+'</div>'
 +x.questions.map(q=>'<div class="qcard"><span class="qn" aria-hidden="true">'+num(q.id)+'</span><div><label for="q-'+q.id+'"><span class="sr-only">Question '+esc(q.id)+'. </span>'+esc(q.text)+'</label><textarea id="q-'+q.id+'" data-question="'+q.id+'" placeholder="Write in your own words…">'+esc(a.values[q.id]||'')+'</textarea></div></div>').join('')
 +'<div class="reader-actions">'+btn('Copy for instructor','copy-exercise','primary','copy')+btn('Export Markdown','export-exercise','','download')+'</div><section class="review-panel" aria-labelledby="review-title"><div class="callout-title">'+icon('info','i-sm')+'<span id="review-title">Review status</span></div><p>Copying does not submit anything. Mark submitted after pasting it into your instructor conversation; mark reviewed after receiving feedback.</p><div class="actions">'+btn('Mark submitted','submitted')+btn('Mark reviewed','reviewed')+btn('Return to answered','answered','ghost')+'</div></section></article>';}

/* ---------- Notes ---------- */
function noteForm(){const n=editing?data.notes.find(x=>x.id===editing):null;const scopes=[['general','General learning'],...sessions.flatMap(s=>[[s.id,s.title],...s.modules.map(m=>[s.id+'/'+m.id,m.title])]),...lessons.map(l=>[l.id,l.title])];return '<form id="note-form" class="card"><h3>'+icon(n?'note':'plus','i-sm')+(n?'Edit note':'New note')+'</h3><label for="nt">Title</label><input id="nt" required maxlength="180" value="'+esc(n?.title||'')+'"><label for="nc">Category</label><select id="nc">'+S.categories.map(c=>'<option '+(c===(n?.category||(route==='articles'?'Article idea':'Technical concept'))?'selected':'')+'>'+esc(c)+'</option>').join('')+'</select><label for="ns">Associated with</label><select id="ns">'+scopes.map(([id,label])=>'<option value="'+esc(id)+'" '+(id===(n?.scope||noteScope)?'selected':'')+'>'+esc(label)+'</option>').join('')+'</select><label for="nb">Note</label><textarea id="nb" required>'+esc(n?.body||'')+'</textarea><div class="actions"><button class="primary" type="submit">Save note</button>'+(editing?btn('Cancel editing','cancel-note','ghost'):'')+'</div></form>';}
function notesList(q='',articles=false){const notes=S.searchNotes(data,q).filter(n=>!articles||n.category==='Article idea');return notes.length?notes.map(n=>'<article class="card note-card"><div class="row"><h3>'+esc(n.title)+'</h3>'+pill(n.category,'plain')+'</div><p class="note-meta">'+esc(scopeLabel(n.scope))+' · Created '+new Date(n.created).toLocaleDateString()+' · Updated '+new Date(n.modified).toLocaleDateString()+'</p><p class="note-body">'+esc(n.body)+'</p><div class="actions">'+btn('Edit','edit-note/'+n.id)+btn('Copy','copy-note/'+n.id,'ghost')+btn('Export','export-note/'+n.id,'ghost')+btn('Delete','delete-note/'+n.id,'danger quiet')+'</div></article>').join(''):'<p class="empty">No matching notes yet.</p>';}
function notes(articles=false){return (articles?title('Research <b>/</b> Backlog','Article ideas','Proposed work, not completed deliverables.')+'<article class="card prose article-doc">'+content.articles+'</article><div class="section-title"><h2>Your article idea notes</h2></div>':title('Research <b>/</b> Notebook','Personal notes','Capture questions, discoveries and reflections.',data.notes.length+' saved'))
 +'<div class="notes-layout">'+noteForm()+'<div><div class="results-head">'+searchBox('note-search','Search saved '+(articles?'ideas':'notes'),query)+'</div><div id="note-results">'+notesList(query,articles)+'</div></div></div>';}

/* ---------- Settings ---------- */
function settings(){return title('Preferences <b>/</b> Settings','Settings & data','Your study state is stored on this browser and device only.')
 +'<div class="settings-grid"><section class="setting"><div><h2>Appearance</h2><p class="desc">Dark-first workspace with a matching light theme. System follows your device.</p></div><div><label for="theme">Theme</label><select id="theme">'+[['system','System'],['light','Light'],['dark','Dark']].map(([t,lab])=>'<option value="'+t+'" '+(data.theme===t?'selected':'')+'>'+lab+'</option>').join('')+'</select></div></section>'
 +'<section class="setting"><div><h2>Back up your learning</h2><p class="desc">Export before clearing browser data or moving to a different device. There is no automatic cross-device synchronization. Private browsing and storage eviction can remove data.</p></div><div><div class="actions">'+btn('Export JSON backup','backup','','download')+btn('Export all notes & answers','all-markdown','','download')+'</div><label for="import">Import JSON backup (replaces current data after confirmation)</label><input id="import" type="file" accept=".json,application/json">'+(blocked?'<div class="actions">'+btn('Download unreadable original','raw-backup')+'</div>':'')+'</div></section>'
 +'<section class="setting is-danger"><div><h2>Reset</h2><p class="desc">Permanently removes notes, answers, vocabulary, completion and preferences on this device. You will be asked to confirm.</p></div><div class="actions">'+btn('Reset all learning data','reset','danger')+'</div></section>'
 +'<section class="setting"><div><h2>About</h2><p class="desc">Independent personal project, not an official Thunderbolt product. No analytics or AI service.</p></div><div class="meta-list"><span>VERSION <b>'+esc(content.version)+'</b></span><span>STORAGE <b>'+esc(S.KEY)+'</b> · schema v'+data.version+'</span><span>SOURCE <a href="https://github.com/jenozu/thunderbolt">Private GitHub repository</a></span></div></section></div>';}

/* ---------- Ideas Lab: read-only product exploration ---------- */
const ideas=content.ideas||[];
const ideaCategories=[...new Set(ideas.map(i=>i.category))].sort();
function ideaResults(q='',category=''){
 const terms=q.trim().toLowerCase().split(/\s+/).filter(Boolean);
 const matching=ideas.filter(i=>(!category||i.category===category)&&terms.every(t=>[i.id,i.title,i.summary,i.category,i.status].join(' ').toLowerCase().includes(t)));
 return '<p class="muted idea-count" role="status">'+matching.length+' of '+ideas.length+' ideas</p>'+(matching.length?'<div class="idea-list">'+matching.map(i=>'<a class="card idea-row" href="#ideas/'+esc(i.id)+'"><div class="idea-copy"><div class="idea-meta">'+esc(i.id)+' · '+esc(i.category)+'</div><h2>'+esc(i.title)+'</h2><p>'+esc(i.summary)+'</p><span class="pill">'+esc(i.status)+'</span></div>'+icon('arrow')+'</a>').join('')+'</div>':'<p class="card muted">No ideas match your search. Try another term or category.</p>');
}
function ideasLab(){
 return title('Explore <b>/</b> Innovation','Ideas Lab','A private collection of proposed improvements to how we work with AI. Separate from your learning progress.')
 +'<div class="ideas-toolbar">'+searchBox('idea-search','Search ideas','','Search titles, ideas or IDs')+'<div><label for="idea-category">Category</label><select id="idea-category"><option value="">All categories</option>'+ideaCategories.map(c=>'<option value="'+esc(c)+'">'+esc(c)+'</option>').join('')+'</select></div></div>'
 +'<div id="idea-results">'+ideaResults()+'</div><p class="idea-source muted">Source of truth: <a href="https://github.com/jenozu/thunderbolt/blob/main/docs/PRODUCT_IDEAS.md">Product Ideas &amp; Opportunities on GitHub</a>. Ideas are proposals, not shipped features.</p>';
}
function ideaDetail(i){
 const spec=i.id==='I11'?'PRODUCT_IDEAS.md#i11--conversation-portability-and-export':i.id==='I12'?'SCOPE_GUARDIAN_SPEC.md':i.id==='I13'?'CONVERSATION_NAMING_SPEC.md':'CUSTOM_WORKSPACE_SPEC.md';
 return '<article class="reader idea-detail"><header class="reader-head"><div class="breadcrumb"><a href="#ideas">Ideas Lab</a><span class="sep">/</span><span>'+esc(i.id)+'</span></div><h1>'+esc(i.title)+'</h1><p class="muted">'+esc(i.category)+' · '+esc(i.status)+'</p></header><div class="prose"><h2>Problem and desired outcome</h2><p>'+esc(i.summary)+'</p>'+(i.body||'<p>Read the linked workspace specification for design requirements, dependencies and acceptance criteria.</p>')+'</div><p>'+link('Read source specification','https://github.com/jenozu/thunderbolt/blob/main/docs/'+spec,'','notes','arrow')+'</p><p>'+link('Back to Ideas Lab','#ideas','','back')+'</p></article>';
}
function refreshIdeas(){const q=$('#idea-search'),c=$('#idea-category'),r=$('#idea-results');if(q&&c&&r)r.innerHTML=ideaResults(q.value,c.value);}

function render({restore=false}={}){route=location.hash.slice(1)||'dashboard';let html,l=route.startsWith('lesson/')?lessons.find(x=>x.id===route.slice(7)):null,x=route.startsWith('exercise/')?exercises.find(x=>x.id===route.slice(9)):null;if(l){if(data.last!==l.id)persist({...data,last:l.id});html=lesson(l);}else if(x)html=exercise(x);else if(route==='dashboard')html=dashboard();else if(route==='library')html=library();else if(route==='exercises')html=exerciseList();else if(route==='notes'||route==='articles')html=notes(route==='articles');else if(route==='settings')html=settings();else if(route==='wordbank'||route.startsWith('wordbank/'))html=words.render(route);else if(route==='ideas')html=ideasLab();else if(route.startsWith('ideas/')&&ideas.some(i=>i.id===route.slice(6)))html=ideaDetail(ideas.find(i=>i.id===route.slice(6)));else html=title('Unavailable','Page not found')+link('Learning library','#library');words.close();$('#main').innerHTML=html;if(l)words.annotate($('#main'));nav();if(restore){requestAnimationFrame(()=>{window.scrollTo(0,l?data.positions[l.id]||0:0);updateReading();});}document.title='Thunderbolt Learning Hub'+(l?' — '+l.title:section()==='ideas'?' — Ideas Lab':'');}
function download(name,text,type='text/markdown'){const a=document.createElement('a'),url=URL.createObjectURL(new Blob([text],{type}));a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
async function copy(text){try{await navigator.clipboard.writeText(text);notify('Copied.');}catch{download('copy-text.md',text);notify('Clipboard unavailable. Downloaded text instead.');}}
function confirmAction(message){return window.confirm(message);}
function updateReading(){const p=$('#reading');if(p){const max=document.documentElement.scrollHeight-innerHeight;p.value=max>0?Math.min(100,Math.round(scrollY/max*100)):100;}}
function storePosition(){if(route.startsWith('lesson/')){const id=route.slice(7);if(data.positions[id]!==scrollY)persist({...data,positions:{...data.positions,[id]:scrollY}});}}
function closeDrawer(focus=false){$('.layout').classList.remove('open');$('#menu').setAttribute('aria-expanded','false');if(focus)$('#menu').focus();}
$('#scrim').addEventListener('click',()=>closeDrawer());
$('#drawer-close').addEventListener('click',()=>closeDrawer(true));
window.addEventListener('scroll',()=>{updateReading();clearTimeout(scrollTimer);scrollTimer=setTimeout(storePosition,180);},{passive:true});
window.addEventListener('pagehide',storePosition);
window.addEventListener('hashchange',()=>{clearTimeout(scrollTimer);editing=null;query='';if(!location.hash.startsWith('#notes'))noteScope='general';$('.layout').classList.remove('open');$('#menu').setAttribute('aria-expanded',String(!matchMedia('(max-width:820px)').matches&&!$('.layout').classList.contains('closed')));render({restore:true});$('#main').focus({preventScroll:true});});
$('#menu').addEventListener('click',()=>{const layout=$('.layout'),mobile=matchMedia('(max-width:820px)').matches;layout.classList.toggle(mobile?'open':'closed');$('#menu').setAttribute('aria-expanded',String(mobile?layout.classList.contains('open'):!layout.classList.contains('closed')));});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('.layout').classList.contains('open')){$('.layout').classList.remove('open');$('#menu').setAttribute('aria-expanded','false');$('#menu').focus();}});
document.addEventListener('input',e=>{const t=e.target;if(t.id==='idea-search')refreshIdeas();if(t.id==='search'){const tmp=document.createElement('div');tmp.innerHTML=library(t.value);$('#library-results').innerHTML=tmp.querySelector('#library-results').innerHTML;}if(t.id==='note-search'){query=t.value;$('#note-results').innerHTML=notesList(query,route==='articles');}if(t.dataset.question){const x=exercises.find(x=>route==='exercise/'+x.id);if(x&&persist(S.answer(data,x,t.dataset.question,t.value))){const st=data.answers[x.id].status,el=$('#exercise-status');el.textContent=st;el.dataset.state=st;$('#track').innerHTML=track(st);}}});
document.addEventListener('change',async e=>{const t=e.target;if(t.id==='idea-category')refreshIdeas();if(t.id==='theme'){if(persist({...data,theme:t.value}))applyTheme();}if(t.id==='import'&&t.files[0]){try{if(t.files[0].size>10_000_000)throw Error('Backup exceeds 10 MB');const incoming=S.validate(JSON.parse(await t.files[0].text()));if(confirmAction('Replace your existing learning data with this backup? Export the current data first if needed.')&&persist(incoming,true)){applyTheme();render();notify('Backup imported.');}}catch(err){notify('Import rejected: '+err.message);}finally{t.value='';}}});
document.addEventListener('submit',e=>{if(e.target.id!=='note-form')return;e.preventDefault();const n={id:editing||crypto.randomUUID(),title:$('#nt').value.trim(),body:$('#nb').value.trim(),scope:$('#ns').value,category:$('#nc').value};if(!n.title||!n.body)return notify('Enter a title and note.');if(persist(S.putNote(data,n))){editing=null;noteScope='general';render();notify('Note saved.');}});
document.addEventListener('click',async e=>{const section=e.target.closest('[data-section]');if(section){e.preventDefault();document.getElementById(section.dataset.section)?.scrollIntoView();return;}const a=e.target.closest('a[href^="#"]');if(a&&!a.classList.contains('skip'))storePosition();if(a?.classList.contains('skip')){e.preventDefault();$('#main').focus();return;}const b=e.target.closest('[data-action]');if(!b)return;e.preventDefault();const [action,...rest]=b.dataset.action.split('/'),id=rest.join('/');const l=lessons.find(l=>route==='lesson/'+l.id),x=exercises.find(x=>route==='exercise/'+x.id),n=data.notes.find(n=>n.id===id);
 if(action==='complete'&&l){if(persist(S.toggle(data,l.id))){render();notify(data.completed[l.id]?'Lesson completed.':'Completion undone.');}}
 if(action==='lesson-note'&&l){storePosition();noteScope=l.id;location.hash='notes';}
 if(action==='copy-exercise'&&x)await copy(S.exerciseMarkdown(x,data));
 if(action==='export-exercise'&&x)download('exercise-'+x.id.replaceAll('/','-')+'.md',S.exerciseMarkdown(x,data));
 if(['submitted','reviewed','answered'].includes(action)&&x){try{if(persist(S.review(data,x,action)))render();}catch(err){notify(err.message);}}
 if(action==='edit-note'&&n){editing=n.id;render();$('#nt').focus();}
 if(action==='cancel-note'){editing=null;render();}
 if(action==='copy-note'&&n)await copy(S.noteMarkdown(n));
 if(action==='export-note'&&n)download('note-'+n.id+'.md',S.noteMarkdown(n));
 if(action==='delete-note'&&n&&confirmAction('Delete this note permanently?')){if(persist(S.removeNote(data,n.id))){editing=null;render();}}
 if(action==='backup')download('thunderbolt-backup-'+stamp().slice(0,10)+'.json',JSON.stringify(data,null,2),'application/json');
 if(action==='raw-backup')download('thunderbolt-unreadable.json',localStorage.getItem(S.KEY)||'','application/json');
 if(action==='all-markdown')download('thunderbolt-learning.md',[...data.notes.map(S.noteMarkdown),...words.exportNotes(),...exercises.filter(x=>data.answers[x.id]).map(x=>S.exerciseMarkdown(x,data))].join('\n\n---\n\n'));
 if(action==='reset'&&confirmAction('Permanently reset all notes, answers, vocabulary, completion and preferences on this device?')){if(persist(S.empty(),true)){applyTheme();render();notify('Learning data reset.');}}
});
applyTheme();$('#menu').setAttribute('aria-expanded',String(!matchMedia('(max-width:820px)').matches));render({restore:true});if(loaded.warning)notify(loaded.warning);
