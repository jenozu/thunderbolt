// Parse the canonical idea register, not a second database.
export function parseIdeas(md){
 const lines=md.replace(/\r\n/g,'\n').split('\n');
 const start=lines.indexOf('## Ideas from the workspace design conversation');
 if(start<0)throw Error('Missing idea register heading');
 const end=lines.findIndex((l,i)=>i>start&&l.startsWith('## '));
 const rows=lines.slice(start+1,end<0?undefined:end).filter(l=>/^\|\s*I\d+\s*\|/.test(l));
 const categories={I01:'Workspace',I02:'Workspace',I03:'Orchestration',I04:'Context & memory',I05:'Orchestration',I06:'Project management',I07:'Orchestration',I08:'Workspace',I09:'Workspace',I10:'Project management',I11:'Portability',I12:'Project management',I13:'Workspace'};
 const ids=new Set();
 const ideas=rows.map(line=>{
  const cells=line.trim().replace(/^\||\|$/g,'').split('|').map(s=>s.trim());
  const [id,title,summary,status]=cells;
  if(cells.length!==4||!/^I\d{2,}$/.test(id)||!title||!summary||!status||ids.has(id))throw Error('Invalid or duplicate idea: '+id);
  ids.add(id);
  return {id,title,summary,status,category:categories[id]||'Other'};
 });
 if(!ideas.length)throw Error('Empty idea register');
 return ideas.reverse();
}
