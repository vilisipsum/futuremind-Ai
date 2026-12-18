import {config, readMember, subscriptionOptions} from "@/codelabs/membership.mjs";
import {lessonHint, upgradeView} from "@/codelabs/membership-ui.mjs";
export const dynamic="force-dynamic";
export async function GET(req:Request){
 const c=config(),p=new URL(req.url).searchParams;
 const member=await readMember(req,c);
 const claim=p.get("checkout");
 const sub=member.user?await subscriptionOptions(c,member.user):null;
 const notice=member.unavailable?"Membership couldn’t be checked. Try again shortly.":p.get("change")==="failed"?"Cancellation couldn’t be verified. Check again before retrying.":p.get("change")==="done"?"Automatic renewal is off or the pending checkout has been cancelled.":claim==="pending"?"If you just paid, wait a moment and reload. Access opens only after payment is verified.":claim==="failed"?"Checkout couldn’t start. Try again later.":"";
 return upgradeView({active:member.paid,signedIn:Boolean(member.user),canPay:c.canPay&&!member.unavailable,manageable:Boolean(sub),nonrenewing:Boolean(sub?.nonrenewing),notice,next:lessonHint(p.get("next")),preview:c.mode==="preview",cookies:member.cookies});
}
