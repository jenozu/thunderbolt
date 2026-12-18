// Read-only view of content.roadmap. Progress comes from committed evidence, not browser storage.
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const VIEWS=[['','Introduction'],['timeline','Timeline'],['features','Research'],['architecture','Architecture'],['harness','Master Harness'],['prototypes','Prototypes'],['education','Education'],['evidence','Evidence'],['progress','Progress']];
const STATUS={'not-started':'Not started','in-progress':'In progress',review:'Ready for review',complete:'Complete'};
const UPSTREAM={'no-foundation':'None found',foundation:'Building blocks',partial:'Partly exists'};
const MATURITY={'implemented-tested':'Implemented and tested','implemented-config':'Implemented as configuration','prototype-isolated':'Isolated prototype','reference-only':'Reference only',specified:'Specified only'};
const REPO='https://github.com/jenozu/thunderbolt/blob/main/';
const option=(v,label,now)=>'<option value="'+esc(v)+'"'+(v===now?' selected':'')+'>'+esc(label)+'</option>';

export function filterFeatures(features,{q='',quarter='',state='',priority=false}={}){
 const terms=q.trim().toLowerCase().split(/\s+/).filter(Boolean);
 return features.filter(f=>(!quarter||f.quarter===quarter)&&(!state||f.upstream.state===state)&&(!priority||f.priority)&&terms.every(t=>(f.ref+' '+f.title+' '+f.summary+' '+f.upstream.note).toLowerCase().includes(t)));
}
export const coverage=f=>({done:f.sections.filter(s=>!s.open).length,total:f.sections.length});
export function assignmentBrief(f,d){
 const phase=d.phases.find(p=>p.id===f.next.phase);
 return ['# W12 / '+f.ref+' / '+f.next.phase+' — '+f.title+' — '+phase.name,'','Assignment: '+f.next.title,'Official target: '+d.quarters.find(q=>q.id===f.quarter).label+' ('+d.meta.officialSource+', retrieved '+d.meta.retrieved+')','Research page: research/thunderbolt-roadmap/features/'+f.id+'.md','Upstream revision: '+d.meta.upstream.repo+'/tree/'+d.meta.upstream.revision,'Upstream finding: '+f.upstream.note,'Acceptance criteria: see '+f.next.phase+' in research/thunderbolt-roadmap/METHODOLOGY.md','','Keep available, planned, proposed and unverified claims separate. Do not modify upstream. End with evidence, limitations, decisions needed and one recommended next assignment.'].join('\n');
}

export function createRoadmap({data:d,copy}){
 const filters={q:'',quarter:'',state:'',priority:false};
 const feature=id=>d.features.find(f=>f.id===id),quarter=id=>d.quarters.find(q=>q.id===id).label;
 const chip=(label,kind)=>'<span class="rm-chip" data-kind="'+esc(kind)+'">'+esc(label)+'</span>';
 const flink=id=>'<a href="#roadmap/feature/'+id+'">'+esc(feature(id).title)+'</a>';
 const prose=html=>'<div class="prose rm-prose">'+html+'</div>';
 const head=(title,lede,kicker='Roadmap research')=>'<header class="page-head rm-head"><div><p class="rm-kicker">'+esc(kicker)+'</p><h1>'+esc(title)+'</h1><p class="lede">'+esc(lede)+'</p></div></header>';
 const subnav=now=>'<nav class="rm-nav" aria-label="Roadmap sections">'+VIEWS.map(([id,label])=>'<a href="#roadmap'+(id?'/'+id:'')+'"'+(id===now?' aria-current="page"':'')+'>'+label+'</a>').join('')+'</nav>';
 const source=()=>'<p class="rm-source">Official titles and quarters from <a href="'+esc(d.meta.officialSource)+'">Thunderbolt’s roadmap</a>, retrieved '+esc(d.meta.retrieved)+'. Descriptions are paraphrased. Analysis here is independent.</p>';
 const card=f=>'<li><a class="rm-card" href="#roadmap/feature/'+f.id+'"><span class="rm-ref">'+esc(f.ref)+(f.priority?' · Priority':'')+'</span><h3>'+esc(f.title)+'</h3><p>'+esc(f.summary)+'</p>'+chip(UPSTREAM[f.upstream.state],f.upstream.state)+'</a></li>';
 const table=(cols,rows)=>'<div class="table-wrap" tabindex="0" role="region" aria-label="Scrollable table"><table class="rm-table"><thead><tr>'+cols.map(c=>'<th scope="col">'+esc(c)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map((c,i)=>i?'<td>'+c+'</td>':'<th scope="row">'+c+'</th>').join('')+'</tr>').join('')+'</tbody></table></div>';
 function results(){
  const found=filterFeatures(d.features,filters);
  const group=q=>{const items=found.filter(f=>f.quarter===q.id);return items.length?'<section aria-labelledby="q-'+q.id+'"><h2 id="q-'+q.id+'">'+esc(q.label)+' <span>'+items.length+(items.length===1?' feature':' features')+'</span></h2><ol>'+items.map(card).join('')+'</ol></section>':'';};
  return '<p class="muted" role="status">'+found.length+' of '+d.features.length+' features</p>'+(found.length?'<div class="rm-timeline">'+d.quarters.map(group).join('')+'</div>':'<p class="card muted">No features match these filters.</p>');
 }
 function timeline(){
  return head('Official roadmap timeline','What Thunderbolt plans, when it is targeted, and how much of it was found in the source.')
  +'<div class="rm-filters"><div><label for="rm-q">Search features</label><input id="rm-q" type="search" data-rm="q" value="'+esc(filters.q)+'"></div><div><label for="rm-quarter">Quarter</label><select id="rm-quarter" data-rm="quarter">'+option('','All quarters',filters.quarter)+d.quarters.map(q=>option(q.id,q.label,filters.quarter)).join('')+'</select></div><div><label for="rm-state">Found upstream</label><select id="rm-state" data-rm="state">'+option('','Any',filters.state)+Object.entries(UPSTREAM).map(([k,v])=>option(k,v,filters.state)).join('')+'</select></div><label class="rm-check"><input type="checkbox" data-rm="priority"'+(filters.priority?' checked':'')+'> Priority only</label></div>'
  +'<div id="rm-results">'+results()+'</div>'+source();
 }
 function features(){
  return head('Feature research','One page for every official feature. Coverage counts sections with initial research; it does not mean the findings are verified.')
  +table(['Feature','Target','Found upstream','Sections with research'],d.features.map(f=>{const c=coverage(f);return [flink(f.id),esc(quarter(f.quarter)),chip(UPSTREAM[f.upstream.state],f.upstream.state),c.done+' of '+c.total];}))
  +'<h2 class="rm-h2">Upstream baseline</h2>'+prose(d.pages.baseline);
 }
 const evidenceFor=f=>d.evidence.filter(e=>e.features.includes('*')||e.features.includes(f.id));
 const evidenceList=items=>'<ul class="rm-evidence">'+items.map(e=>'<li><span class="rm-ref">'+esc(e.id+' · '+e.phase+' · '+e.date)+'</span><a href="'+esc(/^https:/.test(e.ref)?e.ref:REPO+e.ref)+'">'+esc(e.title)+'</a><span class="muted">'+esc(e.type)+'</span></li>').join('')+'</ul>';
 function detail(f){
  const caps=d.capabilities.filter(c=>c.roadmap.includes(f.id));
  const track='<ol class="rm-track" aria-label="Research phases">'+d.phases.map(p=>{const s=f.progress[p.id]||'not-started';return '<li data-state="'+s+'"><b>'+p.id+'</b><span>'+esc(p.name)+'</span><small>'+STATUS[s]+'</small></li>';}).join('')+'</ol>';
  const section=(s,i)=>'<section class="rm-section'+(s.open?' is-open':'')+'" id="rf-'+i+'"><h2>'+esc(s.title)+'</h2>'
   +(s.title==='Proposed architecture'?'<p class="rm-label">Independent thinking, not Thunderbolt’s internal architecture</p>':'')+prose(s.html)
   +(s.title==='Master Harness connections'&&caps.length?'<p class="muted">Related patterns: '+caps.map(c=>esc(c.id+' '+c.name)).join('; ')+'. <a href="#roadmap/harness">See the mapping</a>.</p>':'')+'</section>';
  return '<article class="rm-feature">'+head(f.title,f.summary,f.ref+' · '+quarter(f.quarter)+(f.priority?' · Priority':''))
  +'<div class="rm-state"><section><h2>Found upstream</h2>'+chip(UPSTREAM[f.upstream.state],f.upstream.state)+'<p>'+esc(f.upstream.note)+'</p></section><section><h2>Next assignment</h2><p><strong>'+esc(f.next.phase+': '+f.next.title)+'</strong></p><button type="button" data-rm-copy="'+f.id+'">Copy assignment brief</button></section></div>'+track
  +'<div class="rm-detail"><nav class="rm-outline" aria-label="On this page"><h2>On this page</h2>'+f.sections.map((s,i)=>'<a href="#" data-section="rf-'+i+'">'+esc(s.title)+(s.open?' <span>Open</span>':'')+'</a>').join('')+'<a href="#" data-section="rf-evidence">Portfolio evidence</a></nav><div>'
  +f.sections.map(section).join('')
  +'<section class="rm-section" id="rf-evidence"><h2>Portfolio evidence</h2>'+evidenceList(evidenceFor(f))+'<p>Related: '+f.related.map(flink).join(', ')+'.'+(f.ideas.length?' Ideas Lab: '+f.ideas.map(i=>'<a href="#ideas/'+i+'">'+i+'</a>').join(', ')+'.':'')+'</p></section></div></div>'+source()+'</article>';
 }
 const opportunities=title=>d.features.map(f=>'<details class="rm-more"><summary>'+esc(f.title)+' <span>'+esc(quarter(f.quarter))+'</span></summary>'+prose(f.sections.find(s=>s.title===title).html)+'<p><a href="#roadmap/feature/'+f.id+'">Open the '+esc(f.title)+' research page</a></p></details>').join('');
 const capability=c=>'<details class="rm-more"><summary>'+esc(c.name)+' '+chip(MATURITY[c.maturity],c.maturity)+'</summary><dl><dt>Roadmap features</dt><dd>'+c.roadmap.map(flink).join(', ')+'</dd><dt>Potential value</dt><dd>'+esc(c.value)+'</dd><dt>Compatibility and adaptation</dt><dd>'+esc(c.adaptation)+'</dd><dt>Limits</dt><dd>'+esc(c.limits)+'</dd><dt>Source: '+esc(c.repo)+'</dt><dd>'+c.files.map(x=>'<code>'+esc(x)+'</code>').join(', ')+'</dd></dl></details>';
 function evidence(){
  const group=(v,title,note)=>{const items=d.evidence.filter(e=>e.visibility===v);return '<section class="rm-section"><h2>'+title+'</h2><p class="muted">'+note+'</p>'+(items.length?evidenceList(items):'<p class="card muted">Nothing here yet.</p>')+'</section>';};
  return head('Portfolio evidence','Internal research stays separate from material you may choose to present. These labels do not publish or share anything.')
  +group('approved','Approved for presentation','Only items you have personally approved.')+group('candidate','For your consideration','Possible portfolio material that still needs your review.')+group('internal','Internal research','Working sources that are not presentation material.');
 }
 function progress(){
  const label=s=>'<span class="rm-status" data-state="'+s+'">'+STATUS[s]+'</span>';
  return head('Development progress','Status comes from committed evidence. A phase is complete only after its criteria are met and you accept it.')
  +table(['Feature','Discovery (R0)','Technical research (R1)','Design to demonstration (R2–R7)','Next assignment'],d.features.map(f=>{const later=d.phases.slice(2).filter(p=>f.progress[p.id]);return [flink(f.id),label(f.progress.R0||'not-started'),label(f.progress.R1||'not-started'),later.length?later.map(p=>p.id+' '+label(f.progress[p.id])).join('<br>'):label('not-started'),esc(f.next.phase+': '+f.next.title)];}))
  +prose(d.pages.method);
 }
 const views={
  '':()=>head('Thunderbolt roadmap research','An independent look at what Thunderbolt plans, what already exists, and what could be tested next.')+'<div class="rm-actions"><a class="button primary" href="#roadmap/timeline">Explore the roadmap</a><a class="button" href="#roadmap/feature/automatic-command-review">Start with command review</a></div>'+prose(d.pages.introduction),
  timeline,features,evidence,progress,
  architecture:()=>head('Architecture proposals','How the priority features could work as one system, and the conflicts that need resolving.')+prose(d.pages.architecture),
  harness:()=>head('Master Harness opportunities','Agent coordination patterns that could inform Thunderbolt prototypes, and where they do not fit.')+prose(d.pages.harness)+'<h2 class="rm-h2">Pattern mapping</h2>'+d.capabilities.map(capability).join(''),
  prototypes:()=>head('Prototypes and demonstrations','The smallest experiments worth building, in recommended order.')+prose(d.pages.prototypes)+'<h2 class="rm-h2">Opportunities by feature</h2>'+opportunities('Prototype and demonstration opportunities'),
  education:()=>head('Education and adoption','Turning product research into guides, demonstrations and useful feedback.')+prose(d.pages.education)+'<h2 class="rm-h2">Opportunities by feature</h2>'+opportunities('Education and onboarding')
 };
 const parse=route=>{const rest=route.slice(8);return rest.startsWith('feature/')?{f:feature(rest.slice(8)),view:'features'}:{view:rest,fn:Object.hasOwn(views,rest)&&views[rest]};};
 if(typeof document!=='undefined'){
  document.addEventListener('input',e=>{const k=e.target.dataset?.rm;if(!k)return;filters[k]=k==='priority'?e.target.checked:e.target.value;const el=document.querySelector('#rm-results');if(el)el.innerHTML=results();});
  const reveal=()=>requestAnimationFrame(()=>{const nav=document.querySelector('.rm-nav'),now=nav?.querySelector('[aria-current]');if(now)nav.scrollLeft=now.offsetLeft-nav.offsetLeft-16;});
  window.addEventListener('hashchange',reveal);reveal();
  document.addEventListener('click',e=>{const b=e.target.closest('[data-rm-copy]');if(b)copy(assignmentBrief(feature(b.dataset.rmCopy),d));});
 }
 return {
  render(route){const p=parse(route),body=p.f?detail(p.f):p.fn?p.fn():'';return body&&'<div class="roadmap">'+subnav(p.view)+body+'</div>';},
  title(route){const p=parse(route);return p.f?p.f.title:'Roadmap';}
 };
}
