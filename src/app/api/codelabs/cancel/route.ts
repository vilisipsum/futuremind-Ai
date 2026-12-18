import {cancelSubscription,config,readBody,readMember,sameOrigin,withCookies} from "@/codelabs/membership.mjs";
export const dynamic="force-dynamic";
export async function POST(req:Request){
 if(!sameOrigin(req))return new Response("Request not allowed",{status:403});
 const body=await readBody(req,1024);
 if(body===null||new URLSearchParams(body).get("confirm")!=="yes")return new Response("Please confirm cancellation.",{status:400});
 const c=config(),member=await readMember(req,c);
 const done=member.user&&!member.unavailable&&await cancelSubscription(c,member.user);
 return new Response(null,{status:303,headers:withCookies({Location:"/codelabs/upgrade?change="+(done?"done":"failed")},member.cookies)});
}
