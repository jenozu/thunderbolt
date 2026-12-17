import {Guardian,fixture,nextTask} from './engine.mjs';
import {loadFixture,loadHarness,loadState,saveState,validateStatePath} from './io.mjs';
import {readFileSync} from 'node:fs';
import {createInterface} from 'node:readline/promises';
const [kind,p,configOrState,harnessState]=process.argv.slice(2);
if(!kind||kind==='demo'){
 const g=new Guardian(fixture());g.mode('balanced');
 const idea=g.idea({id:'charts',project:'sample',revision:'r1',title:'Charts',description:'Visualize invoices',refs:['T1'],ratings:{alignment:'medium',release:'low',value:'high',deferrability:'high'}},1001);
 console.log('Goal:',g.s.objective,'|',g.s.release,'| active:',nextTask(g.s).title,'| idea:',idea.recommendation);
 const fix=g.idea({id:'fix',project:'sample',revision:'r1',title:'Reject malformed rows',description:'Resolve known validation blocker',refs:['C1'],blockerId:'B1'},1001);console.log('Necessary fix:',fix.recommendation);
 const e=(id,kind,alignment)=>({id,kind,alignment,confidence:'high',project:'sample',revision:'r1'});
 const debug=g.event(e('debug','debugging','out'),1002);console.log('Debug:',debug);if(debug||fix.recommendation!=='INCLUDE NOW'||idea.recommendation!=='NEXT RELEASE')throw Error('Unexpected evaluation');
 for(let j=0;j<3;j++){const n=g.event(e('d'+j,'direction','out'),1003+j);console.log('Drift',j+1,n);if(j<2?n!==null:n?.nextTask!=='T1')throw Error('Unexpected drift result')}
 console.log('Owner:',g.decide('charts','override',1006,{owner:true,override:'SAVE TO IDEAS LAB',rationale:'Ship importer first'}));
 g.event(e('return','return','in'),1007);if(g.state.streak!==0||JSON.parse(g.export('charts')).finalRecommendation!=='SAVE TO IDEAS LAB')throw Error('Unexpected return/export');console.log('Return:',nextTask(g.s).title,'streak:',g.state.streak,'synthetic false alerts in debugging: 0/1; no human timing measured.');
}else{
 if(!['harness','sample','fixture'].includes(kind))throw Error('Use demo, sample, fixture, or harness');
 const s=kind==='harness'?loadHarness(p,JSON.parse(readFileSync(configOrState,'utf8'))):kind==='sample'?fixture(Date.now()):loadFixture(p);
 const target=kind==='harness'?harnessState:configOrState; if(!target)throw Error('Dedicated state path required');const path=validateStatePath(target,{root:kind==='harness'?p:undefined,inputs:kind==='harness'?[configOrState]:kind==='fixture'?[p]:[]});
 const g=new Guardian(s,{state:loadState(path)}),rl=createInterface({input:process.stdin,output:process.stdout});
 console.log(s.objective,s.release,g.state.mode,'Commands: mode, idea JSON, event JSON, decide ID ACTION JSON, next, history, export ID md|json, snooze MS, explore MS, pause, resume, clear, quit');
 try{while(true){let line;try{line=await rl.question('guardian> ')}catch(err){if(err.code==='ERR_USE_AFTER_CLOSE'||err.code==='ABORT_ERR')break;throw err}const [cmd,...rest]=line.trim().split(' ');const tail=rest.join(' '),t=Date.now();try{let out;
 if(cmd==='quit')break;else if(cmd==='mode')g.mode(tail);else if(cmd==='idea')out=g.idea({project:s.project,revision:s.revision,...JSON.parse(tail)},t);else if(cmd==='event')out=g.event({project:s.project,revision:s.revision,...JSON.parse(tail)},t);else if(cmd==='decide')out=g.decide(rest[0],rest[1],t,{...JSON.parse(rest.slice(2).join(' ')),owner:true});else if(cmd==='next'){g.guard(g.s,t);out=nextTask(g.s)}else if(cmd==='history')out=g.state;else if(cmd==='export')out=g.export(rest[0],rest[1]);else if(cmd==='snooze')g.snooze(t+Number(tail));else if(cmd==='explore')g.explore(t+Number(tail));else if(cmd==='pause')g.pause();else if(cmd==='resume')g.pause(false);else if(cmd==='clear'){if(await rl.question('Type DELETE: ')==='DELETE')g.clear(true)}else{console.log('Unknown command');continue}
 saveState(path,g.state);if(out!==undefined)console.log(typeof out==='string'?out:JSON.stringify(out,null,2));
 }catch(e){console.error(e.message)}}}finally{rl.close()}
}
