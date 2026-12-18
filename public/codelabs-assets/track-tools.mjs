export const colors={purple:'#9357ea',yellow:'#ffd44e',blue:'#4c8cf2',pink:'#f26ca9',red:'#e95856',green:'#39b879',orange:'#fa9955'};
export const coord=(x,y)=>x+','+y;
export function validPixels(dots){
 const result=new Map();
 if(!Array.isArray(dots))return result;
 for(const dot of dots.slice(0,128)){
  if(!Array.isArray(dot))continue;
  const [x,y,color]=dot;
  if(Number.isInteger(x)&&Number.isInteger(y)&&x>=1&&x<=8&&y>=1&&y<=8&&Object.hasOwn(colors,color))result.set(coord(x,y),color);
 }
 return result;
}
export function checkPixels(lesson,source,painted){
 const dots=validPixels(painted);
 const checks=lesson.points.map(([x,y,c])=>({ok:dots.get(coord(x,y))===c,label:'Column '+x+', row '+y+' is '+c+'.'}));
 if(lesson.loop)checks.push({ok:/\bfor\s*\(/.test(source.replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*/g,'')),label:'A loop draws the strip.'});
 return checks;
}
