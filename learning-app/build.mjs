import fs from 'node:fs';
import { parseCatalog } from './src/studio-model.js';
import {parseIdeas} from './ideas.mjs';
import {loadRoadmap} from './roadmap.mjs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const app = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(app,'..');
// Git on Windows checks Markdown out with CRLF; every parser here expects LF.
const read = p => fs.readFileSync(p,'utf8').replace(/\r\n/g,'\n');
const ensure = (ok,msg) => { if (!ok) throw Error(msg); };
const safeId = s => typeof s === 'string' && /^[a-z0-9][a-z0-9.-]*$/.test(s);
const order = (items,label) => { ensure(Array.isArray(items),label+' must be array'); const ids=new Set(),orders=new Set(); for(const x of items){ensure(safeId(x.id)&&Number.isInteger(x.order)&&x.order>0&&typeof x.title==='string'&&x.title.trim(),label+' invalid metadata');ensure(!ids.has(x.id)&&!orders.has(x.order),label+' duplicate ID/order');ids.add(x.id);orders.add(x.order);}return [...items].sort((a,b)=>a.order-b.order); };
export const escape = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function sections(md){
 const lines=md.replace(/\r\n/g,'\n').split('\n');let fence=null, current=null, result=[];
 for(const line of lines){const f=line.match(/^\s*(```+|~~~+)/);if(f){if(!fence)fence=f[1][0];else if(fence===f[1][0])fence=null;}
 const h=!fence&&line.match(/^## (Lesson (\d+\.\d+) — (.+?)(?: \{(lesson-\d+\.\d+)\})?|Exercise (\d+) — (.+)|Optional discussion notes)$/);
 if(h){current={id:h[2]?h[4]||'lesson-'+h[2]:h[5]?'exercise-'+h[5]:'discussion',number:h[2]||h[5]||'',title:h[3]||h[6]||h[1],kind:h[2]?'lesson':h[5]?'exercise':'discussion',body:''};result.push(current);}
 else if(current)current.body+=line+'\n';
 }
 ensure(!fence,'Unclosed code fence');ensure(result.length>0,'No recognized sections');ensure(new Set(result.map(s=>s.id)).size===result.length,'Duplicate section ID');return result;
}
export function render(md,source,asset,known=new Map(),base=root){
 const e=escape;const inline=s=>{let out='', last=0;const rx=/(!?)\[([^\]]+)\]\(([^)\s]+)\)|`([^`]+)`|\*\*([^*]+)\*\*|~~([^~]+)~~|\*([^*]+)\*|https?:\/\/[^\s<>()]+/g;for(const m of s.matchAll(rx)){out+=e(s.slice(last,m.index));last=m.index+m[0].length;if(m[2]!==undefined){let target=m[3],url;if(/^https?:\/\//i.test(target)){ensure(!m[1],'External image blocked');url=target;}else if(target.startsWith('#')){url=target;}else{ensure(!/^[a-z]+:/i.test(target),'Unsafe link: '+target);const resolved=path.resolve(path.dirname(source),target.split('#')[0]);ensure(resolved.startsWith(base+path.sep)&&fs.existsSync(resolved),'Broken reference: '+target);if(m[1])url=asset(resolved);else url=known.get(resolved)||'https://github.com/jenozu/thunderbolt/blob/main/'+path.relative(base,resolved).split(path.sep).map(encodeURIComponent).join('/');}out+=m[1]?'<img loading="lazy" src="'+e(url)+'" alt="'+e(m[2])+'">':'<a href="'+e(url)+'">'+e(m[2])+'</a>';}else if(m[4])out+='<code>'+e(m[4])+'</code>';else if(m[5])out+='<strong>'+e(m[5])+'</strong>';else if(m[6])out+='<del>'+e(m[6])+'</del>';else if(m[7])out+='<em>'+e(m[7])+'</em>';else{const u=m[0].replace(/[.,;:]$/,'');out+='<a href="'+e(u)+'">'+e(u)+'</a>'+e(m[0].slice(u.length));}}return out+e(s.slice(last));};
 const lines=md.trim().split('\n');let html='',i=0,heads=[],counter=0,open=false;
 const cells=l=>l.trim().replace(/^\||\|$/g,'').split('|').map(x=>x.trim());
 while(i<lines.length){let l=lines[i];if(!l.trim()){i++;continue;}
 let d=l.match(/^:::details (.+)$/);if(d){ensure(!open,'Nested details block');open=true;html+='<details class="deeper"><summary>'+inline(d[1])+'</summary><div class="deeper-body">';i++;continue;}
 if(l.trim()===':::'){ensure(open,'Unmatched details end');open=false;html+='</div></details>';i++;continue;}
 let img=l.match(/^!\[([^\]]+)\]\(([^)\s]+\.svg)\)$/);if(img&&/^\*[^*]+\*$/.test(lines[i+1]||'')){const tag=inline(l),src=tag.match(/src="([^"]+)"/)[1];html+='<figure class="diagram"><a href="'+src+'" target="_blank" rel="noopener" aria-label="Open diagram at full size">'+tag+'</a><figcaption>'+inline(lines[i+1].slice(1,-1))+'</figcaption></figure>';i+=2;continue;}
 if(/^```/.test(l)){const [lang,...label]=l.slice(3).trim().split(' ');let code=[];i++;while(i<lines.length&&!/^```/.test(lines[i]))code.push(lines[i++]);ensure(i<lines.length,'Unclosed code block');i++;ensure(lang!=='mermaid','Mermaid must have a corresponding SVG in session metadata');const pre='<pre tabindex="0"><code>'+e(code.join('\n'))+'</code></pre>';html+=label.length?'<figure class="code"><figcaption>'+e(label.join(' '))+'</figcaption>'+pre+'</figure>':pre;continue;}
 let h=l.match(/^(#{1,6}) (.+)$/);if(h){let id='section-'+(++counter),level=Math.min(6,Math.max(2,h[1].length));heads.push({id,title:h[2]});html+='<h'+level+' id="'+id+'">'+inline(h[2])+'</h'+level+'>';i++;continue;}
 if(l.includes('|')&&i+1<lines.length&&/^\s*\|?\s*:?-{3,}/.test(lines[i+1])){const header=cells(l);i+=2;html+='<div class="table-wrap"><table><thead><tr>'+header.map(c=>'<th scope="col">'+inline(c)+'</th>').join('')+'</tr></thead><tbody>';while(i<lines.length&&lines[i].includes('|')){html+='<tr>'+cells(lines[i++]).map(c=>'<td>'+inline(c)+'</td>').join('')+'</tr>';}html+='</tbody></table></div>';continue;}
 let list=l.match(/^\s*(?:([-*+])|(\d+)\.) (.+)$/);if(list){let tag=list[2]?'ol':'ul';html+='<'+tag+'>';while(i<lines.length){let m=lines[i].match(/^\s*(?:([-*+])|(\d+)\.) (.+)$/);if(!m||Boolean(m[2])!==(tag==='ol'))break;let task=m[3].match(/^\[([ xX])\] (.*)$/);html+='<li>'+(task?'<input type="checkbox" disabled '+(task[1]!==' '?'checked':'')+' aria-label="Checklist item"> '+inline(task[2]):inline(m[3]))+'</li>';i++;}html+='</'+tag+'>';continue;}
 if(/^> /.test(l)){html+='<blockquote>'+inline(l.slice(2))+'</blockquote>';i++;continue;}
 let p=[l];i++;while(i<lines.length&&lines[i].trim()&&!/^(#|>|```|:::|[-*+] |\d+\. |\|)/.test(lines[i]))p.push(lines[i++]);html+='<p>'+inline(p.join(' '))+'</p>';
 }ensure(!open,'Unclosed details block');return {html,heads};
}
export function loadWordBank(base,sessions){
 const glossary=read(path.join(base,'learning/track-b/05-reference-library-and-glossary.md'));
 const legacy=new Map([...glossary.matchAll(/^\| ([^|]+) \| ([^|]+) \|$/gm)].map(m=>[m[1].trim(),m[2].trim()]));
 const rows=JSON.parse(read(path.join(base,'learning/word-bank.json')));
 const ids=new Set(rows.map(t=>t.id));ensure(ids.size===rows.length,'Duplicate word bank ID');
 const lessons=sessions.flatMap(s=>s.modules.flatMap(m=>m.lessons));
 const legacyUsed=new Set();
 const terms=rows.map(t=>{
  ensure(safeId(t.id)&&['Beginner','Intermediate','Advanced'].includes(t.difficulty)&&typeof t.term==='string'&&typeof t.category==='string'&&t.related.every(id=>ids.has(id)),'Invalid word bank term '+t.id);
  const definition=t.legacy?legacy.get(t.term):t.definition;
  ensure(typeof definition==='string'&&definition.trim(),'Missing word bank definition '+t.term);
  if(t.legacy)legacyUsed.add(t.term);
  ensure([t.source,t.standard].every(u=>!u||typeof u==='string'&&/^https:\/\//.test(u)),'Invalid word bank source');
  ensure(['example','technical','misconception','relevance'].every(k=>typeof t[k]==='string'&&t[k].trim()),'Incomplete word bank entry '+t.id);
  ensure(!t.aliases||Array.isArray(t.aliases)&&t.aliases.every(a=>typeof a==='string'&&a.trim()),'Invalid aliases '+t.id);
  const needles=[t.term,t.expansion,...(t.aliases||[])].filter(Boolean);
  const matches=lessons.filter(l=>needles.some(n=>{const escaped=n.replace(/[.*+?^$()|[\]\\]/g,'\\$&').replace(/[{}]/g,'\\$&');return new RegExp('(^|[^A-Za-z0-9])'+escaped+'(?=$|[^A-Za-z0-9])',/^[A-Z]{2,}$/.test(n)||/^[A-Z][a-z][A-Z]$/.test(n)?'':'i').test(l.title+' '+l.text);}));
  return {...t,definition,lessons:matches.map(l=>({id:l.id,title:l.title}))};
 });
 for(const term of legacy.keys())if(term!=='Term'&&term!=='---')ensure(legacyUsed.has(term),'Legacy glossary term not mapped: '+term);
 return terms.sort((a,b)=>a.term.localeCompare(b.term));
}
export function loadContent(base=root,out=null){
 const assets=path.join(base,'assets','diagrams'), learning=path.join(base,'learning');
 const asset=p=>{ensure(p.startsWith(path.join(base,'assets')+path.sep)&&/\.(svg|png|jpg|jpeg|webp)$/i.test(p)&&fs.existsSync(p),'Missing or invalid asset: '+p);const rel=path.relative(path.join(base,'assets'),p).split(path.sep).join('/');if(out){const dest=path.join(out,'assets',rel);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.copyFileSync(p,dest);}return 'assets/'+rel;};
 const sessions=order(fs.readdirSync(learning,{withFileTypes:true}).filter(x=>x.isDirectory()&&fs.existsSync(path.join(learning,x.name,'session.json'))).map(x=>({...JSON.parse(read(path.join(learning,x.name,'session.json'))),dir:x.name})), 'sessions');
 const known=new Map(), all=new Set();
 for(const s of sessions){ensure(s.id===s.dir,'Session ID must match directory');ensure(typeof s.phase==='string'&&typeof s.description==='string'&&Number.isFinite(s.minutes)&&s.minutes>0,'Invalid session metadata');s.modules=order(s.modules,'modules');for(const m of s.modules){ensure(['available','upcoming','draft'].includes(m.status)&&Number.isFinite(m.minutes)&&m.minutes>0,'Invalid module metadata');if(m.status==='available'){ensure(typeof m.file==='string'&&/^[a-z0-9-]+\.md$/.test(m.file),'Invalid module file');const file=path.join(learning,s.dir,m.file);const parsed=sections(read(file));const first=parsed.find(x=>x.kind==='lesson');ensure(first,'No lessons');known.set(file,'#lesson/'+s.id+'/'+m.id+'/'+first.id);}}}
 for(const s of sessions){for(const m of s.modules){m.lessons=[];m.exercises=[];if(m.status!=='available')continue;const source=path.join(learning,s.dir,m.file), parts=sections(read(source));for(const p of parts){const id=s.id+'/'+m.id+'/'+p.id;ensure(!all.has(id),'Duplicate global ID');ensure(p.kind!=='lesson'||!parts.some(o=>o!==p&&o.kind==='lesson'&&o.number===p.number),'Duplicate lesson number '+p.number);all.add(id);const diagrams=(m.diagrams||{})[p.id]||[];let body=p.body;const figures=diagrams.map(name=>{ensure(/^[a-z0-9-]+\.svg$/.test(name),'Invalid diagram name');const url=asset(path.join(assets,name));const mobile=name==='workspace.svg'?asset(path.join(assets,'workspace-mobile.svg')):null;const alt=name==='workspace.svg'?'You connect to Thunderbolt; the workspace may connect to AI models, external agents and tools.':name.replace('.svg','').replaceAll('-',' ')+' conceptual diagram';return '<figure>'+(mobile?'<picture><source media="(max-width: 600px)" srcset="'+mobile+'">':'')+'<img src="'+url+'" alt="'+escape(alt)+'">'+(mobile?'</picture>':'')+'<figcaption>'+escape(name==='workspace.svg'?'Simplified conceptual architecture. Connections depend on configuration and compatibility.':'Conceptual illustration, not verified official architecture.')+'</figcaption></figure>';});
 if(/```mermaid/.test(body)){ensure(figures.length,'Missing SVG replacement');body=body.replace(/```mermaid[\s\S]*?```/g,'');}
 const rendered=render(body,source,asset,known,base);
 const entry={id,number:p.number,title:p.title,body:rendered.html+figures.join(''),heads:rendered.heads,text:body,session:s.id,module:m.id};
 if(p.kind==='lesson')m.lessons.push(entry);else if(p.kind==='exercise'){const questions=[...body.matchAll(/^(\d+)\. (.+)$/gm)].map(q=>({id:q[1],text:q[2]}));ensure(questions.length&&new Set(questions.map(q=>q.id)).size===questions.length,'Invalid exercise questions');m.exercises.push({...entry,questions});}else m.discussion=entry;
 }for(const key of Object.keys(m.diagrams||{}))ensure(parts.some(p=>p.id===key),'Unknown diagram section '+key);}}
 const articleFile=path.join(base,'deliverables','02-technical-writing','article-ideas.md');const articles=render(read(articleFile),articleFile,asset,known,base).html;
 const ideaFile=path.join(base,'docs','PRODUCT_IDEAS.md'),ideaMd=read(ideaFile),ideas=parseIdeas(ideaMd);
 const details=ideaMd.match(/^## (I\d{2,}) — (.+)\n([\s\S]*?)(?=^## |(?![\s\S]))/gm)||[];
 for(const block of details){const id=block.match(/^## (I\d{2,})/)[1],idea=ideas.find(i=>i.id===id);ensure(idea,'Idea detail without register row: '+id);idea.body=render(block.replace(/^## .+\n/,''),ideaFile,asset,known,base).html;}
 const videoFile=path.join(learning,'track-c','VIDEO_IDEAS.md');const videos=fs.existsSync(videoFile)?render(read(videoFile),videoFile,asset,known,base).html:'';
 const wordBank=loadWordBank(base,sessions);
 return {version:'0.1.0',sessions,articles,ideas,videos,wordBank,roadmap:loadRoadmap(base,render,asset)};
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const out=path.join(app,'dist');fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out);fs.cpSync(path.join(app,'src'),out,{recursive:true});const studio=parseCatalog(read(path.join(app,'src','studio-opportunities.md')));fs.writeFileSync(path.join(out,'studio-catalog.js'),'export default '+JSON.stringify(studio)+';\n');fs.rmSync(path.join(out,'studio-opportunities.md'));const content=loadContent(root,out);fs.writeFileSync(path.join(out,'content.js'),'export default '+JSON.stringify(content)+';\n');console.log('Built '+content.sessions.length+' sessions; '+content.sessions.flatMap(s=>s.modules.flatMap(m=>m.lessons)).length+' lessons.');
}
