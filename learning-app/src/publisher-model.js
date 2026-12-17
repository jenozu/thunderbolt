// Private manual publication queue. No connector, token, network or automated posting.
export const CHANNELS=Object.freeze({
 'LinkedIn':{url:'https://www.linkedin.com/feed/',hint:'Professional insight or tutorial takeaway',suggested:3000},
 'Bluesky':{url:'https://bsky.app/',hint:'One concise idea or thread segment',suggested:300},
 'Mastodon':{url:'https://joinmastodon.org/',hint:'Choose your instance and review its limits',suggested:null},
 'X':{url:'https://x.com/compose/post',hint:'Concise post; check your account limits',suggested:280},
 'Instagram':{url:'https://www.instagram.com/',hint:'Caption plus locally prepared visual or video',suggested:2200},
 'Facebook':{url:'https://www.facebook.com/',hint:'Page or personal post; review your audience',suggested:null},
 'YouTube':{url:'https://studio.youtube.com/',hint:'Video description, title and locally prepared upload',suggested:null},
 'Threads':{url:'https://www.threads.net/',hint:'Concise discussion or educational takeaway',suggested:null},
 'TikTok':{url:'https://www.tiktok.com/upload',hint:'Short video caption and locally prepared upload',suggested:null}
});
export const STATUSES=['Draft','Approved','Scheduled manually','Scheduled on platform','Published (recorded)','Cancelled'];
const string=x=>typeof x==='string';
const iso=x=>string(x)&&Number.isFinite(Date.parse(x))&&new Date(x).toISOString()===x;
const validZone=x=>{try{new Intl.DateTimeFormat('en',{timeZone:x});return Boolean(x);}catch{return false;}};
const https=x=>{try{return new URL(x).protocol==='https:'&&!new URL(x).username&&!new URL(x).password;}catch{return false;}};
export const browserZone=()=>Intl.DateTimeFormat().resolvedOptions().timeZone||'UTC';
export function validatePosts(posts){
 if(!Array.isArray(posts)||posts.length>5000)throw Error('Invalid publication queue');
 const ids=new Set();
 for(const p of posts){
  if(!p||typeof p!=='object'||!/^post-[a-z0-9-]+$/.test(p.id)||ids.has(p.id)||!Object.hasOwn(CHANNELS,p.channel)||!STATUSES.includes(p.status))throw Error('Invalid post identity or status');
  ids.add(p.id);
  if(['title','body','account','assetNotes','sourceDraftId','sourceUpdatedAt','timeZone','scheduledAt','approvedAt','publishedAt','postUrl','created','updated'].some(k=>!string(p[k])))throw Error('Invalid post metadata');
  if(!p.title.trim()||p.title.length>300||p.body.length>100000||p.account.length>300||p.assetNotes.length>20000||!validZone(p.timeZone)||!iso(p.created)||!iso(p.updated)||[p.scheduledAt,p.approvedAt,p.publishedAt,p.sourceUpdatedAt].some(x=>x!==''&&!iso(x))||p.postUrl&&!https(p.postUrl))throw Error('Invalid post values');
  if(p.sourceDraftId&&!/^draft-[a-z0-9-]+$/.test(p.sourceDraftId)||Boolean(p.sourceDraftId)!==Boolean(p.sourceUpdatedAt))throw Error('Invalid source snapshot');
  if(['Approved','Scheduled manually','Scheduled on platform','Published (recorded)'].includes(p.status)&&(!p.body.trim()||!p.approvedAt))throw Error('Post requires reviewed content');
  if(['Scheduled manually','Scheduled on platform'].includes(p.status)&&!p.scheduledAt)throw Error('Scheduled post has no date');
  if(p.status==='Published (recorded)'&&(!p.publishedAt||!p.postUrl))throw Error('Publication record needs a date and HTTPS post link');
  if(p.status!=='Published (recorded)'&&(p.publishedAt||p.postUrl))throw Error('Unexpected publication record');
 }
 return posts;
}
export function newPost({channel='LinkedIn',title='Untitled post',body='',source=null,now=new Date().toISOString(),id='post-'+crypto.randomUUID(),timeZone=browserZone()}={}){
 return {id,channel,title,body,account:'',assetNotes:'',sourceDraftId:source?.id||'',sourceUpdatedAt:source?.updated||'',timeZone,scheduledAt:'',approvedAt:'',publishedAt:'',postUrl:'',created:now,updated:now,status:'Draft'};
}
export function sourceState(p,drafts){if(!p.sourceDraftId)return 'Standalone';const d=drafts.find(d=>d.id===p.sourceDraftId);return !d?'Source unavailable':d.updated!==p.sourceUpdatedAt?'Source changed':d.stage!=='Approved for publication'?'Source not approved':'Approved source';}
export function editPost(p,patch,now=new Date().toISOString()){
 if(['Published (recorded)','Scheduled on platform','Cancelled'].includes(p.status))throw Error('Duplicate this post to make a new editable version; external schedules must be changed on the platform.');
 const fields=['channel','title','body','account','assetNotes','scheduledAt','timeZone','sourceDraftId','sourceUpdatedAt'];
 const clean=Object.fromEntries(Object.entries(patch).filter(([k])=>fields.includes(k)));
 const changed=Object.entries(clean).some(([k,v])=>p[k]!==v);
 if(!changed)return p;
 const n={...p,...clean,updated:now,status:'Draft',approvedAt:'',publishedAt:'',postUrl:''};validatePosts([n]);return n;
}
export function transition(p,action,{drafts=[],confirmed=false,now=new Date().toISOString(),postUrl=''}={}){
 if(!confirmed)throw Error('Explicit confirmation required');
 let n={...p,updated:now};
 const review=()=>{if(!p.body.trim())throw Error('Write the post before approval');const s=sourceState(p,drafts);if(!['Standalone','Approved source'].includes(s))throw Error(s+' — review the original Studio draft and refresh the source snapshot before proceeding.');};
 if(action==='approve'&&p.status==='Draft'){review();n={...n,status:'Approved',approvedAt:now};}
 else if(action==='schedule'&&p.status==='Approved'){review();if(!p.scheduledAt||Date.parse(p.scheduledAt)<=Date.parse(now))throw Error('Choose a future publication time');n.status='Scheduled manually';}
 else if(action==='native'&&['Approved','Scheduled manually'].includes(p.status)){review();if(!p.scheduledAt||Date.parse(p.scheduledAt)<=Date.parse(now))throw Error('Choose a future platform schedule');n.status='Scheduled on platform';}
 else if(action==='publish'&&['Approved','Scheduled manually','Scheduled on platform'].includes(p.status)){if(!https(postUrl))throw Error('Enter the HTTPS link of the post you already published');n={...n,status:'Published (recorded)',publishedAt:now,postUrl};}
 else if(action==='cancel'&&['Draft','Approved','Scheduled manually','Scheduled on platform'].includes(p.status)){n.status='Cancelled';n.approvedAt='';}
 else if(action==='reopen'&&['Approved','Scheduled manually'].includes(p.status)){n.status='Draft';n.approvedAt='';}
 else throw Error('Invalid publication transition');
 validatePosts([n]);return n;
}
export function due(p,now=Date.now()){return p.status==='Scheduled manually'&&Date.parse(p.scheduledAt)<=now;}
export function localDateTime(isoDate){
 if(!isoDate)return '';
 const d=new Date(isoDate),pad=n=>String(n).padStart(2,'0');
 return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())+'T'+pad(d.getHours())+':'+pad(d.getMinutes());
}
export function parseLocalDateTime(value){
 if(!value)return '';
 if(!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value))throw Error('Invalid local publication time');
 const d=new Date(value);if(!Number.isFinite(d.valueOf())||localDateTime(d.toISOString())!==value)throw Error('This local date/time does not exist; check daylight saving time.');
 return d.toISOString();
}
export function displayTime(p){return p.scheduledAt?new Intl.DateTimeFormat(undefined,{dateStyle:'medium',timeStyle:'short',timeZone:p.timeZone}).format(new Date(p.scheduledAt))+' ('+p.timeZone+')':'No time selected';}
export function monthKey(date=new Date()){return date.getFullYear()+'-'+String(date.getMonth()+1).padStart(2,'0');}
export function monthDays(month){
 if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(month))throw Error('Invalid month');
 const [y,m]=month.split('-').map(Number);const first=new Date(y,m-1,1),last=new Date(y,m,0).getDate();
 return Array.from({length:first.getDay()+last},(_,i)=>i<first.getDay()?null:month+'-'+String(i-first.getDay()+1).padStart(2,'0'));
}
export function postDay(p,zone=browserZone()){
 if(!p.scheduledAt)return '';
 const parts=new Intl.DateTimeFormat('en-CA',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date(p.scheduledAt));
 const v=Object.fromEntries(parts.map(x=>[x.type,x.value]));return v.year+'-'+v.month+'-'+v.day;
}
export function filterPosts(posts,{channel='',status='',query=''}={},now=Date.now()){
 const q=query.toLowerCase().trim();return posts.filter(p=>(!channel||p.channel===channel)&&(!status||(status==='Due'?due(p,now):p.status===status))&&(!q||[p.title,p.body,p.account,p.channel].join(' ').toLowerCase().includes(q))).sort((a,b)=>(a.scheduledAt||'9999').localeCompare(b.scheduledAt||'9999')||b.updated.localeCompare(a.updated));
}
const icalEscape=s=>s.replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/,/g,'\\,').replace(/;/g,'\\;');
const icalDate=s=>s.replace(/[-:]/g,'').replace(/\.\d{3}/,'');
function fold(line){const out=[];let cur='',bytes=0;for(const c of line){const n=new TextEncoder().encode(c).length;if(bytes+n>75){out.push(cur);cur=' ';bytes=1;}cur+=c;bytes+=n;}out.push(cur);return out.join('\r\n');}
export function calendarExport(posts,now=new Date().toISOString()){
 const events=posts.filter(p=>p.status==='Scheduled manually'&&p.scheduledAt).flatMap(p=>['BEGIN:VEVENT','UID:'+p.id+'@thunderbolt-local','DTSTAMP:'+icalDate(now),'DTSTART:'+icalDate(p.scheduledAt),'DURATION:PT15M','SUMMARY:'+icalEscape('Manual publishing reminder — '+p.channel),'DESCRIPTION:Open Content Studio Publisher to review and post manually. No automatic posting.','BEGIN:VALARM','TRIGGER:-PT10M','ACTION:DISPLAY','DESCRIPTION:Review your manual publication queue','END:VALARM','END:VEVENT']);
 return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Thunderbolt Independent Learning Hub//Manual Publisher//EN','CALSCALE:GREGORIAN',...events,'END:VCALENDAR',''].map(fold).join('\r\n');
}
