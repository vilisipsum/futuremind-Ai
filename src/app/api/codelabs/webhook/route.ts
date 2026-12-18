import {config,grantPaid,readBody,readPaidEvent,withCookies} from "@/codelabs/membership.mjs";
export const dynamic="force-dynamic";
export async function POST(req:Request){
 const c=config();
 if(!c.canPay)return new Response(null,{status:503,headers:withCookies({})});
 const raw=await readBody(req,40000);
 if(raw===null)return new Response(null,{status:413});
 const event=readPaidEvent(raw,req.headers.get("x-razorpay-signature"),c);
 const status=event.status===200?await grantPaid(c,event):event.status;
 return new Response(null,{status,headers:withCookies({})});
}
