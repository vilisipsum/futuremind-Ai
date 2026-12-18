import {linkCopyUI,connectLinkCopy,lockedLesson} from './release.mjs';
import {saveCodeCopy} from './files.mjs';
import {course,lessons,membership} from './course.mjs';
import {runCode as run,friendly,score} from './engine.mjs?v=codelabs-1';
import {library,trackHome,project,projectProgress,projectStore,rememberLesson} from './academy.mjs?v=membership-1';
import {createProgress,drafts,draftLabel,firstKey,projectsKey} from './state.mjs';
const view=document.querySelector('#view');
const firstStore=createProgress(firstKey,n=>Number.isInteger(n)&&n>=1&&n<=lessons.length);
const done=firstStore.values;
const capped=(s,max)=>s.slice(0,max);
let revision=0;
function route(id){return '#lesson-'+id;}
const next=()=>lessons.find(l=>!done.has(l.id))?.id||16;
const pad=(n)=>String(n).padStart(2,'0');
function pageIntro(k,title,copy){
 return `<header class="intro"><p class="eyebrow">${k}</p><h1>${title}</h1><p class="intro-copy">${copy}</p></header>`;
}
function list(){
 return pageIntro('FIRST LINES · JAVASCRIPT','Your coding path','Start with one line. End with a chatbot you can test. All 16 lessons have code you can run and change.')+
 `<div class="catalog-cta"><a class="primary" href="${route(next())}">${done.size===16?'Revisit the final project':done.size?'Continue learning':'Start lesson 1'}</a><span>${done.size} of 16 complete</span></div>
 ${course.map((unit,i)=>`<section class="unit"><div><p class="eyebrow">PART ${i+1}</p><h2>${unit.title}</h2><p>${unit.subtitle}</p></div><ol>${unit.lessons.map((l,j)=>{const n=4*i+j+1;return `<li><a href="${route(n)}"><span class="lesson-num">${pad(n)}</span><strong>${l.title}</strong><span class="status ${done.has(n)?'finished':''}">${l.locked?'Members':done.has(n)?'Done':'Practice'}</span></a></li>`}).join('')}</ol></section>`).join('')}`;
}
function progress(){
 return pageIntro('YOUR PROGRESS',done.size===16?'You built a chatbot.':'Look how far you’ve come.',firstStore.saved()&&projectStore.saved()?'Progress stays in this browser. It does not sync to another device.':'Browser storage is unavailable. New progress may be lost when you reload.')+
 `<section class="progress-card"><h2>${done.size} of 16 First Lines lessons complete</h2><progress max="16" value="${done.size}" aria-label="Lessons completed"></progress>
 <p>${done.size===16?'Try a new command in your final chatbot.':'Every completed check adds a lesson here.'}</p>
 <div class="row"><a class="primary" href="${route(next())}">${done.size===16?'Open the chatbot':done.size?'Continue learning':'Write your first line'}</a><a class="secondary" href="#course">See all lessons</a>${done.size?'<button class="plain" type="button" id="reset-progress">Reset First Lines</button>':''}</div><p id="first-reset-note" role="status"></p></section>`;
}
function lessonShell(l){
 const prev=l.id>1?`<a class="secondary compact" href="${route(l.id-1)}">Previous lesson</a>`:'';
 return `<div class="lesson-meta"><span class="eyebrow">FIRST LINES · LESSON ${l.id} OF 16</span><span class="topic-pill">${l.concept}</span></div>
 <header class="intro lesson-intro"><h1>${l.title}</h1><p class="intro-copy">${l.id===1?'Code is an instruction. Let’s give the computer its first one.':l.unit+'. Run the example, then make it work your way.'}</p></header>
 <ol class="flow" aria-label="How each lesson works"><li><span>1</span> Run it</li><li><span>2</span> Change it</li><li><span>3</span> Check it</li></ol>
 <div class="work">
  <section class="edit-card" aria-labelledby="code-title">
   <header class="panel-top dark-top"><h2 id="code-title">Your code</h2><span class="file-name">main.js</span></header>
   <div class="editor-wrap"><div id="line-numbers" class="line-numbers" aria-hidden="true">1</div><label class="sr-only" for="editor">Write JavaScript here</label><textarea id="editor" maxlength="3200" rows="${l.start.split('\n').length>7?9:5}" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off"></textarea></div>
   <div class="editor-tools"><button id="run" class="primary" type="button">Run code</button><button id="show" class="dark-secondary" type="button" aria-expanded="false" aria-controls="demo">Show me</button><button id="download-code" class="dark-link" type="button">Save a copy</button><button id="reset-code" class="dark-link" type="button" hidden>Reset code</button></div><p class="draft-note" id="draft-note" role="status"></p>
   <section id="demo" class="demo" hidden><p id="demo-count">STEP 1 OF 3</p><p id="demo-text" aria-live="polite"></p><div class="row"><button class="dark-secondary" type="button" id="demo-next">Next tip</button><button class="dark-link" type="button" id="demo-close">Back to my code</button></div></section>
  </section>
  <section class="result-card" aria-labelledby="output-title">
   <header class="panel-top"><h2 id="output-title">What the computer shows</h2><span class="output-icon" aria-hidden="true">&gt;_</span></header>
   <pre id="output" class="output waiting" aria-live="polite">Press Run code to see what happens.</pre>
   ${l.id>=15?`<form id="try-bot" class="try-bot"><label for="bot-message">Try a message with your bot</label><div class="row"><input id="bot-message" maxlength="70" autocomplete="off" placeholder="Try: tickets"><button class="secondary" type="submit">Send</button></div></form>`:''}
  </section>
 </div>
 <section class="challenge" aria-labelledby="challenge-title">
  <div class="challenge-title"><p class="eyebrow">YOUR TURN</p><h2 id="challenge-title">Make it work</h2></div>
  <div><p class="goal">${l.goal}</p><details><summary>Give me a hint</summary><p>${l.hint}</p></details>
   <ul id="feedback" aria-live="polite"></ul>
   <p class="learned-note" id="learned-note" hidden></p><div class="row challenge-buttons"><button id="check" class="secondary" type="button">Check my code</button><a id="next" class="primary" href="${l.id===16?'#progress':route(l.id+1)}" ${done.has(l.id)?'':'hidden'}>${l.id===16?'See my progress':'Next lesson'}</a></div>
  </div>
 </section>
 <div class="lesson-foot">${prev}<a href="#course">View all 16 lessons</a>${linkCopyUI()}<span id="lesson-state" role="status">${done.has(l.id)?'Lesson complete':''}</span></div>`;
}
function bindLesson(lesson){
 const $=(id)=>document.getElementById(id);
 const draftId='first-'+lesson.id;
 const ed=$('editor'), output=$('output'),feedback=$('feedback'),runB=$('run'),check=$('check');
 let busy=0, demoIndex=0, running=false;
 const setBusy=(state)=>{running=state;runB.disabled=check.disabled=state;const send=$('try-bot')?.querySelector('button');if(send)send.disabled=state;};
 const cancelPending=()=>{if(running){busy++;run.cancel();setBusy(false);}};
 const revealState=(n)=>{
  const count=Math.min(n.split('\n').length,26);
  $('line-numbers').textContent=Array.from({length:count},(_,i)=>i+1).join('\n');
 };
 const clearFeedback=()=>feedback.replaceChildren();
 const paint=(value,tone='')=>{output.textContent=value;output.className='output '+tone;};
 const note=()=>{$('draft-note').textContent=draftLabel(draftId);};
 const initial=()=>{ed.value=drafts.read(draftId)??lesson.start;revealState(ed.value);$('reset-code').hidden=ed.value===lesson.start;note();};
 initial();
 ed.addEventListener('scroll',()=>{$('line-numbers').scrollTop=ed.scrollTop;});
 ed.addEventListener('input',()=>{
  const wasRunning=running;cancelPending();
  if(ed.value===lesson.start)drafts.reset(draftId);else drafts.write(draftId,ed.value);
  revealState(ed.value);$('reset-code').hidden=ed.value===lesson.start;note();clearFeedback();$('learned-note').hidden=true;
  paint(wasRunning?'Run stopped because the code changed. Run your latest version.':'Code changed. Run it to see the new result.','waiting');
 });
 $('download-code').onclick=()=>saveCodeCopy(ed.value,'first-lines-'+lesson.id,'js');
 $('reset-code').onclick=()=>{
  cancelPending();drafts.reset(draftId);initial();clearFeedback();$('learned-note').hidden=true;paint('Starter code restored.','waiting');ed.focus();
 };
 function demoOpen(show){
  $('show').setAttribute('aria-expanded',String(show));$('demo').hidden=!show;
  if(show){
   $('demo-count').textContent='STEP '+(demoIndex+1)+' OF '+lesson.steps.length;
   $('demo-text').textContent=lesson.steps[demoIndex];
   $('demo-next').textContent=demoIndex===lesson.steps.length-1?'Run the code':'Next tip';
  }
 }
 $('show').onclick=()=>{ const show=$('demo').hidden;if(show)demoIndex=0;demoOpen(show);if(show)$('demo-next').focus(); };
 $('demo-close').onclick=()=>{demoOpen(false);ed.focus();};
 $('demo-next').onclick=()=>{if(demoIndex===lesson.steps.length-1){demoOpen(false);runB.focus();execute('run');}else{demoIndex++;demoOpen(true);}};

 async function execute(mode,message=''){
  if(running)return;
  if(!ed.value.trim()){paint('Write an instruction in the editor first.','warn');ed.focus();return;}
  const version=revision, seq=++busy, submitted=ed.value;
  const cases=mode==='check'?lesson.cases:mode==='bot'?[{call:'reply',args:[message]}]:[{}];
  setBusy(true);$('learned-note').hidden=true;
  paint('Running your code…','waiting');clearFeedback();
  try{
   const results=await run(submitted,cases);
   if(version!==revision||seq!==busy||submitted!==ed.value)return;
   const first=results[0]||{error:'No result came back. Run it again.'};
   const e=first.name?friendly(first):first.error;
   if(e){paint(e+(first.message?'\n\nJavaScript says: '+first.message:''),'warn');return;}
   const text=mode==='bot'?(first.value===undefined?'Your function didn’t return a reply.':String(first.value)):first.logs?.join('\n');
   const checkOutput=mode==='check'&&lesson.cases[0].call&&first.value!==undefined?'Returned: '+first.value:null;
   paint((mode==='check'&&checkOutput)||text||'No text came out. Try adding console.log(...).',text||checkOutput?'result':'waiting');
   if(mode!=='check'){if(lesson.id===1&&ed.value===lesson.start)$('lesson-state').textContent='It ran! Now change the word in the quotes.';return;}
   const fixed=results.map(r=>r.name?{...r,error:friendly(r)}:r);
   const checks=score(lesson.cases,fixed);
   feedback.replaceChildren(...checks.map(c=>{const li=document.createElement('li');li.className=c.ok?'pass':'retry';li.textContent=(c.ok?'Passed: ':'Try again: ')+c.label;return li;}));
   if(checks.every(c=>c.ok)){
    const stored=firstStore.finish(lesson.id);$('next').hidden=false;
    $('lesson-state').textContent=stored?'Lesson complete':'Lesson complete in this tab. Progress couldn’t be saved.';
    $('learned-note').textContent='What you used: '+lesson.steps[0];$('learned-note').hidden=false;
   }
  }finally{
   if(version===revision&&seq===busy)setBusy(false);
  }
 }
 runB.onclick=()=>execute('run');
 check.onclick=()=>execute('check');
 ed.onkeydown=(event)=>{
  if((event.ctrlKey||event.metaKey)&&event.key==='Enter'){event.preventDefault();execute('run');}
 };
 $('try-bot')?.addEventListener('submit',(e)=>{
  e.preventDefault();
  const msg=$('bot-message').value.trim();
  if(!msg){paint('Type a message for the bot first.','waiting');$('bot-message').focus();return;}
  execute('bot',capped(msg,70));
 });
}
function notFound(){
 view.innerHTML=pageIntro('LESSON NOT FOUND','That lesson link didn’t open.','Find the right course in the library, or restart with the first line of JavaScript.')+
 '<div class="row"><a class="primary" href="#library">Course library</a><a class="secondary" href="#lesson-1">Open lesson 1</a></div>';
}
function wireReset(button,notice,store){
 if(!button)return;
 button.onclick=()=>{
  if(button.dataset.confirm!=='yes'){
   button.dataset.confirm='yes';button.textContent='Confirm reset';
   notice.textContent='This removes completion marks for these lessons on this browser. Your code drafts stay in this tab.';return;
  }
  if(store.clear()){render(true);return;}
  notice.textContent='This tab is reset, but your browser blocked saving the reset.';
  button.dataset.confirm='no';button.textContent='Try reset again';
 };
}
function render(focus=false){
 const fragment=location.hash.slice(1);
 if(fragment==='view'){view.focus();return;}
 revision++;
 run.cancel();
 const code=Number(fragment.match(/^lesson-(\d+)$/)?.[1]);
 const lesson=lessons[code-1]||(fragment==='lesson'?lessons[0]:null);
 const projectRoute=fragment.match(/^project-([a-z]+)-(\d+)$/);
 const trackRoute=fragment.match(/^track-([a-z]+)$/);
 if(projectRoute){if(!project(view,projectRoute[1],Number(projectRoute[2])))notFound();}
 else if(trackRoute){if(!trackHome(view,trackRoute[1]))notFound();}
 else if(fragment==='course'){view.innerHTML=list();}
 else if(fragment==='progress'){
  view.innerHTML=progress()+projectProgress();
  wireReset(document.getElementById('reset-progress'),document.getElementById('first-reset-note'),firstStore);
  wireReset(document.getElementById('reset-projects'),document.getElementById('projects-reset-note'),projectStore);
 }else if(lesson){
  if(lesson.locked)view.innerHTML=lockedLesson(lesson.title,'lesson-'+lesson.id,membership);
  else {view.innerHTML=lessonShell(lesson);bindLesson(lesson);rememberLesson('lesson-'+lesson.id,lesson.title);}
 }else if(!fragment||fragment==='home'||fragment==='library')library(view,done.size);
 else notFound();
 connectLinkCopy(view);
 document.querySelectorAll('.mast nav a').forEach(a=>a.getAttribute('href')==='#'+(fragment||'library')?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 if(focus){view.focus({preventScroll:true});window.scrollTo(0,0);}
}
document.querySelector('.skip').addEventListener('click',event=>{event.preventDefault();view.focus();});
window.addEventListener('hashchange',()=>render(true));
window.addEventListener('pagehide',()=>{revision++;run.cancel();});
window.addEventListener('pageshow',event=>{if(event.persisted)render();});
window.addEventListener('storage',event=>{
 if(event.key!==null&&event.key!==firstKey&&event.key!==projectsKey)return;
 firstStore.refresh();projectStore.refresh();
 // Never replace an active editor because a different tab saved progress.
 if(/^(?:#(?:library|course|progress|home|track-[a-z]+))?$/.test(location.hash))render();
});
render();
