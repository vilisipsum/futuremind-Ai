import { authRequest, config, pendingIdentity, readBody, readCookie, readMember, readPending, sameOrigin, sessionCookies, setCookie, sendCode, validEmail, validOtp, verifyCode, withCookies } from "@/codelabs/membership.mjs";
import { lessonHint, signupView } from "@/codelabs/membership-ui.mjs";
export const dynamic="force-dynamic";
function go(path:string,cookies:string[]=[]){return new Response(null,{status:303,headers:withCookies({Location:path},cookies)});}
export async function GET(req:Request){
 const c=config(), params=new URL(req.url).searchParams;
 const member=await readMember(req,c);
 if(member.user)return go("/codelabs/upgrade",member.cookies);
 const pending=c.auth?readPending(readCookie(req,"pending"),c.admin):null;
 return signupView({ready:c.auth,step:Boolean(pending&&params.get("verify")==="1"),next:lessonHint(params.get("next")),notice:""});
}
export async function POST(req:Request){
 const c=config();
 if(!sameOrigin(req))return new Response("Request not allowed",{status:403});
 if(!req.headers.get("content-type")?.startsWith("application/x-www-form-urlencoded"))return new Response("Unsupported form",{status:415});
 const raw=await readBody(req,4096);
 if(raw===null)return new Response("Form is too large",{status:413});
 const form=new URLSearchParams(raw);
 const action=form.get("action"), next=lessonHint(form.get("next"));
 if(action==="out"){
  const access=readCookie(req,"access");
  if(access)await authRequest(c,"/logout",{method:"POST",headers:{Authorization:"Bearer "+access}});
  return go("/codelabs",[setCookie(req,"access","",0),setCookie(req,"refresh","",0),setCookie(req,"pending","",0)]);
 }
 if(!c.auth)return signupView({ready:false,step:false,next,notice:"Email codes aren’t available yet."});
 if(action==="request"){
  const email=(form.get("email")||"").trim().toLowerCase();
  if(!validEmail(email)||form.get("adult")!=="yes")return signupView({ready:true,step:false,next,notice:"Enter an adult email and confirm you’re an adult or parent."});
  const status=await sendCode(c,email);
  if(status<200||status>=300)return signupView({ready:true,step:false,next,notice:status===429?"Too many attempts. Wait a minute and try again.":"Couldn’t send a code. Try again later."});
  return go("/codelabs/signup?verify=1",[setCookie(req,"pending",pendingIdentity(email,next,c.admin),600)]);
 }
 if(action==="verify"){
  const pending=readPending(readCookie(req,"pending"),c.admin),otp=(form.get("otp")||"").trim();
  if(!pending)return signupView({ready:true,step:false,next,notice:"Start again to get a fresh code."});
  if(!validOtp(otp))return signupView({ready:true,step:true,next,notice:"Enter the code shown in your email."});
  const result=await verifyCode(c,pending.email,otp), tokens=sessionCookies(req,result.session);
  if(!tokens.length)return signupView({ready:true,step:true,next,notice:result.status===429?"Too many attempts. Wait and try again.":"This code didn’t verify. Check it or request a new one."});
  const path="/codelabs/upgrade"+(validLessonProxy(pending.lesson)?"?next="+pending.lesson:"");
  return go(path,[...tokens,setCookie(req,"pending","",0)]);
 }
 return new Response("Unknown form action",{status:400});
}
const validLessonProxy=(s:unknown)=>typeof s==="string"&&Boolean(lessonHint(s));
