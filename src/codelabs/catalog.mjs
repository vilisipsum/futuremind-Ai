import {course as original} from "./course-data.mjs";
import {tracks as projects} from "./track-data.mjs";
const omitSolution=(lesson)=>{const copy={...lesson};delete copy.solution;return copy;};
const meta=({title,concept})=>({title,concept,locked:true});
const metaProject=({title})=>({title,locked:true});
export function buildCatalog(mode,member){
 const restricted=mode==="paid"||mode==="preview";
 const full=!restricted||member.paid===true;
 const membership={restricted,signedIn:Boolean(member.user),unlocked:full,unavailable:member.unavailable===true};
 const course=original.map((unit,u)=>({...unit,lessons:unit.lessons.map((l,i)=>full||(u===0&&i===0)?omitSolution(l):meta(l))}));
 const lessons=course.flatMap((unit,u)=>unit.lessons.map((l,i)=>({...l,id:4*u+i+1,unit:unit.title})));
 const tracks=projects.map(t=>({...t,lessons:t.lessons.map(l=>full?omitSolution(l):metaProject(l))}));
 return {course,lessons,tracks,membership};
}
