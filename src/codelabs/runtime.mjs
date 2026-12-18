// Browser-only learning interpreter. Syntax is parsed, never executed as native JS.
import { parse } from 'acorn';

const MAX_SOURCE = 3200, MAX_TOKENS = 700, MAX_DEPTH = 48, MAX_NODES = 512;
const MAX_STEPS = 5000, MAX_TEXT = 1600, MAX_LIST = 64;
const colours = new Set(['purple','yellow','blue','pink','red','green','orange']);
const RESERVED = new Set(['console','Math','pixel','undefined']);
const STEP_MESSAGE = 'Your program took too many steps. Try a shorter loop or fewer instructions.';
const supported = new Set([
  'Program','BlockStatement','ExpressionStatement','EmptyStatement','VariableDeclaration','VariableDeclarator',
  'FunctionDeclaration','ReturnStatement','IfStatement','ForOfStatement','ForStatement','WhileStatement',
  'Identifier','Literal','ArrayExpression','MemberExpression','CallExpression','BinaryExpression','LogicalExpression',
  'UnaryExpression','UpdateExpression','AssignmentExpression','ConditionalExpression'
]);

class LessonError extends Error {}
const issue = (message, node) => {
  const line = node?.loc?.start.line;
  throw new LessonError(line ? 'Line '+line+': '+message : message);
};
const num = (x,n) => {
  if (typeof x !== 'number' || !Number.isFinite(x)) issue('Use a number here.',n);
  return x;
};
const bounded = (x,n) => {
  if (typeof x === 'string' && x.length > MAX_TEXT) issue('That text is too long for a lesson.',n);
  if (typeof x === 'number' && !Number.isFinite(x)) issue('That number is outside the supported range.',n);
  return x;
};
function externalValue(x, depth=0) {
  if (x === undefined || x === null || typeof x === 'boolean' || typeof x === 'string' || typeof x === 'number') return bounded(x);
  if (depth >= 2 || !Array.isArray(x) || x.length > MAX_LIST) issue('That input is not supported here.');
  // Input is controlled by the lesson. Still clone it so learner values cannot refer to the host's data.
  return Array.from(x, item => externalValue(item, depth+1));
}
function nameOf(n) {
  if (n?.type !== 'Identifier') issue('Use a simple variable name here.',n);
  return n.name;
}
function inspect(root) {
  const queue = [[root,0]];
  let count=0;
  while (queue.length) {
    const [node,d]=queue.pop();
    if (++count>MAX_NODES || d>MAX_DEPTH) issue('This program is too complex for one lesson.', node);
    if (!supported.has(node.type)) issue('This lesson runner does not support '+node.type.replace(/([a-z])([A-Z])/g,'$1 $2').toLowerCase()+'.',node);
    if (node.type==='Literal'&&(node.regex||node.bigint!==undefined)) issue('Use a number, words in quotes, true, false, or null.',node);
    if ((node.type==='CallExpression'||node.type==='MemberExpression')&&node.optional) issue('Optional chaining is not supported in these lessons.',node);
    if (node.type==='ForOfStatement'&&node.await) issue('Use a regular for…of loop here.',node);
    for (const k of Object.keys(node)) {
      if (k==='loc'||k==='start'||k==='end') continue;
      const v=node[k];
      if (Array.isArray(v)){for (const item of v) if(item&&typeof item.type==='string') queue.push([item,d+1]);}
      else if(v&&typeof v.type==='string')queue.push([v,d+1]);
    }
  }
}
function makeEnv(parent=null){return {parent,vars:new Map(),fns:new Map()};}
function lookup(env,name,group) {
  for (let scope=env;scope;scope=scope.parent) {
    const namespace=group==='fns'?scope.fns:scope.vars;
    if(namespace.has(name))return namespace.get(name);
    if((group==='fns'?scope.vars:scope.fns).has(name))break;
  }
}
function declare(env,name,value,mutable,n){
  if(RESERVED.has(name))issue('Choose a name other than '+name+'.',n);
  if(env.vars.has(name)||env.fns.has(name))issue('That name is already in use here.',n);
  env.vars.set(name,{value,mutable});
}
function format(value){
  if(Array.isArray(value))return JSON.stringify(value);
  return String(value);
}
export function interpret(source,example={}){
  const logs=[],pixels=[];
  try {
    if(typeof source!=='string'||source.length>MAX_SOURCE)issue('Use no more than '+MAX_SOURCE+' characters.');
    let tokens=0, root;
    try {
      root=parse(source,{ecmaVersion:2022,sourceType:'module',locations:true,onToken(){
        if(++tokens>MAX_TOKENS)issue('This program has too many instructions for one lesson.');
      }});
    } catch(e) {
      if(e instanceof LessonError)throw e;
      const line=e.loc?.line;
      issue((line?'Line '+line+': ':'')+'Check your JavaScript syntax. '+(e instanceof RangeError?'Try a shorter expression.':String(e.message).slice(0,180)));
    }
    inspect(root);
    let steps=0;
    const tick=(n)=>{if(++steps>MAX_STEPS)issue(STEP_MESSAGE,n);};
    const global=makeEnv();
    const checkArgs=(args,max,n)=>{if(args.length>max)issue('Use fewer inputs here.',n);};
    function binary(op,l,r,n) {
      switch(op){
        case '===':return l===r;
        case '!==':return l!==r;
        case '+': {
          if(typeof l==='string'||typeof r==='string') {
            if(Array.isArray(l)||Array.isArray(r))issue('Join words or numbers here, not lists.',n);
            return bounded(String(l)+String(r),n);
          }
          return bounded(num(l,n)+num(r,n),n);
        }
        case '-':return bounded(num(l,n)-num(r,n),n);
        case '*':return bounded(num(l,n)*num(r,n),n);
        case '/':return bounded(num(l,n)/num(r,n),n);
        case '%':return bounded(num(l,n)%num(r,n),n);
        case '<':case '<=':case '>':case '>=': {
          if(typeof l!=='string'||typeof r!=='string'){num(l,n);num(r,n);}
          return op==='<'?l<r:op==='<='?l<=r:op==='>'?l>r:l>=r;
        }
        default:issue('Use an operator taught in these lessons, such as + or ===.',n);
      }
    }
    function invoke(fn,args,depth,n){
      if(!fn)issue('That function has not been defined.',n);
      if(depth>=16)issue('That function calls itself too many times.',n);
      const env=makeEnv(fn.env);
      fn.params.forEach((p,i)=>declare(env,nameOf(p),args[i],true,p));
      return block(fn.body.body,env,depth+1)?.value;
    }
    function call(node,env,depth){
      const callee=node.callee;
      checkArgs(node.arguments,16,node);
      const args=node.arguments.map(a=>expr(a,env,depth));
      if(callee.type==='Identifier'){
        if(callee.name==='pixel'){
          if(example?.pixels!==true)issue('pixel() is available in the drawing lessons.',node);
          const [x,y,c]=args;
          if(args.length!==3||!Number.isInteger(x)||!Number.isInteger(y)||x<1||x>8||y<1||y>8)issue('Pick a column and row between 1 and 8.',node);
          if(!colours.has(c))issue('Try a colour from the colour picker.',node);
          if(pixels.length>=128)issue('Use fewer than 129 pixel instructions.',node);
          pixels.push([x,y,c]);
          return;
        }
        return invoke(lookup(env,callee.name,'fns'),args,depth,node);
      }
      if(callee.type!=='MemberExpression'||callee.computed)issue('Call a named function or an example method from the lesson.',node);
      const method=nameOf(callee.property);
      const receiver=callee.object;
      if(receiver.type==='Identifier'&&receiver.name==='console'&&method==='log'){
        if(logs.length>=24)issue('Use fewer than 25 output lines.',node);
        logs.push(args.map(format).join(' ').slice(0,300));
        return;
      }
      if(receiver.type==='Identifier'&&receiver.name==='Math'&&(method==='min'||method==='max')){
        if(args.length<1)issue('Give Math.'+method+' at least one number.',node);
        const nums=args.map(x=>num(x,node));
        return method==='min'?Math.min(...nums):Math.max(...nums);
      }
      if(method==='trim'||method==='toLowerCase'||method==='toUpperCase'){
        if(args.length)issue('This text method does not need inputs.',node);
        const text=expr(receiver,env,depth);
        if(typeof text!=='string')issue('Use this method on words in quotes.',node);
        return bounded(method==='trim'?text.trim():method==='toLowerCase'?text.toLowerCase():text.toUpperCase(),node);
      }
      issue('This method is not available in the lesson runner.',node);
    }
    function expr(n,env,depth){
      tick(n);
      switch(n.type){
        case 'Literal':return bounded(n.value,n);
        case 'Identifier': {
          if(n.name==='undefined')return;
          const v=lookup(env,n.name,'vars');
          if(!v)issue('The name '+n.name+' has not been defined.',n);
          return v.value;
        }
        case 'ArrayExpression':
          if(n.elements.length>MAX_LIST)issue('Use a shorter list.',n);
          return n.elements.map(el=>{const item=el?expr(el,env,depth):undefined;if(Array.isArray(item))issue('Use one flat list in this lesson.',n);return item;});
        case 'MemberExpression': {
          const object=expr(n.object,env,depth);
          if(!Array.isArray(object)&&typeof object!=='string')issue('Use a list or text here.',n);
          if(!n.computed&&nameOf(n.property)==='length')return object.length;
          if(n.computed){
            const index=expr(n.property,env,depth);
            if(!Number.isInteger(index)||index<0)issue('Use a whole number to pick an item.',n);
            return index<object.length?object[index]:undefined;
          }
          issue('Use .length or a numbered item such as list[0].',n);
          break;
        }
        case 'CallExpression':return call(n,env,depth);
        case 'BinaryExpression':return binary(n.operator,expr(n.left,env,depth),expr(n.right,env,depth),n);
        case 'LogicalExpression':{
          const l=expr(n.left,env,depth);
          if(n.operator==='&&')return l?expr(n.right,env,depth):l;
          if(n.operator==='||')return l?l:expr(n.right,env,depth);
          if(n.operator==='??')return l==null?expr(n.right,env,depth):l;
          issue('Use && or || to combine tests.',n);
          break;
        }
        case 'ConditionalExpression':return expr(expr(n.test,env,depth)?n.consequent:n.alternate,env,depth);
        case 'UnaryExpression':{
          const v=expr(n.argument,env,depth);
          if(n.operator==='!')return !v;
          if(n.operator==='-'||n.operator==='+')return n.operator==='-'?-num(v,n):num(v,n);
          issue('This operation is not available in the lesson runner.',n);
          break;
        }
        case 'AssignmentExpression':case 'UpdateExpression': {
          const update=n.type==='UpdateExpression';
          const name=nameOf(update?n.argument:n.left);
          const variable=lookup(env,name,'vars');
          if(!variable)issue('Name the variable before changing it.',n);
          if(!variable.mutable)issue('Use let if you want to change a variable.',n);
          const previous=variable.value;
          if(update){
            const op=n.operator==='++'?'+':'-';
            variable.value=binary(op,num(previous,n),1,n);
            return n.prefix?variable.value:previous;
          }
          const right=expr(n.right,env,depth);
          variable.value=n.operator==='='?right:binary(n.operator.slice(0,-1),previous,right,n);
          return variable.value;
        }
        default:issue('This expression is not available in the lesson runner.',n);
      }
    }
    function block(body,env,depth){
      for(const n of body) {
        tick(n);
        if(n.type!=='FunctionDeclaration')continue;
        const name=nameOf(n.id);
        if(n.async||n.generator)issue('Use a regular function in this lesson.',n);
        if(RESERVED.has(name)||env.vars.has(name)||env.fns.has(name))issue('Choose a different name for this function.',n);
        checkArgs(n.params,12,n);
        n.params.forEach(nameOf);
        env.fns.set(name,{env,params:n.params,body:n.body});
      }
      for(const n of body)if(n.type!=='FunctionDeclaration'){
        const result=stmt(n,env,depth);
        if(result)return result;
      }
    }
    function stmt(n,env,depth){
      tick(n);
      switch(n.type){
        case 'EmptyStatement':return;
        case 'BlockStatement':return block(n.body,makeEnv(env),depth);
        case 'ExpressionStatement':expr(n.expression,env,depth);return;
        case 'VariableDeclaration':
          if(n.kind!=='let'&&n.kind!=='const')issue('Declare variables with let or const.',n);
          for(const item of n.declarations)declare(env,nameOf(item.id),item.init?expr(item.init,env,depth):undefined,n.kind==='let',n);
          return;
        case 'IfStatement':{
          const branch=expr(n.test,env,depth)?n.consequent:n.alternate;
          if(branch)return stmt(branch,env,depth);
          return;
        }
        case 'ReturnStatement':return {value:n.argument?expr(n.argument,env,depth):undefined};
        case 'ForOfStatement':{
          if(n.left.type!=='VariableDeclaration'||n.left.declarations.length!==1||!['let','const'].includes(n.left.kind))issue('Start this loop with for (const item of list).',n);
          const values=expr(n.right,env,depth);
          if(!Array.isArray(values))issue('Use a list after of in this loop.',n);
          for(const value of values){
            tick(n);
            const scope=makeEnv(env);
            declare(scope,nameOf(n.left.declarations[0].id),value,n.left.kind==='let',n);
            const returned=stmt(n.body,scope,depth);
            if(returned)return returned;
          }return;
        }
        case 'ForStatement':case 'WhileStatement': {
          const scope=makeEnv(env);
          const loop=n.type==='ForStatement';
          if(loop&&n.init){if(n.init.type==='VariableDeclaration')stmt(n.init,scope,depth);else expr(n.init,scope,depth);}
          while(!n.test||expr(n.test,scope,depth)){
            tick(n);
            const result=stmt(n.body,scope,depth);
            if(result)return result;
            if(loop&&n.update)expr(n.update,scope,depth);
          }
          return;
        }
        default:issue('This instruction is not available in the lesson runner.',n);
      }
    }
    block(root.body,global,0);
    const args=example?.args===undefined?[]:externalValue(example.args);
    if(!Array.isArray(args)||args.length>16)issue('This test has too many inputs.');
    const value=example?.call===undefined?undefined:invoke(lookup(global,example.call,'fns'),args,0);
    return {logs,pixels,value:typeof value==='string'?value.slice(0,300):Array.isArray(value)?'[Not a simple value]':value};
  } catch(e) {
    const error=e instanceof LessonError?e.message:'The lesson runner could not read this program. Try a shorter example.';
    return {logs,pixels,value:undefined,name:'LessonError',message:error,error};
  }
}
