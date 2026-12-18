import test from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { buildCatalog } from "../src/codelabs/catalog.mjs";
import { config, readMember, pendingIdentity, readPending, readPaidEvent, checkoutHost, readCookie, sessionCookies, sameOrigin, startCheckout, grantPaid, sendCode, verifyCode } from "../src/codelabs/membership.mjs";
import { signupView, upgradeView } from "../src/codelabs/membership-ui.mjs";
const env={CODELABS_ACCESS_MODE:"preview",CODELABS_SUPABASE_URL:"https://example.supabase.co",CODELABS_SUPABASE_ANON_KEY:"fixture-key",CODELABS_SUPABASE_SERVICE_KEY:"fixture-admin",CODELABS_ONE_TIME_PRICE_PAISE:"199900",CODELABS_PAYMENT_MODE:"test",CODELABS_RAZORPAY_KEY_ID:"rzp_test_fixture",CODELABS_RAZORPAY_KEY_SECRET:"fixture-key",CODELABS_RAZORPAY_WEBHOOK_SECRET:"fixture-webhook"};
const user="7ac17cb0-79fa-4f44-99f1-c6971786b446",req=new Request("https://www.futuremindsai.online/codelabs/upgrade");
const token="sample.fixture.access123";
function signed(raw){return createHmac("sha256",env.CODELABS_RAZORPAY_WEBHOOK_SECRET).update(raw).digest("hex");}

test("configuration cannot start a live payment when price, credentials, or mode are missing",()=>{
 assert.equal(config({}).mode,"open");
 assert.equal(config({}).canPay,false);
 assert.equal(config(env).canPay,true);
 assert.equal(config({...env,CODELABS_ACCESS_MODE:"open"}).canPay,false);
 assert.equal(config({...env,CODELABS_ACCESS_MODE:"paid"}).canPay,false);
 assert.equal(config({...env,CODELABS_ONE_TIME_PRICE_PAISE:"1999.50"}).canPay,false);
});
test("the locked response contains no paid lesson source or solution",()=>{
 const anon=buildCatalog("paid",{paid:false,user:null});
 assert(anon.lessons[0].start);
 assert(anon.lessons[1].locked);
 assert(!("start" in anon.lessons[1]));
 assert(anon.tracks.flatMap(x=>x.lessons).every(x=>x.locked&&!("starter" in x)));
 for(const full of [buildCatalog("paid",{paid:true,user}),buildCatalog("open",{paid:false,user:null})]){
  assert(full.lessons.every(x=>x.start&&!("solution" in x)));
  assert(full.tracks.flatMap(x=>x.lessons).every(x=>x.starter&&!("solution" in x)));
 }
});
test("an authenticated account without entitlement doesn't unlock the library",async()=>{
 const request=new Request(req.url,{headers:{Cookie:"__Host-code-access="+token}});
 const result=await readMember(request,config(env),async(url,init)=>{
  if(url.endsWith("/auth/v1/user"))return Response.json({id:user});
  assert(url.includes("mode=eq.test"));
  assert(init.headers.Authorization.startsWith("Bearer fixture-admin"));
  return Response.json([]);
 });
 assert.equal(result.user,user);
 assert.equal(result.paid,false);
});
test("only server-verified active records unlock; upstream failures do not grant access",async()=>{
 const request=new Request(req.url,{headers:{Cookie:"__Host-code-access="+token}});
 const get=(value)=>readMember(request,config(env),async(url)=>url.includes("/auth/")?Response.json({id:user}):value);
 assert.equal((await get(Response.json([{active:true,expires_at:null}]))).paid,true);
 assert.equal((await get(Response.json([{active:true,expires_at:"2020-01-01"}]))).paid,false);
 assert.equal((await get(new Response(null,{status:503}))).paid,false);
});
test("signed email code state expires, binds the address, and excludes external return paths",()=>{
 const signedState=pendingIdentity("parent@example.net","https://example.net","fixture",1000);
 assert.equal(readPending(signedState,"fixture",1001).email,"parent@example.net");
 assert.equal(readPending(signedState,"fixture",1001).lesson,"");
 assert.equal(readPending(signedState,"wrong",1001),null);
 assert.equal(readPending(signedState,"fixture",601001),null);
});
test("passwordless request and verification use the correct provider endpoints with secure cookies",async()=>{
 const calls=[];
 const fetcher=async(url,init)=>{calls.push([url,JSON.parse(init.body)]);return Response.json({access_token:token,refresh_token:"example-refresh-token",expires_in:3600});};
 const c=config(env);
 assert.equal(await sendCode(c,"parent@example.net",fetcher),200);
 const result=await verifyCode(c,"parent@example.net","123456",fetcher);
 assert.equal(calls[0][1].data.codelabs_parent_or_adult,true);
 assert.deepEqual(calls[1][1],{email:"parent@example.net",token:"123456",type:"email"});
 assert(sessionCookies(req,result.session).every(x=>x.includes("HttpOnly")&&x.includes("Secure")));
 assert.equal(readCookie(req,"access"),"");
 assert(sameOrigin(new Request(req.url,{headers:{Origin:"https://www.futuremindsai.online"}})));
 assert(!sameOrigin(new Request(req.url,{headers:{Origin:"https://example.net"}})));
});
test("only a signed, fully captured matching payment produces an entitlement request",async()=>{
 const link={reference_id:user,status:"paid",currency:"INR",amount:199900,amount_paid:199900,id:"plink_example123"};
 const payment={status:"captured",currency:"INR",amount:199900,id:"pay_example123"};
 const raw=JSON.stringify({event:"payment_link.paid",payload:{payment_link:{entity:link},payment:{entity:payment}}});
 const c=config(env);
 assert.equal(readPaidEvent(raw,"bad",c).status,401);
 assert.equal(readPaidEvent(raw,signed(raw),c).status,200);
 const partial=raw.replace('"amount_paid":199900','"amount_paid":100');
 assert.equal(readPaidEvent(partial,signed(partial),c).status,400);
 const event=readPaidEvent(raw,signed(raw),c);
 assert.equal(await grantPaid(c,event,async(url,init)=>{
  assert(url.endsWith("rpc/codelabs_grant_checkout"));
  assert.equal(JSON.parse(init.body).p_mode,"test");
  return Response.json(true);
 }),204);
});
test("checkout uses server-set amount and allows only a genuine hosted link",async()=>{
 const c=config(env), expiry="2029-01-01T00:00:00Z";
 let reserved;
 const mock=async(url,init)=>{
  const body=JSON.parse(init.body);
  if(url.endsWith("rpc/codelabs_reserve_checkout")){reserved=body.p_reference;return Response.json({status:"new",reference:reserved,expiry});}
  if(url.startsWith("https://api.razorpay.com/")) {
   assert.equal(body.amount,199900);
   assert.equal(body.accept_partial,false);
   assert.equal(body.reference_id,reserved);
   return Response.json({id:"plink_example123",short_url:"https://rzp.io/i/example",reference_id:reserved,amount:199900,currency:"INR"});
  }
  return new Response(null,{status:204});
 };
 assert.deepEqual(await startCheckout(c,user,"https://www.futuremindsai.online",mock),{status:200,url:"https://rzp.io/i/example"});
 assert.equal(checkoutHost("https://rzp.io.example.net/"),null);
});
test("unconfigured signup and upgrade never show an active email or checkout form",async()=>{
 assert.match(await signupView().text(),/<fieldset disabled>/);
 assert.doesNotMatch(await upgradeView().text(),/<form method="post" action="\/api\/codelabs\/checkout">/);
});
