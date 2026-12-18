import {config,readMember,sameOrigin,startCheckout,withCookies} from "@/codelabs/membership.mjs";
import {checkoutLinkView} from "@/codelabs/membership-ui.mjs";
export const dynamic="force-dynamic";
export async function POST(req:Request){
 if(!sameOrigin(req))return new Response("Request not allowed",{status:403});
 const c=config(), member=await readMember(req,c);
 let location="/codelabs/upgrade";
 if(!member.user&&!member.unavailable)location="/codelabs/signup";
 else if(member.user&&!member.paid&&c.canPay&&!member.unavailable){
  const result=await startCheckout(c,member.user,new URL(req.url).origin);
  if(result.url)return checkoutLinkView(result.url,c.paymentMode==="test",member.cookies);
  location="/codelabs/upgrade?checkout="+(result.status===409?"pending":"failed");
 }
 return new Response(null,{status:303,headers:withCookies({Location:location},member.cookies)});
}
