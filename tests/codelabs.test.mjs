import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { interpret } from "../src/codelabs/runtime.mjs";
import { lessons } from "../src/codelabs/course-data.mjs";
import { checkPixels } from "../public/codelabs-assets/track-tools.mjs";
import { tracks } from "../src/codelabs/track-data.mjs";
import { score } from "../public/codelabs-assets/engine.mjs";
import { parseStyles, checkWeb } from "../public/codelabs-assets/web-lab.mjs";
import { createDrafts, createProgress } from "../public/codelabs-assets/state.mjs";

for (const lesson of lessons) {
  test("First Lines: "+lesson.title, () => {
    for (const [source, expected] of [[lesson.start,false],[lesson.solution,true]]) {
      const result = lesson.cases.map(c => interpret(source,c));
      assert.equal(score(lesson.cases,result).every(x=>x.ok),expected,JSON.stringify(result));
    }
  });
}
for (const track of tracks) for (const lesson of track.lessons) {
  test(track.title+": "+lesson.title, () => {
    for (const [source,expected] of [[lesson.starter,false],[lesson.solution,true]]) {
      let check;
      if (track.mode==="pixel") {
        const result=interpret(source,{pixels:true});
        assert.equal(result.error,undefined);
        check=checkPixels(lesson,source,result.pixels);
      } else if (track.mode==="web") {
        const get=(name)=>source.match(new RegExp("<"+name+">([^<]*)</"+name+">"))?.[1];
        check=checkWeb(lesson,{heading:get("h1"),paragraph:get("p"),color:parseStyles(get("style")||"").find(r=>r.prop==="color")?.value});
      } else {
        check=score(lesson.cases,lesson.cases.map(c=>interpret(source,c)));
      }
      assert.equal(check.every(x=>x.ok),expected,JSON.stringify(check));
    }
  });
}
test("unsupported advanced syntax and source limits return an error", () => {
  assert(interpret("class Example {}").error);
  assert(interpret("x".repeat(3201)).error);
  assert(interpret("function count() { return count(); } count();").error);
});
test("example inputs are evaluated as data, and the compile path has no dynamic evaluator", () => {
  const result=interpret("function total(a,b,c){return a+b+c;}",{call:"total",args:[120,80,35]});
  assert.equal(result.value,235);
  const source=readFileSync(new URL("../src/codelabs/runtime.mjs",import.meta.url),"utf8");
  assert.doesNotMatch(source,/\beval\s*\(|\bnew\s+Function\b/);
});
test("browser progress and draft reset are separate", () => {
  const map=new Map(),store={getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k)};
  const progress=createProgress("test-progress",x=>x===1,()=>store);
  const drafts=createDrafts(()=>store);
  assert(progress.finish(1));
  assert(drafts.write("first-1",'console.log("Hello!");'));
  assert(drafts.reset("first-1"));
  assert(progress.values.has(1));
});
test("shipping route has canonical metadata and no network permissions for lesson code",()=>{
  const route=readFileSync(new URL("../src/app/codelabs/route.ts",import.meta.url),"utf8");
  assert.match(route,/new URL\("\/codelabs", SITE_CONFIG\.siteUrl\)/);
  assert.match(route,/connect-src 'none'/);
  assert.doesNotMatch(route,/eval|unsafe-inline|unsafe-eval/);
  assert.match(route,/worker-src 'self'/);
});
