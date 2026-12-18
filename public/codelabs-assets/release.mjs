export function linkCopyUI(){
 return '<div class="link-copy"><button type="button" class="plain" data-copy-lesson>Copy lesson link</button><input hidden readonly aria-label="Lesson link to copy"><span class="copy-status" role="status"></span></div>';
}
export function connectLinkCopy(view){
 const button=view.querySelector('[data-copy-lesson]');
 if(!button)return;
 const wrapper=button.parentElement,input=wrapper.querySelector('input'),note=wrapper.querySelector('.copy-status');
 button.onclick=async()=>{
  const link=new URL(location.pathname+location.hash,location.origin).href;
  try{
   await navigator.clipboard.writeText(link);
   if(note.isConnected)note.textContent='Lesson link copied.';
  }catch{
   input.value=link;input.hidden=false;input.focus();input.select();
   note.textContent='Copy the selected link. It does not include your code or progress.';
  }
 };
}

export function lockedLesson(title,section,access){
 const safeTitle=String(title).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const action=access.signedIn?'View full access':'Create an adult account or sign in';
 const href=(access.signedIn?'/codelabs/upgrade':'/codelabs/signup')+'?next='+encodeURIComponent(section);
 return `<header class="intro"><p class="eyebrow">FULL ACCESS LESSON</p><h1>${safeTitle}</h1><p class="intro-copy">${access.unavailable?'We couldn’t check your access. Try reloading in a moment.':'This lesson is part of the full CodeLabs library. An adult or a parent manages access.'}</p></header><section class="progress-card"><h2>Continue learning</h2><div class="row"><a class="primary" href="${href}">${action}</a><a class="secondary" href="#lesson-1">Try the free lesson</a><a href="#library">Course library</a></div></section>`;
}
