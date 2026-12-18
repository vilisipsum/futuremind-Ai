import {linkCopyUI,lockedLesson} from './release.mjs';
import {saveCodeCopy} from './files.mjs';
import {tracks,bySlug,colors,coord,validPixels,checkPixels} from './tracks.mjs';
import {runCode as runner,friendly,score} from './engine.mjs?v=codelabs-1';
import {createProgress,drafts,draftLabel,projectsKey,recordLesson,resumeLesson} from './state.mjs';
import {lessons as firstLessons,membership} from './course.mjs';
import {buildWeb,checkWeb} from './web-lab.mjs';
const keys=new Set(tracks.flatMap(t=>t.lessons.map((_,i)=>t.slug+'-'+(i+1))));
export const projectStore=createProgress(projectsKey,id=>keys.has(id));
const done=projectStore.values;
export const rememberLesson=recordLesson;
const badges={kids:'Kids',teens:'Teens',adults:'Adults',beginner:'First-time coders'};
const first={slug:'first',mark:'>_',theme:'lilac',audiences:['kids','teens','adults','beginner'],level:'Start from zero',topic:'Coding foundations · JavaScript',title:'First Lines',desc:'Start with a single line. Work your way to a chatbot you’ve written yourself.',mode:'first',lessons:Array.from({length:16})};
const href=(slug,n)=>'#project-'+slug+'-'+n;

const escape=(s)=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const labels=(arr)=>arr.filter(x=>x!=='beginner').map(x=>badges[x]).join(' · ');
const pick=(track)=>track.lessons.findIndex((_,i)=>!done.has(track.slug+'-'+(i+1)))+1||1;
const trackProgress=(track)=>track.lessons.filter((_,i)=>done.has(track.slug+'-'+(i+1))).length;
function resumeCard(){
 const saved=resumeLesson();
 if(!saved)return '';
 const first=saved.match(/^lesson-(\d+)$/),proj=saved.match(/^project-([a-z]+)-(\d+)$/);
 const title=first?firstLessons[Number(first[1])-1]?.title:proj?bySlug.get(proj[1])?.lessons[Number(proj[2])-1]?.title:null;
 return title?`<aside class="resume-card"><div><p class="eyebrow">PICK UP WHERE YOU LEFT OFF</p><p><strong>${escape(title)}</strong></p></div><a class="secondary" href="#${escape(saved)}">Resume lesson</a></aside>`:'';
}
export function library(view,firstDone=0){
 view.innerHTML=`<section class="academy-hero"><div><p class="eyebrow">FUTUREMINDS CODE LAB</p><h1>Find something<br>you want to build.</h1><p>Make pixel art, code a game, design a web page or automate a real task. You’ll write and run the code yourself.</p><a class="primary" href="#lesson-1">New to coding? Start with one line</a></div><svg viewBox="0 0 340 206" class="hero-art" aria-hidden="true"><rect x="17" y="26" width="306" height="162" rx="19" fill="#211940"/><path d="M18 64h305" stroke="#67558e"/><circle cx="38" cy="46" r="4" fill="#f69a8b"/><circle cx="54" cy="46" r="4" fill="#ffdb7c"/><circle cx="70" cy="46" r="4" fill="#99e3bf"/><path d="m52 106 29 17-29 17m42 1h34" fill="none" stroke="#c8b5ff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><g fill="#98e4bf"><rect x="209" y="84" width="25" height="25" rx="5"/><rect x="236" y="111" width="25" height="25" rx="5"/><rect x="182" y="111" width="25" height="25" rx="5"/><rect x="209" y="138" width="25" height="25" rx="5"/><rect x="209" y="111" width="25" height="25" rx="5" fill="#f8dd82"/></g></svg></section>
 ${resumeCard()}<section class="library" aria-labelledby="library-title"><div class="lib-heading"><div><p class="eyebrow">ALL BUILDS</p><h2 id="library-title">Pick your course</h2></div><div id="filters" class="filters" role="group" aria-label="Filter courses"><button class="secondary" type="button" data-filter="all" aria-pressed="true">Everyone</button>${Object.entries(badges).map(([k,v])=>`<button class="secondary" type="button" data-filter="${k}" aria-pressed="false">${v}</button>`).join('')}</div></div>
 <div class="course-search"><label for="course-search">Search courses</label><input id="course-search" type="search" maxlength="60" placeholder="Try games, HTML or art"><button type="button" class="secondary" id="clear-search">Clear</button></div>
 ${membership.restricted&&!membership.unlocked?`<aside class="resume-card"><div><strong>Try the first lesson free</strong><p>Full course access uses an adult or parent account.</p></div><a class="secondary" href="/codelabs/upgrade">View full access</a></aside>`:''}
 <p class="sr-only" id="course-count" aria-live="polite">5 courses</p><div class="track-grid" id="track-grid"></div></section>`;
 const grid=view.querySelector('#track-grid');
 const search=view.querySelector('#course-search');
 let currentFilter='all';
 const filter=()=>{
  const tokens=search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const visible=[first,...tracks].filter(t=>{
   const haystack=[t.title,t.topic,t.desc,t.level,...t.lessons.map(l=>l?.title||'')].join(' ').toLowerCase();
   return (currentFilter==='all'||t.audiences.includes(currentFilter))&&tokens.every(term=>haystack.includes(term));
  });
  view.querySelector('#course-count').textContent=visible.length+' courses';
  grid.innerHTML=visible.map(t=>{
   const completed=t.slug==='first'?firstDone:trackProgress(t);
   return `<article class="track-card ${t.theme}"><div class="track-top"><div class="track-mark" aria-hidden="true">${escape(t.mark)}</div><span>${t.lessons.length} lessons</span></div><p class="track-topic">${t.topic}</p><h3>${t.title}</h3><p class="track-desc">${t.desc}</p><p class="track-level">${labels(t.audiences)} · ${t.level}</p><div class="track-action"><a class="secondary" href="${t.slug==='first'?'#course':'#track-'+t.slug}" aria-label="Open ${t.title}">Open course</a>${completed?`<span>${completed} done</span>`:''}</div></article>`;
  }).join('')||'<p class="no-courses">No matching courses. Try a different search or choose Everyone.</p>';
 };
 view.querySelectorAll('[data-filter]').forEach(button=>button.onclick=()=>{
  currentFilter=button.dataset.filter;
  view.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  filter();
 });
 search.oninput=filter;
 view.querySelector('#clear-search').onclick=()=>{search.value='';filter();search.focus();};
 filter();
}
export function trackHome(view,slug){
 const t=bySlug.get(slug);if(!t)return false;
 view.innerHTML=`<header class="intro"><a href="#library">Course library</a><p class="eyebrow trail">${t.topic} · ${t.level}</p><h1>${t.title}</h1><p class="intro-copy">${t.desc}</p></header><section class="unit course-unit"><div><h2>Your project</h2><p>${t.project}</p><p class="course-progress">${trackProgress(t)} of ${t.lessons.length} complete</p><a class="primary" href="${href(slug,pick(t))}">${trackProgress(t)>0&&trackProgress(t)<t.lessons.length?'Continue course':'Start course'}</a></div><ol>${t.lessons.map((lesson,i)=>`<li><a href="${href(slug,i+1)}"><span class="lesson-num">${i+1}.</span><strong>${lesson.title}</strong><span class="status">${lesson.locked?'Members':done.has(slug+'-'+(i+1))?'Done':'Practice'}</span></a></li>`).join('')}</ol></section>`;
 return true;
}
function board(){
 return `<div id="pixel-board" class="pixel-board" role="group" aria-label="Eight-by-eight pixel board">${Array.from({length:64},(_,i)=>{const x=i%8+1,y=Math.floor(i/8)+1;return `<button type="button" class="pixel-cell" data-x="${x}" data-y="${y}" aria-label="Column ${x}, row ${y}" aria-pressed="${i===0}" tabindex="${i===0?'0':'-1'}"></button>`;}).join('')}</div>
 <div class="pixel-controls"><label for="pixel-color">Colour</label><select id="pixel-color">${Object.keys(colors).map(c=>`<option value="${c}">${c[0].toUpperCase()+c.slice(1)}</option>`).join('')}</select><button type="button" class="secondary" id="add-pixel">Add pixel code</button></div><p id="pixel-position" class="visual-note" aria-live="polite">Selected: column 1, row 1.</p>`;
}
const rover=()=>`<ol class="rover-board" id="rover-board" aria-label="Rover path">${Array.from({length:8},(_,i)=>`<li aria-label="Square ${i+1}"><span>${i+1}</span><b></b></li>`).join('')}</ol><p id="rover-position" class="visual-note" aria-live="polite">Rover starts at square 2. The target is square 8.</p><div class="row play-actions"><button type="button" class="secondary" id="rover-left">Left</button><button type="button" class="secondary" id="rover-right">Right</button><button type="button" class="plain" id="rover-reset">Reset rover</button></div>`;
function friendlyArgs(args){return args.map(a=>JSON.stringify(a)).join(', ');}
export function project(view,slug,n){
 const t=bySlug.get(slug), lesson=t?.lessons[n-1];if(!lesson)return false;
 const id=slug+'-'+n;
 if(lesson.locked){view.innerHTML=lockedLesson(lesson.title,'project-'+id,membership);return true;}
 rememberLesson('project-'+id);
 const next=n<t.lessons.length?href(slug,n+1):'#track-'+slug;
 const label=n<t.lessons.length?'Next lesson':'See course progress';
 const prev=n>1?`<a href="${href(slug,n-1)}">Previous lesson</a>`:'';
 const mode=t.mode;
 const numericFields=lesson.fn==='total'?['First item','Second item','Delivery']:lesson.fn==='report'?['Monday hours','Tuesday hours']:null;
 view.innerHTML=`<header class="intro project-head"><a href="#track-${slug}">${t.title}</a><p class="eyebrow trail">LESSON ${n} OF ${t.lessons.length} · ${t.topic}</p><h1>${lesson.title}</h1><p class="intro-copy">${escape(lesson.idea)}</p></header>
 <ol class="flow" aria-label="How to do this project"><li><span>1</span> Run the example</li><li><span>2</span> Change the code</li><li><span>3</span> Check your build</li></ol>
 <div class="work">
 <section class="edit-card" aria-labelledby="project-code-title"><header class="panel-top dark-top"><h2 id="project-code-title">Your code</h2><span class="file-name">${mode==='web'?'index.html':'main.js'}</span></header><div class="editor-wrap"><label class="sr-only" for="project-editor">Write ${mode==='web'?'HTML and CSS':'JavaScript'} here</label><textarea id="project-editor" rows="${Math.max(4,Math.min(9,lesson.starter.split('\n').length+1))}" maxlength="3200" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off"></textarea></div>
 <div class="editor-tools"><button class="primary" id="project-run" type="button">Run code</button><button class="dark-link" id="project-download" type="button">Save a copy</button><button class="dark-secondary" id="project-reset" type="button">Reset code</button></div><p class="draft-note" id="project-draft-note" role="status"></p></section>
 <section class="result-card visual-card" aria-labelledby="project-result-title"><header class="panel-top"><h2 id="project-result-title">${{pixel:'Your drawing',game:'Play your game',web:'Page preview',script:'Try the script'}[mode]}</h2><span class="output-icon" aria-hidden="true">&gt;_</span></header>
 ${mode==='pixel'?board():mode==='game'?rover():mode==='web'?'<div class="web-preview" id="web-preview"></div>':`<form id="project-cases" class="example-form"><label for="case">Test input</label><div class="row"><select id="case">${lesson.cases.map((c,i)=>`<option value="${i}">${escape(lesson.fn+'('+friendlyArgs(c.args)+')')}</option>`).join('')}</select><button class="secondary" type="submit">Try input</button></div></form>`}
 ${numericFields?`<details class="demo-input"><summary>Try your own numbers</summary><form id="custom-example">${numericFields.map((label,i)=>`<label>${label}<input type="number" min="0" max="1000000" step="any" required value="${lesson.cases[0].args[i]}"></label>`).join('')}<button class="secondary" type="submit">Run my example</button></form></details>`:''}
 <p class="visual-result" id="project-output" role="status">Press Run code to try the example.</p></section></div>
 <section class="challenge"><div class="challenge-title"><p class="eyebrow">YOUR TURN</p><h2>Try the challenge</h2></div><div><p class="goal">${escape(lesson.task)}</p><details><summary>Give me a hint</summary><p>${escape(lesson.hint)}</p></details><ul class="project-checks" id="project-checks" aria-live="polite"></ul><p class="learned-note" id="project-learned" hidden></p><div class="row"><button class="secondary" id="project-check" type="button">Check my build</button><a class="primary" id="project-next" href="${next}" ${done.has(id)?'':'hidden'}>${label}</a></div></div></section>
 <div class="lesson-foot">${prev}<a href="#track-${slug}">Course outline</a>${linkCopyUI()}<span id="project-complete" role="status">${done.has(id)?'Challenge complete':''}</span></div>`;
 const $=(x)=>view.querySelector('#'+x);
 const edit=$('project-editor'),output=$('project-output'), check=$('project-check'),run=$('project-run'),feedback=$('project-checks');
 let seq=0, selection=0, position=2, running=false;
 const cells=Array.from(view.querySelectorAll('.pixel-cell'));
 edit.value=drafts.read(id)??lesson.starter;
 const draftNote=()=>{$('project-draft-note').textContent=draftLabel(id);};
 draftNote();
 function show(text,tone=''){if(output.isConnected){output.textContent=text;output.className='visual-result '+tone;}}
 function display(list){
  if(!feedback.isConnected)return;
  feedback.replaceChildren(...list.map(({ok,label})=>{const li=document.createElement('li');li.className=ok?'pass':'retry';li.textContent=(ok?'Passed: ':'Keep trying: ')+label;return li;}));
  if(list.length&&list.every(x=>x.ok)){
   const saved=projectStore.finish(id);
   $('project-complete').textContent=saved?'Challenge complete':'Challenge complete in this tab. Progress couldn’t be saved.';
   $('project-learned').textContent='What you used: '+lesson.idea;$('project-learned').hidden=false;
   $('project-next').hidden=false;
  }
 }
 function renderDots(pixels){
  const painted=validPixels(pixels);
  cells.forEach((cell)=>{
   const {x,y}=cell.dataset;
   const color=painted.get(coord(x,y));
   cell.style.setProperty('--paint',color?colors[color]:'transparent');
   cell.setAttribute('aria-label','Column '+x+', row '+y+(color?', '+color:''));
  });
  return painted.size;
 }
 function select(i,focus){
  if(i<0||i>=cells.length)return;
  cells[selection].tabIndex=-1;cells[selection].setAttribute('aria-pressed','false');
  selection=i;const cell=cells[i];cell.tabIndex=0;cell.setAttribute('aria-pressed','true');
  $('pixel-position').textContent='Selected: column '+cell.dataset.x+', row '+cell.dataset.y+'.';
  if(focus)cell.focus();
 }
 if(mode==='pixel'){
  cells.forEach((b,i)=>{
   b.onclick=()=>select(i,false);
   b.onkeydown=(e)=>{
    const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-8,ArrowDown:8}[e.key];
    if(!delta)return;
    e.preventDefault();
    const col=i%8;if((delta===-1&&col===0)||(delta===1&&col===7))return;
    select(i+delta,true);
   };
  });
  $('add-pixel').onclick=()=>{
   const {x,y}=cells[selection].dataset,color=$('pixel-color').value;
   if(!Object.hasOwn(colors,color))return;
   const code=edit.value.trimEnd()+'\npixel('+x+', '+y+', "'+color+'");';
   if(code.length>3200){show('There is no room for another line. Delete a line first.','warn');return;}
   edit.value=code;changed();edit.focus();edit.setSelectionRange(code.length,code.length);edit.scrollTop=edit.scrollHeight;
   show('Pixel code added. Run it to see the new square.');
  };
 }
 function updateRover(){
  const nodes=Array.from(view.querySelectorAll('#rover-board li'));
  nodes.forEach((li,i)=>{
   const square=i+1, target=square===8, here=square===position;
   li.classList.toggle('target',target);li.classList.toggle('here',here);
   li.querySelector('b').textContent=here?'◆':target?'★':'';
   li.setAttribute('aria-label','Square '+square+(here?', rover':'')+(target?', target':''));
  });
  $('rover-position').textContent=position===8?'Target reached! Rover is at square 8.':'Rover is at square '+position+'. The target is square 8.';
 }
 if(mode==='game'){
  updateRover();
  $('rover-left').onclick=()=>execute('move','left');
  $('rover-right').onclick=()=>execute('move','right');
  $('rover-reset').onclick=()=>{cancelPending();position=2;updateRover();show('Rover reset to square 2.');};
 }
 function setBusy(busy){
  running=busy;run.disabled=check.disabled=busy;
  const submit=$('project-cases')?.querySelector('button');if(submit)submit.disabled=busy;
  if(mode==='game'){$('rover-left').disabled=busy;$('rover-right').disabled=busy;}
 }
 function cancelPending(){if(running){seq++;runner.cancel();setBusy(false);}}
 function changed(){
  const wasRunning=running;cancelPending();
  if(edit.value===lesson.starter)drafts.reset(id);else drafts.write(id,edit.value);
  draftNote();feedback.replaceChildren();$('project-learned').hidden=true;
  show(wasRunning?'Run stopped because the code changed. Run your latest version.':'Code changed. Run it to see what happens.');
 }
 edit.oninput=changed;
 edit.onkeydown=(e)=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();execute('run');}};
 $('project-download').onclick=()=>saveCodeCopy(edit.value,id,mode==='web'?'html':'js');
 $('project-reset').onclick=()=>{edit.value=lesson.starter;changed();show('Starter code restored.');edit.focus();};
 async function execute(action,direction='',customArgs=[]){
  if(running)return;
  const source=edit.value, call=++seq, old=position;
  if(!source.trim()){show('Add some code first.','warn');edit.focus();return;}
  if(action==='check'){feedback.replaceChildren();$('project-learned').hidden=true;}
  if(mode==='web'){
   const {box,facts}=buildWeb(source,document);
   $('web-preview').replaceChildren(box);
   show('Page preview updated.');
   if(action==='check')display(checkWeb(lesson,facts));
   return;
  }
  setBusy(true);show('Running your code…');
  const cases=mode==='pixel'?[{pixels:true}]:action==='check'?lesson.cases:mode==='game'?[{call:'move',args:[old,direction||'right']}]:action==='custom'?[{call:lesson.fn,args:customArgs}]:[lesson.cases[Number($('case').value)]];
  try{
   const results=await runner(source,cases);
   if(!edit.isConnected||call!==seq||source!==edit.value)return;
   const first=results[0]||{error:'No result came back. Try again.'};
   if(first.name||first.error){show(first.name?friendly(first)+' '+first.message:first.error,'warn');return;}
   if(mode==='pixel'){
    const count=renderDots(first.pixels);
    show(count===0?'No squares yet. Try adding a pixel line.':count+' painted '+(count===1?'square.':'squares.'),'success');
    if(action==='check')display(checkPixels(lesson,source,first.pixels));
   }else{
    if(action==='check'){
     const scored=score(lesson.cases,results.map(r=>r.name?{...r,error:friendly(r)}:r));
     show(scored.every(s=>s.ok)?'All test inputs worked.':'See which inputs need another try.',scored.every(s=>s.ok)?'success':'warn');
     display(scored);
    }else if(mode==='game'){
     if(!Number.isInteger(first.value)||first.value<1||first.value>8){show('Your code tried to leave the board. Return a square from 1 to 8.','warn');return;}
     position=first.value;updateRover();
     show(position===8?'You reached the target!':'Your code moved the rover to square '+position+'.','success');
    }else{
     show(first.value===undefined?'Your function didn’t return anything.':'Result: '+String(first.value),first.value===undefined?'warn':'success');
    }
   }
  }finally{if(edit.isConnected&&call===seq)setBusy(false);}
 }
 run.onclick=()=>execute('run');
 check.onclick=()=>execute('check');
 $('project-cases')?.addEventListener('submit',e=>{e.preventDefault();execute('run');});
 $('custom-example')?.addEventListener('submit',e=>{
  e.preventDefault();
  const args=Array.from(e.currentTarget.querySelectorAll('input'),i=>i.valueAsNumber);
  if(args.length!==numericFields.length||args.some(n=>!Number.isFinite(n)||n<0||n>1000000)){show('Enter a number from 0 to 1,000,000 in each box.','warn');return;}
  execute('custom','',args);
 });
 if(mode==='web'){
  $('web-preview').replaceChildren(buildWeb(edit.value,document).box);
 }
 return true;
}

export function projectProgress(){
 return `<section class="progress-card more-progress"><h2>Project courses</h2><p>${done.size} of 12 project lessons complete</p><progress max="12" value="${done.size}" aria-label="Project lessons completed"></progress><div class="track-progress-list">${tracks.map(t=>`<p><a href="#track-${t.slug}">${t.title}</a><span>${trackProgress(t)} / ${t.lessons.length}</span></p>`).join('')}</div>${done.size?'<button class="plain" type="button" id="reset-projects">Reset project progress</button>':''}<p id="projects-reset-note" role="status"></p></section>`;
}
