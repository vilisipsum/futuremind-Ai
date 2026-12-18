const j=(...l)=>l.join('\n');
const js=(title,idea,task,hint,starter,solution,fn,pairs)=>({title,idea,task,hint,starter,solution,fn,cases:pairs.map(([args,value])=>({call:fn,args,value}))});
const art=(title,idea,task,hint,starter,solution,points,loop=false)=>({title,idea,task,hint,starter,solution,points,loop});
const web=(title,idea,task,hint,starter,solution,webChecks)=>({title,idea,task,hint,starter,solution,webChecks});
const robot='<h1>Robot Club</h1>';
const box=robot+'\n<p>Bring one idea.</p>';
const move1=j('function move(position, direction) {','  return position + 1;','}');
const move2=j('function move(position, direction) {','  if (direction === "left") {','    return position - 1;','  }','  return position + 1;','}');
const move3=j('function move(position, direction) {','  let next = position + 1;','  if (direction === "left") {','    next = position - 1;','  }','  return Math.max(1, Math.min(8, next));','}');
export const tracks=[
 {slug:'pixels',mark:'▦',theme:'lilac',audiences:['kids','beginner'],level:'First-time coder',topic:'Creative coding · JavaScript',title:'Pixel Art Studio',desc:'Tap a square, add the code, then run it to paint your own picture.',project:'Make a rainbow strip on a pixel grid.',mode:'pixel',lessons:[
  art('Light up a square','A pixel is one tiny square. The code pixel(2, 2, "purple") says: column 2, row 2, use purple.','Paint column 3, row 2 yellow. Keep the purple square.','Tap square 3, 2. Pick Yellow, then press Add pixel code and Run code.','pixel(2, 2, "purple");',j('pixel(2, 2, "purple");','pixel(3, 2, "yellow");'),[[2,2,'purple'],[3,2,'yellow']]),
  art('Draw a tiny face','Each pixel instruction paints one square. Add more instructions to give the face two eyes and a mouth.','Add blue eyes at 3, 3 and 6, 3, and a pink mouth at 4, 5 and 5, 5.','The first number is the column. The second is the row. Use one line per square.','pixel(3, 3, "blue");',j('pixel(3, 3, "blue");','pixel(6, 3, "blue");','pixel(4, 5, "pink");','pixel(5, 5, "pink");'),[[3,3,'blue'],[6,3,'blue'],[4,5,'pink'],[5,5,'pink']]),
  art('Paint a rainbow strip','A loop repeats the line inside it. Here each turn gets the next colour from a list.','Put four colours in the list: red, yellow, green, blue. Run it and see a four-square strip.','Add "green" and "blue" inside the brackets. The loop already moves one square right after each colour.',j('const colors = ["red", "yellow"];','let column = 2;','for (const color of colors) {','  pixel(column, 4, color);','  column = column + 1;','}'),j('const colors = ["red", "yellow", "green", "blue"];','let column = 2;','for (const color of colors) {','  pixel(column, 4, color);','  column = column + 1;','}'),[[2,4,'red'],[3,4,'yellow'],[4,4,'green'],[5,4,'blue']],true)
 ]},
 {slug:'games',mark:'◈',theme:'mint',audiences:['kids','teens'],level:'Some JavaScript helps',topic:'Game coding · JavaScript',title:'Mini Game Lab',desc:'Write the rules for a rover, then test them with real game controls.',project:'Drive a rover to its target without leaving the board.',mode:'game',lessons:[
  js('Move a rover','The number called position is the square the rover is on. Your function returns the square it should move to.','Make the rover move two squares right each time.','Change the number after the + sign from 1 to 2.',move1,move1.replace('+ 1','+ 2'),'move',[[[2,'right'],4],[[5,'right'],7]]),
  js('Give it a reverse gear','The second input says which button was pressed. An if can choose what to do when that input is "left".','Make Left subtract 1 and Right add 1.','In the starter, fill in the left branch with return position - 1;. Leave the last line as it is.',j('function move(position, direction) {','  if (direction === "left") {','    return position;','  }','  return position + 1;','}'),move2,'move',[[[4,'left'],3],[[4,'right'],5]]),
  js('Stay on the board','The rover can only be on squares 1 to 8. Put a top limit and a bottom limit on the next position.','At square 1, Left should stay at 1. At square 8, Right should stay at 8. Other moves still work.','Math.min(8, next) caps it at 8. Wrap that inside Math.max(1, ...) to keep it above 0.',j('function move(position, direction) {','  let next = position + 1;','  if (direction === "left") {','    next = position - 1;','  }','  return next;','}'),move3,'move',[[[1,'left'],1],[[8,'right'],8],[[4,'left'],3],[[4,'right'],5]])
 ]},
 {slug:'web',mark:'< >',theme:'peach',audiences:['teens','adults','beginner'],level:'No experience needed',topic:'Web design · HTML & CSS',title:'Build a Web Page',desc:'Write a headline, give it colour, then turn it into a page for a club.',project:'Publish nothing yet; preview a complete club card in the lesson.',mode:'web',lessons:[
  web('Put a headline on the page','HTML tells a browser what each piece of content is. The h1 tags mark the main headline.','Change the main headline to Robot Club.','Change the words between <h1> and </h1>. Keep both tags.','<h1>My Club</h1>',robot,[['heading','Robot Club','Set the main heading to Robot Club.']]),
  web('Add a paragraph','The p tag is a paragraph. Put its opening tag before the words and its closing tag after them.','Keep Robot Club as the heading. Add a paragraph saying Bring one idea.','Add this below the heading: <p>Bring one idea.</p>',robot,box,[['heading','Robot Club','Keep the Robot Club heading.'],['paragraph','Bring one idea.','Add the paragraph under it.']]),
  web('Style your club card','HTML is the content. CSS changes how that content looks. A CSS rule starts with a selector like h1, then has a property like color.','Make the Robot Club heading purple and keep the paragraph.','Inside <style>, write h1 { color: purple; }.',box+'\n<style>\n  h1 { color: blue; }\n</style>',box+'\n<style>\n  h1 { color: purple; }\n</style>',[['heading','Robot Club','Keep the Robot Club heading.'],['paragraph','Bring one idea.','Keep the club paragraph.'],['color','purple','Set the heading colour to purple.']])
 ]},
 {slug:'daily',mark:'Σ',theme:'sky',audiences:['adults','teens'],level:'Practice after First Lines',topic:'Useful scripts · JavaScript',title:'Automate Everyday Tasks',desc:'Calculate totals, count completed tasks, and build a small time report.',project:'Reuse a time report with your own example values.',mode:'script',lessons:[
  js('Calculate a receipt total','A function can repeat the same calculation for different inputs. Here item1 and item2 are prices, and delivery is the extra charge.','Return both item prices plus delivery. Use the test inputs to try different numbers.','Add all three values with +. Don’t hard-code the result.',j('function total(item1, item2, delivery) {','  return item1 + item2;','}'),j('function total(item1, item2, delivery) {','  return item1 + item2 + delivery;','}'),'total',[[[120,80,20],220],[[45,25,0],70],[[60,85,15],160]]),
  js('Count completed tasks','A list can have many items. Loop through the list, and add 1 only when an item is marked done.','Count the “done” entries. Leave “todo” entries out.','Inside the loop, check if (task === "done"), then increase count there.',j('function countDone(tasks) {','  let count = 0;','  for (const task of tasks) {','    count = count + 1;','  }','  return count;','}'),j('function countDone(tasks) {','  let count = 0;','  for (const task of tasks) {','    if (task === "done") {','      count = count + 1;','    }','  }','  return count;','}'),'countDone',[[[['done','todo','done']],2],[[['todo']],0],[[[]],0]]),
  js('Build a weekly time report','Your script can return text as well as numbers. Join a short label to a sum to make a clear report.','Add both hour values and return a report like “Total hours: 7”.','Keep the brackets around mon + tue so JavaScript adds the two numbers before it joins the text.',j('function report(mon, tue) {','  return "Total hours: " + mon;','}'),j('function report(mon, tue) {','  return "Total hours: " + (mon + tue);','}'),'report',[[[3,4],'Total hours: 7'],[[2.5,6],'Total hours: 8.5'],[[0,3],'Total hours: 3']])
 ]}
];
export const bySlug=new Map(tracks.map(track=>[track.slug,track]));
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
