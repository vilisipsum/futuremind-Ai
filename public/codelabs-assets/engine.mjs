import {MAX_SOURCE} from './state.mjs';

const MAX_CASES=5;
const fallback='No result came back for this check. Run it again.';
const callables=new Set(['getSnack','greet','gate','badge','tidy','reply','move','total','countDone','report']);

export function score(cases,results){
 return cases.map((expect,i)=>{
  const got=results[i];
  if(!got)return {ok:false,label:fallback};
  if(got.error)return {ok:false,label:got.error};
  if(expect.call){
   const ok=got.value===expect.value;
   const call=expect.call+'('+(expect.args||[]).map(x=>JSON.stringify(x)).join(', ')+')';
   return {ok,label:ok?call+' worked.':call+' should give '+JSON.stringify(expect.value)+' but gave '+(got.value===undefined?'nothing':JSON.stringify(got.value))+'.'};
  }
  const want=expect.output||[], found=got.logs||[];
  const ok=want.length===found.length&&want.every((x,n)=>x===found[n]);
  return {ok,label:ok?'Your output matches.':'Look for: '+want.join(' / ')+'. You got: '+(found.length?found.join(' / '):'nothing yet')+'.'};
 });
}
export function friendly(error){
 if(!error)return '';
 if(error.name==='SyntaxError')return 'JavaScript couldn’t read that line. Check for a missing quote, bracket or brace.';
 if(error.name==='ReferenceError')return 'JavaScript can’t find a name you used. Check its spelling and whether you made it first.';
 if(error.name==='TypeError')return 'That operation didn’t work on this value. Check what kind of value you’re using.';
 return error.message||'This code didn’t finish.';
}
export function tidyResult(item){
 if(!item||typeof item!=='object')return {error:fallback};
 const msg=(v,n)=>typeof v==='string'?v.slice(0,n):undefined;
 const value=item.value;
 return {
  error:msg(item.error,320),name:msg(item.name,80),message:msg(item.message,320),
  value:typeof value==='string'?value.slice(0,300):(Number.isFinite(value)||typeof value==='boolean'||value===null?value:undefined),
  logs:Array.isArray(item.logs)?item.logs.slice(0,24).filter(l=>typeof l==='string').map(l=>l.slice(0,300)):[],
  pixels:Array.isArray(item.pixels)?item.pixels.slice(0,128).filter(p=>Array.isArray(p)&&p.length===3&&Number.isInteger(p[0])&&Number.isInteger(p[1])&&typeof p[2]==='string'&&p[2].length<=10):[]
 };
}
function jobCases(cases){
 if(!Array.isArray(cases)||cases.length<1||cases.length>MAX_CASES)return null;
 const batch=[];
 for(const c of cases){
  if(!c||typeof c!=='object')return null;
  if(c.call!==undefined&&!callables.has(c.call))return null;
  const args=c.args??[];
  if(!Array.isArray(args)||args.length>5)return null;
  const isSimple=(v)=>typeof v==='string'?v.length<=120:Number.isFinite(v)||typeof v==='boolean'||v===null;
  if(!args.every(a=>isSimple(a)||(Array.isArray(a)&&a.length<=20&&a.every(isSimple))))return null;
  batch.push({call:c.call,args,pixels:c.pixels===true});
 }
 return batch;
}
export function createRunner(){
 let active=null;
 const cancel=()=>{if(active)active.abort();};
 function run(source,cases){
  cancel();
  const batch=jobCases(cases);
  if(typeof source!=='string'||!source.trim()||source.length>MAX_SOURCE||!batch)return Promise.resolve([{error:'This example is too large to run. Try a shorter program.'}]);
  if(typeof Worker==='undefined')return Promise.resolve([{error:'This browser does not support the CodeLabs runner. Try a current browser.'}]);
  return new Promise(resolve=>{
   let worker, timeout, settled=false;
   const controller={abort:()=>finish([{error:'Run stopped.'}])};
   const finish=(results)=>{
    if(settled)return;
    settled=true;clearTimeout(timeout);worker?.terminate();
    if(active===controller)active=null;
    resolve(results);
   };
   active=controller;
   try{
    worker=new Worker(new URL('./worker.mjs?v=codelabs-1',import.meta.url),{type:'module',name:'FutureMinds CodeLabs lesson'});
    worker.onmessage=({data})=>{
     if(Array.isArray(data)&&data.length===batch.length)finish(data.map(tidyResult));
     else finish([{error:fallback}]);
    };
    worker.onerror=(event)=>{event.preventDefault();finish([{error:'Could not start the code runner. Reload and try again.'}]);};
    worker.onmessageerror=()=>finish([{error:fallback}]);
    timeout=setTimeout(()=>finish([{error:'The code runner took too long. Try a shorter program.'}]),5500);
    worker.postMessage({source,cases:batch});
   }catch{finish([{error:'This browser could not start the code runner.'}]);}
  });
 }
 run.cancel=cancel;
 return run;
}
export const runCode=createRunner();
