import * as P from './publisher-model.js';
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let studio,save,refresh,notice,month=P.monthKey(),filters={};
const link=(id,label,cls='')=>'<a class="button '+cls+'" href="#studio/publisher'+(id?'/'+e(id):'')+'">'+e(label)+'</a>';
const button=(action,label,cls='')=>'<button type="button" class="'+cls+'" data-publisher-action="'+e(action)+'">'+e(label)+'</button>';
const head=(title,sub)=>'<header class="page-head"><div><div class="eyebrow">Content Studio / Publisher</div><h1>'+e(title)+'</h1><p class="lede">'+e(sub)+'</p></div></header>';
const panel=(title,body)=>'<section class="panel studio-panel"><h2>'+e(title)+'</h2>'+body+'</section>';
const note=s=>'<p class="muted small">'+e(s)+'</p>';
const opts=(values,value)=>values.map(v=>'<option value="'+e(v)+'"'+(v===value?' selected':'')+'>'+e(v||'All')+'</option>').join('');
const field=(key,label,value,tag='input',type='text',attrs='')=>'<label for="pub-'+key+'">'+e(label)+'</label>'+(tag==='textarea'?'<textarea id="pub-'+key+'" data-pub-field="'+key+'" '+attrs+'>'+e(value)+'</textarea>':'<input type="'+type+'" id="pub-'+key+'" data-pub-field="'+key+'" value="'+e(value)+'" '+attrs+'>');
const select=(key,label,values,value,attr='data-pub-field')=>'<label for="pub-'+key+'">'+e(label)+'</label><select id="pub-'+key+'" '+attr+'="'+key+'">'+opts(values,value)+'</select>';
const posts=()=>studio.posts||[];
const find=id=>posts().find(x=>x.id===id);
const source=p=>studio.drafts.find(d=>d.id===p.sourceDraftId);
const replace=p=>save({...studio,posts:posts().map(x=>x.id===p.id?p:x)});
const add=p=>save({...studio,posts:[...posts(),p]});
const go=id=>{location.hash='studio/publisher'+(id?'/'+id:'');};
const current=()=>find(location.hash.split('/')[2]);
const active=()=>location.hash==='#studio/publisher'||location.hash.startsWith('#studio/publisher/');
const sourceLabel=p=>P.sourceState(p,studio.drafts);
function row(p){
 return '<article class="studio-row"><div><a class="studio-title" href="#studio/publisher/'+e(p.id)+'">'+e(p.title)+'</a><p>'+e(p.channel)+' · '+e(P.due(p)?'Due — manual action required':p.status)+(p.account?' · '+e(p.account):'')+'</p>'+note(P.displayTime(p)+(p.sourceDraftId?' · '+sourceLabel(p):''))+'</div>'+link(p.id,'Open','ghost')+'</article>';
}
function calendar(){
 const days=P.monthDays(month),zone=P.browserZone(),scheduled=P.filterPosts(posts()).filter(p=>p.scheduledAt&&p.status!=='Cancelled');
 const labels=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
 return panel('Publication calendar','<div class="publisher-month"><label for="pub-month">Month</label><input id="pub-month" type="month" value="'+e(month)+'"><span class="muted small">Calendar: '+e(zone)+'</span></div><div class="publisher-calendar" role="group" aria-label="Monthly publication calendar">'+labels.map(l=>'<div class="publisher-weekday">'+l+'</div>').join('')+days.map(day=>day?'<div class="publisher-day"><span class="publisher-day-number">'+Number(day.slice(-2))+'</span>'+scheduled.filter(p=>P.postDay(p,zone)===day).map(p=>'<a class="publisher-event" href="#studio/publisher/'+e(p.id)+'" title="'+e(p.title)+'">'+e(p.channel)+'<span>'+e(p.title)+'</span></a>').join('')+'</div>':'<div class="publisher-day empty-day" aria-hidden="true"></div>').join('')+'</div>'+note('The calendar shows planned times, not proof of publication. On narrow screens, use the chronological queue below.'));
}
function results(){const items=P.filterPosts(posts(),filters);return note(items.length+' posts')+(items.map(row).join('')||note('No matching posts.'));}
function overview(){
 const stats=[['Drafts',posts().filter(p=>p.status==='Draft').length],['Approved',posts().filter(p=>p.status==='Approved').length],['Scheduled manually',posts().filter(p=>p.status==='Scheduled manually').length],['Scheduled on platform (recorded)',posts().filter(p=>p.status==='Scheduled on platform').length],['Due now',posts().filter(p=>P.due(p)).length],['Published (recorded)',posts().filter(p=>p.status==='Published (recorded)').length]];
 return head('Publisher','Prepare, review and schedule platform-specific content without connecting a social account.')+'<div class="callout is-info">Manual mode: this app never posts to a social platform or runs while closed. Export calendar reminders or schedule in the platform itself. Account names are labels, not connections.</div><div class="studio-metrics">'+stats.map(([l,n])=>'<div><span class="muted small">'+e(l)+'</span><strong>'+n+'</strong></div>').join('')+'</div><div class="actions">'+button('new','Create post','primary')+button('export-ics','Export calendar reminders')+link('channels','Channels')+'</div>'+calendar()+panel('Publication queue','<div class="studio-filters">'+select('channel','Channel',['',...Object.keys(P.CHANNELS)],filters.channel||'','data-pub-filter')+select('status','Status',['',...P.STATUSES,'Due'],filters.status||'','data-pub-filter')+'</div><label for="pub-query">Search posts</label><input id="pub-query" type="search" data-pub-filter="query" value="'+e(filters.query||'')+'"><div id="pub-results">'+results()+'</div>')+panel('From Content Studio',studio.drafts.length?studio.drafts.map(d=>'<div class="studio-row"><div><strong>'+e(d.title)+'</strong><p>'+e(d.format)+' · '+e(d.stage)+'</p></div>'+button('from/'+d.id,'Create post','ghost')+'</div>').join(''):note('Create a content draft first, or start a standalone post.'));
}
function editor(p){
 if(!p)return head('Post not found','Return to the publication queue.')+link('','Publisher');
 const locked=['Scheduled on platform','Published (recorded)','Cancelled'].includes(p.status),canReview=['Standalone','Approved source'].includes(sourceLabel(p)),d=source(p),disabled=locked?'disabled':'';
 const available=['Draft','Approved','Scheduled manually','Scheduled on platform'].includes(p.status);
 const src=p.sourceDraftId?'<div class="callout '+(canReview?'is-info':'is-danger')+'">Source: '+e(d?.title||'Unavailable draft')+' · '+e(sourceLabel(p))+(d?' <a href="#studio/draft/'+e(d.id)+'">Open Studio draft</a>':'')+(!locked&&d?' '+button('refresh-source/'+p.id,'Refresh source reference'):'')+'</div>':note('Standalone post. Independently review all claims and privacy before approval.');
 const limit=P.CHANNELS[p.channel].suggested,chars=[...p.body].length;
 const warn=limit&&chars>limit?' Above the planning guideline; check the platform.':'';
 const form='<form id="pub-editor" data-post="'+e(p.id)+'"><fieldset '+disabled+'><legend class="sr-only">Post details</legend>'+select('channel','Platform',Object.keys(P.CHANNELS),p.channel)+field('title','Internal title',p.title)+field('account','Account / profile label',p.account)+field('body','Post text / caption',p.body,'textarea')+'<p id="pub-count" class="muted small">'+chars+' characters'+(limit?' · '+limit+' planning guideline.':'')+e(warn)+'</p>'+field('assetNotes','Media checklist or asset references (no uploads)',p.assetNotes,'textarea')+field('scheduledAt','Proposed publication time (device local)',P.localDateTime(p.scheduledAt),'input','datetime-local')+note('Device zone: '+P.browserZone()+'; saved exact instant: '+(p.scheduledAt||'Not set'))+note('For ambiguous daylight-saving times, the browser chooses an offset; verify the displayed UTC instant before saving.')+'<div class="actions"><button type="submit" class="primary">Save changes</button></div></fieldset></form>';
 const actions='<div class="actions">'+button('copy/'+p.id,'Copy post text')+button('duplicate/'+p.id,'Duplicate / adapt')+(p.status==='Draft'?button('approve/'+p.id,'Approve post','primary'):'')+(p.status==='Approved'?button('schedule/'+p.id,'Schedule manual reminder','primary'):'')+(['Approved','Scheduled manually'].includes(p.status)?button('open/'+p.id,'Open platform')+button('native/'+p.id,'Record native schedule')+button('reopen/'+p.id,'Return to draft'):'')+(available?button('cancel/'+p.id,'Cancel','danger'):'')+(!locked&&p.status==='Draft'?button('delete/'+p.id,'Delete draft','danger'):'')+'</div>';
 const recorded=['Approved','Scheduled manually','Scheduled on platform'].includes(p.status)?'<form id="pub-record" data-post="'+e(p.id)+'"><label for="pub-post-url">Already published post URL (HTTPS)</label><input type="url" id="pub-post-url" name="postUrl" required placeholder="https://…"><div class="actions"><button type="submit">Record as published</button></div></form>':'';
 return head(p.title,p.channel+' · '+(P.due(p)?'Due — manual action required':p.status))+'<div class="actions">'+link('','Back to Publisher','ghost')+'</div>'+src+'<div class="studio-grid">'+panel('Post composer',form)+panel('Post preview',note('Illustrative text preview, not a verified platform rendering.')+'<div class="publisher-preview"><div class="muted small">'+e(p.channel)+' · '+e(p.account||'Your account')+'</div><h3 id="pub-preview-title">'+e(p.title)+'</h3><p id="pub-preview-body">'+e(p.body||'Write a post to preview it.')+'</p></div>'+note(P.CHANNELS[p.channel].hint)+note(P.displayTime(p))+(p.postUrl?'<p><a href="'+e(p.postUrl)+'" target="_blank" rel="noopener noreferrer">Recorded publication link</a></p>':'')+actions+recorded+note('Save edits first; approval is invalidated when saved content changes. Native scheduling and publication records are manually attested, not provider-verified.'))+'</div>';
}
function channels(){
 const docs={LinkedIn:'OAuth and w_member_social required; start with personal posts.',Bluesky:'AT Protocol record creation; provider authentication needed.',Mastodon:'Instance OAuth; native scheduled_at is supported by the API.',X:'API is pay-per-use; manual mode avoids API charges.',Instagram:'Professional account and publishing permission required.',Facebook:'Page and eligible publishing permissions must be checked.',YouTube:'Authorized video uploads and private-video publishAt scheduling; not unrestricted community-post API.',Threads:'Eligibility, permissions and current API access must be checked.',TikTok:'Direct Post API eligibility and audit requirements must be checked.'};
 return head('Channels','Manual destinations only. No social account has been connected.')+'<div class="actions">'+link('','Publisher','ghost')+'</div><div class="studio-grid">'+Object.entries(P.CHANNELS).map(([name,c])=>panel(name,note('Manual only — '+docs[name])+'<a class="button" href="'+e(c.url)+'" target="_blank" rel="noopener noreferrer">Open '+e(name)+'</a>')).join('')+'</div>';
}
export function publisherView(route,data,onSave,onRefresh,onNotice){
 studio=data;save=onSave;refresh=onRefresh;notice=onNotice;
 const id=route.split('/')[2];
 return '<div class="publisher">'+(id==='channels'?channels():id?editor(find(id)):overview())+'</div>';
}
function download(name,body,type){const a=document.createElement('a'),url=URL.createObjectURL(new Blob([body],{type}));a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
function report(err){notice(err.message||String(err));}
function guardUnsaved(p){const form=document.querySelector('#pub-editor');if(!form||form.querySelector('fieldset').disabled)return true;const raw=Object.fromEntries([...form.querySelectorAll('[data-pub-field]')].map(t=>[t.dataset.pubField,t.value]));const scheduledAt=raw.scheduledAt===P.localDateTime(p.scheduledAt)?p.scheduledAt:P.parseLocalDateTime(raw.scheduledAt);const changed=['title','body','channel','account','assetNotes'].some(k=>raw[k]!==p[k])||scheduledAt!==p.scheduledAt;if(changed)throw Error('Save your changes before this action.');return true;}
document.addEventListener('submit',ev=>{
 if(!active()||!['pub-editor','pub-record'].includes(ev.target.id))return;ev.preventDefault();
 try{const p=find(ev.target.dataset.post);if(!p)throw Error('Post not found');
 if(ev.target.id==='pub-editor'){
  const raw=Object.fromEntries([...ev.target.querySelectorAll('[data-pub-field]')].map(t=>[t.dataset.pubField,t.value]));
  const changedTime=raw.scheduledAt!==P.localDateTime(p.scheduledAt),scheduledAt=changedTime?P.parseLocalDateTime(raw.scheduledAt):p.scheduledAt;
  if(replace(P.editPost(p,{...raw,scheduledAt,timeZone:changedTime?P.browserZone():p.timeZone}))){refresh();notice('Post saved locally.');}
 }else{guardUnsaved(p);const postUrl=ev.target.elements.postUrl.value.trim();if(confirm('Record that YOU have already published this exact post? This does not publish or verify it.')&&replace(P.transition(p,'publish',{confirmed:true,postUrl,drafts:studio.drafts})))refresh();}
 }catch(err){report(err);}
});
document.addEventListener('input',ev=>{
 if(!active())return;const t=ev.target;
 if(t.dataset.pubFilter!==undefined){filters[t.dataset.pubFilter]=t.value;const r=document.querySelector('#pub-results');if(r)r.innerHTML=results();}
 if(t.id==='pub-body'){document.querySelector('#pub-preview-body').textContent=t.value;const c=[...t.value].length,lim=P.CHANNELS[document.querySelector('#pub-channel').value].suggested;document.querySelector('#pub-count').textContent=c+' characters'+(lim?' · '+lim+' planning guideline.':'')+(lim&&c>lim?' Above guideline; check platform.':'');}
 if(t.id==='pub-title')document.querySelector('#pub-preview-title').textContent=t.value;
});
document.addEventListener('change',ev=>{
 if(!active())return;const t=ev.target;if(t.id==='pub-month'&&t.value){try{P.monthDays(t.value);month=t.value;refresh();}catch(err){report(err);}}
});
document.addEventListener('click',async ev=>{
 if(!active())return;const b=ev.target.closest('[data-publisher-action]');if(!b)return;const [action,id]=b.dataset.publisherAction.split('/'),p=find(id);
 try{
 if(action==='new'){const next=P.newPost();if(add(next))go(next.id);return;}
 if(action==='from'){const d=studio.drafts.find(x=>x.id===id);if(!d)throw Error('Draft unavailable');const next=P.newPost({title:d.title,body:d.format==='Social post'?d.body:'',source:d});if(add(next))go(next.id);return;}
 if(action==='export-ics'){download('publisher-reminders.ics',P.calendarExport(posts()),'text/calendar;charset=utf-8');return;}
 if(!p)throw Error('Post not found');guardUnsaved(p);
 if(action==='copy'){try{await navigator.clipboard.writeText(p.body);notice('Post copied.');}catch{download(p.id+'.txt',p.body,'text/plain');notice('Clipboard unavailable; downloaded instead.');}return;}
 if(action==='duplicate'){const next={...P.newPost({title:p.title.slice(0,290)+' — variant',body:p.body,channel:p.channel,source:p.sourceDraftId?{id:p.sourceDraftId,updated:p.sourceUpdatedAt}:null}),account:p.account,assetNotes:p.assetNotes};if(add(next))go(next.id);return;}
 if(action==='refresh-source'){const d=source(p);if(!d)throw Error('Source unavailable');if(confirm('Refresh the source reference? This does not rewrite the post. Review it before approving.')&&replace(P.editPost(p,{sourceUpdatedAt:d.updated})))refresh();return;}
 if(action==='delete'){if(p.status==='Draft'&&confirm('Permanently delete this draft?')&&save({...studio,posts:posts().filter(x=>x.id!==id)}))go('');return;}
 if(action==='open'){if(!['Approved','Scheduled manually'].includes(p.status)||!['Standalone','Approved source'].includes(sourceLabel(p)))throw Error('Approval or source review is required');window.open(P.CHANNELS[p.channel].url,'_blank','noopener,noreferrer');return;}
 const prompts={approve:'Confirm that this exact post is accurate, original, privacy-reviewed and suitable for the selected account. This will not post it.',schedule:'Schedule a LOCAL manual reminder? No post will be sent automatically.',native:'Confirm you have ALREADY scheduled this exact post on the platform for the selected time. This records your statement only.',cancel:p.status==='Scheduled on platform'?'First cancel the external schedule on the platform. Confirm you have already done so; this action cannot cancel it for you.':'Cancel this local publication item?',reopen:'Return to draft and revoke approval?'};
 if(prompts[action]&&confirm(prompts[action])&&replace(P.transition(p,action,{confirmed:true,drafts:studio.drafts})))refresh();
 }catch(err){report(err);}
});
