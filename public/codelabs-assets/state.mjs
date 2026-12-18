export const firstKey='futureminds-first-lines-v1';
export const projectsKey='futureminds-project-courses-v1';
const activeKey='futureminds-resume-v1';
const draftPrefix='futureminds-draft-v1:';
export const MAX_SOURCE=3200;
export const safeSection=(s)=>/^(?:lesson-(?:[1-9]|1[0-6])|project-(?:pixels|games|web|daily)-[1-3])$/.test(s);
const safeDraftKey=(s)=>/^(?:first-(?:[1-9]|1[0-6])|(?:pixels|games|web|daily)-[1-3])$/.test(s);
const session=()=>window.sessionStorage;
const local=()=>window.localStorage;

export function createProgress(key,isValid,getStorage=local){
 const values=new Set(),pending=new Set();
 let available=true, pendingReset=false;
 const replace=(next)=>{values.clear();for(const n of next)values.add(n);};
 function refresh(){
  try{
   const raw=getStorage().getItem(key);
   let list=[];
   if(raw!==null){try{list=JSON.parse(raw);}catch{list=[];}}
   const saved=Array.isArray(list)?list.filter(isValid):[];
   replace([...(pendingReset?[]:saved),...pending]);
   return true;
  }catch{available=false;return false;}
 }
 function persist(){
  try{
   getStorage().setItem(key,JSON.stringify([...values]));
   pending.clear();pendingReset=false;available=true;return true;
  }catch{available=false;return false;}
 }
 refresh();
 return Object.freeze({
  values,
  refresh,
  saved:()=>available,
  finish(id){
   if(!isValid(id))return false;
   refresh();pending.add(id);values.add(id);
   return persist();
  },
  clear(){ pendingReset=true;pending.clear();values.clear();return persist(); }
 });
}

export function createDrafts(getStorage=session){
 const cache=new Map();
 const unsaved=new Set();
 function write(key,code){
  if(!safeDraftKey(key)||(code!==null&&(typeof code!=='string'||code.length>MAX_SOURCE)))return false;
  cache.set(key,code);
  try{
   const store=getStorage();
   if(code===null)store.removeItem(draftPrefix+key);else store.setItem(draftPrefix+key,code);
   unsaved.delete(key);return true;
  }catch{unsaved.add(key);return false;}
 }
 return Object.freeze({
  read(key){
   if(!safeDraftKey(key))return null;
   if(cache.has(key))return cache.get(key);
   try{
    const found=getStorage().getItem(draftPrefix+key);
    if(found!==null&&found.length<=MAX_SOURCE){cache.set(key,found);return found;}
   }catch{unsaved.add(key);}
   return null;
  },
  autosaved:key=>!unsaved.has(key),
  write,
  reset:key=>write(key,null)
 });
}
export const drafts=createDrafts();
export function resumeLesson(){try{const r=local().getItem(activeKey)||'';return safeSection(r)?r:'';}catch{return '';}}
export function recordLesson(r){if(safeSection(r))try{local().setItem(activeKey,r);}catch{}}
export function draftLabel(key){
 return drafts.autosaved(key)?'Draft stays in this tab, even after reload.':'Draft stays in memory only. Reloading will lose new edits.';
}
