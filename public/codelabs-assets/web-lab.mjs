const tags=new Set(['h1','h2','p','strong','em','main','section','article','ul','li','span','div','small']);
const discard=new Set(['script','style','iframe','object','embed','link','img','svg','math','video','audio','form','base','meta']);
const cssProps=new Set(['color','background-color','padding','margin','font-size','border-radius','text-align']);
const cssColor=/^(?:#[0-9a-f]{3}|#[0-9a-f]{6}|purple|blue|green|red|black|white|yellow|pink|orange|navy|teal|gray|grey|rebeccapurple)$/i;
const cssSize=/^(?:0|[1-9]\d?px)$/;
export function parseStyles(css){
 const rules=[];
 for(const chunk of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)){
  const selector=chunk[1].trim().toLowerCase();
  if(!tags.has(selector))continue;
  for(const item of chunk[2].split(';')){
   const colon=item.indexOf(':');
   if(colon<0)continue;
   const prop=item.slice(0,colon).trim().toLowerCase(), value=item.slice(colon+1).trim().toLowerCase();
   if(!cssProps.has(prop))continue;
   const ok=prop.endsWith('color')?cssColor.test(value):prop==='text-align'?/^(?:left|right|center)$/.test(value):cssSize.test(value);
   if(ok)rules.push({selector,prop,value});
  }
 }
 return rules;
}
// Parse in an inert template. Rebuild only teaching tags, text, and allowlisted styles.
export function buildWeb(source,document){
 const template=document.createElement('template');
 template.innerHTML=source.slice(0,3200);
 const parsed=template.content;
 const css=parseStyles([...parsed.querySelectorAll('style')].map(el=>el.textContent).join('\n'));
 const box=document.createElement('div');
 box.className='mini-page';
 const copy=(node,parent)=>{
  if(node.nodeType===3){parent.append(document.createTextNode(node.data));return;}
  if(node.nodeType!==1)return;
  const name=node.localName.toLowerCase();
  if(discard.has(name))return;
  if(!tags.has(name)){
   for(const child of node.childNodes)copy(child,parent);
   return;
  }
  const next=document.createElement(name);
  parent.append(next);
  for(const child of node.childNodes)copy(child,next);
 };
 for(const node of parsed.childNodes)copy(node,box);
 for(const {selector,prop,value} of css)for(const node of box.querySelectorAll(selector))node.style.setProperty(prop,value);
 const facts={heading:box.querySelector('h1')?.textContent.trim(),paragraph:box.querySelector('p')?.textContent.trim(),color:box.querySelector('h1')?.style.color};
 return {box,facts};
}
export const checkWeb=(lesson,facts)=>lesson.webChecks.map(([key,value,label])=>({ok:facts[key]===value,label}));
