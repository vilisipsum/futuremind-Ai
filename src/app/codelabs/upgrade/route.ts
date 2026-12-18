import {config, readMember} from "@/codelabs/membership.mjs";
import {lessonHint, upgradeView} from "@/codelabs/membership-ui.mjs";
export const dynamic="force-dynamic";
export async function GET(req:Request){
 const c=config(),p=new URL(req.url).searchParams;
 const member=await readMember(req,c);
 const claim=p.get("checkout");
 const notice=member.unavailable?"Membership couldn’t be checked. Try again shortly.":claim==="pending"||p.has("razorpay_payment_link_status")?"If you just paid, wait a moment and reload. Access opens only after payment is verified.":claim==="failed"?"Checkout couldn’t start. Try again later.":"";
 return upgradeView({active:member.paid,signedIn:Boolean(member.user),canPay:c.canPay&&!member.unavailable,amount:c.amount,notice,next:lessonHint(p.get("next")),preview:c.mode==="preview",cookies:member.cookies});
}
