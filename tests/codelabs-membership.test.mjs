import test from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { buildCatalog } from "../src/codelabs/catalog.mjs";
import { config, readMember, pendingIdentity, readPending, readPaidEvent, checkoutHost, readCookie, sessionCookies, sameOrigin, startCheckout, grantPaid, cancelSubscription, sendCode, verifyCode } from "../src/codelabs/membership.mjs";
import { signupView, upgradeView } from "../src/codelabs/membership-ui.mjs";
const env={CODELABS_ACCESS_MODE:"preview",CODELABS_SUPABASE_URL:"https://example.supabase.co",CODELABS_SUPABASE_ANON_KEY:"fixture-key",CODELABS_SUPABASE_SERVICE_KEY:"fixture-admin",CODELABS_RAZORPAY_PLAN_ID:"plan_example123",CODELABS_PAYMENT_MODE:"test",CODELABS_RAZORPAY_KEY_ID:"rzp_test_fixture",CODELABS_RAZORPAY_KEY_SECRET:"fixture-key",CODELABS_RAZORPAY_WEBHOOK_SECRET:"fixture-webhook"};
const user="7ac17cb0-79fa-4f44-99f1-c6971786b446",req=new Request("https://www.futuremindsai.online/codelabs/upgrade");
const token="sample.fixture.access123";
function signed(raw){return createHmac("sha256",env.CODELABS_RAZORPAY_WEBHOOK_SECRET).update(raw).digest("hex");}

test("configuration cannot start a live payment when plan, credentials, or mode are missing",()=>{
 assert.equal(config({}).mode,"open");
 assert.equal(config({}).canPay,false);
 assert.equal(config(env).canPay,true);
 assert.equal(config({...env,CODELABS_ACCESS_MODE:"open"}).canPay,false);
 assert.equal(config({...env,CODELABS_ACCESS_MODE:"paid"}).canPay,false);
 assert.equal(config({...env,CODELABS_RAZORPAY_PLAN_ID:""}).canPay,false);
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
 assert.equal((await get(Response.json([{active:true,expires_at:"2029-01-01"}]))).paid,true);
 assert.equal((await get(Response.json([{active:true,expires_at:"2020-01-01"}]))).paid,false);
 assert.equal((await get(Response.json([{active:true,expires_at:null}]))).paid,false);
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
const plan=env.CODELABS_RAZORPAY_PLAN_ID,subId="sub_example123",now=Math.floor(Date.now()/1000);
const fixtureSub={id:subId,plan_id:plan,status:"active",quantity:1,notes:{codelabs_reference:user},paid_count:1,current_start:now,current_end:now+31*86400};
const fixturePayment={id:"pay_example123",status:"captured",currency:"INR",amount:39900,amount_refunded:0};
function event(kind,sub=fixtureSub,payment=fixturePayment){
 const raw=JSON.stringify({event:kind,payload:{subscription:{entity:sub},payment:{entity:payment}}});
 return readPaidEvent(raw,signed(raw),config(env));
}
test("a signed and captured monthly payment grants only the verified paid period",async()=>{
 assert.equal(readPaidEvent("{}","bad",config(env)).status,401);
 const charge=event("subscription.charged");
 assert.equal(charge.status,200);
 assert.equal(await grantPaid(config(env),charge,async(url,init)=>{
  assert(url.endsWith("rpc/codelabs_record_subscription_payment"));
  const body=JSON.parse(init.body);
  assert.equal(body.p_mode,"test");
  assert.equal(body.p_until,new Date(fixtureSub.current_end*1000).toISOString());
  assert.equal(body.p_payment,fixturePayment.id);
  return Response.json(true);
 }),204);
});
test("failed payments, stale one-time events and mandate authorization cannot unlock paid access",()=>{
 for(const kind of ["payment_link.paid","subscription.pending","subscription.halted","subscription.authenticated","subscription.activated"]){
  assert.equal(event(kind).status,204);
 }
 assert.equal(event("subscription.charged",fixtureSub,{...fixturePayment,amount:100}).status,400);
 assert.equal(event("subscription.charged",fixtureSub,{...fixturePayment,status:"authorized"}).status,400);
 assert.equal(event("subscription.charged",{...fixtureSub,current_end:now+100*86400}).status,400);
 assert.equal(event("subscription.charged",{...fixtureSub,plan_id:"plan_other123"}).status,204);
});
test("cancellation closes a subscription without granting or erasing a paid period",async()=>{
 const ended=event("subscription.cancelled",{...fixtureSub,status:"cancelled"});
 assert.equal(ended.kind,"ended");
 assert.equal(await grantPaid(config(env),ended,async(url,init)=>{
  assert(url.endsWith("rpc/codelabs_end_subscription"));
  assert.equal(JSON.parse(init.body).p_id,subId);
  return Response.json(true);
 }),204);
 const calls=[];
 assert.equal(await cancelSubscription(config(env),user,async(url,init)=>{
  calls.push(url);
  if(url.includes("codelabs_subscriptions?")){assert(url.includes("user_id=eq."+user));return Response.json([{provider_id:subId,nonrenewing:false}]);}
  if(url.endsWith("/cancel")){
   assert.deepEqual(JSON.parse(init.body),{cancel_at_cycle_end:true});
   return Response.json({...fixtureSub,has_scheduled_changes:true});
  }
  if(url.endsWith("/"+subId))return Response.json(fixtureSub);
  assert(url.endsWith("rpc/codelabs_stop_renewal"));return Response.json(true);
 }),true);
 assert.equal(calls.length,4);
});
test("checkout uses an independently verified ₹399 INR monthly plan, and only a genuine hosted link",async()=>{
 const c=config(env),expiry=new Date(Date.now()+3600*1000).toISOString();
 let reserved,creates=0;
 const makeMock=(amount)=>async(url,init)=>{
  const body=init.body?JSON.parse(init.body):null;
  if(url.endsWith("rpc/codelabs_reserve_subscription")){reserved=body.p_reference;return Response.json({status:"new",reference:reserved,expiry});}
  if(url.endsWith("/plans/"+plan))return Response.json({id:plan,period:"monthly",interval:1,item:{amount,currency:"INR"}});
  if(url.endsWith("/v1/subscriptions")) {
   creates++;
   assert.equal(body.plan_id,plan);
   assert.equal(body.quantity,1);
   assert.equal(body.total_count,12);
   assert.equal(body.notes.codelabs_reference,reserved);
   assert(!("addons" in body));
   return Response.json({...fixtureSub,total_count:12,short_url:"https://rzp.io/i/example",notes:body.notes});
  }
  assert(url.endsWith("rpc/codelabs_attach_subscription"));
  assert.equal(body.p_id,subId);
  return Response.json(true);
 };
 assert.deepEqual(await startCheckout(c,user,makeMock(39900)),{status:200,url:"https://rzp.io/i/example"});
 assert.deepEqual(await startCheckout(c,user,makeMock(49900)),{status:502,url:null});
 assert.equal(creates,1);
 assert.equal(checkoutHost("https://rzp.io.example.net/"),null);
});
test("unconfigured signup and upgrade never show an active email or checkout form",async()=>{
 assert.match(await upgradeView().text(),/₹399 <span>per month/);
 assert.match(await signupView().text(),/<fieldset disabled>/);
 assert.doesNotMatch(await upgradeView().text(),/<form method="post" action="\/api\/codelabs\/checkout">/);
});
