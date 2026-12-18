const say=(text)=>'console.log('+JSON.stringify(text)+');';
const lines=(...l)=>l.join('\n');
const out=(...expect)=>[{output:expect}];
const calls=(name,pairs)=>pairs.map(([args,value])=>({call:name,args,value}));
const l=(title,concept,goal,hint,start,solution,cases,steps)=>({title,concept,goal,hint,start,solution,cases,steps});
const botStart=lines('function reply(message) {','  if (message === "hello") {','    return "Hi, explorer!";','  }','  return "Try hello.";', '}','', 'console.log(reply("hello"));');
const botTwo=lines('function reply(message) {','  if (message === "hello") {','    return "Hi, explorer!";','  }','  if (message === "help") {','    return "Try hello or help.";', '  }','  return "I don\'t know that one.";', '}','', 'console.log(reply("help"));');

export const course=[
 {title:'Start here',subtitle:'Make the computer show something.',lessons:[
 l('Make the computer say hello','Your first line','Change Hi! to Hello! Then run it again.','Leave the quote marks in place. Change just the letters between them.',say('Hi!'),say('Hello!'),out('Hello!'),[
  'This is real JavaScript. Code is an instruction you give the computer.',
  'The words inside the quote marks are what you want the computer to show. Here the words are Hi!',
  'Press Run code. Look at the result, then change the words in the same editor.'
 ]),
 l('Show two messages','Order','Add a second line so the screen shows Ready! and then Go!','Use the same pattern. The new line goes below the first line.',say('Ready!'),lines(say('Ready!'),say('Go!')),out('Ready!','Go!'),[
  'The computer reads these instructions from the top down.',
  'One console.log line shows one line of output.',
  'Keep Ready! first. Write a new line below it to show Go!.'
 ]),
 l('Make a calculator','Numbers','Change the numbers so your code adds 4 and 6.','Write 4 + 6 inside the round brackets. Don’t put quote marks around the numbers.', 'console.log(2 + 3);','console.log(4 + 6);',out('10'),[
  'You can give the computer a sum instead of a message.',
  'There are no quote marks here. JavaScript adds the numbers and shows the result.',
  'Run 2 + 3 first. Which two numbers would make 10?'
 ]),
 l('Fix a broken line','Debugging','Fix the line so the computer can show Blast off!','The opening quote mark is there. Add the matching quote mark just after the exclamation point.','console.log("Blast off!);',say('Blast off!'),out('Blast off!'),[
  'Fixing mistakes in code is called debugging. Everyone does it.',
  'Look for a pair of quote marks: one before the words, one after them.',
  'Run the broken code to see what the computer says. Change one thing, then try again.'
 ])]},
 {title:'Remember and reuse',subtitle:'Store a value and use it again.',lessons:[
 l('Give a value a name','Variables','Change the planet in the first line to Mars. Leave the second line alone.','Replace Earth with Mars. Keep the quotes.',lines('const planet = "Earth";','console.log(planet);'),lines('const planet = "Mars";','console.log(planet);'),out('Mars'),[
  'Think of planet as a label for the word Earth. A named value is called a variable.',
  'const tells JavaScript to make that label. The equals sign puts a value there.',
  'The second line shows the value stored under planet. Change the stored word and run again.'
 ]),
 l('Join two bits of text','Putting text together','Change the pet to cat. Make the result say My pet is a cat.','Change the value on the first line. The space before the closing quote on the second line matters.',lines('const pet = "dog";','console.log("My pet is a " + pet);'),lines('const pet = "cat";','console.log("My pet is a " + pet);'),out('My pet is a cat'),[
  'When both sides are text, plus joins them instead of adding numbers.',
  'The first piece ends in a space. That keeps the words from touching.',
  'Change what pet stores and run the same second line again.'
 ]),
 l('Keep score','Changing a value','The score starts at 2. Change the second line to add 3 points.','Change only the number after the plus sign. The result should be 5.',lines('let score = 2;','score = score + 1;','console.log(score);'),lines('let score = 2;','score = score + 3;','console.log(score);'),out('5'),[
  'Use let when a value may change. A game score can go up.',
  'JavaScript works out score + 1 first, then puts that result back into score.',
  'Change how many points you earned. Run to check the new score.'
 ]),
 l('Make a reusable action','Functions and return','Change getSnack so it gives back the word popcorn.','Keep the function name. Change the word on the line that starts with return.',lines('function getSnack() {','  return "fruit";','}','console.log(getSnack());'),lines('function getSnack() {','  return "popcorn";','}','console.log(getSnack());'),calls('getSnack',[[[],'popcorn']]),[
  'A function is a group of instructions with a name you can use again.',
  'Writing the function does not run it. getSnack() tells JavaScript to use it.',
  'return hands a value back. console.log shows the value it got back.'
 ])]},
 {title:'Make decisions',subtitle:'Give a program input and choose what it does.',lessons:[
 l('Give a function something to use','Inputs','Change the function so it returns Hello, plus the name. For Ada, the reply should be “Hello, Ada” (no full stop).','Join "Hello, " and person with a plus sign. The space inside the quotes matters.',lines('function greet(person) {','  return "Hi, " + person;','}','console.log(greet("Ada"));'),lines('function greet(person) {','  return "Hello, " + person;','}','console.log(greet("Ada"));'),calls('greet',[[['Ada'],'Hello, Ada'],[['Sam'],'Hello, Sam']]),[
  'person is a placeholder. When we call greet("Ada"), JavaScript puts Ada in that spot.',
  'Call the same function with a different name and the reply changes.',
  'Change the greeting, not the name. Your code should work for any name.'
 ]),
 l('Make a choice','If','Make gate return Open for the word blue. Any other word should still give Closed.','Change the word after the three equals signs. Don’t change where the word goes in the test call.',lines('function gate(word) {','  if (word === "red") {','    return "Open";','  }','  return "Closed";','}','console.log(gate("blue"));'),lines('function gate(word) {','  if (word === "blue") {','    return "Open";','  }','  return "Closed";','}','console.log(gate("blue"));'),calls('gate',[[['blue'],'Open'],[['red'],'Closed']]),[
  'if means only do this when the test is true.',
  'Three equals signs ask whether the two values match exactly.',
  'When the words match, return gives back Open. Otherwise the function reaches Closed.'
 ]),
 l('Say what happens otherwise','Else','For a guest, return Green badge. For anyone else, return Grey badge.','The first colour goes inside if. The second colour goes inside else.',lines('function badge(role) {','  if (role === "guest") {','    return "Blue badge";','  } else {','    return "Red badge";','  }','}','console.log(badge("guest"));'),lines('function badge(role) {','  if (role === "guest") {','    return "Green badge";','  } else {','    return "Grey badge";','  }','}','console.log(badge("guest"));'),calls('badge',[[['guest'],'Green badge'],[['other'],'Grey badge']]),[
  'else means do this when the if test is false.',
  'Only one of the two routes runs. A guest gets one badge, everyone else gets the other.',
  'Change both replies. Try calling badge with a different role.'
 ]),
 l('Be forgiving about typing','Text tools','Finish tidy so HELLO and spaces around a word don’t stop it from matching.','Add .trim().toLowerCase() after word on the return line.',lines('function tidy(word) {','  return word;','}','console.log(tidy("  HELLO  "));'),lines('function tidy(word) {','  return word.trim().toLowerCase();','}','console.log(tidy("  HELLO  "));'),calls('tidy',[[['  HELLO  '],'hello'],[['  TICKET '],'ticket']]),[
  'Spaces and capital letters matter when JavaScript compares text.',
  'trim removes extra spaces at the two ends. toLowerCase turns capital letters into small ones.',
  'Do both jobs to word and return the cleaned-up text.'
 ])]},
 {title:'Build a coding project',subtitle:'Use what you learned to build and test a small bot.',lessons:[
 l('Make a list','Arrays','Make the second item in your list Saturn. Print that second item.','Change Mars to Saturn on the first line and leave [1] on the second line.',lines('const planets = ["Earth", "Mars"];','console.log(planets[1]);'),lines('const planets = ["Earth", "Saturn"];','console.log(planets[1]);'),out('Saturn'),[
  'Square brackets can hold a list. JavaScript calls this an array.',
  'JavaScript starts counting at zero: Earth is item 0 and Mars is item 1.',
  'The second line asks for item 1. Change the item it finds.'
 ]),
 l('Repeat without retyping','Loops','Add jump as a third item. Your loop should print walk, run and jump.', 'Inside the square brackets, put a comma after "run" and add "jump". Keep the loop.',lines('const moves = ["walk", "run"];','for (const move of moves) {','  console.log(move);','}'),lines('const moves = ["walk", "run", "jump"];','for (const move of moves) {','  console.log(move);','}'),out('walk','run','jump'),[
  'A loop repeats an instruction. This one does it for every item in moves.',
  'Each time around, move means the current item. The same line prints each item.',
  'Add one item to the list. You don’t need another console.log.'
 ]),
 l('Build your first chat reply','Project: two messages','Add a new if for help. Make it return Try hello or help. Unknown words should return I don’t know that one.','Copy the shape of the first if. Put the new if above the last return, or the function will finish too soon.',botStart,botTwo,calls('reply',[[['hello'],'Hi, explorer!'],[['help'],'Try hello or help.'],[['rain'],'I don\'t know that one.']]),[
  'This bot is a function with choices. It gets one message and gives back one reply.',
  'The first if knows hello. Add another if to teach it help.',
  'The last return is the backup reply. It runs only if none of the tests match.'
 ]),
 l('Finish and test your chatbot','Project: your own bot','Add a ticket reply: Tickets are at the desk. Make spaces and capital letters work. Keep the two earlier replies.', 'Start the function with message = message.trim().toLowerCase();. Then add an if for tickets above the backup reply.',botTwo,botTwo.replace('function reply(message) {','function reply(message) {\n  message = message.trim().toLowerCase();').replace('  return "I don\'t know that one.";','  if (message === "tickets") {\n    return "Tickets are at the desk.";\n  }\n  return "I don\'t know that one.";'),calls('reply',[[['  HELLO '],'Hi, explorer!'],[['help'],'Try hello or help.'],[['  TICKETS  '],'Tickets are at the desk.'],[['rain'],'I don\'t know that one.']]),[
  'You now have two working replies. Add another before the backup reply.',
  'Clean up the incoming text before any if checks. That lets the same rule handle TICKETS and tickets.',
  'Try a word you did not teach your bot. The backup should still work.'
 ])
 ]}
];
export const lessons=course.flatMap((unit,u)=>unit.lessons.map((lesson,i)=>({...lesson,id:u*4+i+1,unit:unit.title})));
