import { validatePosts } from './publisher-model.js';
// Pure editorial model, shared by browser and Node tests. No API or network access.
export const KEY='thunderbolt-studio-v1';
export const STAGES=['Idea','Research required','Research in progress','Testing required','Ready to outline','Drafting','Editing','Technical review','Ready for portfolio','Approved for publication','Archived'];
export const EVIDENCE=['Officially documented','Personally tested','Planned','Unverified','Contradicted'];
export const FORMATS={
 'Article':['Opening hook','Introduction','Technical explanation','Practical examples','Suggested diagrams','Limitations','Common questions','Conclusion','Sources','Call to action'],
 'Tutorial':['Learning objective','Prerequisites','Supported versions and platforms','Accounts and tools','Setup instructions (unverified)','Procedure (unverified)','Expected results (unverified)','Screenshots to capture','Troubleshooting','Security and privacy','Verification checklist'],
 'Video':['Opening hook','Narration outline','Scene breakdown','On-screen demonstrations','Diagrams','Screen recording requirements','Closing summary','Supporting resources'],
 'Short video':['Hook','One central concept','Visual sequence','Narration','Key takeaway','Suggested caption'],
 'Social post':['Platform and length','Hook','Educational explanation','Evidence or example','Discussion prompt','Call to action'],
 'Carousel':['Slide 1 — Opening','Slide 2 — Concept','Slide 3 — Example','Slide 4 — Visual comparison','Slide 5 — Limitations','Slide 6 — Takeaway'],
 'Infographic':['Main concept','Intended audience','Diagram type','Nodes and components','Relationships','Labels','Caption','Accessibility description','Claims requiring verification'],
 'Comparison':['Intended use cases','Evaluation criteria','Relevant capabilities','Strengths','Limitations','Verified pricing considerations','Audience suitability','Evidence requirements'],
 'Brief':['Reader problem','Learning objective','Scope and exclusions','Research plan','Testing plan','Visual plan','Acceptance criteria','Sources']
};
const docs='https://www.thunderbolt.io/docs/';
export const SOURCES={intro:docs,home:'https://www.thunderbolt.io/',customize:docs+'customize',models:docs+'self-hosting/models',faq:docs+'faq/',connections:docs+'using/connections/',skills:docs+'using/skills/',security:docs+'admin/security-and-privacy/',sync:docs+'using/apps-and-sync/',deploy:docs+'self-hosting/',docker:docs+'self-hosting/docker-compose/',auth:docs+'self-hosting/authentication/',backup:docs+'self-hosting/backup-and-restore/',monitoring:docs+'self-hosting/monitoring/',projects:docs+'using/projects/',memory:docs+'using/memory/',enterprise:'https://www.thunderbolt.io/enterprise/',roadmap:'https://www.thunderbolt.io/roadmap/',upstream:'https://github.com/thunderbird/thunderbolt',issues:'https://github.com/thunderbird/thunderbolt/issues',acp:'https://agentclientprotocol.com/',mcp:'https://modelcontextprotocol.io/'};
const fields=['id','title','category','audience','level','question','objective','formats','sources','research','test','diagram','effort','readiness'];
export function score(o){ // editorial rubric, not market demand: relevance 2, usefulness 1-3, differentiation 1-2, readiness 1-3, feasibility 1-3
 const use=o.category==='Tutorials'||o.category==='Privacy'||o.id==='cs-01'?3:2;
 return 2+use+(o.category==='Comparisons'||o.id==='cs-01'?2:1)+({'Research ready':3,'Testing required':2,'Research required':1}[o.readiness]||1)+({Low:3,Medium:2,High:1}[o.effort]||1);
}
export function parseCatalog(md){
 const items=[];const ids=new Set();
 for(const line of md.split(/\r?\n/).filter(x=>/^\| cs-/.test(x))){
  const values=line.trim().slice(1,-1).split('|').map(x=>x.trim());
  if(values.length!==fields.length||values.some(x=>!x))throw Error('Invalid opportunity row: '+values[0]);
  const o=Object.fromEntries(fields.map((f,i)=>[f,values[i]]));
  if(!/^cs-\d{2,}$/.test(o.id)||ids.has(o.id))throw Error('Duplicate or invalid opportunity ID');
  ids.add(o.id);o.formats=o.formats.split(',');o.sources=o.sources.split(',');
  if(o.formats.some(x=>!Object.hasOwn(FORMATS,x))||o.sources.some(x=>!Object.hasOwn(SOURCES,x))||!['Beginner','Intermediate','Advanced'].includes(o.level)||!['Low','Medium','High'].includes(o.effort)||!['Research ready','Testing required','Research required'].includes(o.readiness))throw Error('Invalid metadata: '+o.id);
  o.priority=score(o)>=10?'High':score(o)>=8?'Medium':'Low';o.value=o.priority;o.description=o.objective;o.dependencies=o.id==='cs-01'?'Session 2 evidence; provider terms and adapter compatibility':'Confirm current product version and access to an authorized test environment';o.status=o.readiness==='Research ready'?'Idea':o.readiness;
  items.push(o);
 }
 if(items.length<40)throw Error('Catalog requires at least 40 distinct items');
 return items;
}
export const SERIES=[
 ['Thunderbolt Explained','New users','Understand workspace roles',['cs-02','cs-03','cs-04','cs-05'],'Warm amber; role maps'],
 ['AI Without Vendor Lock-In','AI subscribers','Separate choice from compatibility',['cs-05','cs-10','cs-29','cs-32'],'Blue; model routes'],
 ['Understanding AI Agents','Developers','Explain agent ownership and execution',['cs-04','cs-09','cs-14','cs-01'],'Violet; agent boundaries'],
 ['MCP and ACP Fundamentals','Developers','Distinguish protocols and permissions',['cs-06','cs-07','cs-08','cs-15'],'Cyan; protocol maps'],
 ['Your First Thunderbolt Workflow','New users','Build a safe repeatable workflow',['cs-12','cs-13','cs-17','cs-33'],'Amber; numbered steps'],
 ['Privacy in Modern AI','Privacy-conscious users','Understand data boundaries',['cs-19','cs-20','cs-21','cs-22'],'Green; trust boundaries'],
 ['Practical AI for Business','Business users','Identify safe workflow opportunities',['cs-23','cs-34','cs-35','cs-40'],'Blue; process maps'],
 ['Inside Thunderbolt','IT operators','Understand deployment and source architecture',['cs-24','cs-25','cs-26','cs-39','cs-41'],'Violet; system layers']
];
export const SEEDS=[['cs-01','Article'],['cs-02','Article'],['cs-06','Article'],['cs-08','Article'],['cs-19','Article'],['cs-12','Tutorial'],['cs-13','Tutorial'],['cs-14','Tutorial'],['cs-15','Tutorial'],['cs-16','Tutorial'],['cs-02','Video'],['cs-06','Video'],['cs-08','Video'],['cs-05','Carousel'],['cs-08','Carousel'],['cs-19','Carousel'],['cs-01','Infographic'],['cs-07','Infographic'],['cs-20','Infographic']];
// Curated production sequences: proposed editorial direction, not tested steps or finished work.
export const SEED_PLANS={
 'cs-01:Article':['Open with the distinction between a paid chat subscription and an API credential.','Draw two routes: built-in assistant to provider API; client to ACP-compatible external agent to its own provider.','Explain which component authenticates and where a usage allowance might be measured.','Make a provider-by-provider evidence table for Codex and Claude Code: adapter version, permitted login, terms, allowance, and potential charges.','Run only authorized no-extra-cost tests; stop when billing is unclear.','Conclude separately for each tested configuration, with unknowns and dates.'],
 'cs-02:Article':['Begin with a plain-language explanation of workspace versus model.','Describe model choice, built-in assistant, external agents and optional tool connections as distinct roles.','Show one fictional research task and how a configuration may change the route.','Describe local storage and optional sync without promising local inference.','Close with a decision guide for who should evaluate it and where to begin.'],
 'cs-06:Article':['Use a familiar editor-and-coding-agent example to motivate interoperability.','Define client and agent, then outline a session and prompt turn at a conceptual level.','Explain Thunderbolt transport choices separately from the protocol specification.','Compare agent-owned execution with built-in model settings.','Include compatibility, permissions and version caveats; end with a link to a verified tutorial.'],
 'cs-08:Article':['Introduce the confusion: both acronyms are protocols but solve different integration problems.','Explain ACP using a client-to-agent example.','Explain MCP using a read-only tool example.','Draw both paths side by side; do not imply that external agents automatically inherit Thunderbolt tools.','Summarize compatibility, authorization and transport limitations.'],
 'cs-19:Article':['Lead with the question: can a cloud provider see a prompt from a local-first app?','Separate storing a chat, syncing it, sending a model request and making tool calls.','Explain what optional sync encryption does and does not protect.','Compare local inference, remote inference and confidential inference, noting configuration.','Offer a practical privacy checklist; do not make an absolute privacy promise.'],
 'cs-12:Tutorial':['Before recording, pin release and supported platform; determine authorized hosted or self-hosted sign-in path.','Capture installer source and first launch, without exposing credentials.','Record actual sign-in flow and first workspace state.','Use a harmless prompt only after verifying the selected model cost.','Document expected screen, known platform caveats and recovery path after testing.'],
 'cs-13:Tutorial':['Record app version and approved endpoint; identify whether it requires a key.','Explain model identifier, endpoint and key fields using redacted examples.','Observe the documented Test Connection behavior and tool-capability result.','Send a harmless prompt only when cost and permissions are clear.','Record actual results and troubleshooting; redact tokens and host secrets.'],
 'cs-14:Tutorial':['Check adapter compatibility and whether the client supports the chosen transport.','Prepare a synthetic workspace; start only an authorized local or remote agent.','Observe actual ticket or WebSocket connection setup without displaying secrets.','Run a read-only task and compare agent-owned settings with native model selection.','Record connection failures, permission prompts and cleanup.'],
 'cs-15:Tutorial':['Choose an approved read-only HTTP MCP endpoint with synthetic data.','Record supported transport and credential handling.','Observe connection test, authorization and available tool names.','Ask for one benign retrieval; manually confirm expected output.','Revoke or delete the test connection and document platform limitations.'],
 'cs-16:Tutorial':['Check hardware, model license and endpoint support.','Prepare an existing approved local server and identify actual endpoint URL.','Record client connection test and whether the model supports tools.','Use a synthetic prompt and verify destination rather than infer local execution from a setting.','Document performance conditions, limitations and how to disconnect.'],
 'cs-02:Video':['0:00 question: is Thunderbolt itself an AI model?','0:30 animate workspace roles diagram; explain native and external agent choices.','1:30 show a sanitized current workspace capture.','2:30 explain storage versus inference with a second diagram.','3:30 recap choice, compatibility and verification; link to official docs.'],
 'cs-06:Video':['0:00 hook: one client, multiple compatible agents.','0:30 show client-to-agent arrow; define ACP.','1:15 animate an example prompt turn without showing credentials.','2:30 show connection differences only if personally tested.','4:00 summarize ACP limitations and distinguish billing from transport.'],
 'cs-08:Video':['0:00 ask whether ACP and MCP are interchangeable.','0:30 show the client-agent route.','1:30 show native assistant-to-tool route.','2:30 compare permissions and tool ownership with two synthetic examples.','3:30 recap both standards and compatibility caveats.'],
 'cs-05:Carousel':['Slide 1: Model choice is not the same as workflow portability.','Slide 2: Model, provider and agent roles.','Slide 3: Switching an available model changes inference route.','Slide 4: Some tools or capabilities may differ.','Slide 5: Credentials and account configuration have separate boundaries.','Slide 6: Check compatibility before changing a workflow.'],
 'cs-08:Carousel':['Slide 1: ACP and MCP solve different problems.','Slide 2: ACP connects client and agent.','Slide 3: MCP exposes external tools or resources to AI clients.','Slide 4: Side-by-side protocol diagram.','Slide 5: Tools and auth depend on actual implementation.','Slide 6: Choose the interface that matches the problem.'],
 'cs-19:Carousel':['Slide 1: Local-first is not always local inference.','Slide 2: Device data storage.','Slide 3: Optional synchronization.','Slide 4: Model requests may leave the device.','Slide 5: Encryption scope and tool calls matter.','Slide 6: Verify settings and data paths before sensitive tasks.'],
 'cs-01:Infographic':['Draw a workspace branching into direct API and external agent.','Label authentication ownership and provider entitlement separately.','Use dashed unknown marker at agent subscription outcome; avoid dollar figures without verified terms.','Add caption: ACP is not a billing entitlement.','Accessibility: describe both paths and unresolved account questions in text.'],
 'cs-07:Infographic':['Show an AI client with a tool request to an MCP server and a response arrow.','Use a read-only example such as retrieving a synthetic wiki entry.','Label authorization, tool exposure and actual tool execution as distinct boundaries.','Include Thunderbolt transport caveat in caption.','Accessibility: identify roles and the two-way request/response relationship.'],
 'cs-20:Infographic':['Separate local database, optional sync, inference provider and external tools.','Use distinct arrow labels for storage, sync and outbound request.','Avoid drawing the sync service as a mandatory inference intermediary.','Indicate that actual routing depends on configuration and test evidence.','Accessibility: describe which paths can leave the device and what remains unknown.']
};

export const CALENDAR=[['Week 1','cs-02','Article'],['Week 1','cs-06','Video'],['Week 2','cs-07','Article'],['Week 2','cs-08','Carousel'],['Week 3','cs-13','Tutorial'],['Week 3','cs-19','Infographic'],['Week 4','cs-01','Article'],['Week 4','cs-34','Video']];
export const CHECKS=['Technical accuracy','Verified claims','Original contribution','Clear audience','Useful educational objective','Visual quality','Privacy review','Editorial review','Unofficial project disclaimer'];
export const ASSETS=['Workspace roles','Protocol boundaries','Billing routes','Data boundaries','Deployment boundary'];
export const fresh=()=>({version:1,personal:[],overrides:{},drafts:[],posts:[]});
const str=x=>typeof x==='string';
const record=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const date=x=>str(x)&&(x===''||(/^\d{4}-\d{2}-\d{2}$/.test(x)&&!Number.isNaN(Date.parse(x))&&new Date(x).toISOString().slice(0,10)===x));
const unique=a=>new Set(a).size===a.length;
export function validate(data){
 if(!record(data)||data.version!==1||!Array.isArray(data.personal)||!record(data.overrides)||!Array.isArray(data.drafts))throw Error('Unsupported Studio backup');
 if(data.personal.some(o=>!record(o)||!/^personal-[a-z0-9-]+$/.test(o.id)||fields.some(k=>k==='formats'||k==='sources'? !Array.isArray(o[k])||o[k].some(v=>!str(v)):!str(o[k]))||o.formats.some(f=>!Object.hasOwn(FORMATS,f))||o.sources.some(s=>!Object.hasOwn(SOURCES,s)))||!unique(data.personal.map(o=>o.id)))throw Error('Invalid personal ideas');
 if(Object.entries(data.overrides).some(([k,o])=>!/^(cs-\d+|personal-[a-z0-9-]+)$/.test(k)||!record(o)||typeof o.bookmark!=='boolean'||!STAGES.includes(o.stage)||!['High','Medium','Low'].includes(o.priority)||!str(o.notes)))throw Error('Invalid idea state');
 const strings=['id','topic','title','body','notes','sources','versionInfo','claims','testResults','screenshots','questions','limitations','followup','created','updated','audience','level','tone','depth','duration','objective','cta','diagrams','related','platform','parent'];
 if(data.drafts.some(d=>!record(d)||strings.some(k=>!str(d[k]))||!/^draft-[a-z0-9-]+$/.test(d.id)||!Object.hasOwn(FORMATS,d.format)||!STAGES.includes(d.stage)||!EVIDENCE.includes(d.evidence)||!date(d.production)||!date(d.publication)||typeof d.portfolio!=='boolean'||!str(d.portfolioCategory)||!Array.isArray(d.checks)||d.checks.some(c=>!CHECKS.includes(c))||!str(d.series))||!unique(data.drafts.map(d=>d.id)))throw Error('Invalid drafts');
 if(data.drafts.some(d=>!unique(d.checks)||(['Ready for portfolio','Approved for publication'].includes(d.stage)&&(!d.title.trim()||!d.body.trim()||d.checks.length!==CHECKS.length||!['Officially documented','Personally tested'].includes(d.evidence)))))throw Error('Invalid readiness or approval state');
 const map=new Map(data.drafts.map(d=>[d.id,d]));for(const d of data.drafts){const seen=new Set([d.id]);let p=d.parent;while(p){if(!map.has(p)||seen.has(p)||map.get(p).topic!==d.topic)throw Error('Invalid draft relationship');seen.add(p);p=map.get(p).parent;}}
 return {...data,posts:validatePosts(data.posts===undefined?[]:data.posts)};
}
export function load(storage){try{const raw=storage.getItem(KEY);return {data:raw?validate(JSON.parse(raw)):fresh(),warning:'',raw};}catch(e){let raw=null;try{raw=storage.getItem(KEY);}catch{}return {data:fresh(),warning:'Studio storage recovery required: '+e.message,raw};}}
export function filterIdeas(items,filters,overrides={}){
 const q=(filters.query||'').toLowerCase().trim();
 return items.filter(o=>{const v=overrides[o.id]||{};return (!q||[o.title,o.category,o.question,o.objective,o.audience,o.research].join(' ').toLowerCase().includes(q))&&Object.entries(filters).every(([k,x])=>!x||k==='query'||(k==='format'?o.formats.includes(x):k==='stage'?(v.stage||o.status)===x:k==='priority'?(v.priority||o.priority)===x:k==='bookmark'?v.bookmark:o[k]===x));});
}
export function brief(o,c={}){
 const fmt=c.format||'Article',audience=c.audience||o.audience,level=c.level||o.level;
 const links=o.sources.map(s=>'- '+s+': '+SOURCES[s]).join('\n')||'- Add verified sources';
 return '# '+o.title+'\n\n> Proposed '+fmt+' framework — deterministic template, not AI writing or verified instructions. Independent, unofficial project.\n\n## Editorial brief\n- Audience: '+audience+' ('+level+')\n- Reader problem: '+o.question+'\n- Objective: '+(c.objective||o.objective)+'\n- Tone: '+(c.tone||'Clear and neutral')+'; depth: '+(c.depth||'Conceptual plus examples')+'; length: '+(c.duration||'To decide')+'\n- Research: '+o.research+'\n- Testing: '+o.test+'\n- Visual: '+(c.diagrams||o.diagram)+'\n- Dependencies: '+(o.dependencies||'Confirm access and version')+'\n- Related learning: '+(c.related||'Select relevant modules')+'\n- Readiness: '+o.readiness+'\n- CTA: '+(c.cta||'Optional; no automatic publication')+'\n- Platform: '+(c.platform||'General')+'\n\n## Outline\n'+FORMATS[fmt].map(h=>'### '+h+'\n'+sectionHint(h,o)).join('\n\n')+'\n\n## Proposed production sequence\n'+(SEED_PLANS[o.id+':'+fmt]||[o.question,o.research,o.test,o.objective]).map((x,i)=>(i+1)+'. '+x).join('\n')+'\n\n## Evidence sources (review current versions)\n'+links+'\n\n## Before review\n- [ ] Verify each factual claim against an exact source or personal test.\n- [ ] Record version and platform; mark untested steps.\n- [ ] Remove secrets and personal data; add independent project disclaimer.\n- [ ] Human review and approval before any publication.\n';
}
function sectionHint(h,o){
 if(/test|verification|expected result|demonstration|procedure|setup/i.test(h))return 'UNVERIFIED — '+o.test+' Record the actual result before writing instructions.';
 if(/source|evidence|claim|limitation|security|pricing|troubleshooting/i.test(h))return 'Research: '+o.research+' Mark unknowns explicitly; cite exact evidence.';
 if(/diagram|visual|node|relationship|label|caption|accessibility/i.test(h))return 'Plan '+o.diagram+' with labelled roles, boundaries and accessible text; validate relationships.';
 if(/objective|takeaway|conclusion|central concept/i.test(h))return o.objective;
 if(/hook|problem|opening/i.test(h))return 'Start with the reader question: '+o.question;
 return 'Develop this section around '+o.objective+' Use an original, synthetic example; do not invent results.';
}
export function prompt(o,c={}){return 'Act as a technical editor for an independent, unofficial Thunderbolt work sample. Develop a '+(c.format||'Article')+' from the brief below. Cite exact primary sources, distinguish documented, personally tested, planned, unverified and contradicted claims. Never invent capability, pricing, customer demand, steps or test results. ACP is not a billing entitlement. Keep unverified procedures explicitly unverified. Use no secrets, real customer data or paid actions. Return Markdown for manual review; do not publish.\n\n'+brief(o,c);}
export function newDraft(o,c={},id='draft-'+crypto.randomUUID(),now=new Date().toISOString()){
 const fmt=c.format||'Article';return {id,topic:o.id,title:o.title,format:fmt,body:brief(o,c),notes:'',sources:o.sources.map(s=>SOURCES[s]).join('\n'),versionInfo:'',claims:'',testResults:'',screenshots:'',questions:'',limitations:'',followup:'',evidence:'Unverified',stage:'Drafting',created:now,updated:now,audience:c.audience||o.audience,level:c.level||o.level,tone:c.tone||'Clear and neutral',depth:c.depth||'Conceptual plus examples',duration:c.duration||'',objective:c.objective||o.objective,cta:c.cta||'',diagrams:c.diagrams||o.diagram,related:c.related||'',platform:c.platform||'',parent:c.parent||'',production:'',publication:'',portfolio:false,portfolioCategory:'Technical writing',checks:[],series:c.series||''};
}
export function move(d,stage,confirmed=false){if(!STAGES.includes(stage))throw Error('Unknown stage');if(['Ready for portfolio','Approved for publication'].includes(stage)&&(!confirmed||!d.title.trim()||!d.body.trim()||d.checks.length!==CHECKS.length||!['Officially documented','Personally tested'].includes(d.evidence)))throw Error('Complete the readiness checklist, evidence review and explicit approval first');return {...d,stage,updated:new Date().toISOString()};}
export function personalIdea(title,question,objective,category='Personal'){return {id:'personal-'+crypto.randomUUID(),title,category,audience:'New users',level:'Beginner',question,objective,formats:['Article','Tutorial'],sources:[],research:'Find and record official sources',test:'Plan a safe synthetic test',diagram:'Workspace roles',effort:'Medium',readiness:'Research required',priority:'Medium',status:'Research required',description:objective,dependencies:'Evidence review',value:'Unassessed'};}
