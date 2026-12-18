import {createHmac, randomUUID, timingSafeEqual} from "node:crypto";
export const privateHeaders={"Cache-Control":"private, no-store, max-age=0","Vary":"Cookie","X-Content-Type-Options":"nosniff"};
const idPattern=/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i;
const emailPattern=/^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;
const subscriptionId=/^sub_[A-Za-z0-9]{6,70}$/;
const planId=/^plan_[A-Za-z0-9]{6,70}$/;
const paymentId=/^pay_[A-Za-z0-9]{6,70}$/;
export const MONTHLY_PAISE=39900;
export const MONTHLY_CYCLES=12;
export const validEmail=(s)=>typeof s==="string"&&s.length<=254&&emailPattern.test(s);
export const validOtp=(s)=>typeof s==="string"&&/^\d{6,8}$/.test(s);
export const validLesson=(s)=>typeof s==="string"&&/^(?:lesson-(?:[1-9]|1[0-6])|project-(?:pixels|games|web|daily)-[1-3])$/.test(s);
export const sameOrigin=(req)=>req.headers.get("origin")===new URL(req.url).origin&&req.headers.get("sec-fetch-site")!=="cross-site";

export function config(env=process.env){
  const mode=env.CODELABS_ACCESS_MODE==="paid"?"paid":env.CODELABS_ACCESS_MODE==="preview"?"preview":"open";
  const base=env.CODELABS_SUPABASE_URL?.replace(/\/$/,"");
  const key=env.CODELABS_SUPABASE_ANON_KEY, admin=env.CODELABS_SUPABASE_SERVICE_KEY;
  const auth=Boolean(base&&/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(base)&&key&&admin);
  const amount=MONTHLY_PAISE, plan=env.CODELABS_RAZORPAY_PLAN_ID;
  const paymentMode=env.CODELABS_PAYMENT_MODE;
  const razorId=env.CODELABS_RAZORPAY_KEY_ID, razorKey=env.CODELABS_RAZORPAY_KEY_SECRET, webhook=env.CODELABS_RAZORPAY_WEBHOOK_SECRET;
  const canPay=Boolean(auth&&(mode==="paid"||mode==="preview"&&paymentMode==="test")&&planId.test(plan||"")&&["live","test"].includes(paymentMode||"")&&razorId?.startsWith("rzp_"+paymentMode+"_")&&razorKey&&webhook&&(mode==="preview"||paymentMode==="live"));
  return {mode,base,key,admin,auth,canPay,amount,plan,paymentMode,razorId,razorKey,webhook};
}
const parse=(r)=>r.json().catch(()=>null);
async function upstream(url,{headers,...options},fetcher){
  try{return await fetcher(url,{...options,headers,redirect:"error",cache:"no-store",signal:AbortSignal.timeout(6500)});}
  catch{return new Response(null,{status:503});}
}
export async function authRequest(c,path,init={},fetcher=fetch){
  if(!c.auth)return new Response(null,{status:503});
  return upstream(c.base+"/auth/v1"+path,{...init,headers:{apikey:c.key,"Content-Type":"application/json",...init.headers}},fetcher);
}
const tokenString=(s)=>typeof s==="string"&&/^[A-Za-z0-9_.-]{8,4500}$/.test(s);
function parsedSession(v){
 if(!tokenString(v?.access_token)||!tokenString(v?.refresh_token)||!Number.isInteger(v?.expires_in)||v.expires_in<1||v.expires_in>86400)return null;
 return {access:v.access_token,refresh:v.refresh_token,lifetime:v.expires_in};
}
const cookieBase=(name,secure)=>secure?"__Host-code-"+name:"code-"+name;
export function readCookie(req,name){
 const secure=new URL(req.url).protocol==="https:";
 return req.headers.get("cookie")?.split(";").map(s=>s.trim()).find(s=>s.startsWith(cookieBase(name,secure)+"="))?.split("=").slice(1).join("=")||"";
}
export function setCookie(req,name,value,maxAge){
 const secure=new URL(req.url).protocol==="https:";
 return cookieBase(name,secure)+"="+value+"; Path=/; HttpOnly; SameSite=Lax; Max-Age="+maxAge+(secure?"; Secure":"");
}
export function sessionCookies(req,v){
 const s=parsedSession(v);
 return s?[setCookie(req,"access",s.access,s.lifetime),setCookie(req,"refresh",s.refresh,30*86400)]:[];
}
export async function sendCode(c,email,fetcher=fetch){
 if(!validEmail(email))return 400;
 const r=await authRequest(c,"/otp",{method:"POST",body:JSON.stringify({email,create_user:true,data:{codelabs_parent_or_adult:true}})},fetcher);
 return r.status;
}
export async function verifyCode(c,email,token,fetcher=fetch){
 if(!validEmail(email)||!validOtp(token))return {status:400,session:null};
 const r=await authRequest(c,"/verify",{method:"POST",body:JSON.stringify({email,token,type:"email"})},fetcher);
 return {status:r.status,session:r.ok?await parse(r):null};
}
async function database(c,path,init={},fetcher=fetch){
 if(!c.auth)return new Response(null,{status:503});
 return upstream(c.base+"/rest/v1/"+path,{...init,headers:{apikey:c.admin,Authorization:"Bearer "+c.admin,"Content-Type":"application/json",...init.headers}},fetcher);
}
export async function readMember(req,c=config(),fetcher=fetch){
 const empty={user:null,paid:false,cookies:[],unavailable:false};
 if(!c.auth)return empty;
 let token=readCookie(req,"access"), cookies=[];
 const refresh=readCookie(req,"refresh");
 if(!tokenString(token)&&tokenString(refresh)){
  const r=await authRequest(c,"/token?grant_type=refresh_token",{method:"POST",body:JSON.stringify({refresh_token:refresh})},fetcher);
  if(r.status>=500)return {...empty,unavailable:true};
  const raw=r.ok?await parse(r):null, next=parsedSession(raw);
  if(next){token=next.access;cookies=sessionCookies(req,raw);}
 }
 if(!tokenString(token))return empty;
 const who=await authRequest(c,"/user",{headers:{Authorization:"Bearer "+token}},fetcher);
 if(who.status>=500)return {...empty,unavailable:true};
 const user=who.ok?await parse(who):null;
 if(!idPattern.test(user?.id||""))return empty;
 const query=new URLSearchParams({select:"active,expires_at",user_id:"eq."+user.id,mode:"eq."+(c.mode==="preview"?"test":"live"),limit:"1"});
 const entitlement=await database(c,"codelabs_entitlements?"+query,{},fetcher);
 const got=entitlement.ok?await parse(entitlement):null;
 const row=Array.isArray(got)?got[0]:null;
 return {user:user.id,paid:row?.active===true&&Date.parse(row.expires_at)>Date.now(),cookies,unavailable:!entitlement.ok};
}
export function withCookies(h,cookies=[]){
 const headers=new Headers({...privateHeaders,...h});for(const x of cookies)headers.append("Set-Cookie",x);return headers;
}
function signature(text,key){return createHmac("sha256",key).update(text).digest();}
function checkSignature(text,key,sent){
 if(!key||typeof sent!=="string"||!/^[a-f0-9]{64}$/i.test(sent))return false;
 return timingSafeEqual(signature(text,key),Buffer.from(sent,"hex"));
}
export function pendingIdentity(email,lesson,secret,now=Date.now()){
 const clear=Buffer.from(JSON.stringify({email,lesson:validLesson(lesson)?lesson:"",expiry:now+10*60000})).toString("base64url");
 return clear+"."+signature(clear,secret).toString("hex");
}
export function readPending(value,secret,now=Date.now()){
 const [clear,sent,...extra]=value?.split(".")??[];
 if(!clear||clear.length>650||extra.length||!checkSignature(clear,secret,sent))return null;
 try{const p=JSON.parse(Buffer.from(clear,"base64url").toString());return validEmail(p.email)&&Number.isFinite(p.expiry)&&p.expiry>now?p:null;}catch{return null;}
}
export function checkoutHost(s){
 try{const u=new URL(s);return u.protocol==="https:"&&u.hostname==="rzp.io"&&!u.username&&!u.password?u.href:null;}catch{return null;}
}
const terminal=new Set(["cancelled","completed","expired"]);
const rpc=(c,fn,value,fetcher)=>database(c,"rpc/"+fn,{method:"POST",body:JSON.stringify(value)},fetcher);
function razor(c,path,body,fetcher){
 return upstream("https://api.razorpay.com/v1/"+path,{method:body?"POST":"GET",headers:{Authorization:"Basic "+Buffer.from(c.razorId+":"+c.razorKey).toString("base64"),"Content-Type":"application/json"},...(body?{body:JSON.stringify(body)}:{})},fetcher);
}
function isMonthlyPlan(value,c){
 return value?.id===c.plan&&value.period==="monthly"&&value.interval===1&&value.item?.amount===MONTHLY_PAISE&&value.item?.currency==="INR";
}
export async function startCheckout(c,user,fetcher=fetch){
 if(!c.canPay||!idPattern.test(user))return {status:503,url:null};
 const ref=randomUUID();
 const reserve=async()=>{
  const response=await rpc(c,"codelabs_reserve_subscription",{p_user:user,p_reference:ref,p_plan:c.plan,p_mode:c.paymentMode},fetcher);
  return response.ok?await parse(response):null;
 };
 let ticket=await reserve();
 if(ticket?.status==="stale"&&subscriptionId.test(ticket.id||"")){
  const state=await razor(c,"subscriptions/"+ticket.id,null,fetcher);
  const observed=state.ok?await parse(state):null;
  if(observed?.id===ticket.id&&observed.plan_id===c.plan&&terminal.has(observed.status)){
   const marked=await rpc(c,"codelabs_end_subscription",{p_id:ticket.id,p_plan:c.plan,p_mode:c.paymentMode},fetcher);
   if(marked.ok&&await parse(marked)===true)ticket=await reserve();
  }
 }
 if(!ticket)return {status:503,url:null};
 if(ticket.status==="member"||ticket.status==="stale")return {status:409,url:null};
 if(ticket.status==="existing"){
  const url=checkoutHost(ticket.url);return {status:url?200:409,url};
 }
 if(ticket.status!=="new"||ticket.reference!==ref)return {status:503,url:null};
 const expires=Math.floor(Date.parse(ticket.expiry)/1000);
 if(!Number.isSafeInteger(expires)||expires<=Date.now()/1000)return {status:503,url:null};
 const plan=await razor(c,"plans/"+c.plan,null,fetcher);
 if(!plan.ok||!isMonthlyPlan(await parse(plan),c))return {status:502,url:null};
 const pay=await razor(c,"subscriptions",{plan_id:c.plan,quantity:1,total_count:MONTHLY_CYCLES,expire_by:expires,customer_notify:true,notes:{codelabs_reference:ref}},fetcher);
 const link=pay.ok?await parse(pay):null, url=checkoutHost(link?.short_url);
 if(!url||!subscriptionId.test(link?.id||"")||link.plan_id!==c.plan||link.quantity!==1||link.total_count!==MONTHLY_CYCLES||link.notes?.codelabs_reference!==ref)return {status:502,url:null};
 const save=await rpc(c,"codelabs_attach_subscription",{p_reference:ref,p_id:link.id,p_url:url,p_mode:c.paymentMode},fetcher);
 return save.ok&&await parse(save)===true?{status:200,url}:{status:503,url:null};
}
export function readPaidEvent(raw,sig,c){
 if(!c.canPay||raw.length>40000||!checkSignature(raw,c.webhook,sig))return {status:401};
 let event;try{event=JSON.parse(raw);}catch{return {status:400};}
 const charged=event?.event==="subscription.charged", ended=["subscription.cancelled","subscription.completed"].includes(event?.event);
 if(!charged&&!ended)return {status:204};
 const sub=event.payload?.subscription?.entity,p=event.payload?.payment?.entity;
 if(sub?.plan_id!==c.plan||!idPattern.test(sub?.notes?.codelabs_reference||""))return {status:204};
 if(!subscriptionId.test(sub?.id||"")||sub.quantity!==1)return {status:400};
 if(ended)return terminal.has(sub.status)?{status:200,kind:"ended",id:sub.id}:{status:400};
 if(p?.status!=="captured"||p.currency!=="INR"||p.amount!==MONTHLY_PAISE||p.amount_refunded!==0||!paymentId.test(p?.id||"")||!Number.isSafeInteger(sub.paid_count)||sub.paid_count<1||
    !Number.isSafeInteger(sub.current_start)||!Number.isSafeInteger(sub.current_end)||sub.current_start<=0||sub.current_end<=sub.current_start||sub.current_end-sub.current_start>32*86400||sub.current_end>Math.floor(Date.now()/1000)+33*86400) return {status:400};
 return {status:200,kind:"charged",reference:sub.notes.codelabs_reference,id:sub.id,payment:p.id,until:new Date(sub.current_end*1000).toISOString()};
}
export async function grantPaid(c,event,fetcher=fetch){
 const common={p_id:event.id,p_plan:c.plan,p_mode:c.paymentMode};
 const r=event.kind==="ended"?await rpc(c,"codelabs_end_subscription",common,fetcher):
  await rpc(c,"codelabs_record_subscription_payment",{...common,p_reference:event.reference,p_payment:event.payment,p_until:event.until},fetcher);
 if(!r.ok)return 503;
 return await parse(r)===true?204:409;
}
export async function subscriptionOptions(c,user,fetcher=fetch){
 if(!c.canPay||!idPattern.test(user||""))return null;
 const r=await database(c,"codelabs_subscriptions?"+new URLSearchParams({select:"provider_id,nonrenewing",user_id:"eq."+user,mode:"eq."+c.paymentMode,plan:"eq."+c.plan,terminal:"eq.false",provider_id:"not.is.null",limit:"1"}),{},fetcher);
 const found=r.ok?(await parse(r))?.[0]:null;
 return subscriptionId.test(found?.provider_id||"")?found:null;
}
export async function cancelSubscription(c,user,fetcher=fetch){
 const row=await subscriptionOptions(c,user,fetcher);
 if(!row)return false;
 if(row.nonrenewing)return true;
 const id=row.provider_id, path="subscriptions/"+id;
 const current=await razor(c,path,null,fetcher);
 const sub=current.ok?await parse(current):null;
 if(sub?.id!==id||sub.plan_id!==c.plan)return false;
 let ended=terminal.has(sub.status), scheduled=false;
 if(!ended&&sub.remaining_count===0)scheduled=true;
 if(!ended&&!scheduled){
  const billed=Number.isSafeInteger(sub.paid_count)&&sub.paid_count>0;
  const reply=await razor(c,path+"/cancel",{cancel_at_cycle_end:billed&&sub.status==="active"},fetcher);
  const out=reply.ok?await parse(reply):null;
  if(out?.id!==id||out.plan_id!==c.plan)return false;
  ended=terminal.has(out.status);
  scheduled=billed&&sub.status==="active"&&out.has_scheduled_changes===true;
 }
 if(!ended&&!scheduled)return false;
 const saved=await rpc(c,ended?"codelabs_end_subscription":"codelabs_stop_renewal",{p_id:id,p_plan:c.plan,p_mode:c.paymentMode},fetcher);
 return saved.ok&&await parse(saved)===true;
}

export async function readBody(req,limit){
 const stream=req.body?.getReader();
 if(!stream)return "";
 const result=[];let length=0;
 try{
  while(true){
   const {value,done}=await stream.read();if(done)break;
   length+=value.byteLength;
   if(length>limit){await stream.cancel();return null;}
   result.push(Buffer.from(value));
  }
  return Buffer.concat(result).toString('utf8');
 }catch{return null;}
}
