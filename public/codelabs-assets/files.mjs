const supported=new Set(['js','html']);
export function exportName(section, extension){
 const slug=String(section).replace(/[^a-z0-9-]/gi,'').slice(0,40).toLowerCase()||'lesson';
 return 'futureminds-'+slug+'.'+(supported.has(extension)?extension:'txt');
}
export function saveCodeCopy(source,section,extension){
 const url=URL.createObjectURL(new Blob([source],{type:'text/plain;charset=utf-8'}));
 const anchor=document.createElement('a');
 anchor.href=url;anchor.download=exportName(section,extension);
 document.body.append(anchor);anchor.click();anchor.remove();
 setTimeout(()=>URL.revokeObjectURL(url),3000);
}
