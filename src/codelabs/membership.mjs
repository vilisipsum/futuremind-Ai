import {createHmac, randomUUID, timingSafeEqual} from "node:crypto";
export const privateHeaders={"Cache-Control":"private, no-store, max-age=0","Vary":"Cookie","X-Content-Type-Options":"nosniff"};
const idPattern=/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i;
const emailPattern=/^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;
const providerId=/^[a-z]+_[A-Za-z0-9]{6,70}$/;
export const validEmail=(s)=>typeof s==="string"&&s.length<=254&&emailPattern.test(s);
export const validOtp=(s)=>typeof s==="string"&&/^\d{6,8}$/.test(s);
export const validLesson=(s)=>typeof s==="string"&&/^(?:lesson-(?:[1-9]|1[0-6])|project-(?:pixels|games|web|daily)-[1-3])$/.test(s);
export const sameOrigin=(req)=>req.headers.get("origin")===new URL(req.url).origin&&req.headers.get("sec-fetch-site")!=="cross-site";

export function config(env=process.env){
  const mode=env.CODELABS_ACCESS_MODE==="paid"?"paid":env.CODELABS_ACCESS_MODE==="preview"?"preview":"open";
  const base=env.CODELABS_SUPABASE_URL?.replace(/\/$/,"");
  const key=env.CODELABS_SUPABASE_ANON_KEY, admin=env.CODELABS_SUPABASE_SERVICE_KEY;
  const auth=Boolean(base&&/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(base)&&key&&admin);
  const amount=Number(env.CODELABS_ONE_TIME_PRICE_PAISE);
  const paymentMode=env.CODELABS_PAYMENT_MODE;
  const razorId=env.CODELABS_RAZORPAY_KEY_ID, razorKey=env.CODELABS_RAZORPAY_KEY_SECRET, webhook=env.CODELABS_RAZORPAY_WEBHOOK_SECRET;
  const canPay=Boolean(auth&&(mode==="paid"||mode==="preview"&&paymentMode==="test")&&Number.isSafeInteger(amount)&&amount>=100&&amount<=100000000&&["live","test"].includes(paymentMode||"")&&razorId?.startsWith("rzp_"+paymentMode+"_")&&razorKey&&webhook&&(mode==="preview"||paymentMode==="live"));
  return {mode,base,key,admin,auth,canPay,amount,paymentMode,razorId,razorKey,webhook};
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
 return {user:user.id,paid:row?.active===true&&(!row.expires_at||Date.parse(row.expires_at)>Date.now()),cookies,unavailable:!entitlement.ok};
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
export async function startCheckout(c,user,origin,fetcher=fetch){
 if(!c.canPay||!idPattern.test(user))return {status:503,url:null};
 const ref=randomUUID();
 const claim=await database(c,"rpc/codelabs_reserve_checkout",{method:"POST",body:JSON.stringify({p_user:user,p_reference:ref,p_amount:c.amount,p_mode:c.paymentMode})},fetcher);
 const reservation=claim.ok?await parse(claim):null;
 if(!reservation)return {status:503,url:null};
 if(reservation.status==="member")return {status:409,url:null};
 if(reservation.status==="existing"){
  const old=checkoutHost(reservation.url);return {status:old?200:409,url:old};
 }
 if(reservation.status!=="new"||reservation.reference!==ref)return {status:503,url:null};
 const pay=await upstream("https://api.razorpay.com/v1/payment_links",{method:"POST",headers:{Authorization:"Basic "+Buffer.from(c.razorId+":"+c.razorKey).toString("base64"),"Content-Type":"application/json"},body:JSON.stringify({amount:c.amount,currency:"INR",accept_partial:false,expire_by:Math.floor(new Date(reservation.expiry).getTime()/1000),reference_id:ref,description:"FutureMinds CodeLabs full access",callback_url:origin+"/codelabs/upgrade",callback_method:"get",notify:{sms:false,email:false},reminder_enable:false})},fetcher);
 const link=pay.ok?await parse(pay):null, url=checkoutHost(link?.short_url);
 if(!url||!providerId.test(link?.id||"")||link.reference_id!==ref||link.amount!==c.amount||link.currency!=="INR")return {status:502,url:null};
 const save=await database(c,"codelabs_checkouts?reference=eq."+ref,{method:"PATCH",body:JSON.stringify({url,provider_link:link.id})},fetcher);
 return save.ok?{status:200,url}:{status:503,url:null};
}
export function readPaidEvent(raw,sig,c){
 if(!c.canPay||raw.length>40000||!checkSignature(raw,c.webhook,sig))return {status:401};
 let event;try{event=JSON.parse(raw);}catch{return {status:400};}
 if(event?.event!=="payment_link.paid")return {status:204};
 const l=event.payload?.payment_link?.entity,p=event.payload?.payment?.entity;
 if(l?.status!=="paid"||p?.status!=="captured"||!idPattern.test(l?.reference_id||"")||!providerId.test(l?.id||"")||!providerId.test(p?.id||"")||l.currency!=="INR"||p.currency!=="INR"||!Number.isSafeInteger(l.amount)||l.amount!==l.amount_paid||p.amount!==l.amount)return {status:400};
 return {status:200,reference:l.reference_id,link:l.id,payment:p.id,amount:l.amount};
}
export async function grantPaid(c,event,fetcher=fetch){
 const r=await database(c,"rpc/codelabs_grant_checkout",{method:"POST",body:JSON.stringify({p_reference:event.reference,p_link:event.link,p_payment:event.payment,p_amount:event.amount,p_mode:c.paymentMode})},fetcher);
 if(!r.ok)return 503;
 const result=await parse(r);
 return result===true?204:409;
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
